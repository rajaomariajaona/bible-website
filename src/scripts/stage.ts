// The 3D phone that travels down the landing page. Started only when <html> has `stage-on`
// (wide screen, motion allowed, WebGL available; see Base.astro); otherwise the page shows
// the same screenshots inline.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Box3,
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

gsap.registerPlugin(ScrollTrigger);

/** Height of the phone in scene units; the layout sizes it to the viewport from this. */
const PHONE_H = 1.68;

// Ink wipe between two screenshots: the new one flows down the screen with an uneven, brush-like edge.
// The model's own screen face is the canvas, so its rounded corners come from the mesh.
const screenShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    // glTF UVs start at the top; the screenshots are loaded flipped, so turn v around.
    void main() { vUv = vec2(uv.x, 1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D uA; uniform sampler2D uB;
    uniform float uMix; uniform float uPlaneAspect;
    uniform float uAspectA; uniform float uAspectB;
    varying vec2 vUv;
    vec2 cover(vec2 uv, float texAspect) {
      vec2 s = texAspect > uPlaneAspect ? vec2(uPlaneAspect / texAspect, 1.0) : vec2(1.0, texAspect / uPlaneAspect);
      return (uv - 0.5) * s + 0.5;
    }
    void main() {
      // The 1080px shot shows at a quarter to half size; trilinear mipmaps then blur its small text.
      // A -0.75 LOD bias samples a sharper mip level without visible shimmer.
      vec4 a = texture2D(uA, cover(vUv, uAspectA), -0.75);
      vec4 b = texture2D(uB, cover(vUv, uAspectB), -0.75);
      float edge = 1.0 - vUv.y + 0.035 * sin(vUv.x * 9.0 + 1.3) + 0.02 * sin(vUv.x * 23.0);
      float t = smoothstep(edge - 0.06, edge, uMix * 1.12);
      gl_FragColor = mix(a, b, t);
      #include <colorspace_fragment>
    }`,
};

// public/models/phone.glb comes from Blender with its color and lighting baked into one texture
// (wine body, rose-gold camera ring), on its second UV set. It is drawn unlit, so no scene lights.
// The screen keeps the first UV set and shows the screenshots.
const SCREEN_MATERIAL = 'Screen';

/** A palette token from global.css, so the scene follows the site's colors. */
const tok = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** A soft wine shadow behind the phone, so it lifts off the light page. */
function shadowTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  const [r, g2, b] = (tok('--wine').slice(1).match(/../g) ?? []).map((h) => parseInt(h, 16));
  grad.addColorStop(0, `rgba(${r},${g2},${b},0.5)`);
  grad.addColorStop(1, `rgba(${r},${g2},${b},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

async function logoTexture(): Promise<Texture> {
  const img = new Image();
  img.src = '/logo.svg';
  await img.decode();
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  c.getContext('2d')!.drawImage(img, 0, 0, 512, 512);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export async function startStage(canvas: HTMLCanvasElement, shots: Record<string, string>) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6);

  const shadow = new Mesh(
    new PlaneGeometry(1.6, 3),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.35 }),
  );
  shadow.position.z = -1.2;

  const loader = new TextureLoader();
  const textures = new Map<string, Promise<Texture>>();
  const load = (key: string) => {
    if (!textures.has(key)) {
      textures.set(
        key,
        loader.loadAsync(shots[key]).then((t) => {
          t.colorSpace = SRGBColorSpace;
          t.anisotropy = renderer.capabilities.getMaxAnisotropy();
          return t;
        }),
      );
    }
    return textures.get(key)!;
  };
  const aspect = (t: Texture) => {
    const img = t.image as { width: number; height: number };
    return img.width / img.height;
  };

  const keys = Object.keys(shots);
  const firstKey = keys.includes('reader') ? 'reader' : keys[0];
  const [gltf, first, logo] = await Promise.all([new GLTFLoader().loadAsync('/models/phone.glb'), load(firstKey), logoTexture()]);

  // The model, repainted; its screen face becomes the screenshot canvas.
  const model = gltf.scene;
  const uniforms = {
    uA: { value: first },
    uB: { value: first },
    uMix: { value: 0 },
    uPlaneAspect: { value: 0.5 },
    uAspectA: { value: aspect(first) },
    uAspectB: { value: aspect(first) },
  };
  let screen: Mesh | undefined;
  let body: Mesh | undefined;
  model.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const { name, map } = o.material as MeshStandardMaterial;
    if (name === 'Case') body = o;
    if (name === SCREEN_MATERIAL) {
      screen = o;
      o.material = new ShaderMaterial({ ...screenShader, uniforms });
    } else {
      o.material = new MeshBasicMaterial({ map });
    }
  });
  const fit = new Group();
  fit.add(model);
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  model.position.sub(box.getCenter(new Vector3()));
  // Stretch the phone to the screenshots' ratio so no screen content is cropped. The screen keeps the model's own UVs.
  if (screen) {
    fit.updateMatrixWorld(true);
    const s = new Box3().setFromObject(screen).getSize(new Vector3());
    const stretch = s.x / s.y / aspect(first);
    fit.scale.set(PHONE_H / size.y / stretch, PHONE_H / size.y, PHONE_H / size.y / stretch);
    uniforms.uPlaneAspect.value = aspect(first);
  } else {
    fit.scale.setScalar(PHONE_H / size.y);
  }

  // The logo on the back, under the camera bump. The bump sticks out further, so sit on the body's back face.
  const back = new Mesh(new PlaneGeometry(0.34, 0.34), new MeshBasicMaterial({ map: logo, transparent: true }));
  back.rotation.y = Math.PI;
  fit.updateMatrixWorld(true);
  const backZ = body ? new Box3().setFromObject(body).min.z : -(size.z * fit.scale.z) / 2;
  back.position.set(0, -0.12, backZ - 0.004);

  const phone = new Group();
  phone.add(fit, back);
  scene.add(shadow, phone);

  // Screen swaps: one ink wipe at a time, the latest request wins.
  let current = firstKey;
  let wanted = current;
  let wiping = false;
  async function show(key: string) {
    wanted = key;
    if (wiping || key === current || !shots[key]) return;
    wiping = true;
    const t = await load(key);
    uniforms.uB.value = t;
    uniforms.uAspectB.value = aspect(t);
    uniforms.uMix.value = 0;
    await gsap.to(uniforms.uMix, { value: 1, duration: 0.9, ease: 'expo.out' });
    uniforms.uA.value = t;
    uniforms.uAspectA.value = aspect(t);
    uniforms.uMix.value = 0;
    current = key;
    wiping = false;
    if (wanted !== current) show(wanted);
  }
  // Warm the next textures without blocking the first frame.
  keys.forEach((k) => setTimeout(() => load(k), 400));

  // Layout: the phone sits over the right part of the page, sized to the viewport height.
  const pose = { x: 0, y: 0, ry: -0.35, rx: 0.06, flip: 0, scale: 1, lift: -2.6 };
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const visibleH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    // Centered over the tinted panel in columns 7 to 12.
    pose.x = visibleH * camera.aspect * 0.25;
    pose.scale = (visibleH * 0.74) / PHONE_H;
  }
  resize();
  window.addEventListener('resize', resize);

  // Entrance: rises into place once.
  gsap.to(pose, { lift: 0, ry: -0.22, duration: 1.8, ease: 'expo.out', delay: 0.15 });

  // Each section names the shots it shows; a section with two splits its scroll between them.
  document.querySelectorAll<HTMLElement>('[data-shots]').forEach((el) => {
    const list = el.dataset.shots!.split(',');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (self) => self.isActive && show(list[0]),
      onUpdate: (self) => show(list[Math.min(list.length - 1, Math.floor(self.progress * list.length))]),
    });
  });

  // The whole scroll sways the phone; "Yours" turns it around to its back.
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      gsap.to(pose, { ry: -0.22 + Math.sin(self.progress * Math.PI * 5) * 0.3, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
    },
  });
  const turn = document.querySelector<HTMLElement>('[data-turn]');
  if (turn) {
    gsap.to(pose, {
      flip: Math.PI,
      ease: 'none',
      scrollTrigger: { trigger: turn, start: 'top 75%', end: 'center 50%', scrub: 0.6 },
    });
    gsap.to(pose, {
      flip: Math.PI * 2,
      ease: 'none',
      immediateRender: false,
      scrollTrigger: { trigger: turn, start: 'bottom 70%', end: 'bottom 20%', scrub: 0.6 },
    });
  }
  // Fades out over the footer so it never sits on the legal links.
  const footer = document.querySelector('footer');
  if (footer) {
    gsap.to(canvas, { autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: footer, start: 'top bottom', end: 'top 60%', scrub: true } });
  }

  // A little parallax from the pointer, eased in the render loop.
  const pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  });
  const tilt = { x: 0, y: 0 };

  let running = true;
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  const start = performance.now();
  function frame(now: number) {
    if (!running) return;
    const t = (now - start) / 1000;
    tilt.x += (pointer.y * 0.18 - tilt.x) * 0.05;
    tilt.y += (pointer.x * 0.3 - tilt.y) * 0.05;
    phone.position.set(pose.x, pose.lift + Math.sin(t * 0.9) * 0.035, 0);
    phone.rotation.set(pose.rx + tilt.x, pose.ry + pose.flip + tilt.y, Math.sin(t * 0.6) * 0.015);
    phone.scale.setScalar(pose.scale);
    shadow.position.x = pose.x + 0.15;
    shadow.position.y = pose.lift * 0.6 - 0.15;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.documentElement.classList.add('stage-ready');
}
