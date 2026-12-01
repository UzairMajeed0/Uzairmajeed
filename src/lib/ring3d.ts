/**
 * Hero ring in real 3D: 36 thick, rounded chrome blades on a circle, rendered
 * with a physical material (clearcoat + iridescence) under studio lighting.
 * The blades twist in a travelling wave, the ring turns, tilts towards the
 * pointer and spins faster when clicked. Loaded lazily after first paint.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  Clock,
  Color,
  DirectionalLight,
  Group,
  InstancedMesh,
  Matrix4,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const COUNT = 36;
const RADIUS = 0.92;
const BLADE = { length: 0.78, width: 0.36, thickness: 0.075 };

export type Ring3D = {
  setPointer: (x: number, y: number) => void;
  setScroll: (p: number) => void;
  spin: () => void;
  destroy: () => void;
};

export function createRing3D(canvas: HTMLCanvasElement): Ring3D | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6.3);

  // Studio lights: soft key from top left, pink fill from bottom right, violet rim from behind.
  scene.add(new AmbientLight(0xffffff, 0.08));
  const key = new DirectionalLight(0xffffff, 3.8);
  key.position.set(-3, 4, 5);
  const fill = new DirectionalLight(0xff9fd8, 2.2);
  fill.position.set(4, -3, 2.5);
  const rim = new DirectionalLight(0xb7a8ff, 4.5);
  rim.position.set(0, 1, -5);
  scene.add(key, fill, rim);

  // One rounded, lens-shaped blade, instanced 36 times.
  const geometry = new SphereGeometry(1, 64, 32);
  const material = new MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.82,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    iridescence: 0.65,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [150, 450],
    envMapIntensity: 1.45,
  });
  const blades = new InstancedMesh(geometry, material, COUNT);
  const tint = new Color();
  for (let i = 0; i < COUNT; i++) {
    const a = (i / COUNT) * Math.PI * 2;
    // Violet on the upper left, pink on the lower right.
    const h = 0.755 + 0.06 * Math.sin(a - 0.6);
    tint.setHSL(h, 0.62, 0.33 + 0.11 * Math.sin(a + 2.2));
    blades.setColorAt(i, tint);
  }

  const ring = new Group();
  ring.add(blades);
  const tilt = new Group();
  tilt.add(ring);
  tilt.rotation.set(-0.42, 0.28, 0);
  scene.add(tilt);

  const mRot = new Matrix4();
  const mPos = new Matrix4().makeTranslation(RADIUS, 0, 0);
  const mLean = new Matrix4().makeRotationZ(-0.52);
  const mTwist = new Matrix4();
  const mScale = new Matrix4().makeScale(BLADE.length / 2, BLADE.width / 2, BLADE.thickness / 2);
  const m = new Matrix4();

  const layout = (t: number) => {
    for (let i = 0; i < COUNT; i++) {
      const a = (i / COUNT) * Math.PI * 2;
      const twist = 0.85 + 0.6 * Math.sin(t * 0.8 - i * 0.34);
      mRot.makeRotationZ(a);
      mTwist.makeRotationX(twist);
      m.copy(mRot).multiply(mPos).multiply(mLean).multiply(mTwist).multiply(mScale);
      blades.setMatrixAt(i, m);
    }
    blades.instanceMatrix.needsUpdate = true;
  };
  layout(0);

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  let px = 0, py = 0, scroll = 0, boost = 0, spinAngle = 0, time = 0;
  const target = new Vector3();
  const clock = new Clock();
  let raf = 0;

  const loop = () => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible || document.hidden) return;
    time += dt;
    boost *= 0.96;
    spinAngle += dt * (0.14 + boost);
    ring.rotation.z = -spinAngle;
    layout(time);

    target.set(-0.42 + py * 0.35 + scroll * 0.5, 0.28 + px * 0.45, 0);
    tilt.rotation.x += (target.x - tilt.rotation.x) * 0.05;
    tilt.rotation.y += (target.y - tilt.rotation.y) * 0.05;
    tilt.position.y = Math.sin(time * 0.9) * 0.05 + scroll * 0.3;

    renderer.render(scene, camera);
  };
  loop();
  canvas.dataset.ready = "true";

  return {
    setPointer(x, y) {
      px = x;
      py = y;
    },
    setScroll(p) {
      scroll = p;
    },
    spin() {
      boost = 3.2;
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      geometry.dispose();
      material.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      delete canvas.dataset.ready;
    },
  };
}
