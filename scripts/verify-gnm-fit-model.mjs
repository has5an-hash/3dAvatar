import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { GNMHeadModel } from '../src/gnm/GNMModel.js';

const modelPath = resolve('public/models/gnm_head_fit_lite.bin');
const uvPath = resolve('public/models/gnm_head_uvs.bin');
const modelBytes = await readFile(modelPath);
const uvBytes = await readFile(uvPath);
const dataUrl = (bytes) => 'data:application/octet-stream;base64,' + bytes.toString('base64');

const model = await GNMHeadModel.load(dataUrl(modelBytes));
assert.equal(model.meta.gnmVersion, '3.0', 'Unexpected GNM version');
assert.equal(model.numVertices, 17_821, 'Unexpected GNM vertex count');
assert.equal(model.identityDim, 24, 'Fit model must contain exactly 24 identity components');
assert.equal(model.expressionDim, 0, 'Fit-only model should omit expression components');

const hasUvs = await model.loadUvs(dataUrl(uvBytes));
assert.equal(hasUvs, true, 'GNM UV sidecar did not attach');
assert.ok(model.numRenderVertices >= model.numVertices, 'Render vertex count is invalid');
assert.ok(model.triangles.length > 10_000, 'GNM triangle topology is missing');

const vertices = new Float32Array(model.numRenderVertices * 3);
model.setIdentityVector(new Float32Array(model.identityDim));
model.computeVertices(vertices);
assert.ok(vertices.length > 30_000, 'GNM output mesh is unexpectedly small');
assert.ok(vertices.every(Number.isFinite), 'Base GNM mesh contains non-finite coordinates');

let minX = Infinity, minY = Infinity, minZ = Infinity;
let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
for (let i = 0; i < vertices.length; i += 3) {
  minX = Math.min(minX, vertices[i]); maxX = Math.max(maxX, vertices[i]);
  minY = Math.min(minY, vertices[i + 1]); maxY = Math.max(maxY, vertices[i + 1]);
  minZ = Math.min(minZ, vertices[i + 2]); maxZ = Math.max(maxZ, vertices[i + 2]);
}
assert.ok(maxX - minX > 0.1 && maxY - minY > 0.1 && maxZ - minZ > 0.05, 'GNM mesh bounds are invalid');

const baseline = Float32Array.from(vertices);
const changedIdentity = new Float32Array(model.identityDim);
changedIdentity[0] = 0.5;
model.setIdentityVector(changedIdentity);
model.computeVertices(vertices);
let changedCoordinates = 0;
for (let i = 0; i < vertices.length; i++) {
  if (Math.abs(vertices[i] - baseline[i]) > 1e-8) changedCoordinates++;
}
assert.ok(changedCoordinates > 100, 'Identity coefficients did not deform the generated mesh');

console.log(
  'GNM runtime verification passed: ' +
  model.numVertices.toLocaleString('en-US') + ' base vertices, ' +
  model.numRenderVertices.toLocaleString('en-US') + ' UV render vertices, ' +
  model.identityDim + ' identity coefficients, ' +
  (modelBytes.length / 1_000_000).toFixed(2) + ' MB model, ' +
  (uvBytes.length / 1_000_000).toFixed(2) + ' MB UV sidecar.'
);
