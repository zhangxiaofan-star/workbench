// 从 AIfix_contouring_front 内联的两个小工具（避免搬运整份 utils）
export function blendVertexColor(baseColor, highlightColor, alpha = 0.6) {
  if (alpha < 0 || alpha > 1) throw new Error('alpha must be in [0, 1], got ' + alpha);
  return [
    baseColor[0] * (1 - alpha) + highlightColor[0] * alpha,
    baseColor[1] * (1 - alpha) + highlightColor[1] * alpha,
    baseColor[2] * (1 - alpha) + highlightColor[2] * alpha,
  ];
}

export function matchShellsToMeshesByFaceCount(shells, meshes) {
  const shellList = Array.isArray(shells) ? shells : [];
  const meshList = Array.isArray(meshes) ? meshes : [];
  const meshBuckets = new Map();
  meshList.forEach((m, meshIndex) => {
    const n = Number(m && m.faceCount);
    if (!Number.isFinite(n) || n <= 0) return;
    if (!meshBuckets.has(n)) meshBuckets.set(n, []);
    meshBuckets.get(n).push(meshIndex);
  });
  const cursor = new Map();
  const matches = [];
  shellList.forEach((shell, shellIndex) => {
    const n = Number(shell && shell.face_count);
    if (!Number.isFinite(n) || n <= 0) return;
    const bucket = meshBuckets.get(n) || [];
    const i = cursor.get(n) || 0;
    if (i >= bucket.length) return;
    matches.push({ shellIndex, meshIndex: bucket[i], face_count: n });
    cursor.set(n, i + 1);
  });
  return matches;
}
