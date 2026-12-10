/**
 * STEP 文件解析服务
 *
 * 单例（模块级），共享 occt-import-js WASM 实例。
 * 提供文件读取、STP 解析、Three.js 场景构建三阶段能力，
 * 被 useOcctLoader、Mock 系统和 StepViewer 共用。
 *
 * ── 使用流程 ──
 *   1. await initParser()          // 全局初始化一次
 *   2. const buf = await readFileAsArrayBuffer(file)   // File → buffer
 *   3. const result = parseStepBuffer(buf)             // buffer → 原始几何
 *   4. const { meshBrepMap, meshes, treeData } =
 *        buildThreeScene(result, threeDeps, opts)     // 几何 → Three.js 对象
 */

import * as THREE from 'three'
import occtimportjs from 'occt-import-js'

// ==================== 内部状态 ====================

let occt = null
let initialized = false

// ==================== 初始化 ====================

/**
 * 初始化 occt-import-js WASM 引擎
 * 幂等，多次调用只初始化一次
 */
export async function initParser() {
  if (initialized) return occt
  occt = await occtimportjs({
    locateFile: () => (typeof window !== 'undefined' && window.STEPVIEWER_WASM_URL) || (typeof globalThis !== 'undefined' && globalThis.STEPVIEWER_WASM_URL) || '/vendor/stepviewer/occt-import-js.wasm'
  })
  if (!occt || typeof occt.ReadStepFile !== 'function') {
    throw new Error('WASM 初始化失败：ReadStepFile 方法不可用')
  }
  initialized = true
  return occt
}

export function isParserReady() {
  return initialized && occt !== null
}

// ==================== 文件读取 ====================

/**
 * 将 File 对象读取为 ArrayBuffer
 * @param {File} file
 * @returns {Promise<ArrayBuffer>}
 */
export function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsArrayBuffer(file)
  })
}

// ==================== STEP 解析 ====================

/**
 * 解析 STEP 文件 buffer，返回 occt-import-js 原始结果
 * @param {Uint8Array|ArrayBuffer} fileBuffer
 * @returns {object} occt.ReadStepFile 的返回值（含 meshes、root 等）
 */
export function parseStepBuffer(fileBuffer) {
  if (!initialized || !occt) {
    // 尝试自动初始化（await 需要调用方自行处理）
    throw new Error('StepParser 未初始化，请先调用 await initParser()')
  }
  const buffer = fileBuffer instanceof ArrayBuffer
    ? new Uint8Array(fileBuffer)
    : fileBuffer
  // occt-import-js 在解析失败时会把详细错误打印到 console.error（如
  // "**** ERR StepFile : Undefined Parsing: Line 2: ..."），但 JS 侧只返回
  // { success: false, root: null, meshes: [] }，没有 error 字段。这里预校验
  // 文件头 + 包一层 try/catch，让上层至少能给出有意义的错误分类。
  if (!buffer || buffer.byteLength === 0) {
    throw new Error('STEP 文件为空')
  }
  // STEP / STP 文件首行必须是 ISO-10303-21 或 'ISO-10303-21;'。
  // 跳过 UTF-8 BOM（0xEF 0xBB 0xBF）和前导空白后取首段字节判断。
  let offset = 0
  if (buffer.length >= 3 && buffer[0] === 0xEF && buffer[1] === 0xBB && buffer[2] === 0xBF) {
    offset = 3
  }
  while (offset < buffer.length && (buffer[offset] === 0x20 || buffer[offset] === 0x09 || buffer[offset] === 0x0A || buffer[offset] === 0x0D)) {
    offset++
  }
  const headLen = Math.min(buffer.length - offset, 32)
  const head = new TextDecoder(`ascii`).decode(buffer.slice(offset, offset + headLen))
  if (!head.startsWith('ISO-10303-21')) {
    throw new Error(`文件头不是 ISO-10303-21（首段: ${JSON.stringify(head.slice(0, 24))}），请确认上传的是合法 STEP 文件`)
  }
  try {
    return occt.ReadStepFile(buffer, null)
  } catch (e) {
    // occt 在内存/格式严重错误时会抛 C++ 异常（wasm 透传为 Error），
    // 此时下方 result.success===false 永远不会触发。把异常转成与之一致的 Error。
    throw new Error('STEP 解析异常（occt 抛出）: ' + (e?.message || String(e)))
  }
}

