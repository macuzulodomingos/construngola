// Constungola hero: the house photo is projected onto a 3D shape of its own walls and ground,
// so a real camera can circle and push in. It starts as a glowing line drawing of itself,
// a scan line builds it into the real house, then the lights come on.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export interface Hero3D {
  setProgress(p: number): void;
  setActive(on: boolean): void;
  dispose(): void;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const sm = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

function radialTex(size: number, stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---- how the photo was "taken": a virtual camera, and where the front corner of the house sits in it ----
const HOUSE_SRC = "/assets/house.webp";
const HOUSE_PX = 740; // source image size, for edge detection
const CAP_FOV = 32; // degrees, vertical (image is square)
const CAP_PITCH = -0.27; // looking down a little, like the photo
const CORNER_U = 0.672; // front vertical corner of the house, across the image (0 left, 1 right)
const CORNER_V = 0.878; // where that corner meets the ground, down the image (0 top, 1 bottom)
const CORNER_DIST = 20; // distance from the capture camera to that corner
const ALPHA_L = THREE.MathUtils.degToRad(36); // left wall turns away from the camera by this much
const ALPHA_R = THREE.MathUtils.degToRad(52); // right wall

const HOUSE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

const HOUSE_FRAG = /* glsl */ `
  uniform sampler2D map; uniform vec2 texel; uniform float draw, build, lights, time; uniform vec3 line;
  varying vec2 vUv;
  float lum(vec4 c){ return dot(c.rgb, vec3(.3,.59,.11)) * c.a; }
  void main(){
    vec4 c = texture2D(map, vUv);
    // edges of the photo, for the blueprint drawing
    float gx = lum(texture2D(map, vUv + vec2(texel.x,0.))) - lum(texture2D(map, vUv - vec2(texel.x,0.)));
    float gy = lum(texture2D(map, vUv + vec2(0.,texel.y))) - lum(texture2D(map, vUv - vec2(0.,texel.y)));
    float ga = texture2D(map, vUv + vec2(texel.x,0.)).a - texture2D(map, vUv - vec2(texel.x,0.)).a
             + texture2D(map, vUv + vec2(0.,texel.y)).a - texture2D(map, vUv - vec2(0.,texel.y)).a;
    float edge = clamp(smoothstep(0.05, 0.22, length(vec2(gx, gy))) + smoothstep(0.2, 0.6, abs(ga)), 0., 1.);
    // the drawing sweeps in diagonally
    float sweep = (vUv.x * .55 + (1. - vUv.y) * .45);
    float drawn = smoothstep(sweep - .02, sweep + .02, draw * 1.08);
    // the build line rises from the ground
    float b = build * 1.12 - .04;
    float solid = smoothstep(b + .004, b - .004, vUv.y);
    float band = smoothstep(.045, 0., abs(vUv.y - b)) * step(.001, build) * step(build, .999);
    // dusk before the lights, warm windows after
    float warm = smoothstep(.06, .22, c.r - c.b) * smoothstep(.45, .85, dot(c.rgb, vec3(.33)));
    vec3 col = c.rgb * mix(vec3(.62,.68,.8), vec3(1.), .35 + .65 * lights);
    col = mix(col, col * vec3(.32,.36,.46), warm * (1. - lights));
    col += c.rgb * warm * lights * (1.1 + .05 * sin(time * .0013));
    vec3 bp = line * edge * drawn * (1. - solid);
    vec3 outc = col * solid + bp + line * band * c.a * 1.4;
    float a = max(c.a * solid, max(edge * drawn * (1. - solid) * .95, band * c.a));
    if (a < .02) discard;
    gl_FragColor = vec4(outc, a);
  }`;

const SKY_VERT = /* glsl */ `
  varying vec3 vP;
  void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 top, mid, hor, glow; uniform float warmth; varying vec3 vP;
  void main(){
    float y = vP.y;
    vec3 c = mix(hor, mid, smoothstep(-.02, .2, y));
    c = mix(c, top, smoothstep(.2, .8, y));
    float g = exp(-max(y, 0.) * 14.) * smoothstep(-.6, .4, -vP.z) * (.35 + .45 * warmth);
    c = mix(c, glow, g * .55);
    gl_FragColor = vec4(c, 1.);
  }`;

export function start({ host, onReady }: { host: HTMLElement; onReady?: () => void }): Hero3D {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(new THREE.Color("#0f2c55"), 0.011);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 900);

  // ---------- capture camera and the house shape ----------
  const tanH = Math.tan(THREE.MathUtils.degToRad(CAP_FOV / 2));
  const qCap = new THREE.Quaternion().setFromEuler(new THREE.Euler(CAP_PITCH, 0, 0, "YXZ"));
  const rayDir = (u: number, v: number, out: THREE.Vector3) =>
    out.set((u - 0.5) * 2 * tanH, (0.5 - v) * 2 * tanH, -1).applyQuaternion(qCap).normalize();

  const O = rayDir(CORNER_U, CORNER_V, new THREE.Vector3()).multiplyScalar(CORNER_DIST); // corner base, capture space
  const L = new THREE.Vector3(-Math.cos(ALPHA_L), 0, -Math.sin(ALPHA_L));
  const R = new THREE.Vector3(Math.cos(ALPHA_R), 0, -Math.sin(ALPHA_R));
  const nL = new THREE.Vector3(L.z, 0, -L.x).normalize();
  const nR = new THREE.Vector3(R.z, 0, -R.x).normalize();

  // world = capture space moved so the corner base is the origin
  const capPos = O.clone().negate();
  const SEG = 180;
  const geo = new THREE.PlaneGeometry(1, 1, SEG, SEG);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const d = new THREE.Vector3();
  let topY = 0;
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i);
    const vImg = 1 - uv.getY(i);
    rayDir(u, vImg, d);
    const sL = O.dot(nL) / d.dot(nL);
    const sR = O.dot(nR) / d.dot(nR);
    let s = Math.max(sL > 0 ? sL : 0, sR > 0 ? sR : 0); // the wedge faces the camera with its corner
    if (d.y < -1e-4) {
      const sG = O.y / d.y; // ground in front of the walls
      if (sG > 0) s = Math.min(s || sG, sG);
    }
    s = clamp(s || CORNER_DIST * 2.5, CORNER_DIST * 0.6, CORNER_DIST * 2.5);
    const x = d.x * s - O.x;
    const y = d.y * s - O.y;
    const z = d.z * s - O.z;
    pos.setXYZ(i, x, y, z);
    if (vImg > 0.04 && vImg < 0.08 && Math.abs(u - 0.6) < 0.05) topY = Math.max(topY, y);
  }
  geo.computeBoundingSphere();
  const HOUSE_H = Math.max(topY, 8);

  let texReady = false;
  const tex = new THREE.TextureLoader().load(HOUSE_SRC, () => {
    texReady = true;
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const houseMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: {
      map: { value: tex },
      texel: { value: new THREE.Vector2(1 / HOUSE_PX, 1 / HOUSE_PX) },
      draw: { value: 0 },
      build: { value: 0 },
      lights: { value: 0 },
      time: { value: 0 },
      line: { value: new THREE.Color(1.5, 0.68, 0.24) },
    },
    vertexShader: HOUSE_VERT,
    fragmentShader: HOUSE_FRAG,
  });
  const house = new THREE.Mesh(geo, houseMat);
  house.renderOrder = 2;
  scene.add(house);

  // footprint and pivot
  const center = new THREE.Vector3().addScaledVector(L, 6.5).addScaledVector(R, 3.2);
  const LOOK_Y = HOUSE_H * 0.45;

  // ---------- sky ----------
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      top: { value: new THREE.Color("#06152b") },
      mid: { value: new THREE.Color("#14396c") },
      hor: { value: new THREE.Color("#55658a") },
      glow: { value: new THREE.Color("#fc8d3d") },
      warmth: { value: 0 },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));

  {
    const r = rng(7);
    const n = 600;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = r() * Math.PI * 2;
      const ph = 0.12 + r() * 1.3;
      p[i * 3] = Math.cos(th) * Math.cos(ph) * 560;
      p[i * 3 + 1] = Math.sin(ph) * 560;
      p[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * 560;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    scene.add(
      new THREE.Points(
        g,
        new THREE.PointsMaterial({ color: "#d5def0", size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.6, fog: false, depthWrite: false })
      )
    );
  }

  // ---------- ground ----------
  const ground = new THREE.Mesh(new THREE.CircleGeometry(320, 64), new THREE.MeshBasicMaterial({ color: "#0a2040" }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  scene.add(ground);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: radialTex(256, [
      [0, "rgba(0,0,0,.85)"],
      [0.5, "rgba(0,0,0,.45)"],
      [1, "rgba(0,0,0,0)"],
    ]),
    transparent: true,
    depthWrite: false,
    fog: false,
    opacity: 0,
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(center.x, 0.005, center.z);
  shadow.scale.set(30, 22, 1);
  scene.add(shadow);

  const glowMat = new THREE.MeshBasicMaterial({
    map: radialTex(256, [
      [0, "rgba(255,190,120,1)"],
      [0.4, "rgba(255,170,100,.35)"],
      [1, "rgba(255,160,90,0)"],
    ]),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    opacity: 0,
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(center.x + 1.5, 0.01, center.z + 5);
  glow.scale.set(46, 30, 1);
  scene.add(glow);

  // survey grid and footprint lines, drawn first
  const grid = new THREE.GridHelper(90, 45, "#fc8d3d", "#fc8d3d");
  const gridMat = grid.material as THREE.LineBasicMaterial;
  gridMat.transparent = true;
  gridMat.opacity = 0;
  gridMat.depthWrite = false;
  grid.position.set(center.x, 0.01, center.z);
  scene.add(grid);

  const fpMat = new THREE.LineBasicMaterial({ color: new THREE.Color(1.9, 0.85, 0.3), transparent: true, depthWrite: false });
  const fpPts: number[] = [];
  const addSeg = (a: THREE.Vector3, b: THREE.Vector3) => fpPts.push(a.x, 0.03, a.z, b.x, 0.03, b.z);
  const c0 = new THREE.Vector3();
  const cl = L.clone().multiplyScalar(15);
  const cr = R.clone().multiplyScalar(10);
  const back = cl.clone().add(cr);
  addSeg(c0, cl);
  addSeg(c0, cr);
  addSeg(cl, back);
  addSeg(cr, back);
  for (const [n, end] of [
    [nL, cl],
    [nR, cr],
  ] as const) {
    // dimension lines just off each wall
    const off = n.clone().multiplyScalar(2.2);
    addSeg(c0.clone().add(off), end.clone().add(off));
  }
  const fpG = new THREE.BufferGeometry();
  fpG.setAttribute("position", new THREE.Float32BufferAttribute(fpPts, 3));
  const fpSegs = fpPts.length / 6;
  scene.add(new THREE.LineSegments(fpG, fpMat));

  // ---------- trees: dark silhouettes in a ring, for depth as the camera turns ----------
  const capAz = Math.atan2(capPos.x - center.x, capPos.z - center.z);
  {
    const r = rng(42);
    const n = 520;
    const cone = new THREE.ConeGeometry(1, 1, 7);
    cone.translate(0, 0.5, 0);
    const im = new THREE.InstancedMesh(cone, new THREE.MeshBasicMaterial({ color: "#0c2547" }), n);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    let k = 0;
    for (let tries = 0; tries < 6000 && k < n; tries++) {
      const ang = r() * Math.PI * 2;
      const rad = 48 + Math.pow(r(), 0.7) * 130;
      p.set(center.x + Math.sin(ang) * rad, 0, center.z + Math.cos(ang) * rad);
      const dAz = Math.abs(((ang - capAz + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (dAz < 1.1 && rad < 80) continue; // keep the camera's side open
      const h = 7 + r() * 10;
      s.set(h * (0.17 + r() * 0.06), h, h * (0.17 + r() * 0.06));
      m.compose(p, q, s);
      im.setMatrixAt(k++, m);
    }
    im.count = k;
    scene.add(im);
  }

  // ---------- drifting motes that catch the light ----------
  const motesMat = new THREE.PointsMaterial({
    map: radialTex(64, [
      [0, "rgba(255,255,255,1)"],
      [1, "rgba(255,255,255,0)"],
    ]),
    color: "#ffd9a8",
    size: 0.22,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const motes = (() => {
    const r = rng(3);
    const n = 90;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      p[i * 3] = (r() - 0.5) * 50;
      p[i * 3 + 1] = r() * 14;
      p[i * 3 + 2] = (r() - 0.5) * 40;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, motesMat);
    pts.position.copy(center);
    scene.add(pts);
    return pts;
  })();

  // ---------- camera path, measured from the angle the photo was taken from ----------
  const capR = Math.hypot(capPos.x - center.x, capPos.z - center.z);
  const capH = capPos.y;
  // [progress, azimuth offset (rad), distance multiple, height, look-at height multiple]
  const keys: [number, number, number, number, number][] = [
    [0.0, -0.4, 2.3, capH * 3.2, 0.3],
    [0.3, -0.3, 1.8, capH * 1.9, 0.6],
    [0.6, 0.22, 1.45, capH * 1.3, 0.85],
    [0.85, 0.06, 1.28, capH * 1.05, 0.95],
    [1.0, -0.04, 1.18, capH * 0.98, 0.95],
  ];
  const curve = new THREE.CatmullRomCurve3(
    keys.map(([, az, dk, h]) => new THREE.Vector3(az, dk, h)),
    false,
    "centripetal"
  );
  const kv = new THREE.Vector3();
  const camTgt = new THREE.Vector3();
  const lookAtK = (p: number) => {
    for (let i = 1; i < keys.length; i++)
      if (p <= keys[i][0]) return lerp(keys[i - 1][4], keys[i][4], sm(p, keys[i - 1][0], keys[i][0]));
    return keys[keys.length - 1][4];
  };
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const onPointer = (e: PointerEvent) => {
    ptr.x = e.clientX / window.innerWidth - 0.5;
    ptr.y = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // ---------- post ----------
  const rt = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.45, 0.88));
  composer.addPass(new OutputPass());

  // shift the view so the house sits right of center and the text lives on the left
  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    const shift = w > 900 ? -w * 0.17 : 0;
    camera.setViewOffset(w, h, shift, 0, w, h);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let progress = 0;
  let active = true;
  let raf: number | null = null;
  let t0 = performance.now();
  let firstFrame = true;

  function apply(p: number, time: number) {
    const u = clamp(p, 0, 1);
    ptr.sx += (ptr.x - ptr.sx) * 0.04; // a little hand-held parallax
    ptr.sy += (ptr.y - ptr.sy) * 0.04;
    curve.getPoint(u, kv);
    const az = capAz + kv.x + ptr.sx * 0.06 + Math.sin(time * 0.00019) * 0.012;
    const dist = capR * kv.y;
    camera.position.set(
      center.x + Math.sin(az) * dist,
      kv.z - ptr.sy * 0.8 + Math.sin(time * 0.00023) * 0.12,
      center.z + Math.cos(az) * dist
    );
    camTgt.set(center.x, LOOK_Y * lookAtK(u), center.z);
    camera.lookAt(camTgt);

    const intro = easeOut(clamp((time - 250) / 2800, 0, 1));
    const draw = Math.max(intro, sm(u, 0, 0.08));
    const build = easeOut(sm(u, 0.12, 0.62));
    const lights = sm(u, 0.62, 0.86);
    houseMat.uniforms.draw.value = draw;
    houseMat.uniforms.build.value = build;
    houseMat.uniforms.lights.value = lights;
    houseMat.uniforms.time.value = time;

    fpG.setDrawRange(0, Math.max(2, Math.floor(fpSegs * draw) * 2));
    fpMat.opacity = 0.9 * (1 - sm(u, 0.35, 0.6)) + 0.04;
    gridMat.opacity = 0.32 * draw * (1 - sm(u, 0.3, 0.6));
    shadowMat.opacity = 0.9 * sm(u, 0.1, 0.45);
    glowMat.opacity = 0.32 * lights;
    skyMat.uniforms.warmth.value = lights;
    motesMat.opacity = 0.15 + 0.5 * lights;
    motes.rotation.y = time * 0.000015;
    fog.density = 0.011 - 0.003 * u;
  }

  function frame(now: number) {
    raf = null;
    if (!active) return;
    if (firstFrame && texReady) {
      firstFrame = false;
      t0 = now;
      onReady?.();
    }
    apply(progress, now - t0);
    composer.render();
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    setProgress(p) {
      progress = p;
    },
    setActive(on) {
      if (on === active) return;
      active = on;
      if (on && raf === null) raf = requestAnimationFrame(frame);
    },
    dispose() {
      active = false;
      if (raf !== null) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((m) => m.dispose());
      });
      tex.dispose();
      rt.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
