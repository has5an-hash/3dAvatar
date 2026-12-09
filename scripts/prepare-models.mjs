import { access, cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageWasm = resolve(root, 'node_modules/@mediapipe/tasks-vision/wasm');
const publicModels = resolve(root, 'public/models');
const publicWasm = resolve(publicModels, 'mediapipe/wasm');
const modelFile = resolve(publicModels, 'face_landmarker.task');
const modelUrl = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

await mkdir(publicWasm, { recursive: true });
await cp(packageWasm, publicWasm, { recursive: true, force: true });
let exists = false;
try { await access(modelFile); exists = true; } catch { exists = false; }
if (!exists) {
  console.log('Downloading Face Landmarker model for local hosting...');
  const response = await fetch(modelUrl);
  if (!response.ok) throw new Error('Face Landmarker download failed: HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 500_000) throw new Error('Face Landmarker download looks incomplete.');
  await writeFile(modelFile, bytes);
}
console.log('MediaPipe WASM and Face Landmarker model are ready under public/models/.');
