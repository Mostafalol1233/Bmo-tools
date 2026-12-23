import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/examples/jsm/exporters/OBJExporter.js';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_INPUT_BYTES = 100 * 1024 * 1024;
const MAX_VERTICES = 5_000_000;
const MAX_TRIANGLES = 2_000_000;
const GLB_MIME = 'model/gltf-binary';
const OBJ_MIME = 'text/plain;charset=utf-8';
const STL_MIME = 'model/stl';

type ModelTool = { id: string; op: string };
type SupportedInput = 'glb' | 'gltf' | 'fbx' | 'obj' | 'stl';
type OutputFormat = 'glb' | 'obj' | 'stl';
type GltfParseResult = { scene: THREE.Group };

function extension(name: string): string {
  return name.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? '';
}

function inputFormat(file: File): SupportedInput {
  const ext = extension(file.name);
  if (ext === 'glb' || ext === 'gltf' || ext === 'fbx' || ext === 'obj' || ext === 'stl') return ext;
  const mime = file.type.toLowerCase();
  if (mime === GLB_MIME || mime === 'application/octet-stream') {
    throw new Error('The model extension is required so GLB, FBX, OBJ, and STL can be identified safely.');
  }
  throw new Error('Unsupported 3D input. Choose a .glb, self-contained .gltf, .fbx, .obj, or .stl file.');
}

function outputFormat(tool: ModelTool, values: Record<string, string>): OutputFormat {
  const requested = (values.format || values.outputFormat || values.to || '').trim().toLowerCase().replace(/^\./, '');
  const fromOperation = (tool.op || tool.id).toLowerCase().match(/(?:to|convert)(glb|obj|stl)$/)?.[1];
  const format = requested || fromOperation || '';
  if (format !== 'glb' && format !== 'obj' && format !== 'stl') {
    throw new Error('Choose an output format: glb, obj, or stl.');
  }
  return format;
}

function validateInput(file: File, format: SupportedInput) {
  if (file.size > MAX_INPUT_BYTES) throw new Error('3D input files are limited to 100 MB.');
  if (file.size === 0) throw new Error('The selected 3D file is empty.');
  if (format === 'gltf') return;
  if (format === 'obj' || format === 'fbx' || format === 'stl') return;
}

function rejectExternalGltfResources(json: unknown) {
  if (!json || typeof json !== 'object') throw new Error('The GLTF JSON is invalid.');
  const document = json as { buffers?: Array<{ uri?: unknown }>; images?: Array<{ uri?: unknown }> };
  const external = [
    ...(document.buffers ?? []).map((entry) => entry.uri),
    ...(document.images ?? []).map((entry) => entry.uri),
  ].filter((uri): uri is string => typeof uri === 'string' && !uri.startsWith('data:'));
  if (external.length) {
    throw new Error('This converter accepts only self-contained .gltf files; external buffers or images are not supported. Use a .glb or embed the .gltf resources as data URIs.');
  }
}

function parseGltf(loader: GLTFLoader, data: ArrayBuffer, file: File): Promise<THREE.Group> {
  let source = data;
  if (extension(file.name) === 'gltf') {
    let json: unknown;
    try { json = JSON.parse(new TextDecoder().decode(new Uint8Array(data))); }
    catch { throw new Error('Could not parse the GLTF JSON document.'); }
    rejectExternalGltfResources(json);
    source = data;
  }
  return new Promise((resolve, reject) => {
    try {
      loader.parse(source, '', (result: GltfParseResult) => resolve(result.scene), (error: unknown) => reject(error instanceof Error ? error : new Error('The GLTF loader rejected this model.')));
    } catch (error) { reject(error); }
  });
}

