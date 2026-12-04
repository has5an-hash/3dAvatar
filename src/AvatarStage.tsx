import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef
} from 'react';
import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  HemisphereLight,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HumanAvatar } from 'humanforge/human';
import type { HumanConfig, HumanPackage } from 'humanforge/human';

export type AvatarFocus =
  | 'body'
  | 'face'
  | 'leftHand'
  | 'rightHand'
  | 'leftNails'
  | 'rightNails'
  | 'leftThumb'
  | 'leftIndex'
  | 'leftMiddle'
  | 'leftRing'
  | 'leftPinky'
  | 'rightThumb'
  | 'rightIndex'
  | 'rightMiddle'
  | 'rightRing'
  | 'rightPinky';

export interface AvatarStageHandle {
  snapshot(): string | null;
  zoomIn(): void;
  zoomOut(): void;
  resetView(): void;
}

interface Props {
  pkg: HumanPackage;
  config: Partial<HumanConfig>;
  focus: AvatarFocus;
  onReady?: () => void;
  onError?: (message: string) => void;
}

interface StageState {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: PerspectiveCamera;
  avatar: HumanAvatar;
  pmrem: PMREMGenerator;
  environment: { texture: { dispose(): void } };
  yaw: number;
  pitch: number;
  zoom: number;
  focus: AvatarFocus;
  frame: number;
  ready: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const FINGER_NAMES: Record<string, string> = {
  Thumb: 'Thumb',
  Index: 'Index',
  Middle: 'Middle',
  Ring: 'Ring',
  Pinky: 'Pinky'
};

export const AvatarStage = forwardRef<AvatarStageHandle, Props>(function AvatarStage(
  { pkg, config, focus, onReady, onError },
  ref
) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<StageState | null>(null);
  const drawRef = useRef<() => void>(() => undefined);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  const paint = (s: StageState) => {
    if (!s.ready) return;
    s.avatar.group.updateMatrixWorld(true);

    const metrics = s.avatar.metrics();
    let target = new Vector3(0, metrics.height * 0.52, 0);
    let frameHeight = metrics.height * 1.12;

    if (s.focus === 'face') {
      const head = s.avatar.bones.find((bone) => /Head$/.test(bone.name));
      if (head) target = head.getWorldPosition(new Vector3());
      target.y -= 0.08;
      frameHeight = 0.42;
    } else if (s.focus === 'leftHand' || s.focus === 'rightHand' ||
               s.focus === 'leftNails' || s.focus === 'rightNails') {
      const side = s.focus.startsWith('right') ? 'Right' : 'Left';
      const hand = s.avatar.bones.find((bone) => bone.name === 'mixamorig:' + side + 'Hand');
      if (hand) target = hand.getWorldPosition(new Vector3());
      target.y += 0.035;
      frameHeight = s.focus.endsWith('Nails') ? 0.30 : 0.40;
    } else if (s.focus !== 'body') {
      const match = s.focus.match(/^(left|right)(Thumb|Index|Middle|Ring|Pinky)$/);
      if (match) {
        const side = match[1] === 'right' ? 'Right' : 'Left';
        const finger = FINGER_NAMES[match[2]];
        const boneName = 'mixamorig:' + side + 'Hand' + finger + '3';
        const bone = s.avatar.bones.find((item) => item.name === boneName);
        if (bone) target = bone.getWorldPosition(new Vector3());
        target.y += 0.012;
        frameHeight = 0.17;
      }
    }

    const distance = frameHeight / 2 /
      Math.tan((s.camera.fov * Math.PI) / 360) /
      Math.min(1, s.camera.aspect * 1.1) /
      s.zoom;
    const radial = distance * Math.cos(s.pitch);
    s.camera.position.set(
      target.x + Math.sin(s.yaw) * radial,
      target.y + Math.sin(s.pitch) * distance,
      target.z + Math.cos(s.yaw) * radial
    );
    s.camera.lookAt(target);
    s.renderer.render(s.scene, s.camera);
  };

  const draw = () => {
    const s = stageRef.current;
    if (!s || !s.ready || s.frame) return;
    s.frame = requestAnimationFrame(() => {
      s.frame = 0;
      paint(s);
    });
  };
  drawRef.current = draw;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance'
      });
    } catch (error) {
      onError?.('مرورگر یا دستگاه فعلی امکان اجرای WebGL را فراهم نکرد.');
      return;
    }

    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    Object.assign(renderer.domElement.style, {
      width: '100%',
      height: '100%',
      display: 'block',
      touchAction: 'none',
      cursor: 'grab',
      outline: 'none'
    });
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    scene.background = new Color('#111827');
    const pmrem = new PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.7;

    const key = new DirectionalLight('#fff1df', 2.0);
    key.position.set(1.6, 2.5, 3.2);
    const fill = new DirectionalLight('#c6d9ff', 0.75);
    fill.position.set(-2.5, 1.4, 1.8);
    const rim = new DirectionalLight('#b7c9ff', 1.05);
    rim.position.set(-1.5, 2.8, -2.5);
    scene.add(key, fill, rim, new HemisphereLight('#ffffff', '#a7a0a0', 0.55));

    const avatar = new HumanAvatar(pkg);
    avatar.textureSize = '1k';
    avatar.anisotropy = 4;
    avatar.normalMaps = true;
    scene.add(avatar.group);

    const state: StageState = {
      renderer,
      scene,
      camera: new PerspectiveCamera(24, 1, 0.05, 100),
      avatar,
      pmrem,
      environment,
      yaw: 0,
      pitch: 0,
      zoom: 1,
      focus,
      frame: 0,
      ready: false
    };
    stageRef.current = state;

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      state.camera.aspect = width / height;
      state.camera.updateProjectionMatrix();
      drawRef.current();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const pointers = new Map<number, { x: number; y: number }>();
    let pinchDistance = 0;
    const canvas = renderer.domElement;

    const onPointerDown = (event: PointerEvent) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      if (pointers.size === 2) {
        const points = Array.from(pointers.values());
        pinchDistance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;

      if (pointers.size === 1) {
        state.yaw -= (event.clientX - previous.x) * 0.008;
        state.pitch = clamp(state.pitch + (event.clientY - previous.y) * 0.005, -0.65, 0.65);
      } else if (pointers.size >= 2) {
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        const points = Array.from(pointers.values());
        const nextDistance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
        if (pinchDistance > 0) state.zoom = clamp(state.zoom * nextDistance / pinchDistance, 0.55, 3.2);
        pinchDistance = nextDistance;
        drawRef.current();
        return;
      }

      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      drawRef.current();
    };

    const onPointerUp = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchDistance = 0;
      canvas.style.cursor = pointers.size ? 'grabbing' : 'grab';
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      state.zoom = clamp(state.zoom * (event.deltaY > 0 ? 0.9 : 1.1), 0.55, 3.2);
      drawRef.current();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      if (state.frame) cancelAnimationFrame(state.frame);
      avatar.dispose();
      environment.texture.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
      stageRef.current = null;
    };
  }, [pkg]);

  const configKey = JSON.stringify(config);
  useEffect(() => {
    const state = stageRef.current;
    if (!state) return;
    let live = true;
    state.avatar.setConfig(config).then(() => {
      if (!live) return;
      state.ready = true;
      state.avatar.group.updateMatrixWorld(true);
      drawRef.current();
      readyRef.current?.();
    }).catch((error: unknown) => {
      if (!live) return;
      onError?.(error instanceof Error ? error.message : 'خطا در ساخت آواتار سه‌بعدی');
    });
    return () => {
      live = false;
    };
  }, [configKey, pkg]);

  useEffect(() => {
    const state = stageRef.current;
    if (!state) return;
    state.focus = focus;
    state.zoom = 1;
    state.pitch = 0;
    if (focus === 'leftHand' || focus === 'leftNails' || focus.startsWith('left')) state.yaw = -0.22;
    else if (focus === 'rightHand' || focus === 'rightNails' || focus.startsWith('right')) state.yaw = 0.22;
    else state.yaw = 0;
    drawRef.current();
  }, [focus]);

  useImperativeHandle(ref, () => ({
    snapshot() {
      const state = stageRef.current;
      if (!state || !state.ready) return null;
      paint(state);
      return state.renderer.domElement.toDataURL('image/png');
    },
    zoomIn() {
      const state = stageRef.current;
      if (!state) return;
      state.zoom = clamp(state.zoom * 1.18, 0.55, 3.2);
      drawRef.current();
    },
    zoomOut() {
      const state = stageRef.current;
      if (!state) return;
      state.zoom = clamp(state.zoom / 1.18, 0.55, 3.2);
      drawRef.current();
    },
    resetView() {
      const state = stageRef.current;
      if (!state) return;
      state.zoom = 1;
      state.pitch = 0;
      state.yaw = 0;
      drawRef.current();
    }
  }), []);

  return <div ref={hostRef} className="avatar-stage-canvas" />;
});
