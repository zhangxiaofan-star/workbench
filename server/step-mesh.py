#!/usr/bin/env python3
"""服务器端 STEP 三角化兜底。

用途：occt-import-js（WASM）对个别 STEP 能读出实体树却生成 0 个三角面，
而原生 OCCT（OCP）可以正常网格化。前端检测到 EMPTY_MESH 后调用本脚本，
把 B-rep 离散成按实体分组的三角网格（二进制 + JSON 元数据），前端直接
按 mesh 构建 Three.js 场景，隐藏/半透明/选中仍按实体工作。

用法：
  python3 step-mesh.py <input.stp> <meta.json> <mesh.bin> [deflection]

输出二进制布局（小端，逐实体顺序写）：
  positions: Float32[3 * nv]
  indices:   Uint32[3 * ni]
meta.json 里每个实体记录自己两段的字节偏移与数量，前端用
new Float32Array(buffer, posOffset, nv * 3) 直接零拷贝取用。

依赖：cadquery-ocp（OCP 7.8+）。缺失时以退出码 3 报错，接口层转成
“服务器未安装转换组件”的提示。
"""
import json
import os
import struct
import sys
import time
from array import array

EXIT_NO_OCP = 3


def main():
    if len(sys.argv) < 4:
        print('usage: step-mesh.py <input.stp> <meta.json> <mesh.bin> [deflection]', file=sys.stderr)
        return 2
    src, meta_path, bin_path = sys.argv[1], sys.argv[2], sys.argv[3]
    deflection = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5

    try:
        from OCP.STEPControl import STEPControl_Reader
        from OCP.IFSelect import IFSelect_ReturnStatus
        from OCP.BRepMesh import BRepMesh_IncrementalMesh
        from OCP.TopExp import TopExp_Explorer, TopExp
        from OCP.TopAbs import TopAbs_FACE, TopAbs_SOLID, TopAbs_REVERSED
        from OCP.BRep import BRep_Tool
        from OCP.TopoDS import TopoDS
        from OCP.TopLoc import TopLoc_Location
        from OCP.TopTools import TopTools_IndexedMapOfShape
    except Exception as e:  # pragma: no cover - 部署环境缺失依赖
        print('OCP_IMPORT_FAIL: %s' % e, file=sys.stderr)
        return EXIT_NO_OCP

    t0 = time.time()
    reader = STEPControl_Reader()
    status = reader.ReadFile(src)
    if status != IFSelect_ReturnStatus.IFSelect_RetDone:
        print('STEP_READ_FAIL status=%s' % status, file=sys.stderr)
        return 4
    reader.TransferRoots()
    shape = reader.OneShape()
    if shape.IsNull():
        print('STEP_EMPTY_SHAPE', file=sys.stderr)
        return 4

    # 显式指定线偏差/角偏差并开启并行；occt-import-js 未暴露这些参数，
    # 对这份文件它默认路径会得到 0 三角面。
    BRepMesh_IncrementalMesh(shape, deflection, False, 0.5, True)

    solids = TopTools_IndexedMapOfShape()
    TopExp.MapShapes_s(shape, TopAbs_SOLID, solids)
    groups = []
    if solids.Extent() > 0:
        for i in range(1, solids.Extent() + 1):
            groups.append(TopoDS.Solid_s(solids.FindKey(i)))
    else:
        groups.append(shape)  # 没有实体时按整体兜底

    meshes = []
    stats = {'solids': solids.Extent(), 'faces': 0, 'triangles': 0, 'skipped': 0}
    tmp_bin = bin_path + '.part'
    offset = 0
    solid_no = 0
    with open(tmp_bin, 'wb') as out:
        for gi, solid in enumerate(groups):
            pos = array('f')
            idx = array('I')
            nv = 0
            faces = 0
            tris = 0
            ex = TopExp_Explorer(solid, TopAbs_FACE)
            while ex.More():
                face = TopoDS.Face_s(ex.Current())
                floc = TopLoc_Location()
                tri = BRep_Tool.Triangulation_s(face, floc)
                if tri is not None and tri.NbNodes() > 0 and tri.NbTriangles() > 0:
                    faces += 1
                    trsf = floc.Transformation()
                    identity = floc.IsIdentity()
                    reversed_face = (face.Orientation() == TopAbs_REVERSED)
                    for ni in range(1, tri.NbNodes() + 1):
                        p = tri.Node(ni)
                        if not identity:
                            p = p.Transformed(trsf)
                        pos.append(p.X())
                        pos.append(p.Y())
                        pos.append(p.Z())
                    for ti in range(1, tri.NbTriangles() + 1):
                        a, b, c = tri.Triangle(ti).Get()
                        a -= 1
                        b -= 1
                        c -= 1
                        if reversed_face:
                            b, c = c, b
                        idx.append(nv + a)
                        idx.append(nv + b)
                        idx.append(nv + c)
                    nv += tri.NbNodes()
                    tris += tri.NbTriangles()
                ex.Next()

            if tris <= 0:
                stats['skipped'] += 1
                continue

            solid_no += 1
            pos_bytes = pos.tobytes()
            idx_bytes = idx.tobytes()
            out.write(pos_bytes)
            pos_offset = offset
            offset += len(pos_bytes)
            out.write(idx_bytes)
            idx_offset = offset
            offset += len(idx_bytes)

            meshes.append({
                'name': '实体 %d' % solid_no,
                'nv': nv,
                'ni': tris * 3,
                'posOffset': pos_offset,
                'idxOffset': idx_offset,
            })
            stats['faces'] += faces
            stats['triangles'] += tris

    if not meshes:
        try:
            os.remove(tmp_bin)
        except OSError:
            pass
        print('MESH_EMPTY: B-rep 网格化后仍无三角面', file=sys.stderr)
        return 5

    meta = {
        'version': 1,
        'generator': 'ocp',
        'deflection': deflection,
        'meshes': meshes,
        'stats': stats,
        'ms': int((time.time() - t0) * 1000),
    }
    with open(meta_path + '.part', 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False)
    os.replace(tmp_bin, bin_path)
    os.replace(meta_path + '.part', meta_path)
    print(json.dumps({'ok': True, 'meshes': len(meshes), 'bytes': offset,
                      'ms': meta['ms'], 'stats': stats}, ensure_ascii=False))
    return 0


if __name__ == '__main__':
    sys.exit(main())
