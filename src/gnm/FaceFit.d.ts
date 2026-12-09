import type { GNMHeadModel } from './GNMModel.js';
export interface FaceFitResult {
  identity: Float32Array;
  transform: { scale: number; rotation: Float64Array; translation: Float64Array };
  points: number;
  components: number;
  rmsBefore: number;
  rmsAfter: number;
  peak: number;
}
export interface FaceLandmark { x: number; y: number; z: number; }
export function fitIdentity(model: GNMHeadModel, landmarks: readonly FaceLandmark[], aspect: number, options?: Record<string, unknown>): FaceFitResult;
