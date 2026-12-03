/*
 * Night-flight hero scene: an original wooden glider drifting
 * between soft clouds. Plain three.js, toon-shaded for a
 * hand-painted, animated-film feel. Loaded lazily by Glider3D.
 */
import * as THREE from "three";

const COLORS = {
  lantern: 0xf6c177,
  cream: 0xf4ede4,
  wood: 0xd9b48a,
  ink: 0x1b2a4e,
  canopy: 0x2a3b62,
  cloud: 0xf4ede4,
};

// Three-step light ramp gives the cel-shaded look
// Light and cloud colours for each theme (lerped smoothly on change)
const THEMES = {
  night: {
    hemiSky: 0x9fb0e0, hemiGround: 0x2a2550, hemi: 1.2,
    sun: 0xffe2b0, sunI: 2.4, rim: 0.9,
    clouds: [0xf4ede4, 0xb3a6cf, 0x7d71a8], bank: 0x8e82b8, streak: 0xf4ede4,
  },
  day: {
    hemiSky: 0xe3f1ff, hemiGround: 0xc9d3e0, hemi: 1.7,
    sun: 0xfff1d6, sunI: 2.0, rim: 0.35,
    clouds: [0xffffff, 0xf3f6fb, 0xe6edf6], bank: 0xf1f4f9, streak: 0xffffff,
  },
};

function makeToonRamp() {
  const data = new Uint8Array([70, 160, 255]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

// A wing-like flat shape (span along +z, chord along x), extruded thin
function wingGeometry(span, rootChord, tipChord, sweep, thickness) {
  const s = new THREE.Shape();
  s.moveTo(0, -rootChord * 0.45);
  s.lineTo(span, -tipChord * 0.45 + sweep);
  s.quadraticCurveTo(span + 0.08, sweep, span, tipChord * 0.55 + sweep);
  s.lineTo(0, rootChord * 0.55);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.4,
    bevelSize: thickness * 0.4,
    bevelSegments: 2,
  });
  // shape (span, chord) -> world (x = -chord, z = span), thin in y
  g.rotateX(Math.PI / 2);
  g.rotateY(-Math.PI / 2);
  g.translate(0, thickness / 2, 0);
  return g;
}

function buildGlider(mat) {
  const glider = new THREE.Group();

  // Fuselage: a lathe-turned teardrop, nose pointing +x
  const profile = [
    [0, -1.7], [0.1, -1.58], [0.19, -1.3], [0.23, -0.9], [0.22, -0.3],
    [0.17, 0.4], [0.1, 1.1], [0.05, 1.6], [0, 1.72],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const bodyGeo = new THREE.LatheGeometry(profile, 24);
  bodyGeo.rotateZ(Math.PI / 2); // profile y=-1.7 becomes the nose at +x
  const body = new THREE.Mesh(bodyGeo, mat.lantern);
  glider.add(body);

  // Thin dark stripe around the body
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.022, 8, 24), mat.ink);
  stripe.rotation.y = Math.PI / 2;
  stripe.position.x = 0.3;
  glider.add(stripe);

  // Canopy
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), mat.canopy);
  canopy.scale.set(1.9, 0.75, 0.85);
  canopy.position.set(0.62, 0.16, 0);
  glider.add(canopy);

  // Main wings with a little dihedral
  const wingGeo = wingGeometry(2.7, 0.62, 0.32, 0.18, 0.05);
  const right = new THREE.Mesh(wingGeo, mat.cream);
  right.position.set(0.25, 0.08, 0.15);
  right.rotation.x = -0.09;
  const left = right.clone();
  left.scale.z = -1;
  left.position.z = -0.15;
  left.rotation.x = 0.09;
  glider.add(right, left);

  // Lantern-colored wing tips
  const tipGeo = new THREE.BoxGeometry(0.34, 0.07, 0.22);
  [1, -1].forEach((side) => {
    const tip = new THREE.Mesh(tipGeo, mat.lantern);
    tip.position.set(0.0, 0.32, side * 2.72);
    tip.rotation.x = side * -0.09;
    glider.add(tip);
  });

  // Tailplane
  const tailGeo = wingGeometry(0.75, 0.32, 0.2, 0.06, 0.035);
  const tr = new THREE.Mesh(tailGeo, mat.cream);
  tr.position.set(-1.45, 0.02, 0.04);
  const tl = tr.clone();
  tl.scale.z = -1;
  tl.position.z = -0.04;
  glider.add(tr, tl);

  // Fin
  const fin = new THREE.Shape();
  fin.moveTo(0, 0);
  fin.lineTo(-0.5, 0);
  fin.lineTo(-0.62, 0.6);
  fin.quadraticCurveTo(-0.5, 0.66, -0.4, 0.6);
  fin.closePath();
  const finGeo = new THREE.ExtrudeGeometry(fin, { depth: 0.04, bevelEnabled: false });
  finGeo.translate(0, 0, -0.02);
  const finMesh = new THREE.Mesh(finGeo, mat.wood);
  finMesh.position.set(-1.05, 0.08, 0);
  glider.add(finMesh);

  // Small propeller at the nose
  const prop = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.07), mat.ink);
  const blade2 = blade.clone();
  blade2.rotation.x = Math.PI / 2;
  prop.add(blade, blade2);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), mat.wood);
  prop.add(hub);
  prop.position.x = 1.74;
  glider.add(prop);

  return { glider, prop };
}