// ==================== Three.js 场景构建 ====================

/**
 * 将 occt 解析结果构建为 Three.js 场景对象并添加到场景（分帧渲染版）
 *
 * @param {object}   result             - parseStepBuffer 的返回值
 * @param {object}   threeDeps          - Three.js 依赖
 * @param {THREE.Scene}   threeDeps.scene
 * @param {THREE.Camera}  threeDeps.camera
 * @param {object}   threeDeps.controls - OrbitControls 实例
 * @param {object}   [options]
 * @param {boolean}  [options.showEdges=true]
 * @param {boolean}  [options.asyncEdges=false] - 是否异步生成边缘线（显著提升首帧体验）
 * @param {number}   [options.batchSize=1] - 每帧处理的 mesh 数量
 * @param {Function} [options.onProgress]
 * @returns {Promise<{ meshBrepMap: Map, meshes: object[], treeData: object[], currentModel: THREE.Group }>}
 */
export function buildThreeScene(result, threeDeps, options = {}) {
  const { scene, camera, controls } = threeDeps
  const {
    showEdges = true,
    asyncEdges = true,
    batchSize = 1,
    onProgress
  } = options

  if (!result) throw new Error('解析结果为空')
  if (result.success === false) {
    // occt-import-js 不暴露具体错误（详见 parseStepBuffer 注释）。
    // 按 result 字段分类给上层一个能定位问题的提示。
    const hasRoot = !!(result.root && (result.root.name || (Array.isArray(result.root.meshes) && result.root.meshes.length > 0) || (Array.isArray(result.root.children) && result.root.children.length > 0)))
    const meshesCount = Array.isArray(result.meshes) ? result.meshes.length : 0
    let detail
    if (!hasRoot && meshesCount === 0) {
      detail = '未识别到任何几何体（STEP 结构损坏 / 语法错误，详见浏览器控制台）'
    } else if (meshesCount === 0) {
      detail = '识别到树结构但未生成任何 mesh（可能几何类型不被 occt 支持）'
    } else {
      detail = '解析中途失败（部分 mesh 已生成但未完整，详见浏览器控制台 occt 错误日志）'
    }
    throw new Error('STEP 解析失败：' + detail)
  }
  if (!result.meshes || !Array.isArray(result.meshes) || result.meshes.length === 0) {
    throw new Error('解析结果不包含任何 mesh')
  }

  const totalMeshes = result.meshes.length

  return new Promise((resolve) => {
    const meshBrepMap = new Map()

    // ── 构建 Group ──
    const group = new THREE.Group()
    const edgesGroup = new THREE.Group()
    edgesGroup.visible = showEdges && !asyncEdges
    group.add(edgesGroup)

    let meshIndex = 0
    // face_id is globally unique across the entire STEP file (0-based, contiguous
    // within the app; backend contract is 1-based and converted at boundaries in
    // buildGenerateSolutionBody / normalizeProcessStepsFaceIds). Accumulate an
    // offset across meshes and bake `globalId` onto each brep_faces[i] before
    // downstream code reads it.
    let faceIdOffset = 0

    // 预先计算每个 occt mesh 索引 → 所属 bodyId（来自 result.root 的树节点）
    // 同一个 STEP 实体可能被 occt 拆成多个 occt mesh，必须让它们共享 bodyId 才能正确去重与高亮
    const occtMeshIndexToBodyId = new Map()
    const occtMeshIndexToNodeLabel = new Map()
    ;(function indexBodies(nodes) {
      if (!Array.isArray(nodes)) return
      nodes.forEach((node, idx) => {
        const bodyId = (node.name || ('body_' + idx)) + '|' + idx + '|' + Math.random().toString(36).slice(2, 7)
        if (Array.isArray(node.meshes)) {
          node.meshes.forEach(mIdx => {
            occtMeshIndexToBodyId.set(mIdx, bodyId)
            occtMeshIndexToNodeLabel.set(mIdx, node.name || ('零件 ' + (idx + 1)))
          })
        }
        if (node.children && node.children.length > 0) {
          indexBodies(node.children)
        }
      })
    })(result.root ? (result.root.children || []) : [])

    // 按 mesh 几何中心 hash 进一步合并：处理 occt 索引与 treeNode 不一致的情况
    // 同一体拆出的多个 mesh 通常具有相同/相邻的包围盒中心，按 1mm 网格分桶
    const geometryCenterToBodyId = new Map()
    function centerHash(centerX, centerY, centerZ) {
      const r = 1 // 1mm
      return Math.round(centerX / r) + '|' + Math.round(centerY / r) + '|' + Math.round(centerZ / r)
    }

    // 进度报告：解析完成，开始渲染
    if (onProgress) onProgress({ phase: 'render', current: 0, total: totalMeshes, message: '开始渲染模型...' })

    // 诊断：检查 occt mesh 索引与 treeNode 是否能完全对齐
    const treeOcctMeshIndices = new Set()
    ;(function collect(nodes) {
      if (!Array.isArray(nodes)) return
      nodes.forEach(node => {
        if (Array.isArray(node.meshes)) node.meshes.forEach(i => treeOcctMeshIndices.add(i))
        if (node.children && node.children.length > 0) collect(node.children)
      })
    })(result.root ? (result.root.children || []) : [])

    const resultMeshesCount = (result.meshes || []).length
    let missingInTree = 0
    let missingInMeshes = 0
    const sampleMissing = []
    for (let i = 0; i < resultMeshesCount; i++) {
      if (!treeOcctMeshIndices.has(i)) {
        missingInTree++
        if (sampleMissing.length < 5) sampleMissing.push(i)
      }
    }
    treeOcctMeshIndices.forEach(i => {
      if (i < 0 || i >= resultMeshesCount) {
        missingInMeshes++
      }
    })
    console.log('[StepParser] mesh 对账: result.meshes=' + resultMeshesCount
      + ' treeNode.meshes 索引=' + treeOcctMeshIndices.size
      + ' mesh 在 tree 中缺失=' + missingInTree
      + ' tree 索引超出 result.meshes=' + missingInMeshes,
      '示例缺失 mesh 下标:', sampleMissing)
    console.log('[StepParser] occt root 子节点数量:',
      Array.isArray(result.root && result.root.children) ? result.root.children.length : 0)

    /**
     * 分帧处理下一个/下一批 mesh
     */
    function processBatch() {
      // Viewer disposed mid-load (route change / remount): stop the rAF chain.
      if (!scene || !camera || !controls || controls._aifixDisposed) {
        finishScene()
        return
      }

      let processedCount = 0

      while (processedCount < batchSize && meshIndex < totalMeshes) {
        const mesh = result.meshes[meshIndex]

        // 进度报告
        if (onProgress) {
          onProgress({
            phase: 'render',
            current: meshIndex + 1,
            total: totalMeshes,
            message: `渲染零件 ${meshIndex + 1}/${totalMeshes}`,
            percent: Math.round(((meshIndex + 1) / totalMeshes) * 100)
          })
        }

        // ── 构建 BufferGeometry（per-face 顶点分裂，详见下方注释） ──
        // ── 顶点颜色（per-face 1:1 还原 STP 原色） ──
        // 取色优先级: brep_faces[i].color → mesh.color → 中性白。
        // 必须做顶点分裂：每个 face 拥有自己的三角形顶点副本，否则跨 face 共享的
        // 顶点只能涂一个色，无法 1:1 还原。分裂后重写 brep_faces[i].first/last
        // 指向新索引空间，保证下游 paintBrepFaceVertexColor / extractFeatureEdges
        // / colorFacesOnInputModel 等函数继续按 face 粒度工作。
        const stpFaceColorMap = new Map()
        const positions = mesh.attributes.position.array
        const normals = mesh.attributes.normal ? mesh.attributes.normal.array : null
        const indices = mesh.index ? mesh.index.array : null

        const newPositions = []
        const newNormals = []
        const newColors = []
        const newIndices = []
        let newVertIndex = 0
        // OCCT 是否给出了面级 color（单体 OVER_RIDING 常见）；多体装配常只有 mesh.color
        let occtPerFaceColorUsed = false

        // FALLBACK_COLOR: face 与 mesh 都没有定义颜色时的兜底。
        // 选纯白是中性、最少人为修饰；如需更醒目可改为浅灰，但不要用 HSL
        // ——HSL 黄金角分配会让无色 STP 看起来"花"，与还原原色目标相悖。
        const FALLBACK_COLOR = [1, 1, 1]

        const hasBrepFaces = !!(mesh.brep_faces && mesh.brep_faces.length > 0)

        if (hasBrepFaces) {
          for (let fi = 0; fi < mesh.brep_faces.length; fi++) {
            const face = mesh.brep_faces[fi]
            // 取色: face.color (per-face, STP 原色) → mesh.color → fallback
            let faceColor
            if (face.color && Array.isArray(face.color) && face.color.length >= 3) {
              faceColor = [face.color[0], face.color[1], face.color[2]]
              occtPerFaceColorUsed = true
            } else if (mesh.color && Array.isArray(mesh.color) && mesh.color.length >= 3) {
              faceColor = [mesh.color[0], mesh.color[1], mesh.color[2]]
            } else {
              faceColor = FALLBACK_COLOR
            }
            // 用即将烘焙的 globalId 作 key（face.globalId 此时尚未写入）
            stpFaceColorMap.set(faceIdOffset + fi, {
              r: faceColor[0],
              g: faceColor[1],
              b: faceColor[2],
            })

            const triCount = indices ? Math.max(0, Math.min(face.last, (indices.length / 3) - 1) - face.first + 1) : 0
            for (let t = 0; t < triCount; t++) {
              const triIdx = face.first + t
              const i0 = indices[triIdx * 3], i1 = indices[triIdx * 3 + 1], i2 = indices[triIdx * 3 + 2]
              for (const iv of [i0, i1, i2]) {
                newPositions.push(positions[iv * 3], positions[iv * 3 + 1], positions[iv * 3 + 2])
                if (normals) {
                  newNormals.push(normals[iv * 3], normals[iv * 3 + 1], normals[iv * 3 + 2])
                }
                newColors.push(faceColor[0], faceColor[1], faceColor[2])
              }
              newIndices.push(newVertIndex, newVertIndex + 1, newVertIndex + 2)
              newVertIndex += 3
            }
            // 重写 first/last 指向新索引空间（顺序按面写入，仍是连续段）
            face.first = newVertIndex / 3 - triCount
            face.last = face.first + triCount - 1
          }
        } else {
          // 无 brep_faces（罕见）: 沿用旧行为，整 mesh 同一颜色
          let meshColor
          if (mesh.color) {
            meshColor = [mesh.color[0], mesh.color[1], mesh.color[2]]
          } else {
            meshColor = FALLBACK_COLOR
          }
          const positionCount = positions.length / 3
          for (let i = 0; i < positionCount; i++) {
            newColors.push(meshColor[0], meshColor[1], meshColor[2])
          }
          for (let i = 0; i < positions.length; i++) newPositions.push(positions[i])
          if (normals) {
            for (let i = 0; i < normals.length; i++) newNormals.push(normals[i])
          }
          if (indices) {
            for (let i = 0; i < indices.length; i++) newIndices.push(indices[i])
          } else {
            for (let i = 0; i < positionCount; i++) newIndices.push(i)
          }
        }

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(newPositions), 3))
        if (newNormals.length > 0) {
          geometry.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(newNormals), 3))
        } else if (mesh.attributes.normal) {
          geometry.setAttribute('normal', new THREE.Float32BufferAttribute(mesh.attributes.normal.array, 3))
        }
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(newColors), 3))
        if (newIndices.length > 0) {
          geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(newIndices), 1))
        }
        // 服务器端 OCP 三角化只输出位置与索引，法线在这里补算（需在 setIndex 之后）
        if (!geometry.attributes.normal && geometry.attributes.position) {
          geometry.computeVertexNormals()
        }

        // ── 创建 Mesh ──
        // polygonOffset 将表面在深度缓冲中后推，让边缘线完整渲染在上层
        const material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          vertexColors: true,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: 1,
          metalness: 0.3,
          roughness: 0.4
        })
        material.polygonOffsetUnit = 1

        const threeMesh = new THREE.Mesh(geometry, material)
        threeMesh.userData.meshIndex = meshIndex
        // 计算几何中心
        let cx = 0, cy = 0, cz = 0
        if (mesh.attributes.position) {
          const posArr = mesh.attributes.position.array
          const vertCount = posArr.length / 3
          if (vertCount > 0) {
            let minX = Infinity, minY = Infinity, minZ = Infinity
            let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
            for (let i = 0; i < posArr.length; i += 3) {
              const x = posArr[i], y = posArr[i + 1], z = posArr[i + 2]
              if (x < minX) minX = x; if (x > maxX) maxX = x
              if (y < minY) minY = y; if (y > maxY) maxY = y
              if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
            }
            cx = (minX + maxX) / 2; cy = (minY + maxY) / 2; cz = (minZ + maxZ) / 2
          }
        }
        // bodyId 三级优先：treeNode 映射 > 同心 hash（合并 occt 索引未对齐的情况）> meshIndex 兜底
        let bodyId = occtMeshIndexToBodyId.get(meshIndex)
        if (!bodyId) {
          const hashKey = centerHash(cx, cy, cz)
          if (geometryCenterToBodyId.has(hashKey)) {
            bodyId = geometryCenterToBodyId.get(hashKey)
          } else {
            bodyId = 'geomhash_' + hashKey
            geometryCenterToBodyId.set(hashKey, bodyId)
          }
        }
        threeMesh.userData.bodyId = bodyId
        const nodeLabel = occtMeshIndexToNodeLabel.get(meshIndex)
        if (nodeLabel) {
          threeMesh.userData.bodyLabel = nodeLabel
          threeMesh.userData.productName = nodeLabel
          if (!threeMesh.name) threeMesh.name = nodeLabel
        }
        group.add(threeMesh)

        // ── 保存 brep_faces 信息 ──
        if (mesh.brep_faces && mesh.brep_faces.length > 0) {
          // Burn 0-based globalId into each face BEFORE downstream consumers
          // (stpFaceColorMap / highlightFace / applyHighlights / click picks)
          // read it — guarantees a single source of truth across the app.
          for (let i = 0; i < mesh.brep_faces.length; i++) {
            mesh.brep_faces[i].globalId = faceIdOffset + i
          }
          meshBrepMap.set(threeMesh, {
            faces: mesh.brep_faces,
            geometry,
            // baseColors 是 newColors 的快照（已按 face 顶点分裂），
            // restoreImportedModelColors 写回 color attribute 即可恢复 STP 原色
            baseColors: new Float32Array(newColors),
            // globalFaceId → STP 原色 {r,g,b}，供"按面精确还原 STP 颜色"使用
            stpFaceColorMap,
            // true：OCCT 提供了面级 color，文本补色应跳过以免打乱
            occtPerFaceColorUsed,
          })
          faceIdOffset += mesh.brep_faces.length
        }

        // ── 边缘线（仅在同步模式下） ──
        if (showEdges && !asyncEdges) {
          const lineMat = new THREE.LineBasicMaterial({ color: 0x222222 })
          let edgeGeometry = null
          if (mesh.brep_faces && mesh.brep_faces.length > 0) {
            edgeGeometry = extractFeatureEdges(geometry, mesh.brep_faces)
          }
          if (!edgeGeometry) {
            edgeGeometry = new THREE.EdgesGeometry(geometry, 5)
          }
          const lineSegments = new THREE.LineSegments(edgeGeometry, lineMat)
          // 轮廓线挂在独立的 edgesGroup 下，只能靠 meshIndex 与本体对应
          lineSegments.userData.meshIndex = meshIndex
          edgesGroup.add(lineSegments)
        }

        meshIndex++
        processedCount++
      }

      // 判断是否完成
      if (meshIndex < totalMeshes) {
        // 还有剩余，继续分帧处理
        requestAnimationFrame(processBatch)
      } else {
        // 所有 mesh 处理完毕，执行收尾
        finishScene()
      }
    }

    /**
     * 场景收尾：居中、相机调整、添加边缘线等
     */
    function finishScene() {
      // Remount/dispose can win the race against this rAF chain. The local
      // `camera`/`controls` refs stay truthy (object identity), but the
      // composable may have torn them down — bail before mutating a dead scene.
      if (!scene || !camera || !controls || controls._aifixDisposed) {
        resolve({ meshBrepMap, meshes: result.meshes, treeData: [], currentModel: group })
        return
      }

      // 居中模型
      const box = new THREE.Box3().setFromObject(group)
      const center = box.getCenter(new THREE.Vector3())
      group.position.sub(center)

      // 调整相机
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      const distance = maxDim * 2
      camera.position.set(distance, distance, distance)
      controls.target.set(0, 0, 0)
      controls.update()

      // 添加到场景
      scene.add(group)

      // 生成树数据
      const treeData = buildTreeList(result.root ? (result.root.children || []) : [], 0, occtMeshIndexToBodyId)

      // 进度报告
      if (onProgress) onProgress({ phase: 'complete', current: totalMeshes, total: totalMeshes, message: '加载完成', percent: 100 })

      // 异步生成边缘线（显著提升首帧响应）
      if (showEdges && asyncEdges) {
        generateEdgesAsync(group, edgesGroup, totalMeshes, onProgress, meshBrepMap)
      }

      resolve({ meshBrepMap, meshes: result.meshes, treeData, currentModel: group })
    }

    // 启动分帧处理
    requestAnimationFrame(processBatch)
  })
}

