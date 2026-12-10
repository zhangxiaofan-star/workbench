# STEP viewer build (vendor/stepviewer)

工作台文件柜的 STEP/STP 3D 预览使用 AIfix_contouring_front 的解析与渲染核心
（three.js + occt-import-js），在这里预打包成一个 IIFE，避免工作台引入构建步骤。

## 产物

- `public/vendor/stepviewer/stepviewer.js`（window.StepViewer）
- `public/vendor/stepviewer/occt-import-js.wasm`（约 7.3MB，application/wasm）
- `public/vendor/stepviewer/step-worker.js` + `occt-import-js.js`（后台解析 Worker：主线程不阻塞，可中途取消；大模型自动跳过特征边）

## 构建

```bash
# 依赖：esbuild 与本机已安装的 AIfix_contouring_front/node_modules
npm install
node build.mjs
# 可用 FRONTEND_MODULES 覆盖前端依赖目录
FRONTEND_MODULES=/path/to/AIfix_contouring_front/node_modules node build.mjs
```

## 来源与改动

- `src/stepParser.js` 来自 `AIfix_contouring_front/src/services/stepParser.js`：
  - `locateFile` 改为 `/vendor/stepviewer/occt-import-js.wasm`（支持 `window.STEPVIEWER_WASM_URL` 覆盖）
- `src/useThreeScene.js` 来自 `.../composables/useThreeScene.js`：
  - 两个 `@/utils` 导入改为本地 `utils.js`（函数原样内联）
- `src/viewer.js` 为工作台封装：`initParser / createViewer / load / setVisible / setOpacity / fitView / resetView / setStandardView / zoomBy / renderOnce / dispose`
  - 加载期间给 rAF 加 setTimeout 兜底（后台标签分帧构建不卡死）
  - 每次操作后同步重绘一次（rAF 被暂停时也有反馈）

升级前端 3D 逻辑时：重新拷贝两个源文件、重打上述补丁、`node build.mjs`，再覆盖 vendor 并升 `app.js` 里的 `stepviewer.js?v=`。