async function importScene(file: File, format: SupportedInput): Promise<THREE.Group> {
  const bytes = await file.arrayBuffer();
  try {
    if (format === 'gltf' || format === 'glb') return parseGltf(new GLTFLoader(), bytes, file);
    if (format === 'fbx') return new FBXLoader().parse(bytes, '') as THREE.Group;
    if (format === 'obj') return new OBJLoader().parse(await file.text());
    const geometry = new STLLoader().parse(bytes);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xb0b0b0 }));
    const scene = new THREE.Group();
    scene.add(mesh);
    return scene;
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'the loader rejected the data';
    throw new Error(`Could not decode ${format.toUpperCase()} model: ${detail}`);
  }
}

function validateScene(scene: THREE.Object3D) {
  let vertices = 0;
  let triangles = 0;
  scene.traverse((object: THREE.Object3D) => {
    const mesh = object as THREE.Mesh;
    const geometry = mesh.geometry as THREE.BufferGeometry | undefined;
    const position = geometry?.getAttribute?.('position');
    if (!position) return;
    vertices += position.count;
    const indexCount = geometry?.index?.count ?? position.count;
    triangles += Math.floor(indexCount / 3);
  });
  if (vertices < 1 || triangles < 1) throw new Error('The model contains no usable triangle geometry.');
  if (vertices > MAX_VERTICES || triangles > MAX_TRIANGLES) {
    throw new Error(`The decoded model is too large (maximum ${MAX_VERTICES.toLocaleString()} vertices and ${MAX_TRIANGLES.toLocaleString()} triangles).`);
  }
  return { vertices, triangles };
}

function exportGltf(scene: THREE.Object3D): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    try {
      new GLTFExporter().parse(scene, (result: ArrayBuffer | object) => {
        if (!(result instanceof ArrayBuffer)) { reject(new Error('The GLB exporter returned JSON instead of binary data.')); return; }
        resolve(new Uint8Array(result));
      }, (error: unknown) => reject(error instanceof Error ? error : new Error('The GLB exporter failed.')), { binary: true, onlyVisible: false });
    } catch (error) { reject(error); }
  });
}

function exportStl(scene: THREE.Object3D): Uint8Array {
  const result = new STLExporter().parse(scene, { binary: true });
  if (result instanceof DataView) return new Uint8Array(result.buffer, result.byteOffset, result.byteLength);
  if (result instanceof ArrayBuffer) return new Uint8Array(result);
  return new Uint8Array(result as ArrayBufferLike);
}

async function outputFor(format: OutputFormat, stem: string, scene: THREE.Group) {
  if (format === 'glb') return makeOutput(`${stem}.glb`, await exportGltf(scene), GLB_MIME);
  if (format === 'obj') return makeOutput(`${stem}.obj`, new OBJExporter().parse(scene), OBJ_MIME);
  return makeOutput(`${stem}.stl`, exportStl(scene), STL_MIME);
}

export async function runNextThreeTool(tool: { id: string; op: string }, files: File[], values: Record<string, string>): Promise<RunResult> {
  const file = requireFile(files);
  const format = outputFormat(tool, values);
  const sourceFormat = inputFormat(file);
  validateInput(file, sourceFormat);
  if (sourceFormat === format) throw new Error(`The input is already ${format.toUpperCase()}; choose a different output format.`);
  const scene = await importScene(file, sourceFormat);
  const counts = validateScene(scene);
  const output = await outputFor(format, fileStem(file), scene);
  const animationNote = sourceFormat === 'gltf' || sourceFormat === 'glb'
    ? 'GLTF animations are not included because this converter exports the imported scene geometry.'
    : 'Animation data is not present in this format.';
  const formatNote = format === 'glb'
    ? 'GLB preserves the imported scene hierarchy and basic materials where supported.'
    : format === 'obj'
      ? 'OBJ preserves geometry and basic vertex colors where supported; materials, textures, skinning, and animation are not represented by this single-file export.'
      : 'STL contains triangle geometry only; materials, textures, hierarchy, and animation are not represented.';
  return {
    files: [output],
    summary: `${sourceFormat.toUpperCase()} model converted to ${format.toUpperCase()}.`,
    detail: `${counts.vertices.toLocaleString()} vertices and ${counts.triangles.toLocaleString()} triangles. ${formatNote} ${animationNote}`,
  };
}