/**
 * 从 brep_faces 数据提取真正的 CAD 特征边（面交界边 + 模型外边界边），
 * 过滤掉三角剖分产生的同一面内部边
 * @param {THREE.BufferGeometry} geometry - 三角形网格
 * @param {Array<{first: number, last: number}>} brepFaces - OCCT 面→三角面映射
 * @returns {THREE.BufferGeometry|null} 特征边几何体（每 2 个顶点一条线段），或 null
 */
function extractFeatureEdges(geometry, brepFaces) {
  if (!brepFaces || !Array.isArray(brepFaces) || brepFaces.length === 0) return null
  if (!geometry || !geometry.attributes || !geometry.attributes.position) return null

  const positions = geometry.attributes.position.array
  const indices = geometry.index ? geometry.index.array : null

  // 三角形总数
  const triCount = indices ? indices.length / 3 : positions.length / 9
  if (triCount === 0) return null

  // ── Step 1: 建三角形 → CAD 面 ID 映射 ──
  const triFaceId = new Int32Array(triCount).fill(-1)
  for (let fi = 0; fi < brepFaces.length; fi++) {
    const face = brepFaces[fi]
    if (typeof face.first !== 'number' || typeof face.last !== 'number') continue
    const last = Math.min(face.last, triCount - 1)
    for (let t = face.first; t <= last; t++) {
      triFaceId[t] = fi
    }
  }

  // ── Step 2: 建边表（key: 端点 3D 位置 round → 使用该边的三角面列表） ──
  // 顶点分裂后同一空间边在不同 face 中顶点索引不同，必须按 3D 位置合并，
  // 否则会把"面内部剖分边"误判为模型边界，画成密集线框。
  // 精度：1e-4 mm，对应 STEP 典型精度（1e-5~1e-3 mm）。
  // users 同时保留一对顶点索引用于最终输出位置。
  const PRECISION = 10000
  const edgeMap = new Map()

  function posKey(v) {
    return Math.round(positions[v * 3] * PRECISION) + ','
      + Math.round(positions[v * 3 + 1] * PRECISION) + ','
      + Math.round(positions[v * 3 + 2] * PRECISION)
  }

  function addEdge(v0, v1, triIdx) {
    const k0 = posKey(v0), k1 = posKey(v1)
    const key = k0 < k1 ? k0 + '|' + k1 : k1 + '|' + k0
    let users = edgeMap.get(key)
    if (!users) {
      users = []
      edgeMap.set(key, users)
    }
    // 取小端点在前: posKey 排序后的端点索引也要对应一致
    const a = k0 < k1 ? v0 : v1
    const b = k0 < k1 ? v1 : v0
    users.push({ triIdx, faceId: triFaceId[triIdx], a, b })
  }

  for (let t = 0; t < triCount; t++) {
    const a = indices ? indices[t * 3] : t * 3
    const b = indices ? indices[t * 3 + 1] : t * 3 + 1
    const c = indices ? indices[t * 3 + 2] : t * 3 + 2
    addEdge(a, b, t)
    addEdge(b, c, t)
    addEdge(a, c, t)
  }

  // ── Step 3: 筛选特征边 ──
  // 顶点分裂后：
  //   - users.length === 1  → 模型外边界边（只被 1 个三角面使用）→ 画
  //   - users.length > 1 且 faceIds.size === 1 → 同一 CAD 面内部剖分边 → 跳过
  //   - users.length > 1 且 faceIds.size > 1   → 面交界边 → 画
  const featureVertexIndices = []

  for (const [, users] of edgeMap) {
    if (users.length === 1) {
      featureVertexIndices.push(users[0].a, users[0].b)
      continue
    }
    const faceIds = new Set(users.map(u => u.faceId))
    if (faceIds.size > 1) {
      featureVertexIndices.push(users[0].a, users[0].b)
    }
  }

  if (featureVertexIndices.length === 0) return null

  // ── Step 4: 构建 BufferGeometry ──
  const edgePositions = new Float32Array(featureVertexIndices.length * 3)
  for (let i = 0; i < featureVertexIndices.length; i++) {
    const vi = featureVertexIndices[i]
    edgePositions[i * 3] = positions[vi * 3]
    edgePositions[i * 3 + 1] = positions[vi * 3 + 1]
    edgePositions[i * 3 + 2] = positions[vi * 3 + 2]
  }

  const edgeGeo = new THREE.BufferGeometry()
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3))
  return edgeGeo
}

