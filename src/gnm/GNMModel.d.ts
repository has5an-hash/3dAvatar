export class GNMHeadModel {
  static load(url: string, onProgress?: (progress: number) => void): Promise<GNMHeadModel>;
  meta: Record<string, any>;
  numVertices: number;
  numRenderVertices: number;
  numJoints: number;
  identityDim: number;
  expressionDim: number;
  identityBasis: Int8Array;
  identityScales: Float32Array;
  materialId: Uint8Array;
  triangles: Uint16Array;
  uvTriangles: Uint16Array | null;
  vertexUvs: Float32Array | null;
  uvSource: Uint16Array | null;
  hasUvs: boolean;
  setIdentityVector(values: ArrayLike<number>): void;
  computeVertices(out: Float32Array): void;
  loadUvs(url: string): Promise<boolean>;
  weldSeamNormals(normals: Float32Array): void;
}
