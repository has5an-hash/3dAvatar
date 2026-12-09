import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = resolve(root, 'public/models');
const outputModel = resolve(outputDir, 'gnm_head_fit_lite.bin');
const outputUvs = resolve(outputDir, 'gnm_head_uvs.bin');
const markerPath = resolve(outputDir, 'gnm_fit_model_revision.txt');

const revision = '35ab2adcfd38ebc8741b89c8fa96b19e39076cf8';
const base = 'https://cdn.jsdelivr.net/gh/xrblocks/assets-gnm@' + revision + '/';
const modelUrl = base + 'gnm_head_web.bin';
const uvsUrl = base + 'gnm_head_uvs.bin';
const expectedModelBytes = 34_937_952;
const expectedUvsBytes = 396_732;
const identityComponents = 24;
const marker = revision + '\nidentity-components=' + identityComponents + '\n';

async function exists(path) {
  try { await access(path); return true; } catch { return false; }
}

async function download(url, expectedBytes, label) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(label + ' download failed: HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length !== expectedBytes) {
    throw new Error(label + ' size mismatch: expected ' + expectedBytes + ', got ' + bytes.length);
  }
  return bytes;
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  if (await exists(outputModel) && await exists(outputUvs) && await exists(markerPath)) {
    const currentMarker = await readFile(markerPath, 'utf8');
    if (currentMarker === marker) {
      console.log('Compact GNM fit model already prepared for pinned revision ' + revision + '.');
      return;
    }
  }

  console.log('Downloading pinned GNM head source model for build-time pruning...');
  const [source, uvs] = await Promise.all([
    download(modelUrl, expectedModelBytes, 'GNM head model'),
    download(uvsUrl, expectedUvsBytes, 'GNM UV sidecar')
  ]);

  if (source.toString('ascii', 0, 4) !== 'GNMW') throw new Error('GNM model container magic is invalid.');
  const version = source.readUInt32LE(4);
  if (version !== 1) throw new Error('Unsupported GNM model container version: ' + version);
  const headerLength = source.readUInt32LE(8);
  const payloadStart = 12 + headerLength;
  const header = JSON.parse(source.subarray(12, payloadStart).toString('utf8'));
  if (header.meta?.gnmVersion !== '3.0' || header.meta?.variant !== 'head') {
    throw new Error('Unexpected GNM model variant or version.');
  }
  if (header.meta.identityDim < identityComponents || header.meta.numVertices !== 17_821) {
    throw new Error('GNM source model dimensions do not match the pinned fitting correspondence.');
  }

  header.meta.identityDim = identityComponents;
  header.meta.identityNames = header.meta.identityNames.slice(0, identityComponents);
  header.meta.expressionDim = 0;
  header.meta.expressionNames = [];

  const chunks = [];
  let nextOffset = 0;
  const compactSections = [];
  const alignmentByDtype = { float32: 4, int32: 4, uint16: 2, int8: 1, uint8: 1 };
  for (const section of header.sections) {
    const start = payloadStart + section.offset;
    const end = start + section.byteLength;
    let data = source.subarray(start, end);

    if (section.name === 'joint_identity_basis') {
      data = data.subarray(0, identityComponents * header.meta.numJoints * 3 * 4);
    } else if (section.name === 'identity_basis') {
      data = data.subarray(0, identityComponents * header.meta.numVertices * 3);
    } else if (section.name === 'identity_scales') {
      data = data.subarray(0, identityComponents * 4);
    } else if (section.name === 'expression_basis' || section.name === 'expression_scales') {
      data = Buffer.alloc(0);
    }

    const alignment = alignmentByDtype[section.dtype];
    if (!alignment) throw new Error('Unsupported GNM section dtype: ' + section.dtype);
    const padding = (alignment - (nextOffset % alignment)) % alignment;
    if (padding) {
      chunks.push(Buffer.alloc(padding));
      nextOffset += padding;
    }
    compactSections.push({ ...section, offset: nextOffset, byteLength: data.length });
    chunks.push(data);
    nextOffset += data.length;
  }

  const required = ['joint_identity_basis', 'identity_basis', 'identity_scales', 'expression_basis', 'expression_scales'];
  for (const name of required) {
    if (!compactSections.some((section) => section.name === name)) {
      throw new Error('Required GNM section is missing: ' + name);
    }
  }
  header.sections = compactSections;

  let headerText = JSON.stringify(header);
  while ((12 + Buffer.byteLength(headerText, 'utf8')) % 4 !== 0) headerText += ' ';
  const headerBytes = Buffer.from(headerText, 'utf8');
  const prefix = Buffer.alloc(12);
  prefix.write('GNMW', 0, 'ascii');
  prefix.writeUInt32LE(1, 4);
  prefix.writeUInt32LE(headerBytes.length, 8);
  const compact = Buffer.concat([prefix, headerBytes, ...chunks]);

  if (compact.length > 3_000_000) {
    throw new Error('Pruned GNM asset is unexpectedly large: ' + compact.length + ' bytes.');
  }

  await writeFile(outputModel, compact);
  await writeFile(outputUvs, uvs);
  await writeFile(markerPath, marker);
  console.log(
    'Prepared compact GNM fit model: ' +
    (source.length / 1_000_000).toFixed(2) + ' MB → ' +
    (compact.length / 1_000_000).toFixed(2) + ' MB; ' +
    identityComponents + ' head identity components.'
  );
}

await main();