/**
 * 异步生成边缘线（分帧处理，不阻塞主线程）
 * @param {THREE.Group} group - 模型组
 * @param {THREE.Group} edgesGroup - 边缘线组
 * @param {number} totalMeshes - 总 mesh 数量
 * @param {Function} onProgress - 进度回调
 */
function generateEdgesAsync(group, edgesGroup, totalMeshes, onProgress, meshBrepMap) {
  if (onProgress) onProgress({ phase: 'edges', current: 0, total: totalMeshes, message: '生成边缘线...', percent: 95 })

  const meshes = group.children.filter(child => child.isMesh)
  let index = 0
  const batchSize = 5 // 每批处理 5 个 mesh 的边缘线

  function processEdgesBatch() {
    let processed = 0

    while (processed < batchSize && index < meshes.length) {
      const mesh = meshes[index]
      const lineMat = new THREE.LineBasicMaterial({ color: 0x222222 })
      const brepInfo = meshBrepMap ? meshBrepMap.get(mesh) : null
      let edgeGeometry = null
      if (brepInfo && brepInfo.faces && brepInfo.faces.length > 0) {
        edgeGeometry = extractFeatureEdges(mesh.geometry, brepInfo.faces)
      }
      if (!edgeGeometry) {
        edgeGeometry = new THREE.EdgesGeometry(mesh.geometry, 5)
      }
      const lineSegments = new THREE.LineSegments(edgeGeometry, lineMat)
      // 与所属 mesh 共用 meshIndex，供 setMeshVisible 联动隐藏
      lineSegments.userData.meshIndex = mesh.userData.meshIndex
      // 边线是分帧生成的：生成这一刻本体可能已被隐藏，跟随当时状态，
      // 否则会出现「体隐藏后轮廓线又冒出来」
      if (mesh.visible === false || mesh.userData.bodyHidden === true) {
        lineSegments.visible = false
      }
      edgesGroup.add(lineSegments)

      if (onProgress) {
        onProgress({
          phase: 'edges',
          current: index + 1,
          total: meshes.length,
          message: `生成边缘线 ${index + 1}/${meshes.length}`,
          percent: 95 + Math.round((index + 1) / meshes.length * 5)
        })
      }

      index++
      processed++
    }

    if (index < meshes.length) {
      requestAnimationFrame(processEdgesBatch)
    } else {
      edgesGroup.visible = true
      if (onProgress) onProgress({ phase: 'edges', current: meshes.length, total: meshes.length, message: '边缘线生成完成', percent: 100 })
    }
  }

  // 延迟一点开始边缘线生成，让首帧渲染先完成
  setTimeout(() => requestAnimationFrame(processEdgesBatch), 50)
}

/**
 * 从解析结果构建模型树数据
 * @param {object[]} nodes
 * @param {number}   level
 * @returns {object[]}
 */
function buildTreeList(nodes, level = 0, occtMeshIndexToBodyId = null) {
  return (nodes || []).map((node, idx) => {
    let bodyId = null
    if (occtMeshIndexToBodyId && Array.isArray(node.meshes) && node.meshes.length > 0) {
      bodyId = occtMeshIndexToBodyId.get(node.meshes[0]) || null
    }
    const treeNode = {
      id: level + '_' + idx + '_' + Math.random().toString(36).substr(2, 5),
      bodyId,
      label: node.name || ('零件 ' + (idx + 1)),
      type: node.children && node.children.length > 0 ? 'assembly' : 'part',
      level,
      meshIndices: Array.isArray(node.meshes) ? [...node.meshes] : [],
      raw: node
    }
    if (node.children && node.children.length > 0) {
      treeNode.children = buildTreeList(node.children, level + 1, occtMeshIndexToBodyId)
    }
    return treeNode
  })
}
