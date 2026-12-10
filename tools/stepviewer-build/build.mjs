import esbuild from 'esbuild';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_MODULES = process.env.FRONTEND_MODULES || 'E:/Project_VSCode/AIfix_contouring_front/node_modules';

(async () => {
  fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
  const res = await esbuild.build({
    entryPoints: [path.join(__dirname, 'src/viewer.js')],
    bundle: true,
    format: 'iife',
    globalName: 'StepViewerBundle',
    outfile: path.join(__dirname, 'dist/stepviewer.js'),
    minify: true,
    target: ['es2020'],
    nodePaths: [FRONTEND_MODULES],
    alias: { fs: path.join(__dirname, 'stubs/empty.cjs'), path: path.join(__dirname, 'stubs/empty.cjs') },
    define: { global: 'window' },
    legalComments: 'none',
    logLevel: 'info',
  });
  const js = path.join(__dirname, 'dist/stepviewer.js');
  const wasmSrc = path.join(FRONTEND_MODULES, 'occt-import-js/dist/occt-import-js.wasm');
  const wasmDst = path.join(__dirname, 'dist/occt-import-js.wasm');
  fs.copyFileSync(wasmSrc, wasmDst);
  console.log('built:', js, (fs.statSync(js).size / 1024 / 1024).toFixed(2) + 'MB');
  console.log('wasm:', wasmDst, (fs.statSync(wasmDst).size / 1024 / 1024).toFixed(2) + 'MB');
  if (res.warnings.length) console.log('warnings:', res.warnings.slice(0, 5));
})().catch((e) => { console.error(e); process.exit(1); });
