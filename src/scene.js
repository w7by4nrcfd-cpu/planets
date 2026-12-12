import * as THREE from '../vendor/three/three.module.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
import { BODIES, byId, PLANET_IDS, heliocentric, dateToJD } from './data.js';

// ── مقاييس العرض (غير متناسبة عمدًا لتظهر الكواكب كلها على الشاشة) ──
const SUN_R = 5.2;
const displayRadius = (d) => 0.62 * Math.pow(d / 12756, 0.52) + (d < 8000 ? 0.12 : 0);
const displayDist = (au) => 11 + 17.5 * Math.sqrt(au);
const D2R = Math.PI / 180;

export function createScene({ canvas, labelsEl, quality, onSelect, onReady, onProgress }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: quality !== 'low', powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === 'high' ? 2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020308);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 4000);
  const HOME = new THREE.Vector3(0, 70, 150);
  const setHome = () => (canvas.clientWidth < canvas.clientHeight ? HOME.set(0, 150, 118) : HOME.set(0, 70, 150));
  setHome();
  camera.position.copy(HOME);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.9;
  controls.enablePan = false;
  controls.minDistance = 2;
  controls.maxDistance = 420;
  controls.maxPolarAngle = Math.PI * 0.92;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };

  // ── تحميل الخامات ──
  const manager = new THREE.LoadingManager();
  manager.onProgress = (_u, loaded, total) => onProgress && onProgress(loaded / total);
  manager.onLoad = () => onReady && onReady();
  const loader = new THREE.TextureLoader(manager);
  const tier = quality === 'high' ? '2k' : '1k';
  const tex = (name, color = true) => {
    const t = loader.load(`assets/textures/${tier}/${name}.webp`);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return t;
  };

  // خلفية درب التبانة
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1800, 48, 24),
    new THREE.MeshBasicMaterial({ map: tex('stars'), side: THREE.BackSide, color: 0x8a8fa8, depthWrite: false })
  );
  scene.add(sky);
  scene.add(makeStarPoints(quality === 'low' ? 1500 : 3500));

  // ── الإضاءة ──
  scene.add(new THREE.AmbientLight(0x404a66, 0.55));
  const sunLight = new THREE.PointLight(0xfff4e0, 3.2, 0, 0);
  scene.add(sunLight);

  // ── الشمس ──
  const objects = {}; // id → {group, mesh, spin, hit, orbit, label}
  const pickables = [];

  const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(SUN_R, 64, 32), new THREE.MeshBasicMaterial({ map: tex('sun'), color: 0xffffff }));
  const sunGroup = new THREE.Group();
  sunGroup.add(sunMesh);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffb24d, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.setScalar(SUN_R * 6.5);
  sunGroup.add(glow);
  const glow2 = glow.clone();
  glow2.material = glow.material.clone();
  glow2.material.color = new THREE.Color(0xff7a1a);
  glow2.material.opacity = 0.45;
  glow2.scale.setScalar(SUN_R * 13);
  sunGroup.add(glow2);
  scene.add(sunGroup);
  objects.sun = { group: sunGroup, mesh: sunMesh, spin: sunMesh, r: SUN_R };
  addHit('sun', sunGroup, SUN_R * 1.05);

  // ── الكواكب ──
  const segs = quality === 'low' ? 40 : 64;
  for (const id of PLANET_IDS) {
    const b = byId[id];
    const r = displayRadius(b.diameterKm);
    const group = new THREE.Group(); // يتحرك على المدار
    const tilt = new THREE.Group(); // ميل المحور
    tilt.rotation.z = -(b.obliquity > 90 ? 180 - b.obliquity : b.obliquity) * D2R;
    group.add(tilt);
    const mat = new THREE.MeshStandardMaterial({ map: tex(id), roughness: 0.92, metalness: 0 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, segs, segs / 2), mat);
    tilt.add(mesh);

    if (id === 'earth') {
      const cloudsMat = new THREE.MeshStandardMaterial({ alphaMap: tex('earth-clouds', false), color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, roughness: 1 });
      const clouds = new THREE.Mesh(new THREE.SphereGeometry(r * 1.012, segs, segs / 2), cloudsMat);
      tilt.add(clouds);
      objects.earthClouds = clouds;
      tilt.add(atmosphere(r * 1.06, 0x5aa0ff));
    }
    if (id === 'venus') tilt.add(atmosphere(r * 1.05, 0xffd8a0, 0.6));
    if (id === 'uranus' || id === 'neptune') tilt.add(atmosphere(r * 1.05, id === 'uranus' ? 0x9fe8f0 : 0x6f8cff, 0.5));
    if (id === 'saturn') {
      const ring = saturnRing(r * 1.24, r * 2.3, tex('saturn-ring'));
      tilt.add(ring);
    }

    scene.add(group);
    const orbit = orbitLine(id);
    scene.add(orbit);
    objects[id] = { group, mesh, spin: mesh, r, orbit, tilt };
    addHit(id, group, Math.max(r * 1.6, 1.6));
  }

  // ── القمر ──
  {
    const r = displayRadius(byId.moon.diameterKm) * 0.85;
    const moonPivot = new THREE.Group();
    objects.earth.group.add(moonPivot);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.MeshStandardMaterial({ map: tex('moon'), roughness: 1 }));
    mesh.position.set(objects.earth.r * 2.6, 0, 0);
    moonPivot.add(mesh);
    moonPivot.rotation.x = 5.1 * D2R;
    objects.moon = { group: mesh, mesh, spin: mesh, r, pivot: moonPivot };
    addHit('moon', mesh, Math.max(r * 2, 0.55));
  }

  function addHit(id, parent, radius) {
    const hit = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData.id = id;
    parent.add(hit);
    pickables.push(hit);
  }

  // ── تسميات HTML ──
  const labels = {};
  for (const b of BODIES) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'label' + (b.id === 'moon' ? ' label--minor' : '') + (b.id === 'sun' ? ' label--sun' : '');
    el.textContent = b.nameAr;
    el.setAttribute('aria-label', `افتح بطاقة ${b.nameAr}`);
    el.style.setProperty('--c', b.color);
    el.addEventListener('click', (e) => { e.stopPropagation(); onSelect(b.id); });
    labelsEl.appendChild(el);
    labels[b.id] = el;
  }

  // ── الزمن ──
  let simMs = Date.now();
  let daysPerSecond = 2;
  let paused = false;

  function placeBodies() {
    const jd = dateToJD(simMs);
    for (const id of PLANET_IDS) {
      const p = heliocentric(id, jd);
      const scale = displayDist(p.a) / p.a;
      // تحويل من مستوى البروج (x,y,z) إلى إحداثيات three (x, z→y, -y→z)
      objects[id].group.position.set(p.x * scale, p.z * scale * 3, -p.y * scale);
    }
    // القمر: دورة فلكية 27.3 يومًا
    const moonPhase = ((simMs / 86400000) / 27.3) * Math.PI * 2;
    objects.moon.pivot.rotation.y = moonPhase;
  }

  // ── الاختيار والكاميرا ──
  let focusId = null;
  const fly = { active: false, t: 0, fromPos: new THREE.Vector3(), fromTarget: new THREE.Vector3(), offset: new THREE.Vector3() };
  const tmp = new THREE.Vector3();

  function worldPos(id, out) {
    return objects[id].mesh.getWorldPosition(out);
  }

  function focus(id) {
    focusId = id;
    for (const pid of PLANET_IDS) {
      objects[pid].orbit.material.opacity = pid === id ? 0.75 : 0.16;
      objects[pid].orbit.material.color.set(pid === id ? byId[pid].color : 0x8d9bc4);
    }
    for (const [lid, el] of Object.entries(labels)) el.classList.toggle('is-active', lid === id);
    fly.active = true;
    fly.t = 0;
    fly.fromPos.copy(camera.position);
    fly.fromTarget.copy(controls.target);
    if (id) {
      const r = objects[id].r;
      const dist = id === 'sun' ? r * 5.2 : r * 5.5 + 1.2;
      const p = worldPos(id, tmp);
      // ننظر من جهة الشمس قليلًا ليظهر الوجه المضاء
      const dir = p.lengthSq() > 0 ? p.clone().normalize().multiplyScalar(-1) : new THREE.Vector3(0, 0, 1);
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.6).add(new THREE.Vector3(0, 0.35, 0)).normalize();
      fly.offset.copy(dir.multiplyScalar(dist));
      controls.minDistance = r * 1.6;
    } else {
      controls.minDistance = 2;
    }
  }

  function home() { focus(null); }

  // تحميل خامة بدقة 2K للجرم المختار عند العرض على الجوال
  const upgraded = new Set();
  function upgrade(id) {
    if (tier === '2k' || upgraded.has(id) || !objects[id]) return;
    upgraded.add(id);
    new THREE.TextureLoader().load(`assets/textures/2k/${id}.webp`, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      const m = objects[id].mesh.material;
      const old = m.map;
      m.map = t;
      m.needsUpdate = true;
      old && old.dispose();
    });
  }

  // ── النقر/اللمس ──
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; document.body.classList.add('interacted'); });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const dt = performance.now() - down.t;
    down = null;
    if (moved > 8 || dt > 500) return;
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickables, false);
    if (hits.length) onSelect(hits[0].object.userData.id);
  });

  // ── الحجم ──
  let W = 1, H = 1;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W < H ? 58 : 45;
    camera.updateProjectionMatrix();
    setHome();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // ── الحلقة ──
  let last = performance.now();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; last = performance.now(); });
  let listeners = [];

  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    const simDays = paused ? 0 : daysPerSecond * dt;
    simMs += simDays * 86400000;
    placeBodies();

    // الدوران حول المحور (يُقيَّد بصريًا عند السرعات العالية)
    const realHours = simDays * 24;
    for (const id of [...PLANET_IDS, 'sun', 'moon']) {
      const b = byId[id];
      const period = b.rotationHours ?? b.dayHours;
      let dAng = (realHours / Math.abs(period)) * Math.PI * 2;
      dAng = Math.min(dAng, 1.6 * dt) * Math.sign(period);
      if (paused) dAng = 0.02 * dt * Math.sign(period);
      objects[id].spin.rotation.y += dAng;
    }
    if (objects.earthClouds) objects.earthClouds.rotation.y += paused ? 0.004 * dt : Math.min(0.0004 * realHours, 0.25 * dt);

    // الكاميرا
    if (focusId) {
      const p = worldPos(focusId, tmp);
      if (fly.active) {
        fly.t = Math.min(1, fly.t + dt / 1.4);
        const k = easeInOut(fly.t);
        controls.target.lerpVectors(fly.fromTarget, p, k);
        camera.position.lerpVectors(fly.fromPos, p.clone().add(fly.offset), k);
        if (fly.t >= 1) fly.active = false;
      } else {
        // تتبع الكوكب أثناء حركته مع الحفاظ على زاوية المستخدم
        const delta = p.clone().sub(controls.target);
        controls.target.add(delta);
        camera.position.add(delta);
      }
    } else if (fly.active) {
      fly.t = Math.min(1, fly.t + dt / 1.4);
      const k = easeInOut(fly.t);
      controls.target.lerpVectors(fly.fromTarget, new THREE.Vector3(), k);
      camera.position.lerpVectors(fly.fromPos, HOME, k);
      if (fly.t >= 1) fly.active = false;
    }
    controls.update();
    renderer.render(scene, camera);
    updateLabels();
    for (const fn of listeners) fn(simMs);
  }

  const v = new THREE.Vector3();
  // ترتيب الأولوية عند تداخل التسميات: الأكبر والأشهر أولًا
  const PRIORITY = ['sun', 'earth', 'jupiter', 'saturn', 'mars', 'venus', 'mercury', 'uranus', 'neptune', 'moon'];
  const sizes = {};
  const placed = [];
  function updateLabels() {
    const camDist = camera.position.distanceTo(controls.target);
    placed.length = 0;
    const order = focusId ? [focusId, ...PRIORITY.filter((i) => i !== focusId)] : PRIORITY;
    for (const id of order) {
      const el = labels[id];
      const o = objects[id];
      o.mesh.getWorldPosition(v);
      const distToCam = v.distanceTo(camera.position);
      v.y += o.r * 1.15;
      v.project(camera);
      let show = !(v.z > 1 || (id === 'moon' && camDist > 40 && focusId !== 'moon' && focusId !== 'earth'));
      if (focusId && focusId !== id && distToCam < 2.5) show = false;
      const x = (v.x * 0.5 + 0.5) * W;
      const y = (-v.y * 0.5 + 0.5) * H;
      if (show) {
        const sz = sizes[id] || (sizes[id] = { w: el.offsetWidth || 60, h: el.offsetHeight || 24 });
        const r = { l: x - sz.w / 2 - 3, r: x + sz.w / 2 + 3, t: y - sz.h - 2, b: y + 2 };
        if (placed.some((q) => r.l < q.r && r.r > q.l && r.t < q.b && r.b > q.t)) show = false;
        else placed.push(r);
      }
      el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.opacity = show ? '1' : '0';
      el.style.pointerEvents = show ? 'auto' : 'none';
    }
  }

  placeBodies();
  tick();

  return {
    focus,
    home,
    upgrade,
    get focusId() { return focusId; },
    setSpeed(d) { daysPerSecond = d; },
    get speed() { return daysPerSecond; },
    setPaused(p) { paused = p; },
    get paused() { return paused; },
    setDate(ms) { simMs = ms; },
    get date() { return simMs; },
    onTime(fn) { listeners.push(fn); },
  };
}

