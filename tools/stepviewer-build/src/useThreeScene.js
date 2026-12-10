import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// 工序着色使用 utils 中的混合公式（与单元测试共享同一实现）；
// 本文件内已有同名的整面覆盖函数 paintBrepFaceVertexColor，故此处别名导入避免遮蔽。
import { blendVertexColor, matchShellsToMeshesByFaceCount } from './utils.js'

export function useThreeScene() {
  let scene = null
  let camera = null
  let renderer = null
  let controls = null
  let animationFrameId = null
  let raycaster = null
  let mouse = null
  let axesHelper = null
  let currentModel = null
  let selectedFaceMesh = null
  let meshBrepMap = new Map()
  let ruleHighlightMeshes = []
  let pointMarkersGroup = null

  // 面高亮管理
  let highlightedFaceMeshes = [] // 当前高亮面的几何体列表

  // === Camera rig ==========================================================
  // Single source of truth for camera placement:
  //   orient     — quaternion mapping (0,0,1) to the camera's forward axis
  //   radius     — orbit radius around the current pivot
  //   zoomRadius — orbit radius as if pivot were the model center; zoom %
  //                and standard views use this so re-anchoring onto a click
  //                point does not jump the readout or pull Top/Front closer
  //   pivot      — orbit center: the last left-press hit, else model center
  //   modelCenter— bbox center; axes and 复位/标准视图 always use this
  //   panPx      — right-drag translation accumulated in screen px
  //   panVec     — panPx expressed in world space, recomputed every frame
  //
  // Rotation is a quaternion (no fixed up → no gimbal lock at any axis).
  // OrbitControls is used only for its pointer-event plumbing; the math is
  // ours. Pan is applied as an offset on top of the pure orbit pose, then
  // stripped before per-frame math and reapplied after, so a left-drag can
  // orbit around an off-center click while the model stays put on screen.
  const orient = new THREE.Quaternion()
  let radius = 200
  let zoomRadius = 200
  const pivot = new THREE.Vector3()
  const modelCenter = new THREE.Vector3()
  const panPx = { x: 0, y: 0 }
  const panVec = new THREE.Vector3()
  const _rigRight = new THREE.Vector3()
  const _rigUp = new THREE.Vector3()
  const _rigTmp = new THREE.Vector3()
  const _rigEyeLocal = new THREE.Vector3(0, 0, 1)
  const _rigEyeWorld = new THREE.Vector3()
  const _anchorEye = new THREE.Vector3()
  const _anchorDelta = new THREE.Vector3()
  const _anchorPan = new THREE.Vector3()
  const _zoomPlane = new THREE.Plane()
  const _zoomHit = new THREE.Vector3()
  const ISO_DIR = new THREE.Vector3(1, 1, 1).normalize()

  // Click-vs-drag arbitration: a pointerdown+up pair only selects when the
  // cursor stayed within the threshold — anything beyond it is a rotate/pan
  // gesture and must not also select.
  const CLICK_MOVE_THRESHOLD_PX = 4
  let gesture = null          // { pointerId, button, startX, startY, lastX, lastY, moved }
  let onPick = null           // set via setPickHandler; runs on a qualifying left click
  let onCameraChange = null   // set via setCameraChangeHandler; feeds the zoom readout
  let lastReportedRadius = 0

  const RULE_HIGHLIGHT_COLOR = new THREE.Color(0xff1010)

  function configureOrbitControls(targetCamera, domElement) {
    // Z-up MUST be set before construction: OrbitControls caches the
    // world-up→Y quaternion in its constructor, so mutating camera.up
    // afterwards desyncs the orbit axis from the camera. Nothing else in this
    // file may write camera.up.
    targetCamera.up.set(0, 0, 1)

    const orbit = new OrbitControls(targetCamera, domElement)
    orbit.mouseButtons = {
      // Every button is ours — see installQuaternionRotation (left rotate),
      // the gesture layer (right pan), and the wheel handler (zoom).
      LEFT: null,
      MIDDLE: null,
      RIGHT: null
    }
    // All three of OrbitControls' built-in paths are off: rotation goes
    // through our quaternion step, zoom through our wheel handler, pan
    // through the rig's pan offset.
    orbit.enableRotate = false
    orbit.enableZoom = false
    orbit.enablePan = false
    orbit.zoomToCursor = false
    orbit.enableDamping = false
    orbit.rotateSpeed = 0
    orbit.zoomSpeed = 0
    orbit.target.copy(pivot)
    patchControlsUpdate(orbit)
    installQuaternionRotation(orbit, targetCamera, domElement)
    return orbit
  }

  // OrbitControls drives update() from its own handlers — _handleMouseMoveRotate,
  // _handleMouseWheel, the key/touch pan paths all end with `this.update()`. So
  // the strip/re-apply of the pan offset has to live INSIDE update(); doing it
  // only in the render loop lets those inner calls read `position - target`
  // with the pan baked in and fold it into the orbit radius (measured: a
  // panned left-drag shrank the radius ~6% per gesture).
  //
  // This is not the earlier failed patch. That one tried to hide a `target`
  // mutation from the library's own math, which update() undoes by design when
  // it re-aims the camera at target. This one restores the library's invariant
  // — camera.position is the pure orbit pose and target sits on the view axis —
  // for the whole duration of the real update, then re-applies our offset.
  // Outside update(), camera.position always includes panVec, so render,
  // raycast and every consumer see the panned camera.
  // OrbitControls drives update() from its own handlers — _handleMouseMoveRotate,
  // _handleMouseWheel, the key/touch pan paths all end with `this.update()`.
  // So the strip/re-apply of the pan offset has to live INSIDE update(); doing
  // it only in the render loop lets those inner calls read `position - target`
  // with the pan baked in and fold it into the orbit radius (measured: a
  // panned left-drag shrank the radius ~6% per gesture).
  //
  // This is not the earlier failed patch. That one tried to hide a `target`
  // mutation from the library's own math, which update() undoes by design when
  // it re-aims the camera at target. This one restores the library's invariant
  // — camera.position is the pure orbit pose and target sits on the view axis —
  // for the whole duration of the real update, then re-applies our offset.
  // Outside update(), camera.position always includes panVec, so render,
  // raycast and every consumer see the panned camera.

  // === Quaternion rotation (replaces OrbitControls' spherical rotation) =====
  //
  // The goal: left-drag gives the user full 360° rotation around the point
  // under the cursor (or the previous pivot on a miss) with no gimbal lock
  // at any axis. OrbitControls' spherical math
  // (theta/phi + makeSafe) physically cannot do this with a fixed up vector —
  // it clamps polar angle to [0, π] and "roll" is undefined at the poles.
  //
  // We use OrbitControls ONLY for its pointer-event plumbing; rotation math
  // lives here. The camera's orientation is a single quaternion `orient`,
  // deltas come straight from pointer movement pixels, and the camera
  // position is `pivot + orient * (0,0,radius) + panVec`. No `up` constraint
  // → no singularity at any axis, no roll drift, free 360° in every
  // direction.
  // Trackball uses the camera's local up/right axes (derived from `orient`
  // each frame) — NOT world-space axes. That's what lets horizontal drag
  // move every world axis on screen, including the +Z arrow that's pinned
  // to the lower-left in iso. World-space axes would lock any axis that
  // happens to coincide with the rotation axis.
  const _axisLocalRight = new THREE.Vector3()
  const _axisLocalUp = new THREE.Vector3()
  const _stepQuat = new THREE.Quaternion()
  let rotateDx = 0
  let rotateDy = 0
  let pendingZoomFactor = 1
  const ROTATE_SPEED = 0.0012 * Math.PI   // ~one radian per 500px

  // === Diagnostic snapshot ===================================================
  // Used to prove SO(3) coverage is intact: orient is an unconstrained
  // accumulator, eulerYXZ comes from setFromQuaternion (no clamp), and
  // eyeDir is the camera's look-from direction in world space. If any of
  // these snap or stick at a boundary, the user has hit a clamp we didn't
  // intend.
  const _debugEuler = new THREE.Euler()
  const _debugEye = new THREE.Vector3()
  let _debugLogging = false
  let _debugLogLastTime = 0
  function _debugSnapshot() {
    _debugEuler.setFromQuaternion(orient, 'YXZ')
    _debugEye.set(0, 0, 1).applyQuaternion(orient)
    return {
      orient: [orient.x, orient.y, orient.z, orient.w],
      eulerYXZ_deg: [
        _debugEuler.x * 180 / Math.PI,
        _debugEuler.y * 180 / Math.PI,
        _debugEuler.z * 180 / Math.PI
      ],
      eyeDir: [_debugEye.x, _debugEye.y, _debugEye.z],
      radius,
      rotateDx,
      rotateDy
    }
  }

  function installQuaternionRotation(orbit, targetCamera, domElement) {
    const down = (event) => {
      const button = ((event.buttons || 0) & 2) ? 2 : event.button
      if (button !== 0) return
      if (event.button === 0) event.preventDefault()
      domElement.setPointerCapture?.(event.pointerId)
    }
    const move = (event) => {
      if (!((event.buttons || 0) & 1)) return
      rotateDx += event.movementX ?? 0
      rotateDy += event.movementY ?? 0
    }
    const up = (event) => {
      domElement.releasePointerCapture?.(event.pointerId)
    }
    const wheel = (event) => {
      event.preventDefault()
      // Zoom around the cursor: pin the 3D point under the mouse, then
      // scale radius. Same idea as FreeCAD — the region under the pointer
      // grows/shrinks in place instead of the whole view scaling about
      // the model center. Empty space falls back to the pivot plane.
      const point = pickWorldPointAtEvent(event, true)
      if (point) reanchorOrbitToWorldPoint(point)
      const factor = event.deltaY > 0 ? 1.1 : 1 / 1.1
      pendingZoomFactor *= factor
    }
    domElement.addEventListener('pointerdown', down)
    domElement.addEventListener('pointermove', move)
    domElement.addEventListener('pointerup', up)
    domElement.addEventListener('pointercancel', up)
    domElement.addEventListener('wheel', wheel, { passive: false })

    // Seed orient from the camera's current pose so we don't snap to ISO on
    // hot-reload.
    {
      const dir = new THREE.Vector3().subVectors(targetCamera.position, pivot).normalize()
      if (dir.lengthSq() > 1e-6) orient.setFromUnitVectors(_rigEyeLocal, dir)
    }

    orbit.quaternionRotateRig = {
      setOrientFromEyeDir(eyeDir) {
        orient.setFromUnitVectors(_rigEyeLocal, eyeDir.clone().normalize())
      },
      getEyeDir() {
        return new THREE.Vector3(0, 0, 1).applyQuaternion(orient)
      }
    }
  }

  function orbitStep() {
    if (!rotateDx && !rotateDy) return
    // Trackball convention: cursor direction matches model rotation on
    // screen. Both axes negated so dragging right pulls the model right
    // (instead of pushing it left). The horizontal axis is the camera's
    // LOCAL up — not world Z — so a horizontal drag actually moves
    // every world axis on screen, including the +Z arrow at lower-left.
    // Reading from `orient` directly (not `camera.matrixWorld`) avoids the
    // one-frame lag that would otherwise collapse vertical drags back
    // toward the world-Y component.
    _axisLocalUp.set(0, 1, 0).applyQuaternion(orient).normalize()
    _stepQuat.setFromAxisAngle(_axisLocalUp, -rotateDx * ROTATE_SPEED)
    orient.premultiply(_stepQuat)
    _axisLocalRight.set(1, 0, 0).applyQuaternion(orient).normalize()
    _stepQuat.setFromAxisAngle(_axisLocalRight, -rotateDy * ROTATE_SPEED)
    orient.premultiply(_stepQuat)
    rotateDx = 0
    rotateDy = 0
  }

  function orbitWheelStep() {
    if (pendingZoomFactor === 1) return
    // Radius scale only. Cursor pinning happens in the wheel handler via
    // reanchorOrbitToWorldPoint, so this step zooms about the mouse point.
    scaleOrbitRadii(pendingZoomFactor)
    pendingZoomFactor = 1
  }

  // Keep orbit radius and the zoom-readout radius in lockstep for wheel /
  // zoom buttons. Re-anchoring onto a click point changes `radius` only.
  function scaleOrbitRadii(factor) {
    radius = Math.max(radius * factor, 1e-3)
    zoomRadius = Math.max(zoomRadius * factor, 1e-3)
  }

  function syncAxesToModelCenter() {
    if (axesHelper) axesHelper.position.copy(modelCenter)
  }

  function resetPan() {
    panPx.x = 0
    panPx.y = 0
    panVec.set(0, 0, 0)
  }

  // World offset of the current screen-space pan, expressed in the camera's
  // own right/up basis so the model keeps its screen position while the view
  // rotates. Scaled so 1px of drag == 1px of model travel at pivot depth.
  function recomputePanVec() {
    if (!panPx.x && !panPx.y) {
      panVec.set(0, 0, 0)
      return
    }
    const height = renderer?.domElement?.clientHeight || 1
    // Use the pure orbit radius, not the panned camera distance. After a pan
    // the camera sits a hair farther from the target, which makes
    // worldPerPx larger, which makes the next frame's panVec slightly bigger,
    // which… drift. The pure radius is stable across the whole gesture.
    const worldPerPx = 2 * radius * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) / height
    // matrixWorld, not matrix: controls.update() only writes position/quaternion,
    // so the basis must be composed first or the pan lags rotation by a frame.
    _rigRight.setFromMatrixColumn(camera.matrixWorld, 0)
    _rigUp.setFromMatrixColumn(camera.matrixWorld, 1)
    panVec.copy(_rigRight).multiplyScalar(-panPx.x * worldPerPx)
      .addScaledVector(_rigUp, panPx.y * worldPerPx)
  }

  // OrbitControls' update() is a no-op for us (all three enables are off). The
  // patched update applies our rotation/zoom math, handles the pan offset, and
  // composes matrixWorld twice — once for the pure pose (to read basis) and
  // once for the panned pose (for render + raycast).
  function patchControlsUpdate(orbit) {
    orbit.update = function pannedUpdate() {
      // buildThreeScene finishes on rAF; dispose() can null `camera` before
      // that frame runs. Skip rather than read `.quaternion` off null.
      if (!camera || orbit._aifixDisposed) return false
      orbitStep()
      orbitWheelStep()
      _rigEyeWorld.copy(_rigEyeLocal).applyQuaternion(orient).multiplyScalar(radius)
      // Pure orbit pose: orientation first (so the basis used to read
      // matrixWorld is correct), then strip the pan for the math step.
      camera.quaternion.copy(orient)
      camera.position.copy(pivot).add(_rigEyeWorld).sub(panVec)
      camera.updateMatrixWorld()
      recomputePanVec()
      camera.position.copy(pivot).add(_rigEyeWorld).add(panVec)
      camera.updateMatrixWorld()
      reportCameraChange()
      return true
    }
  }

  // Zoom metric: distance as if the camera still orbited the model center.
  // Independent of the current click-point pivot so the % readout and
  // standard views stay stable across re-anchors.
  function getOrbitRadius() {
    return zoomRadius
  }

  function getOrbitDirection() {
    return new THREE.Vector3(0, 0, 1).applyQuaternion(orient)
  }

  function setOrientFromEyeDir(eyeDir) {
    if (!controls?.quaternionRotateRig) return
    controls.quaternionRotateRig.setOrientFromEyeDir(eyeDir)
  }

  function reportCameraChange() {
    if (typeof onCameraChange !== 'function') return
    const radius = getOrbitRadius()
    // 0.5% dead band keeps a reactive field from being written every frame.
    if (lastReportedRadius && Math.abs(radius - lastReportedRadius) / lastReportedRadius < 0.005) return
    lastReportedRadius = radius
    onCameraChange(radius, false)
  }

  function paintBrepFaceVertexColor(meshBrepMap, mesh, face, color) {
    const brepInfo = meshBrepMap.get(mesh)
    const colorAttribute = brepInfo?.geometry?.attributes?.color
    if (!colorAttribute || !face) {
      return false
    }

    const colors = colorAttribute.array
    const indices = brepInfo.geometry.index ? brepInfo.geometry.index.array : null

    let painted = false
    for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
      let a, b, c
      if (indices) {
        a = indices[triIdx * 3]
        b = indices[triIdx * 3 + 1]
        c = indices[triIdx * 3 + 2]
      } else {
        a = triIdx * 3
        b = triIdx * 3 + 1
        c = triIdx * 3 + 2
      }

      colors[a * 3] = color.r;     colors[a * 3 + 1] = color.g;     colors[a * 3 + 2] = color.b
      colors[b * 3] = color.r;     colors[b * 3 + 1] = color.g;     colors[b * 3 + 2] = color.b
      colors[c * 3] = color.r;     colors[c * 3 + 1] = color.g;     colors[c * 3 + 2] = color.b
      painted = true
    }

    return painted
  }

  function init(container) {
    const width = container.clientWidth || container.offsetWidth || 1
    const height = container.clientHeight || container.offsetHeight || 1

    scene = new THREE.Scene()
    scene.background = null

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000)
    camera.position.set(100, 100, 100)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    controls = configureOrbitControls(camera, renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x555555, 0.5)
    scene.add(hemiLight)

    const light1 = new THREE.DirectionalLight(0xffffff, 0.4)
    light1.position.set(100, 100, 100)
    scene.add(light1)

    const light2 = new THREE.DirectionalLight(0xffffff, 0.4)
    light2.position.set(-100, 100, -100)
    scene.add(light2)

    const light3 = new THREE.DirectionalLight(0xffffff, 0.3)
    light3.position.set(0, -100, 0)
    scene.add(light3)

    axesHelper = new THREE.AxesHelper(80)
    axesHelper.visible = true
    scene.add(axesHelper)

    raycaster = new THREE.Raycaster()
    mouse = new THREE.Vector2()

    // One gesture layer for the whole viewport: rotation/zoom are ours
    // (left drag around the press hit / wheel), as are right-drag pan and
    // click-vs-drag arbitration. Selection runs on pointerup only when the
    // gesture never crossed the move threshold, so a rotate never also selects.
    const dom = renderer.domElement
    dom.addEventListener('pointerdown', onCanvasPointerDown)
    dom.addEventListener('pointermove', onCanvasPointerMove)
    dom.addEventListener('pointerup', onCanvasPointerUp)
    dom.addEventListener('pointercancel', onCanvasPointerCancel)
    dom.addEventListener('lostpointercapture', onCanvasPointerCancel)

    return { scene, camera, renderer, controls }
  }

  function animate() {
    animationFrameId = requestAnimationFrame(animate)
    if (!controls || !renderer || !scene || !camera) return
    controls.update()      // patched: applies orient + radius + pan offset
    renderer.render(scene, camera)
    // Per-frame orient/eye/radius dump: auto-on while a drag is producing
    // deltas, otherwise off. Use window.__threeDebug__.setLogging(true) to
    // force logs even when idle.
    const dragActive = rotateDx !== 0 || rotateDy !== 0
    if ((dragActive || _debugLogging) && performance.now() - _debugLogLastTime > 100) {
      _debugLogLastTime = performance.now()
      console.log('[3D debug]', _debugSnapshot())
    }
  }

  function stopAnimate() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }
  }

  function onWindowResize(container) {
    if (!container || !camera || !renderer) return
    const width = container.clientWidth || container.offsetWidth || 1
    const height = container.clientHeight || container.offsetHeight || 1
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
    if (controls && typeof controls.handleResize === 'function') {
      controls.handleResize()
    }
  }

  function clearSelection() {
    if (selectedFaceMesh) {
      scene.remove(selectedFaceMesh)
      selectedFaceMesh.geometry.dispose()
      selectedFaceMesh.material.dispose()
      selectedFaceMesh = null
    }
  }

  function clear3DModel() {
    clearSelection()
    clearBodySelection()
    clearRuleHighlightMeshes()
    meshBrepMap.clear()
    // Defensive sweep mirrors useOcctLoader.clearMeshData — concurrent
    // onTaskComplete / replaceWorkpieceWithPlanningModel calls can leave
    // stale Groups even when our own currentModel pointer is already null.
    // Removing any top-level Group we don't own converges to a single clean
    // state for the next loadStepFile.
    if (scene) {
      const stale = scene.children.filter((c) => c.isGroup)
      stale.forEach((g) => {
        scene.remove(g)
        g.traverse((obj) => {
          if (obj.isMesh || obj.isLineSegments || obj.isLine) {
            obj.geometry && obj.geometry.dispose()
            obj.material && obj.material.dispose()
          }
        })
      })
    }
    if (currentModel) {
      currentModel = null
    }
  }

  function setMeshBrepMap(map) {
    meshBrepMap = map
  }

  function setCurrentModel(model) {
    currentModel = model
    // Re-anchor orbit target every time a different model becomes current so
    // rotation and pan stay centered on what the user is actually looking at.
    if (model) setOrbitTargetToModelCenter()
  }

  // Recenter the orbit pivot on the loaded model's geometric center. Without
  // this the camera orbits around the world origin, which makes off-axis
  // assemblies swing in a wide arc. Called by setCurrentModel and exposed so
  // callers (e.g. StepViewer's loadStepFile path) can re-anchor after async
  // geometry changes.
  function setOrbitTargetToModelCenter() {
    if (!currentModel || !controls || !camera) return
    currentModel.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(currentModel)
    if (box.isEmpty()) return
    box.getCenter(modelCenter)
    pivot.copy(modelCenter)
    controls.target.copy(pivot)
    resetPan()
    zoomRadius = radius
    // Axes stay on the model origin, not on a later click-point pivot.
    syncAxesToModelCenter()
    // Preserve current orient; just snap the rig to the new pivot.
    controls.update()
    if (typeof onCameraChange === 'function') {
      lastReportedRadius = zoomRadius
      onCameraChange(zoomRadius, true)
    }
  }

  function localPoint(event) {
    const rect = renderer.domElement.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  // Some drivers / trackpads report event.button === 0 for a right press and
  // only set the right bit in event.buttons — trust the bitmask when it says 2.
  function effectiveButton(event) {
    if ((event.buttons || 0) & 2) return 2
    return event.button
  }

  function onCanvasPointerDown(event) {
    if (!renderer) return
    // Keep a left/right drag from selecting surrounding DOM text. The
    // quaternion-rotation install also calls preventDefault on left-button,
    // so this is belt-and-braces — harmless when both run.
    if (event.button === 0 || effectiveButton(event) === 2) event.preventDefault()
    const p = localPoint(event)
    gesture = {
      pointerId: event.pointerId,
      button: effectiveButton(event),
      startX: p.x,
      startY: p.y,
      lastX: p.x,
      lastY: p.y,
      moved: false
    }
    // Left press on the model: orbit around that world point for this
    // gesture (and until the next hit / 复位). A miss keeps the last pivot.
    if (gesture.button === 0) tryReanchorOrbitToPointer(event)
  }

  // Mesh under the pointer, or — when planeFallback is on — the point on
  // the view-facing plane through the current pivot (empty-space zoom).
  function pickWorldPointAtEvent(event, planeFallback) {
    if (!camera || !raycaster) return null
    const ndc = screenToNdc(event)
    if (!ndc) return null
    if (currentModel) {
      raycaster.setFromCamera(ndc, camera)
      const roots = currentModel.children.length ? currentModel.children : [currentModel]
      const hits = raycaster.intersectObjects(roots, true)
      for (let i = 0; i < hits.length; i++) {
        const hit = hits[i]
        if (hit && hit.object && hit.object.isMesh && isVisibleInScene(hit.object) && hit.point) return hit.point
      }
    }
    if (!planeFallback) return null
    _anchorEye.copy(_rigEyeLocal).applyQuaternion(orient).normalize()
    _zoomPlane.setFromNormalAndCoplanarPoint(_anchorEye, pivot)
    raycaster.setFromCamera(ndc, camera)
    if (!raycaster.ray.intersectPlane(_zoomPlane, _zoomHit)) return null
    return _zoomHit
  }

  function tryReanchorOrbitToPointer(event) {
    const point = pickWorldPointAtEvent(event, false)
    if (point) reanchorOrbitToWorldPoint(point)
  }

  // Move the orbit pivot to `worldPoint` without changing the camera's world
  // pose: split (camera - point) into view-axis radius + screen-space pan.
  // Axes stay at modelCenter. zoomRadius is left alone so the % readout
  // does not jump.
  function reanchorOrbitToWorldPoint(worldPoint) {
    if (!camera || !renderer || !controls) return false
    _anchorEye.copy(_rigEyeLocal).applyQuaternion(orient).normalize()
    recomputePanVec()
    _anchorDelta.copy(pivot).addScaledVector(_anchorEye, radius).add(panVec).sub(worldPoint)
    const rPrime = _anchorDelta.dot(_anchorEye)
    if (!(rPrime > 1e-3)) return false
    _anchorPan.copy(_anchorDelta).addScaledVector(_anchorEye, -rPrime)

    _rigRight.set(1, 0, 0).applyQuaternion(orient).normalize()
    _rigUp.set(0, 1, 0).applyQuaternion(orient).normalize()
    const height = renderer.domElement.clientHeight || 1
    const worldPerPx = 2 * rPrime * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) / height
    if (!(worldPerPx > 1e-12)) return false

    pivot.copy(worldPoint)
    radius = rPrime
    panPx.x = -_anchorPan.dot(_rigRight) / worldPerPx
    panPx.y = _anchorPan.dot(_rigUp) / worldPerPx
    controls.target.copy(pivot)

    camera.quaternion.copy(orient)
    camera.updateMatrixWorld()
    recomputePanVec()
    camera.position.copy(pivot).addScaledVector(_anchorEye, radius).add(panVec)
    camera.updateMatrixWorld()
    return true
  }

  function onCanvasPointerMove(event) {
    if (!gesture || event.pointerId !== gesture.pointerId) return
    const p = localPoint(event)
    if (!gesture.moved) {
      const dx = p.x - gesture.startX
      const dy = p.y - gesture.startY
      if (Math.sqrt(dx * dx + dy * dy) >= CLICK_MOVE_THRESHOLD_PX) gesture.moved = true
    }
    if (gesture.button === 2) {
      // Screen px accumulate directly; updateCameraRig converts to world.
      panPx.x += p.x - gesture.lastX
      panPx.y += p.y - gesture.lastY
    }
    gesture.lastX = p.x
    gesture.lastY = p.y
  }

  function onCanvasPointerUp(event) {
    if (!gesture || event.pointerId !== gesture.pointerId) return
    const isClick = !gesture.moved && gesture.button === 0
    // Clear before dispatching so a handler that throws can't leave the
    // gesture armed for the next pointerup.
    gesture = null
    if (isClick && typeof onPick === 'function') onPick(event)
  }

  function onCanvasPointerCancel() {
    gesture = null
  }

  // Container-local pointer position → normalized device coords, written into
  // the shared `mouse` vector. Single NDC implementation for every raycast so
  // container borders/padding can't offset picking.
  function screenToNdc(event) {
    if (!renderer || !mouse) return mouse
    const rect = renderer.domElement.getBoundingClientRect()
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    return mouse
  }

  // 这个命中点真的画出来了吗？
  //
  // three r181 的 Raycaster.intersect() 只测 object.layers，从不看
  // object.visible（见 node_modules/three/src/core/Raycaster.js 末尾的
  // intersect()：layers.test 过了就直接 object.raycast）。所以隐藏的体照样
  // 会返回交点，而且往往因为距离最近排在第一个 —— 视觉上藏起来了，点上去
  // 还是它，这就是「体隐藏后仍能被选中」的根因。
  //
  // 沿 parent 链一起判断：体可能被挂在某个关掉的 group 下，只看自身 visible
  // 会漏判。渲染器侧是 projectObject() 遇 visible=false 直接跳整棵子树，这里
  // 与之保持一致 —— 渲染器看不见的，就不允许被拾取。
  function isVisibleInScene(obj) {
    let node = obj
    while (node) {
      if (node.visible === false) return false
      node = node.parent
    }
    return true
  }

  function highlightNode(meshIndices) {
    if (!currentModel || !Array.isArray(meshIndices) || meshIndices.length === 0) return

    // 清除体高亮（与 handleBodySelection 共享同一套机制）
    clearBodySelection()

    // 把目标 meshIndices 对应的所有 body 全部高亮
    const targetBodyIds = new Set()
    currentModel.traverse(obj => {
      if (!obj.isMesh) return
      if (meshIndices.includes(obj.userData.meshIndex)) {
        const id = obj.userData.bodyId || ('mesh_' + obj.userData.meshIndex)
        if (id) targetBodyIds.add(id)
      }
    })
    targetBodyIds.forEach(id => applyBodyHighlight(id, null))
  }

  function highlightBodiesByNamePrefixes(prefixes) {
    if (!currentModel || !Array.isArray(prefixes) || prefixes.length === 0) return 0
    const normalized = prefixes
      .map((p) => String(p || '').trim().toLowerCase())
      .filter(Boolean)
    if (normalized.length === 0) return 0

    clearBodySelection()
    clearAllFaceHighlights()

    const targetBodyIds = new Set()
    currentModel.traverse((obj) => {
      if (!obj.isMesh) return
      const bodyId = String(obj.userData?.bodyId || '')
      // bodyId 形如 "RecommendPath_1_1|0|abc"；产品名常在 bodyLabel
      const bodyIdProduct = bodyId.includes('|') ? bodyId.split('|')[0] : bodyId
      const nameCandidates = [
        obj.name,
        obj.userData?.label,
        obj.userData?.name,
        obj.userData?.bodyLabel,
        obj.userData?.productName,
        obj.userData?.stepName,
        bodyIdProduct,
        bodyId,
      ]
        .map((v) => String(v || '').trim().toLowerCase())
        .filter(Boolean)
      const hit = normalized.some((prefix) =>
        nameCandidates.some((name) => name === prefix || name.startsWith(prefix)),
      )
      if (!hit) return
      const id = obj.userData?.bodyId || (`mesh_${obj.userData?.meshIndex ?? obj.uuid}`)
      if (id) targetBodyIds.add(id)
    })

    let count = 0
    targetBodyIds.forEach((id) => {
      if (applyBodyHighlight(id, null)) count += 1
    })
    return count
  }

  const BODY_HIGHLIGHT_COLOR = new THREE.Color(0xff1010)
  let highlightedBodyIds = new Set()  // 当前高亮的 bodyId 集合
  let bodyHighlightMeshes = new Map() // bodyId -> mesh[]（同一 body 的所有 mesh）

  function getMeshBodyId(mesh) {
    return mesh && mesh.userData ? mesh.userData.bodyId : null
  }

  function collectMeshesByBodyId(bodyId) {
    const meshes = []
    if (!bodyId || !currentModel) return meshes
    currentModel.traverse(obj => {
      if (obj.isMesh && obj.userData && obj.userData.bodyId === bodyId) {
        meshes.push(obj)
      }
    })
    return meshes
  }

  function applyBodyHighlight(bodyId, mesh) {
    if (!bodyId) return false
    if (highlightedBodyIds.has(bodyId)) return false

    const bodyMeshes = collectMeshesByBodyId(bodyId)
    const meshes = bodyMeshes.length > 0 ? bodyMeshes : (mesh && mesh.isMesh ? [mesh] : [])
    if (meshes.length === 0) return false

    meshes.forEach(m => {
      const brepInfo = meshBrepMap.get(m)
      const geometry = brepInfo?.geometry || m.geometry
      const colorAttr = geometry?.attributes?.color
      if (!colorAttr) return

      // Ensure base colors are preserved for restoration (first highlight only)
      if (brepInfo && !brepInfo.baseColors) {
        brepInfo.baseColors = new Float32Array(colorAttr.array)
      }

      const colors = colorAttr.array
      const base = (brepInfo && brepInfo.baseColors)
        ? brepInfo.baseColors
        : new Float32Array(colorAttr.array)

      for (let i = 0; i < colors.length; i += 3) {
        colors[i] = base[i] * 0.4 + BODY_HIGHLIGHT_COLOR.r * 0.6
        colors[i + 1] = base[i + 1] * 0.4 + BODY_HIGHLIGHT_COLOR.g * 0.6
        colors[i + 2] = base[i + 2] * 0.4 + BODY_HIGHLIGHT_COLOR.b * 0.6
      }
      colorAttr.needsUpdate = true
    })

    bodyHighlightMeshes.set(bodyId, meshes)
    highlightedBodyIds.add(bodyId)
    return true
  }

  function handleBodySelection(mesh) {
    if (!mesh || !mesh.isMesh) return false
    const bodyId = getMeshBodyId(mesh) || mesh.uuid
    return applyBodyHighlight(bodyId, mesh)
  }

  function removeBodyHighlightById(bodyId) {
    if (!bodyId || !highlightedBodyIds.has(bodyId)) return
    const meshes = bodyHighlightMeshes.get(bodyId) || []
    meshes.forEach(m => {
      const brepInfo = meshBrepMap.get(m)
      if (brepInfo && brepInfo.geometry && brepInfo.baseColors) {
        const colorAttr = brepInfo.geometry.attributes.color
        if (colorAttr) {
          colorAttr.array.set(brepInfo.baseColors)
          colorAttr.needsUpdate = true
        }
      }
      if (m.material && m.userData.__origEmissive) {
        m.material.emissive.copy(m.userData.__origEmissive)
        m.material.emissiveIntensity = m.userData.__origEmissiveIntensity ?? 0
        m.userData.__origEmissive = null
        m.userData.__origEmissiveIntensity = null
      }
    })
    highlightedBodyIds.delete(bodyId)
    bodyHighlightMeshes.delete(bodyId)
  }

  function removeBodyHighlight(meshOrId) {
    if (!meshOrId) return
    if (typeof meshOrId === 'string') {
      removeBodyHighlightById(meshOrId)
      return
    }
    const bodyId = getMeshBodyId(meshOrId) || meshOrId.uuid
    removeBodyHighlightById(bodyId)
  }

  function clearBodySelection() {
    // 复制后再迭代，避免迭代过程中删除
    Array.from(highlightedBodyIds).forEach(id => removeBodyHighlightById(id))
    highlightedBodyIds.clear()
    bodyHighlightMeshes.clear()
  }

  function clearAllSelections() {
    clearSelection()
    clearBodySelection()
    clearPointMarkers()
    clearAllFaceHighlights()
  }

  function getHighlightedFaceIds() {
    const ids = []
    for (const mesh of highlightedFaceMeshes) {
      if (mesh && mesh.userData && mesh.userData.faceId !== undefined) {
        ids.push(mesh.userData.faceId)
      }
    }
    return ids
  }

  function restoreFaceHighlights(faceIds) {
    if (!Array.isArray(faceIds) || faceIds.length === 0) return 0
    let count = 0
    for (const id of faceIds) {
      if (Number.isFinite(id) && highlightFace(id)) {
        count++
      }
    }
    return count
  }

  function highlightFace(faceId) {
    if (faceId === undefined || faceId === null) return false

    const result = findMeshByFaceId(faceId)
    if (!result) return false

    const { mesh, localFaceId } = result
    const brepInfo = meshBrepMap.get(mesh)
    if (!brepInfo || !brepInfo.faces || localFaceId < 0 || localFaceId >= brepInfo.faces.length) {
      return false
    }

    const face = brepInfo.faces[localFaceId]
    const geometry = brepInfo.geometry
    const positions = geometry.attributes.position
    const indices = geometry.index ? geometry.index.array : null

    // === face-highlight-overlay: 直接三角形法(放弃 DecalGeometry) ===
    // 之前用 vertex 外推 + opacity:vertex 与原面 silhouette 有 1-2 px 缝
    // (颜色透出);改用 DecalGeometry 后,平面 face 没问题,但曲面 face 形状
    // 不对 —— Sutherland-Hodgman 对曲面三角形重新三角化,相邻三角形在裁剪
    // 边界不再共享边,出现微小缝/重叠,silhouette 错乱。
    //
    // 第三个方案:直接用 face 的所有三角形顶点构造贴片,几何与原 face 一字
    // 不差地重合。
    //   - 无 silhouette gap(顶点位置完全相同)→ 无颜色透出
    //   - 拓扑完全保留(所有三角形原样)→ 形状正确,曲面也 OK
    //   - polygonOffset 推开避免与原 face 的 z-fighting(depthTest=true 仍
    //     能正确接受其他 mesh 的遮挡,depthWrite=false 不污染后续 raycast)
    //   - DoubleSide 兜底 winding 不一致的情况(如 STEP 解析 winding 不稳)
    //   - renderOrder=999 保证在同 mesh 之上但仍被远处几何遮挡
    //
    // 顶点用 applyMatrix4(mesh.matrixWorld) 一次性转到 world,scene 直接 add,
    // 不需要再嵌套到 mesh.parent(避免 parent 再次变换)。

    const triCount = (face.last - face.first + 1)
    if (triCount <= 0) return false

    mesh.updateMatrixWorld()
    const m4 = mesh.matrixWorld

    const newVertices = new Float32Array(triCount * 9)
    let writeIdx = 0
    let validTris = 0
    const tmp = new THREE.Vector3()

    for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
      let a, b, c
      if (indices) {
        const i = triIdx * 3
        a = indices[i]
        b = indices[i + 1]
        c = indices[i + 2]
      } else {
        a = triIdx * 3
        b = triIdx * 3 + 1
        c = triIdx * 3 + 2
      }

      // 顶点直接转 world;不嵌套 mesh.parent(避免 parent 再次变换)
      tmp.fromBufferAttribute(positions, a).applyMatrix4(m4)
      const ax = tmp.x, ay = tmp.y, az = tmp.z
      tmp.fromBufferAttribute(positions, b).applyMatrix4(m4)
      const bx = tmp.x, by = tmp.y, bz = tmp.z
      tmp.fromBufferAttribute(positions, c).applyMatrix4(m4)
      const cx = tmp.x, cy = tmp.y, cz = tmp.z

      // 退化三角形检查 (|e1 × e2|²,避免 sqrt)
      const e1x = cx - bx, e1y = cy - by, e1z = cz - bz
      const e2x = ax - bx, e2y = ay - by, e2z = az - bz
      const crX = e1y * e2z - e1z * e2y
      const crY = e1z * e2x - e1x * e2z
      const crZ = e1x * e2y - e1y * e2x
      if (crX * crX + crY * crY + crZ * crZ < 1e-18) continue

      newVertices[writeIdx++] = ax
      newVertices[writeIdx++] = ay
      newVertices[writeIdx++] = az
      newVertices[writeIdx++] = bx
      newVertices[writeIdx++] = by
      newVertices[writeIdx++] = bz
      newVertices[writeIdx++] = cx
      newVertices[writeIdx++] = cy
      newVertices[writeIdx++] = cz
      validTris++
    }

    if (validTris === 0) return false

    const finalVertices = validTris === triCount
      ? newVertices
      : newVertices.slice(0, validTris * 9)

    const highlightGeometry = new THREE.BufferGeometry()
    highlightGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(finalVertices, 3),
    )
    // 让 raycast / 视锥剔除能正确命中贴片
    highlightGeometry.computeBoundingSphere()

    // 实色贴片:与原 face 共面,polygonOffset 把贴片略推到原 face 之前以避免
    // z-fighting;DoubleSide 兜底 winding;depthWrite=false 不污染 raycast;
    // renderOrder=999 让贴片在同 mesh 之上但仍接受其他几何的深度遮挡。
    const material = new THREE.MeshBasicMaterial({
      color: 0xff0000,
      side: THREE.DoubleSide,
      transparent: false,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -20,
      polygonOffsetUnits: -20,
    })

    const highlightMesh = new THREE.Mesh(highlightGeometry, material)
    highlightMesh.renderOrder = 999
    // === task-8-bug-1-2: 让 unhighlightFace 能按 faceId 找到 mesh ===
    highlightMesh.userData = { faceId }
    scene.add(highlightMesh)
    highlightedFaceMeshes.push(highlightMesh)

    return true
  }

  function unhighlightFace(faceId) {
    if (faceId === undefined || faceId === null) return

    const idx = highlightedFaceMeshes.findIndex(m =>
      m.userData && m.userData.faceId === faceId
    )

    if (idx !== -1) {
      const mesh = highlightedFaceMeshes.splice(idx, 1)[0]
      if (scene) scene.remove(mesh)
      if (mesh.geometry) mesh.geometry.dispose()
      if (mesh.material) mesh.material.dispose()
    }
  }

  function clearAllFaceHighlights() {
    highlightedFaceMeshes.forEach(mesh => {
      if (scene) scene.remove(mesh)
      if (mesh.geometry) mesh.geometry.dispose()
      if (mesh.material) mesh.material.dispose()
    })
    highlightedFaceMeshes = []
  }

  function findMeshByFaceId(faceId) {
    let found = null
    for (const [mesh, brepInfo] of meshBrepMap.entries()) {
      if (found) break
      const faces = brepInfo?.faces
      if (!Array.isArray(faces)) continue
      for (let i = 0; i < faces.length; i++) {
        // 0-based globalId is baked into each face by stepParser; linear scan
        // matches lihu's resolveFaceInMap and is robust against future
        // non-contiguous layouts.
        if (faces[i].globalId === faceId) {
          found = { mesh, localFaceId: i }
          break
        }
      }
    }
    return found
  }

  // === import-workflow-enhancement: 工序/工步着色 ===

  /**
   * 确保 brepInfo 上存在原始顶点色快照，返回可写的 color attribute。
   * 与 applyBodyHighlight 共享同一套 baseColors 机制，先着色后高亮/先高亮后着色都能正确还原。
   */
  function ensureBaseColors(brepInfo) {
    const colorAttribute = brepInfo?.geometry?.attributes?.color
    if (!colorAttribute) return null
    if (!brepInfo.baseColors) {
      brepInfo.baseColors = new Float32Array(colorAttribute.array)
    }
    return colorAttribute
  }

  /**
   * 恢复导入模型的原始顶点色（撤销工序/工步着色）。
   * @returns {number} 实际恢复的 mesh 数量
   */
  function restoreImportedModelColors() {
    let restored = 0
    meshBrepMap.forEach((brepInfo) => {
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (!colorAttribute || !brepInfo.baseColors) return
      colorAttribute.array.set(brepInfo.baseColors)
      colorAttribute.needsUpdate = true
      restored++
    })
    return restored
  }

  /**
   * 按面 ID 列表在输入模型上半透明着色。
   * @param {number[]} faceIds - 全局面 ID（已归一化为 0-based）
   * @param {number[]|THREE.Color} color - 高亮色，数组形式为 [r, g, b] (0..1)
   * @param {number} [alpha=0.6] - 混合权重
   * @returns {number} 实际着色的面数量
   */
  function colorFacesOnInputModel(faceIds, color, alpha = 0.6) {
    if (!Array.isArray(faceIds) || faceIds.length === 0) return 0

    const highlight = Array.isArray(color)
      ? color
      : [color?.r ?? 1, color?.g ?? 0, color?.b ?? 0]

    let painted = 0
    faceIds.forEach((faceId) => {
      const found = findMeshByFaceId(faceId)
      if (!found) return

      const { mesh, localFaceId } = found
      const brepInfo = meshBrepMap.get(mesh)
      const face = brepInfo?.faces?.[localFaceId]
      const colorAttribute = ensureBaseColors(brepInfo)
      if (!face || !colorAttribute) return

      const colors = colorAttribute.array
      const base = brepInfo.baseColors
      const indices = brepInfo.geometry.index ? brepInfo.geometry.index.array : null

      for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
        const vertices = indices
          ? [indices[triIdx * 3], indices[triIdx * 3 + 1], indices[triIdx * 3 + 2]]
          : [triIdx * 3, triIdx * 3 + 1, triIdx * 3 + 2]

        vertices.forEach((vertexIndex) => {
          const offset = vertexIndex * 3
          const blended = blendVertexColor(
            [base[offset], base[offset + 1], base[offset + 2]],
            highlight,
            alpha
          )
          colors[offset] = blended[0]
          colors[offset + 1] = blended[1]
          colors[offset + 2] = blended[2]
        })
      }

      colorAttribute.needsUpdate = true
      painted++
    })

    return painted
  }

  /**
   * 按零件名匹配 mesh，用局部面索引着色（工件 FreeCAD face_index，非全局 globalId）。
   * fixture_plan 含 Loc_/Clamp_ 小球时，红黄面索引只对 Workpiece 局部编号有效。
   */
  function colorLocalFacesOnNamedMeshes(nameHints, localFaceIds, color, alpha = 0.85) {
    if (!Array.isArray(localFaceIds) || localFaceIds.length === 0) return 0
    const hints = (nameHints || [])
      .map((h) => String(h || '').toLowerCase())
      .filter(Boolean)
    const highlight = Array.isArray(color)
      ? color
      : [color?.r ?? 1, color?.g ?? 0, color?.b ?? 0]
    const idSet = new Set(localFaceIds.map((x) => Number(x)).filter((n) => Number.isFinite(n)))

    const targetEntries = []
    for (const [mesh, brepInfo] of meshBrepMap.entries()) {
      const n = String(
        mesh.name
        || mesh.userData?.name
        || mesh.userData?.label
        || '',
      ).toLowerCase()
      const faces = brepInfo?.faces
      if (!Array.isArray(faces) || faces.length === 0) continue
      const nameHit = hints.length === 0 || hints.some((h) => n.includes(h))
      targetEntries.push({ brepInfo, faces, nameHit, faceCount: faces.length })
    }
    let selected = targetEntries.filter((e) => e.nameHit)
    if (selected.length === 0) {
      selected = [...targetEntries].sort((a, b) => b.faceCount - a.faceCount).slice(0, 1)
    }

    let painted = 0
    selected.forEach(({ brepInfo, faces }) => {
      const colorAttribute = ensureBaseColors(brepInfo)
      if (!colorAttribute) return
      const colors = colorAttribute.array
      const base = brepInfo.baseColors
      const indices = brepInfo.geometry.index ? brepInfo.geometry.index.array : null
      idSet.forEach((localFaceId) => {
        const face = faces[localFaceId]
        if (!face) return
        for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
          const vertices = indices
            ? [indices[triIdx * 3], indices[triIdx * 3 + 1], indices[triIdx * 3 + 2]]
            : [triIdx * 3, triIdx * 3 + 1, triIdx * 3 + 2]
          vertices.forEach((vertexIndex) => {
            const offset = vertexIndex * 3
            const blended = blendVertexColor(
              [base[offset], base[offset + 1], base[offset + 2]],
              highlight,
              alpha,
            )
            colors[offset] = blended[0]
            colors[offset + 1] = blended[1]
            colors[offset + 2] = blended[2]
          })
        }
        painted++
      })
      colorAttribute.needsUpdate = true
    })
    return painted
  }

  /**
   * OCCT 是否已提供面级 color（brep_faces[i].color）。
   * 单体工件常见；此时勿用壳序文本色覆写，否则 faceId 仍对但颜色错位。
   * @returns {boolean}
   */
  function hasOcctPerFaceColors() {
    for (const [, brepInfo] of meshBrepMap.entries()) {
      if (brepInfo?.occtPerFaceColorUsed) return true
    }
    return false
  }

  /**
   * @deprecated 用 hasOcctPerFaceColors；仅「多种 mesh 色」不足以判断可否覆写。
   */
  function hasDistinctOcctFaceColors() {
    return hasOcctPerFaceColors()
  }

  /**
   * complete / fixture_plan 多体补色：按壳 face_count 对齐 mesh，再用壳内局部索引刷色。
   * 不改 globalId（点选仍用装配全局 ID）；避免「全文件壳序 == globalId」错色。
   * @param {Array<{ face_count: number, rgb_by_local?: Array<number[]> }>} shells
   * @returns {{ painted: number, meshCount: number, faceCount: number, matchedShells: number }}
   */
  function applyFaceColorsByShellSegments(shells) {
    const shellList = Array.isArray(shells) ? shells : []
    if (shellList.length === 0) {
      return { painted: 0, meshCount: 0, faceCount: 0, matchedShells: 0 }
    }

    const meshEntries = []
    for (const [, brepInfo] of meshBrepMap.entries()) {
      const faces = brepInfo?.faces
      if (!Array.isArray(faces) || faces.length === 0) continue
      meshEntries.push({ brepInfo, faces, faceCount: faces.length })
    }
    if (meshEntries.length === 0) {
      return { painted: 0, meshCount: 0, faceCount: 0, matchedShells: 0 }
    }

    const matches = matchShellsToMeshesByFaceCount(shellList, meshEntries)
    let painted = 0
    let faceCount = 0
    meshEntries.forEach((e) => { faceCount += e.faceCount })

    const paintFace = (brepInfo, face, rgb) => {
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (!colorAttribute || !face || !Array.isArray(rgb) || rgb.length < 3) return false
      const colors = colorAttribute.array
      const indices = brepInfo.geometry.index ? brepInfo.geometry.index.array : null
      const r = Number(rgb[0])
      const g = Number(rgb[1])
      const b = Number(rgb[2])
      for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
        const vertices = indices
          ? [indices[triIdx * 3], indices[triIdx * 3 + 1], indices[triIdx * 3 + 2]]
          : [triIdx * 3, triIdx * 3 + 1, triIdx * 3 + 2]
        vertices.forEach((vertexIndex) => {
          const o = vertexIndex * 3
          colors[o] = r
          colors[o + 1] = g
          colors[o + 2] = b
        })
      }
      colorAttribute.needsUpdate = true
      return true
    }

    for (const { shellIndex, meshIndex } of matches) {
      const shell = shellList[shellIndex]
      const entry = meshEntries[meshIndex]
      if (!shell || !entry) continue
      const rgbLocal = Array.isArray(shell.rgb_by_local) ? shell.rgb_by_local : []
      const { brepInfo, faces } = entry
      let meshPainted = 0
      const n = Math.min(faces.length, rgbLocal.length)
      for (let local = 0; local < n; local++) {
        const rgb = rgbLocal[local]
        if (!Array.isArray(rgb) || rgb.length < 3) continue
        if (paintFace(brepInfo, faces[local], rgb)) {
          meshPainted++
          painted++
        }
      }
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (colorAttribute && meshPainted > 0) {
        brepInfo.baseColors = new Float32Array(colorAttribute.array)
        if (brepInfo.stpFaceColorMap && typeof brepInfo.stpFaceColorMap.set === 'function') {
          for (let local = 0; local < n; local++) {
            const rgb = rgbLocal[local]
            if (!Array.isArray(rgb) || rgb.length < 3) continue
            const face = faces[local]
            const gid = Number.isFinite(Number(face?.globalId)) ? Number(face.globalId) : local
            brepInfo.stpFaceColorMap.set(gid, { r: rgb[0], g: rgb[1], b: rgb[2] })
          }
        }
      }
    }

    return {
      painted,
      meshCount: meshEntries.length,
      faceCount,
      matchedShells: matches.length,
    }
  }

  /**
   * 仅按已有 face.globalId 写顶点色；不改 globalId / first / last / faces 数组。
   * 仅适合单体（单 mesh / 单壳）；多体请用 applyFaceColorsByShellSegments。
   * @param {Map<number, number[]>|Record<number, number[]>|Array<{face_index:number, rgb:number[]}>} rgbByIndex
   * @returns {{ painted: number, meshCount: number, faceCount: number }}
   */
  function applyAbsoluteFaceColorsByGlobalIndex(rgbByIndex) {
    /** @type {Map<number, number[]>} */
    const colorMap = new Map()
    if (rgbByIndex instanceof Map) {
      rgbByIndex.forEach((rgb, idx) => colorMap.set(Number(idx), rgb))
    } else if (Array.isArray(rgbByIndex)) {
      rgbByIndex.forEach((row) => {
        if (row && Number.isFinite(Number(row.face_index)) && Array.isArray(row.rgb)) {
          colorMap.set(Number(row.face_index), row.rgb)
        }
      })
    } else if (rgbByIndex && typeof rgbByIndex === 'object') {
      Object.keys(rgbByIndex).forEach((k) => {
        colorMap.set(Number(k), rgbByIndex[k])
      })
    }
    if (colorMap.size === 0) {
      return { painted: 0, meshCount: 0, faceCount: 0 }
    }

    let painted = 0
    let meshCount = 0
    let faceCount = 0

    const paintFace = (brepInfo, face, rgb) => {
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (!colorAttribute || !face || !Array.isArray(rgb) || rgb.length < 3) return false
      const colors = colorAttribute.array
      const indices = brepInfo.geometry.index ? brepInfo.geometry.index.array : null
      const r = Number(rgb[0])
      const g = Number(rgb[1])
      const b = Number(rgb[2])
      for (let triIdx = face.first; triIdx <= face.last; triIdx++) {
        const vertices = indices
          ? [indices[triIdx * 3], indices[triIdx * 3 + 1], indices[triIdx * 3 + 2]]
          : [triIdx * 3, triIdx * 3 + 1, triIdx * 3 + 2]
        vertices.forEach((vertexIndex) => {
          const o = vertexIndex * 3
          colors[o] = r
          colors[o + 1] = g
          colors[o + 2] = b
        })
      }
      colorAttribute.needsUpdate = true
      return true
    }

    for (const [, brepInfo] of meshBrepMap.entries()) {
      const faces = brepInfo?.faces
      if (!Array.isArray(faces) || faces.length === 0) continue
      meshCount++
      faceCount += faces.length
      let meshPainted = 0
      for (let local = 0; local < faces.length; local++) {
        const face = faces[local]
        // 只用 stepParser 已烘焙的 globalId，绝不改写 face 对象上的 ID
        const gid = Number.isFinite(Number(face?.globalId)) ? Number(face.globalId) : local
        const rgb = colorMap.get(gid)
        if (!rgb) continue
        if (paintFace(brepInfo, face, rgb)) {
          meshPainted++
          painted++
        }
      }
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (colorAttribute && meshPainted > 0) {
        brepInfo.baseColors = new Float32Array(colorAttribute.array)
        if (brepInfo.stpFaceColorMap && typeof brepInfo.stpFaceColorMap.set === 'function') {
          for (let local = 0; local < faces.length; local++) {
            const face = faces[local]
            const gid = Number.isFinite(Number(face?.globalId)) ? Number(face.globalId) : local
            const rgb = colorMap.get(gid)
            if (!rgb) continue
            brepInfo.stpFaceColorMap.set(gid, { r: rgb[0], g: rgb[1], b: rgb[2] })
          }
        }
      }
    }

    return { painted, meshCount, faceCount }
  }

  function removePointMarker(marker) {
    if (!marker || !pointMarkersGroup) return
    // Remove associated cone (normal direction arrow) if present
    const cone = marker.userData?.associatedCone
    if (cone) {
      pointMarkersGroup.remove(cone)
      if (cone.geometry) cone.geometry.dispose()
      if (cone.material) cone.material.dispose()
    }
    pointMarkersGroup.remove(marker)
    if (marker.geometry) marker.geometry.dispose()
    if (marker.material) marker.material.dispose()
  }

  function clearPointMarkers() {
    if (pointMarkersGroup && scene) {
      scene.remove(pointMarkersGroup)
      pointMarkersGroup.traverse(obj => {
        if (obj.isMesh) {
          obj.geometry && obj.geometry.dispose()
          obj.material && obj.material.dispose()
        }
      })
      pointMarkersGroup = null
    }
  }

  function computeMeshStats(geometry) {
    const stats = {
      vertexCount: 0,
      triangleCount: 0,
      surfaceArea: 0,
      volume: 0,
      bbox: null,
      bboxSize: null,
      bboxCenter: null,
      bboxDiagonal: 0
    }
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return stats

    const posAttr = geometry.attributes.position
    const posArr = posAttr.array
    const vertCount = posArr.length / 3
    stats.vertexCount = vertCount

    let minX = Infinity, minY = Infinity, minZ = Infinity
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
    for (let i = 0; i < posArr.length; i += 3) {
      const x = posArr[i], y = posArr[i + 1], z = posArr[i + 2]
      if (x < minX) minX = x; if (x > maxX) maxX = x
      if (y < minY) minY = y; if (y > maxY) maxY = y
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
    }
    stats.bbox = { min: { x: minX, y: minY, z: minZ }, max: { x: maxX, y: maxY, z: maxZ } }
    stats.bboxSize = { x: maxX - minX, y: maxY - minY, z: maxZ - minZ }
    stats.bboxCenter = { x: (minX + maxX) / 2, y: (minY + maxY) / 2, z: (minZ + maxZ) / 2 }
    stats.bboxDiagonal = Math.sqrt(
      Math.pow(maxX - minX, 2) + Math.pow(maxY - minY, 2) + Math.pow(maxZ - minZ, 2)
    )

    // 三角形统计
    const indices = geometry.index ? geometry.index.array : null
    const triCount = indices ? indices.length / 3 : vertCount / 3
    stats.triangleCount = triCount

    let area = 0
    let signedVol = 0
    const v0 = new THREE.Vector3()
    const v1 = new THREE.Vector3()
    const v2 = new THREE.Vector3()
    const e1 = new THREE.Vector3()
    const e2 = new THREE.Vector3()
    const cross = new THREE.Vector3()
    for (let t = 0; t < triCount; t++) {
      let ia, ib, ic
      if (indices) {
        ia = indices[t * 3]; ib = indices[t * 3 + 1]; ic = indices[t * 3 + 2]
      } else {
        ia = t * 3; ib = t * 3 + 1; ic = t * 3 + 2
      }
      v0.fromBufferAttribute(posAttr, ia)
      v1.fromBufferAttribute(posAttr, ib)
      v2.fromBufferAttribute(posAttr, ic)
      e1.subVectors(v1, v0)
      e2.subVectors(v2, v0)
      cross.crossVectors(e1, e2)
      area += cross.length() * 0.5
      // 有符号四面体体积 (signedVol) 用于近似闭合物体体积
      signedVol += v0.dot(new THREE.Vector3().crossVectors(v1, v2)) / 6
    }
    stats.surfaceArea = area
    stats.volume = Math.abs(signedVol)
    return stats
  }

  /**
   * 给定单个 mesh，返回该 body 的几何统计信息（合并同 bodyId 的所有拆解 mesh）。
   */
  function getBodyDetail(mesh) {
    if (!mesh || !mesh.isMesh) return null
    const bodyId = getMeshBodyId(mesh)
    let meshes
    if (bodyId) {
      meshes = collectMeshesByBodyId(bodyId)
    } else {
      meshes = [mesh]
    }
    if (meshes.length === 0) meshes = [mesh]

    const aggregate = {
      bodyId,
      meshCount: meshes.length,
      vertexCount: 0,
      triangleCount: 0,
      surfaceArea: 0,
      volume: 0,
      bbox: null,
      bboxSize: null,
      bboxCenter: null,
      bboxDiagonal: 0,
      meshIndex: mesh.userData ? mesh.userData.meshIndex : null
    }

    let minX = Infinity, minY = Infinity, minZ = Infinity
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity

    meshes.forEach(m => {
      const s = computeMeshStats(m.geometry)
      aggregate.vertexCount += s.vertexCount
      aggregate.triangleCount += s.triangleCount
      aggregate.surfaceArea += s.surfaceArea
      aggregate.volume += s.volume
      if (s.bbox) {
        if (s.bbox.min.x < minX) minX = s.bbox.min.x
        if (s.bbox.min.y < minY) minY = s.bbox.min.y
        if (s.bbox.min.z < minZ) minZ = s.bbox.min.z
        if (s.bbox.max.x > maxX) maxX = s.bbox.max.x
        if (s.bbox.max.y > maxY) maxY = s.bbox.max.y
        if (s.bbox.max.z > maxZ) maxZ = s.bbox.max.z
      }
    })

    if (minX !== Infinity) {
      aggregate.bbox = { min: { x: minX, y: minY, z: minZ }, max: { x: maxX, y: maxY, z: maxZ } }
      aggregate.bboxSize = { x: maxX - minX, y: maxY - minY, z: maxZ - minZ }
      aggregate.bboxCenter = { x: (minX + maxX) / 2, y: (minY + maxY) / 2, z: (minZ + maxZ) / 2 }
      aggregate.bboxDiagonal = Math.sqrt(
        Math.pow(maxX - minX, 2) + Math.pow(maxY - minY, 2) + Math.pow(maxZ - minZ, 2)
      )
    }

    return aggregate
  }

  function estimatePointMarkerSize() {
    if (!currentModel) return 0.5
    const box = new THREE.Box3().setFromObject(currentModel)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    return Math.max(0.1, maxDim * 0.005)
  }

  /**
   * @param {{ position: THREE.Vector3, normal?: THREE.Vector3, radius?: number, color?: number, showNormal?: boolean }} opts
   * radius 单位 mm（与场景坐标一致）；缺省按模型尺寸估算
   */
  function addPointMarker({ position, normal, radius, color, showNormal = true }) {
    if (!scene) return null

    if (!pointMarkersGroup) {
      pointMarkersGroup = new THREE.Group()
      scene.add(pointMarkersGroup)
    }

    const markerSize = (typeof radius === 'number' && radius > 0)
      ? radius
      : estimatePointMarkerSize()
    const markerColor = (typeof color === 'number') ? color : 0xFF6B35
    const geometry = new THREE.SphereGeometry(markerSize, 16, 16)
    const material = new THREE.MeshBasicMaterial({
      color: markerColor,
      depthTest: false
    })
    const marker = new THREE.Mesh(geometry, material)
    marker.position.copy(position)
    marker.renderOrder = 1000
    marker.userData.markerRadius = markerSize
    pointMarkersGroup.add(marker)

    if (showNormal && normal) {
      const coneHeight = markerSize * 2
      const coneGeo = new THREE.ConeGeometry(markerSize * 0.45, coneHeight, 8)
      const coneMat = new THREE.MeshBasicMaterial({
        color: markerColor,
        depthTest: false
      })
      const cone = new THREE.Mesh(coneGeo, coneMat)
      cone.position.copy(position).add(normal.clone().normalize().multiplyScalar(markerSize * 1.5))
      cone.lookAt(position)
      cone.rotateX(Math.PI / 2)
      cone.renderOrder = 999
      pointMarkersGroup.add(cone)
      marker.userData.associatedCone = cone
    }

    return marker
  }

  // Frame the model: pivot on its bbox center, back the camera off just far
  // enough to fit maxDim with a 1.5x margin. The returned radius is the 100%
  // baseline for the zoom readout.
  function fitView() {
    if (!currentModel || !camera || !controls) return
    currentModel.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(currentModel)
    if (box.isEmpty()) return
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    const fov = THREE.MathUtils.degToRad(camera.fov)
    // fitRadius is the "100%" reference — model touches the frame edges with
    // the 1.5 margin. radius is set to 2× that so the initial display shows
    // zoomPercent = 50% (model half-size with room to zoom in further).
    const fitRadius = Math.max((maxDim / (2 * Math.tan(fov / 2))) * 1.5, 1e-3)
    radius = fitRadius * 2
    zoomRadius = radius

    modelCenter.copy(center)
    pivot.copy(modelCenter)
    controls.target.copy(pivot)
    syncAxesToModelCenter()
    resetPan()
    setOrientFromEyeDir(ISO_DIR)
    controls.update()
    return { center, maxDim, radius, fitRadius }
  }

  function resetView() {
    if (!currentModel) {
      if (!camera || !controls) return
      pivot.set(0, 0, 0)
      modelCenter.set(0, 0, 0)
      controls.target.copy(pivot)
      syncAxesToModelCenter()
      resetPan()
      radius = Math.sqrt(3) * 100
      zoomRadius = radius
      setOrientFromEyeDir(ISO_DIR)
      controls.update()
      return
    }
    return fitView()
  }

  // Standard/axis views look at the model center (not a leftover click
  // pivot), keep the current zoom (zoomRadius), and drop the pan offset.
  function setStandardView(viewName, x, y, z) {
    if (!camera || !controls) return
    pivot.copy(modelCenter)
    controls.target.copy(pivot)
    radius = Math.max(zoomRadius, 1e-3)
    resetPan()
    _rigTmp.set(x, y, z)
    if (_rigTmp.lengthSq() === 0) return viewName
    setOrientFromEyeDir(_rigTmp.normalize())
    controls.update()
    return viewName
  }

  // Multiply the orbit radius (zoom buttons). Both radii scale together so
  // the % readout stays in lockstep with the visual zoom after a re-anchor.
  function zoomBy(factor) {
    if (!camera || !controls || !factor) return
    scaleOrbitRadii(1 / factor)
    controls.update()
    return radius
  }

  function handleFaceSelection(intersection, addToSelection = false) {
    if (!addToSelection) {
      clearSelection()
      clearAllFaceHighlights()
    }

    const mesh = intersection.object
    const brepInfo = meshBrepMap.get(mesh)
    const clickedTriangleIndex = intersection.faceIndex

    if (!brepInfo || !brepInfo.faces) {
      return { error: '无法获取面信息' }
    }

    let selectedFace = null
    for (let i = 0; i < brepInfo.faces.length; i++) {
      const face = brepInfo.faces[i]
      if (clickedTriangleIndex >= face.first && clickedTriangleIndex <= face.last) {
        selectedFace = face
        break
      }
    }

    if (!selectedFace) {
      return { error: `未找到对应的 CAD 面 (点击索引: ${clickedTriangleIndex})` }
    }

    const globalFaceId = selectedFace.globalId
    // === face-toggle-on-reclick: don't create a duplicate overlay when the face is already highlighted;
    // caller decides whether to deselect (toggle off) instead of pushing a second overlay.
    if (addToSelection) {
      const alreadyIdx = highlightedFaceMeshes.findIndex(
        m => m.userData && m.userData.faceId === globalFaceId
      )
      if (alreadyIdx !== -1) {
        return { faceId: globalFaceId, alreadyHighlighted: true }
      }
    }

    // === 共享 DecalGeometry 路径 ===
    // 之前这里用 vertex 外推 + opacity 0.6 的 overlay,贴片与原面有 1-2 px 像素间隙,
    // 透视时相邻面顶点色沿栅格透出(锯齿)。直接复用 highlightFace 的 DecalGeometry 实现,
    // 该实现从 mesh 沿法线方向做 SDF 裁剪,贴片与原面共面,无 z-fighting、无半透明 → 实色红。
    const ok = highlightFace(globalFaceId)
    if (!ok) {
      return { error: `高亮面失败 (faceId: ${globalFaceId})` }
    }

    return { faceId: globalFaceId }
  }

  function clearRuleHighlightMeshes() {
    const meshes = [...ruleHighlightMeshes]
    meshes.forEach(mesh => {
      if (scene) scene.remove(mesh)
      if (mesh.geometry) mesh.geometry.dispose()
      if (mesh.material) mesh.material.dispose()
    })
    ruleHighlightMeshes = []
    meshBrepMap.forEach(brepInfo => {
      const colorAttribute = brepInfo?.geometry?.attributes?.color
      if (!colorAttribute || !brepInfo.baseColors) return
      colorAttribute.array.set(brepInfo.baseColors)
      colorAttribute.needsUpdate = true
    })
  }

  function applyHighlights(faceIds, color) {
    clearRuleHighlightMeshes()

    if (!faceIds || faceIds.length === 0) return 0

    const threeColor = new THREE.Color(color)
    let count = 0

    meshBrepMap.forEach((brepInfo, threeMesh) => {
      const colorAttr = brepInfo?.geometry?.attributes?.color
      if (!colorAttr) {
        return
      }

      let meshChanged = false
      faceIds.forEach(globalFaceId => {
        // Resolve via baked globalId — mirrors lihu's resolveFaceInMap lookup.
        const faces = brepInfo.faces
        let face = null
        for (let i = 0; i < faces.length; i++) {
          if (faces[i].globalId === globalFaceId) {
            face = faces[i]
            break
          }
        }
        if (!face) {
          return
        }
        if (paintBrepFaceVertexColor(meshBrepMap, threeMesh, face, threeColor)) {
          meshChanged = true
          count++
        }
      })
      if (meshChanged) {
        brepInfo.geometry.attributes.color.needsUpdate = true
      }
    })

    return count
  }

  // === body-opacity: 通过 meshIndex 设置对应 mesh 的透明度 ===
  // opacity ∈ [0, 1]：1 完全不透明，< 1 需要 transparent: true 才能真渲染半透明。
  // 状态记录在 mesh.userData.bodyOpacity 上，restore 时只切回 1.0。
  function setMeshOpacity(meshIndex, opacity) {
    if (!currentModel) return 0
    const clamped = Math.max(0, Math.min(1, Number(opacity)))
    if (Number.isNaN(clamped)) return 0
    let updated = 0
    currentModel.traverse(obj => {
      if (!obj.isMesh) return
      if (obj.userData && obj.userData.meshIndex === meshIndex) {
        const mat = obj.material
        if (mat) {
          // 全不透明时强制 transparent:false 保留深度写入，避免自相交时排序错乱
          const needTransparent = clamped < 1
          if (mat.transparent !== needTransparent) mat.transparent = needTransparent
          if (mat.opacity !== clamped) mat.opacity = clamped
          mat.needsUpdate = true
        }
        obj.userData.bodyOpacity = clamped
        updated++
      }
    })
    return updated
  }

  // === body-visibility: 通过 meshIndex 设置对应 mesh 的可见性 ===
  // visible=false 会让 mesh 退出渲染，但 three 的 Raycaster 不看 visible，
  // 隐藏的体仍然会被射线选中 —— 所以拾取侧另有 isVisibleInScene 闸门。
  // userData 保留，以便后续恢复可见。
  function setMeshVisible(meshIndex, visible) {
    if (!currentModel) return 0
    const v = !!visible
    let updated = 0
    currentModel.traverse(obj => {
      // 轮廓线是 LineSegments（挂在 edgesGroup 下，isMesh 为 false），只认 mesh
      // 会留下「体没了、线还在」的空心框。两类对象共用 meshIndex，一起切换。
      if (!obj.isMesh && !obj.isLineSegments && !obj.isLine) return
      if (obj.userData && obj.userData.meshIndex === meshIndex) {
        if (obj.visible !== v) obj.visible = v
        obj.userData.bodyHidden = !v
        updated++
      }
    })
    return updated
  }

  function dispose() {
    stopAnimate()
    if (renderer) {
      // Detach the gesture layer and the canvas itself — init() may run again
      // on remount, and a leftover canvas/listener pair would double-raycast.
      const dom = renderer.domElement
      dom.removeEventListener('pointerdown', onCanvasPointerDown)
      dom.removeEventListener('pointermove', onCanvasPointerMove)
      dom.removeEventListener('pointerup', onCanvasPointerUp)
      dom.removeEventListener('pointercancel', onCanvasPointerCancel)
      dom.removeEventListener('lostpointercapture', onCanvasPointerCancel)
      dom.remove()
    }
    if (controls) {
      controls._aifixDisposed = true
      controls.dispose()
      controls = null
    }
    if (renderer) {
      renderer.dispose()
      renderer = null
    }
    clearAllSelections()
    clear3DModel()
    gesture = null
    onPick = null
    onCameraChange = null
    resetPan()
    scene = null
    camera = null
    raycaster = null
    mouse = null
    axesHelper = null
  }

  return {
    get scene() { return scene },
    get camera() { return camera },
    get renderer() { return renderer },
    get controls() { return controls },
    get currentModel() { return currentModel },
    get raycaster() { return raycaster },
    get mouse() { return mouse },
    get pivot() { return pivot },
    get modelCenter() { return modelCenter },
    get radius() { return radius },
    get orient() { return orient },
    meshBrepMap,
    RULE_HIGHLIGHT_COLOR,
    init,
    animate,
    stopAnimate,
    onWindowResize,
    clearSelection,
    clear3DModel,
    setMeshBrepMap,
    setOrbitTargetToModelCenter,
    screenToNdc,
    // 拾取前的可见性闸门（three 的 Raycaster 不看 visible，隐藏体仍会被选中）
    isVisibleInScene,
    getOrbitRadius,
    getOrbitDirection,
    resetPan,
    fitView,
    resetView,
    setStandardView,
    zoomBy,
    handleFaceSelection,
    handleBodySelection,
    removeBodyHighlight,
    clearBodySelection,
    clearAllSelections,
    getHighlightedFaceIds,
    restoreFaceHighlights,
    clearAllFaceHighlights,
    highlightFace,
    unhighlightFace,
    restoreImportedModelColors,
    colorFacesOnInputModel,
    colorLocalFacesOnNamedMeshes,
    hasDistinctOcctFaceColors,
    hasOcctPerFaceColors,
    applyAbsoluteFaceColorsByGlobalIndex,
    applyFaceColorsByShellSegments,
    clearRuleHighlightMeshes,
    applyHighlights,
    highlightNode,
    // 与 highlightNode 配对；实现等同 clearBodySelection（树节点取消高亮）
    clearNodeHighlight: clearBodySelection,
    // 体透明度/可见性控制（左侧树体面板勾选后联动 3D 渲染）
    setMeshOpacity,
    setMeshVisible,
    highlightBodiesByNamePrefixes,
    setCurrentModel,
    addPointMarker,
    clearPointMarkers,
    removePointMarker,
    estimatePointMarkerSize,
    getBodyDetail,
    computeMeshStats,
    dispose,
    // Runs on a left click that never crossed the drag threshold — the single
    // entry point into the selection pipeline.
    setPickHandler(handler) {
      onPick = handler
    },
    // Fires when the orbit radius changes by more than 0.5% (zoom readout).
    setCameraChangeHandler(handler) {
      onCameraChange = handler
      lastReportedRadius = 0
    },
    // Diagnostic handle. Snapshot returns orient + Euler (YXZ, degrees) +
    // eyeDir + radius + raw deltas. setLogging(true) forces logs even when
    // no drag is in flight. Used to verify SO(3) coverage end-to-end.
    debug3D: {
      snapshot: _debugSnapshot,
      setLogging: (on) => { _debugLogging = !!on; _debugLogLastTime = 0 },
      isLogging: () => _debugLogging
    }
  }
}