function buildCloud(material, seed) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const group = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 22, 16);
  // Top row: rounded puffs, tallest in the middle
  const puffs = 5;
  for (let i = 0; i < puffs; i++) {
    const t = i / (puffs - 1);
    const r = 0.5 + Math.sin(t * Math.PI) * 0.5 + rand() * 0.12;
    const m = new THREE.Mesh(geo, material);
    m.scale.set(r, r * 0.85, r * 0.8);
    m.position.set((t - 0.5) * 2.4, Math.sin(t * Math.PI) * 0.3, (rand() - 0.5) * 0.3);
    group.add(m);
  }
  // Bottom row: wide, flat puffs that give a soft underside
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(geo, material);
    m.scale.set(0.95, 0.42, 0.7);
    m.position.set((i - 1) * 0.95, -0.32, 0.05);
    group.add(m);
  }
  return group;
}

export function createGliderScene(canvas, { onFirstFrame, theme = "night" } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  // Moonlight from the upper right, cool sky fill, violet rim
  const hemi = new THREE.HemisphereLight(0x9fb0e0, 0x2a2550, 1.2);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight(0xffe2b0, 2.4);
  moon.position.set(5, 5, 6);
  scene.add(moon);
  const rim = new THREE.DirectionalLight(0xa78bfa, 0.9);
  rim.position.set(-5, 2, -4);
  scene.add(rim);

  const ramp = makeToonRamp();
  const toon = (color, extra = {}) =>
    new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...extra });
  const mat = {
    lantern: toon(COLORS.lantern),
    cream: toon(COLORS.cream, { side: THREE.DoubleSide }),
    wood: toon(COLORS.wood, { side: THREE.DoubleSide }),
    ink: toon(COLORS.ink),
    canopy: toon(COLORS.canopy),
  };

  // Glider: holder (position) > bank (rotation) > model
  const holder = new THREE.Group();
  const bank = new THREE.Group();
  const { glider, prop } = buildGlider(mat);
  bank.add(glider);
  holder.add(bank);
  scene.add(holder);

  // Clouds: small and opaque. Far ones are tinted toward the sky
  // colour instead of being see-through (overlapping puffs looked messy).
  const cloudMats = [toon(COLORS.cloud), toon(0xb3a6cf), toon(0x7d71a8)];
  const clouds = [
    { obj: buildCloud(cloudMats[0], 11), fx: 0.56, y: -1.75, z: -1.5, scale: 0.6, drift: 0.35, speed: 0.18 },
    { obj: buildCloud(cloudMats[1], 23), fx: 0.92, y: 1.2, z: -6, scale: 0.75, drift: 0.5, speed: 0.12 },
    { obj: buildCloud(cloudMats[2], 37), fx: -0.62, y: -4.9, z: -8, scale: 0.85, drift: 0.6, speed: 0.09 },
  ];
  clouds.forEach((c) => {
    c.obj.scale.setScalar(c.scale);
    c.base = new THREE.Vector3();
    scene.add(c.obj);
  });

  // Cloud bank just below the frame: the camera sinks into it on scroll
  const bankMat = toon(0x8e82b8);
  const bankClouds = [];
  for (let i = 0; i < 6; i++) {
    const c = buildCloud(bankMat, 101 + i * 13);
    c.userData.fx = (i / 5) * 2 - 1; // spread across the width
    c.userData.dy = (i % 2) * 0.35;
    bankClouds.push(c);
    scene.add(c);
  }

  // Wind streaks behind the glider
  const STREAKS = 36;
  const streakPos = new Float32Array(STREAKS * 3);
  const streakData = [];
  for (let i = 0; i < STREAKS; i++) {
    streakData.push({ age: Math.random(), y: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 4 });
  }
  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute("position", new THREE.BufferAttribute(streakPos, 3));
  const streaks = new THREE.Points(
    streakGeo,
    new THREE.PointsMaterial({ color: COLORS.cream, size: 0.045, transparent: true, opacity: 0.55, depthWrite: false })
  );
  scene.add(streaks);

  // ---------- Layout (depends on aspect ratio) ----------
  const layout = { baseX: 2.5, baseY: 0.3, scale: 1, halfW: 4, halfH: 2 };
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    layout.halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    layout.halfW = layout.halfH * camera.aspect;
    if (camera.aspect < 0.9) {
      // Phones: small glider near the top, clear of the text
      layout.baseX = layout.halfW * 0.22;
      layout.baseY = layout.halfH * 0.72;
      layout.scale = 0.36;
    } else {
      layout.baseX = layout.halfW * 0.42;
      layout.baseY = 0.35;
      layout.scale = Math.min(1, camera.aspect / 1.6);
    }
    holder.scale.setScalar(layout.scale);
    const phone = camera.aspect < 0.9;
    bankClouds.forEach((c) => {
      c.position.set(c.userData.fx * layout.halfW * 0.9, -4.7 + c.userData.dy, 2);
      c.scale.setScalar(phone ? 0.8 : 1.25);
    });
    clouds.forEach((c, i) => {
      if (phone) {
        // Phones: one small cloud under the glider, others hidden
        c.obj.visible = i === 0;
        c.base.set(layout.halfW * 0.55, layout.halfH * 0.52, -1.5);
        c.obj.scale.setScalar(c.scale * 0.4);
      } else {
        c.obj.visible = true;
        // Far clouds sit deeper, so widen x by the depth ratio
        const depth = (camera.position.z - c.z) / camera.position.z;
        c.base.set(c.fx * layout.halfW * depth, c.y, c.z);
        c.obj.scale.setScalar(c.scale);
      }
    });
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // ---------- Pointer ----------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // ---------- Theme ----------
  const streakMat = streaks.material;
  const themed = {
    hemiSky: hemi.color,
    hemiGround: hemi.groundColor,
    sun: moon.color,
    cloud0: cloudMats[0].color,
    cloud1: cloudMats[1].color,
    cloud2: cloudMats[2].color,
    bank: bankMat.color,
    streak: streakMat.color,
  };
  const target = {};
  const targetI = { hemi: 1.2, sunI: 2.4, rim: 0.9 };
  function setTheme(name, instant = false) {
    const th = THEMES[name] || THEMES.night;
    target.hemiSky = new THREE.Color(th.hemiSky);
    target.hemiGround = new THREE.Color(th.hemiGround);
    target.sun = new THREE.Color(th.sun);
    target.cloud0 = new THREE.Color(th.clouds[0]);
    target.cloud1 = new THREE.Color(th.clouds[1]);
    target.cloud2 = new THREE.Color(th.clouds[2]);
    target.bank = new THREE.Color(th.bank);
    target.streak = new THREE.Color(th.streak);
    targetI.hemi = th.hemi;
    targetI.sunI = th.sunI;
    targetI.rim = th.rim;
    if (instant) {
      Object.keys(themed).forEach((k) => themed[k].copy(target[k]));
      hemi.intensity = th.hemi;
      moon.intensity = th.sunI;
      rim.intensity = th.rim;
    }
    // Make sure a paused scene still shows the new colours
    if (!raf) requestAnimationFrame(() => renderer.render(scene, camera));
  }

  // ---------- Scroll ----------
  const scroll = { p: 0, target: 0 };
  const onScroll = () => {
    const h = canvas.clientHeight || window.innerHeight;
    scroll.target = Math.min(Math.max(window.scrollY / h, 0), 1);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Loop ----------
  // Entrance: the glider approaches from the distance when the page opens
  // (it never crosses the text on the left)
  const INTRO_SECONDS = 3.2;
  const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

  let last = performance.now();
  let elapsed = 0;
  let raf = 0;
  let visible = true;
  let first = true;

  function frame() {
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    const t = elapsed;

    // Ease colours toward the current theme
    Object.keys(themed).forEach((k) => themed[k].lerp(target[k], 0.05));
    hemi.intensity += (targetI.hemi - hemi.intensity) * 0.05;
    moon.intensity += (targetI.sunI - moon.intensity) * 0.05;
    rim.intensity += (targetI.rim - rim.intensity) * 0.05;

    scroll.p += (scroll.target - scroll.p) * 0.08;
    const sp = scroll.p;
    // Camera sinks; perspective makes near clouds move faster (parallax)
    camera.position.y = -sp * 3.2;

    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    const intro = easeOutCubic(Math.min(t / INTRO_SECONDS, 1));
    const away = 1 - intro;
    const introOffsetX = away * 2;
    const introOffsetY = away * 1.5;
    const introOffsetZ = away * -28;

    // On scroll the glider climbs away toward the upper right
    holder.position.set(
      layout.baseX + pointer.x * 0.45 + Math.sin(t * 0.35) * 0.12 + sp * 1.4 + introOffsetX,
      layout.baseY + pointer.y * 0.3 + Math.sin(t * 0.8) * 0.16 + sp * 1.5 + introOffsetY,
      -sp * 2 + introOffsetZ
    );
    // 3/4 view toward the viewer, banking with the cursor
    bank.rotation.set(
      -pointer.x * 0.28 + Math.sin(t * 0.7) * 0.06,
      -0.55 + pointer.x * 0.12,
      0.06 + pointer.y * 0.14 + Math.sin(t * 0.9) * 0.03 + sp * 0.25
    );
    prop.rotation.x += dt * 22;

    // Clouds sway around their spot so they never drift behind the text
    clouds.forEach((c, i) => {
      c.obj.position.set(
        c.base.x + Math.sin(t * c.speed + i * 2) * c.drift,
        c.base.y + Math.sin(t * 0.3 + i) * 0.06,
        c.base.z
      );
    });

    bankClouds.forEach((c, i) => {
      c.position.x = c.userData.fx * layout.halfW * 0.9 + Math.sin(t * 0.1 + i) * 0.3;
    });

    // Streaks flow backwards from the wings
    const gp = holder.position;
    for (let i = 0; i < STREAKS; i++) {
      const d = streakData[i];
      d.age += dt * 0.6;
      if (d.age > 1) {
        d.age = 0;
        d.y = (Math.random() - 0.5) * 0.6;
        d.z = (Math.random() - 0.5) * 4;
      }
      streakPos[i * 3] = gp.x - 0.5 - d.age * 4 * layout.scale;
      streakPos[i * 3 + 1] = gp.y + d.y * layout.scale - d.age * 0.2;
      streakPos[i * 3 + 2] = gp.z + d.z * layout.scale * 0.4;
    }
    streakGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
    if (first) {
      first = false;
      onFirstFrame?.();
    }
  }

  function start() {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  // Pause when the hero is off-screen or the tab is hidden
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  setTheme(theme, true);
  start();

  function dispose() {
    stop();
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    bankMat.dispose();
    document.removeEventListener("visibilitychange", onVisibility);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    Object.values(mat).forEach((m) => m.dispose());
    cloudMats.forEach((m) => m.dispose());
    ramp.dispose();
    renderer.dispose();
  }

  return { dispose, setTheme };
}