// ── أدوات مساعدة ──
function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

function orbitLine(id) {
  const pts = [];
  const N = 256;
  // نرسم المدار عبر عينة من المواقع خلال سنة كاملة من سنوات الكوكب
  const period = byId[id].yearDays;
  const jd0 = 2461000.5;
  for (let i = 0; i <= N; i++) {
    const p = heliocentric(id, jd0 + (period * i) / N);
    const s = displayDist(p.a) / p.a;
    pts.push(new THREE.Vector3(p.x * s, p.z * s * 3, -p.y * s));
  }
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x8d9bc4, transparent: true, opacity: 0.16, depthWrite: false }));
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.18, 'rgba(255,240,200,0.85)');
  grd.addColorStop(0.35, 'rgba(255,180,80,0.35)');
  grd.addColorStop(0.6, 'rgba(255,120,40,0.08)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function atmosphere(radius, color, strength = 1) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color) }, s: { value: strength } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 c; uniform float s; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0); gl_FragColor = vec4(c, f*0.9*s); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), mat);
}

function saturnRing(inner, outer, map) {
  const geo = new THREE.RingGeometry(inner, outer, 128, 1);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v3 = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const t = (v3.length() - inner) / (outer - inner);
    uv.setXY(i, t, 0.5);
  }
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false, color: 0xbdb5a6 });
  mat.alphaTest = 0.02;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function makeStarPoints(n) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, R = 900 + Math.random() * 600;
    const s = Math.sqrt(1 - u * u);
    pos.set([R * s * Math.cos(th), R * u, R * s * Math.sin(th)], i * 3);
    c.setHSL(0.55 + Math.random() * 0.12, 0.35, 0.65 + Math.random() * 0.35);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false }));
}
