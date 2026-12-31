/* پیلی سه‌بعدی — built from code with Three.js. No images, no GIF.
   Modes: hello (wave), dance (listening), sleep (idle). */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const SKIN = 0xc3c7d4, SKIN_D = 0xa7abb9, PINK = 0xf6b8c8,
      TURQ = 0x14b8a6, TURQ_L = 0x2dd4bf, DARK = 0x23232b, WHITE = 0xffffff;

function mat(color, rough) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough == null ? 0.55 : rough, metalness: 0.02 });
}
function ball(r, color, sx, sy, sz) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat(color));
  m.scale.set(sx || 1, sy || 1, sz || 1);
  return m;
}

export function mountPili(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.25, 7.2);
  camera.lookAt(0, 0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x2dd4bf, 0.7);
  rim.position.set(-4, 2, -3); scene.add(rim);

  const pili = new THREE.Group();
  scene.add(pili);

  /* ears */
  function ear(side) {
    const g = new THREE.Group();
    const outer = ball(0.62, SKIN, 0.72, 1, 0.34);
    const inner = ball(0.44, PINK, 0.66, 0.95, 0.2);
    inner.position.z = 0.13;
    g.add(outer, inner);
    g.position.set(0.92 * side, 0.72, -0.08);
    g.rotation.z = 0.25 * side;
    pili.add(g);
    return g;
  }
  const earR = ear(1), earL = ear(-1);

  /* body: jacket + tee */
  const jacket = ball(0.78, TURQ, 1, 1.05, 0.82);
  jacket.position.y = -0.95; pili.add(jacket);
  const tee = ball(0.55, WHITE, 0.72, 1.05, 0.6);
  tee.position.set(0, -0.98, 0.34); pili.add(tee);

  /* feet */
  [-0.34, 0.34].forEach((x) => {
    const f = ball(0.24, SKIN_D, 1, 0.55, 1.25);
    f.position.set(x, -1.78, 0.18); pili.add(f);
  });

  /* arms */
  function arm(side) {
    const g = new THREE.Group();
    const sleeve = ball(0.3, TURQ, 0.62, 1.25, 0.62);
    sleeve.position.y = -0.3;
    const hand = ball(0.19, SKIN);
    hand.position.y = -0.68;
    g.add(sleeve, hand);
    g.position.set(0.78 * side, -0.55, 0.1);
    g.rotation.z = 0.35 * side;
    pili.add(g);
    return g;
  }
  const armL = arm(-1);
  const armR = arm(1);

  /* head */
  const head = ball(0.88, SKIN, 1, 0.96, 0.92);
  head.position.y = 0.62; pili.add(head);

  /* hair tuft */
  const tuft = new THREE.Group();
  [[-0.16, 0.1, -0.5], [0, 0.2, 0], [0.16, 0.1, 0.5]].forEach(([x, y, rz]) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 24), mat(TURQ_L, 0.4));
    spike.position.set(x, y, 0); spike.rotation.z = rz;
    tuft.add(spike);
  });
  tuft.position.set(0.05, 1.48, 0.05); pili.add(tuft);

  /* cheeks + eyes */
  [-0.52, 0.52].forEach((x) => {
    const c = ball(0.15, PINK, 1, 0.8, 0.4);
    c.position.set(x, 0.38, 0.72); pili.add(c);
  });
  const eyes = [];
  [-0.33, 0.33].forEach((x) => {
    const e = new THREE.Group();
    const pupil = ball(0.115, DARK, 1, 1.15, 0.6);
    const shine = ball(0.04, WHITE);
    shine.position.set(0.04, 0.05, 0.06);
    e.add(pupil, shine);
    e.position.set(x, 0.72, 0.78);
    pili.add(e); eyes.push(e);
  });

  /* trunk: curved tube */
  const trunkGroup = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.45, 0.8),
    new THREE.Vector3(0, 0.12, 0.95),
    new THREE.Vector3(0.02, -0.18, 0.9),
    new THREE.Vector3(0.1, -0.34, 0.78),
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.16, 24), mat(SKIN));
  const trunkTip = ball(0.15, SKIN_D);
  trunkTip.position.set(0.1, -0.34, 0.78);
  trunkGroup.add(trunk, trunkTip);
  trunkGroup.position.y = 0.1;
  pili.add(trunkGroup);

  /* headphones around neck */
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 20, 48, Math.PI), mat(DARK, 0.35));
  band.position.set(0, -0.28, 0.42);
  band.rotation.z = Math.PI; band.rotation.x = 0.35;
  pili.add(band);
  [-0.55, 0.55].forEach((x) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 32), mat(DARK, 0.35));
    cup.rotation.z = Math.PI / 2;
    cup.position.set(x, -0.3, 0.48);
    pili.add(cup);
  });

  /* walkman */
  const walkman = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.14), mat(TURQ_L, 0.35));
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 24), mat(TURQ, 0.35));
  reel.rotation.x = Math.PI / 2; reel.position.set(0, 0.07, 0.01);
  walkman.add(box, reel);
  walkman.position.set(0.52, -1.25, 0.62);
  walkman.rotation.z = -0.12;
  pili.add(walkman);

  pili.position.y = 0.15;

  let mode = "hello";
  const clock = new THREE.Clock();
  function resize() {
    const w = container.clientWidth || 230;
    renderer.setSize(w, w);
  }
  resize();
  window.addEventListener("resize", resize);

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const blink = (t % 3.4) > 3.28 ? 0.12 : 1;
    if (mode === "hello") {
      pili.position.y = 0.15 + Math.abs(Math.sin(t * 2.6)) * 0.09;
      armR.rotation.z = 2.45 + Math.sin(t * 6.5) * 0.45;
      armL.rotation.z = -0.35;
      earR.rotation.z = 0.25 + Math.sin(t * 2.6) * 0.06;
      earL.rotation.z = -0.25 - Math.sin(t * 2.6) * 0.06;
      trunkGroup.rotation.z = Math.sin(t * 2.6) * 0.07;
      eyes.forEach((e) => e.scale.set(1, blink, 1));
      pili.rotation.y = Math.sin(t * 1.3) * 0.08;
    } else if (mode === "dance") {
      pili.position.y = 0.15 + Math.abs(Math.sin(t * 5.6)) * 0.14;
      pili.rotation.z = Math.sin(t * 5.6) * 0.06;
      armR.rotation.z = 2.3 + Math.sin(t * 5.6) * 0.5;
      armL.rotation.z = -2.3 - Math.cos(t * 5.6) * 0.5;
      earR.rotation.z = 0.25 + Math.sin(t * 5.6) * 0.22;
      earL.rotation.z = -0.25 - Math.sin(t * 5.6) * 0.22;
      trunkGroup.rotation.z = Math.sin(t * 5.6) * 0.16;
      eyes.forEach((e) => e.scale.set(1, blink, 1));
      pili.rotation.y = Math.sin(t * 2.8) * 0.14;
    } else { /* sleep */
      pili.position.y = 0.12 + Math.sin(t * 1.6) * 0.03;
      pili.rotation.z = 0.04;
      armR.rotation.z = 0.35; armL.rotation.z = -0.35;
      earR.rotation.z = 0.32; earL.rotation.z = -0.32;
      trunkGroup.rotation.z = Math.sin(t * 1.6) * 0.03;
      eyes.forEach((e) => e.scale.set(1, 0.1, 1));
      pili.rotation.y = 0;
    }
    renderer.render(scene, camera);
  }
  animate();

  return { setMode(m) { mode = m; } };
}
