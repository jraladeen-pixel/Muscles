(function () {
"use strict";
const $ = id => document.getElementById(id);
const hint = $("hint");
if (typeof THREE === "undefined") {
  hint.textContent = "3D engine failed to load. Check your connection.";
  return;
}

const ACC = { m: 0x4da6ff, f: 0xff73b8 };
const NAV = [["m", "♂ Male", "#4da6ff"], ["f", "♀ Female", "#ff73b8"]];
let g = "m", mode = "g", sel = null;

// ---------- Geometry helpers ----------
const crm = (a, b, c, d, t) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);

function sample(st, y) {
  let i = 0;
  while (i < st.length - 2 && y > st[i + 1][0]) i++;
  const a = st[Math.max(i - 1, 0)], b = st[i], c = st[i + 1], d = st[Math.min(i + 2, st.length - 1)];
  const u = Math.min(1, Math.max(0, (y - b[0]) / (c[0] - b[0])));
  return [1, 2, 3, 4].map(k => crm(a[k], b[k], c[k], d[k], u));
}

function limbK(part, y) {
  if (g !== "f" || part === "torso") return 1;
  return part === "arm" ? .86 : (y > .62 ? 1.05 : .93);
}

function stations(part) {
  const base = part === "torso" && g === "f" ? TORSO_F : PARTS[part];
  return base.map(s => { const k = limbK(part, s[0]); return [s[0], s[1] * k, s[2] * k, s[3], s[4]]; });
}

// Smooth body part made of stacked ellipses
function loft(st, mir) {
  const rings = 46, seg = 40, y0 = st[0][0], y1 = st[st.length - 1][0];
  const pos = [], idx = [];
  for (let i = 0; i <= rings; i++) {
    const y = y0 + (y1 - y0) * i / rings;
    const [rx, rz, cx, cz] = sample(st, y);
    for (let j = 0; j <= seg; j++) {
      const th = j / seg * Math.PI * 2;
      pos.push((mir ? -cx : cx) + rx * Math.sin(th), y, cz + rz * Math.cos(th));
    }
  }
  const w = seg + 1;
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) {
    const a = i * w + j, b = a + 1, c = a + w, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const cb = pos.length / 3; pos.push(mir ? -st[0][3] : st[0][3], y0, st[0][4]);
  const ct = cb + 1; pos.push(mir ? -st[st.length - 1][3] : st[st.length - 1][3], y1, st[st.length - 1][4]);
  for (let j = 0; j < seg; j++) {
    idx.push(ct, rings * w + j, rings * w + j + 1);
    idx.push(cb, j + 1, j);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const n = geo.attributes.normal;
  for (let i = 0; i <= rings; i++) { // remove the seam
    const p = i * w, q = p + seg;
    const x = n.getX(p) + n.getX(q), y = n.getY(p) + n.getY(q), z = n.getZ(p) + n.getZ(q);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(p, x / l, y / l, z / l); n.setXYZ(q, x / l, y / l, z / l);
  }
  return geo;
}

// Point and outward direction on the surface of a part
function surf(st, y, th, mir) {
  const [rx, rz, cx, cz] = sample(st, y), s = mir ? -1 : 1;
  const sn = Math.sin(th), cs = Math.cos(th);
  return {
    p: new THREE.Vector3(s * (cx + rx * sn), y, cz + rz * cs),
    n: new THREE.Vector3(s * sn / rx, 0, cs / rz).normalize()
  };
}

// ---------- Scene ----------
const canvas = $("cv"), stage = $("stage");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, .1, 50);
const pivot = new THREE.Group();
scene.add(pivot);
scene.add(new THREE.HemisphereLight(0xc4d4ff, 0x14172a, .95));
const key = new THREE.DirectionalLight(0xffffff, 1.0); key.position.set(2, 3, 4); scene.add(key);
const rim = new THREE.DirectionalLight(ACC.m, 1.3); rim.position.set(-3, 2, -3); scene.add(rim);
const rim2 = new THREE.DirectionalLight(ACC.m, .8); rim2.position.set(3, 1, -3); scene.add(rim2);

const SPH = new THREE.SphereGeometry(1, 24, 16);
function ell(mat, sx, sy, sz, x, y, z) {
  const m = new THREE.Mesh(SPH, mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z);
  return m;
}

let cur = null;
function buildBody() {
  if (cur) {
    pivot.remove(cur.grp);
    cur.grp.traverse(o => { if (o.geometry && o.geometry !== SPH) o.geometry.dispose(); });
  }
  const grp = new THREE.Group(), muscles = [], mats = {};
  const skin = new THREE.MeshStandardMaterial({ color: 0x2a3047, roughness: .8, metalness: 0, side: THREE.DoubleSide });

  grp.add(new THREE.Mesh(loft(stations("torso"), false), skin));
  const f = g === "f";
  for (const mir of [false, true]) {
    const s = mir ? -1 : 1;
    grp.add(new THREE.Mesh(loft(stations("arm"), mir), skin));
    grp.add(new THREE.Mesh(loft(stations("leg"), mir), skin));
    grp.add(ell(skin, .03 * (f ? .86 : 1), .07, .02, s * (.338 - (f ? .004 : 0)), .77, 0));
    grp.add(ell(skin, .042 * (f ? .93 : 1), .032, .11, s * .075, .035, .055));
  }
  grp.add(ell(skin, .082 * (f ? .94 : 1), .108 * (f ? .94 : 1), .1 * (f ? .94 : 1), 0, 1.69, .012));

  META.forEach(m => { mats[m.id] = new THREE.MeshStandardMaterial({ roughness: .5, metalness: .05 }); });
  SPEC.forEach(sp => {
    const id = sp[0], part = sp[1], y = sp[2], th = sp[3], w = sp[4], h = sp[5], t = sp[6], tilt = sp[7] || 0;
    const st = stations(part), k = limbK(part, y);
    for (const mir of [false, true]) {
      const q = surf(st, y, th, mir);
      const m = ell(mats[id], w * k / 2, h / 2, t / 2, q.p.x - q.n.x * t * .2, q.p.y, q.p.z - q.n.z * t * .2);
      m.rotation.order = "YXZ";
      m.rotation.y = Math.atan2(q.n.x, q.n.z);
      m.rotation.z = (mir ? -1 : 1) * tilt;
      m.userData.id = id;
      grp.add(m); muscles.push(m);
    }
  });

  grp.position.y = -.93;
  grp.scale.setScalar(f ? .95 : 1);
  grp.position.y = -.93 * (f ? .95 : 1);
  pivot.add(grp);
  cur = { grp, muscles, mats };
  const c = new THREE.Color(ACC[g]);
  rim.color.copy(c); rim2.color.copy(c);
  paint();
}

function paint() {
  if (!cur) return;
  const acc = new THREE.Color(ACC[g]), white = new THREE.Color(1, 1, 1);
  META.forEach(m => {
    const on = sel && (mode === "g" ? m.group === sel.group : m.id === sel.id);
    const mt = cur.mats[m.id];
    mt.color.copy(acc).multiplyScalar(on ? 1 : .62);
    if (on) mt.color.lerp(white, .2);
    mt.emissive.copy(acc).multiplyScalar(on ? .6 : .1);
  });
}

// ---------- Rotation, zoom, picking ----------
let rotY = .5, rotX = 0, velY = 0, zoom = 1, target = null, touched = false, dragging = false;
const ptrs = new Map();
let down = null, pinch0 = 0, zoom0 = 1;

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);

canvas.addEventListener("pointerdown", e => {
  canvas.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  touched = true; target = null;
  if (ptrs.size === 1) { down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 }; dragging = true; velY = 0; }
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; down = null;
  }
});
canvas.addEventListener("pointermove", e => {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    zoom = Math.min(2.4, Math.max(.7, zoom0 * Math.hypot(a.x - b.x, a.y - b.y) / (pinch0 || 1)));
  } else if (down) {
    down.moved += Math.abs(dx) + Math.abs(dy);
    rotY += dx * .008; velY = dx * .008;
    rotX = Math.min(.3, Math.max(-.3, rotX + dy * .003));
  }
});
function endPtr(e) {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId);
  if (ptrs.size === 0) {
    dragging = false;
    if (down && down.moved < 8 && performance.now() - down.t < 500) pick(e.clientX, e.clientY);
    down = null;
  }
}
canvas.addEventListener("pointerup", endPtr);
canvas.addEventListener("pointercancel", endPtr);
canvas.addEventListener("wheel", e => {
  e.preventDefault(); touched = true;
  zoom = Math.min(2.4, Math.max(.7, zoom * (e.deltaY < 0 ? 1.08 : .92)));
}, { passive: false });

const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
function pick(cx, cy) {
  const r = canvas.getBoundingClientRect();
  v2.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(v2, camera);
  const hit = ray.intersectObjects(cur.muscles, false)[0];
  if (hit) { sel = META.find(m => m.id === hit.object.userData.id); paint(); ui(); }
}

function snap(back) {
  const T = Math.PI * 2;
  target = back ? Math.round((rotY - Math.PI) / T) * T + Math.PI : Math.round(rotY / T) * T;
  touched = true;
}

function tick() {
  requestAnimationFrame(tick);
  if (!touched) rotY += .004;
  if (target !== null) {
    rotY += (target - rotY) * .15;
    if (Math.abs(target - rotY) < .002) { rotY = target; target = null; }
  } else if (!dragging) { rotY += velY; velY *= .94; }
  pivot.rotation.y = rotY; pivot.rotation.x = rotX;
  camera.position.set(0, 0, 3.55 / zoom);
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}

// ---------- UI ----------
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function pills(el, opts, val, fn) {
  el.innerHTML = opts.map(o => `<button class="${o[0] === val ? "on" : ""}" data-v="${o[0]}">${o[1]}</button>`).join("");
  el.onclick = e => { const b = e.target.closest("button"); if (b) fn(b.dataset.v); };
}
function ui() {
  document.documentElement.dataset.g = g;
  $("ttl").textContent = (g === "m" ? "Male" : "Female") + " Muscle Map";
  hint.textContent = !sel ? "Tap a muscle" : mode === "g" ? "Muscle group" : "Single muscle";
  pills($("pView"), [["f", "Front"], ["b", "Back"]], "", v => snap(v === "b"));
  pills($("pMode"), [["g", "General"], ["d", "Detailed"]], mode, v => { mode = v; paint(); ui(); });
  $("nav").innerHTML = NAV.map(t => `<button class="${t[0] === g ? "on" : ""}" style="--c:${t[2]}" data-g="${t[0]}">${t[1]}</button>`).join("");
  $("nav").onclick = e => { const b = e.target.closest("button"); if (b && b.dataset.g !== g) { g = b.dataset.g; buildBody(); ui(); } };
  panel();
}
function panel() {
  const el = $("panel");
  if (!sel) { el.hidden = true; return; }
  let t, s, ex;
  if (mode === "g") { t = GT[sel.group]; s = "Includes: " + META.filter(m => m.group === sel.group).map(m => m.name).join(", "); ex = GE[sel.group]; }
  else { t = sel.name; s = "Part of " + GT[sel.group]; ex = ME[sel.id] || GE[sel.group]; }
  const sec = (n, i, l) => `<div><h3>${i} ${n}</h3>${l.map((x, k) => `<div class="it"><span class="n">${k + 1}</span>${esc(x)}${k ? "" : '<span class="best">BEST</span>'}</div>`).join("")}</div>`;
  el.innerHTML = `<div class="ph"><div><h2>${esc(t)}</h2><p>${esc(s)}</p></div><button class="x" id="cl" aria-label="Close">×</button></div><div class="pb">${sec("Gym", "🏋️", ex.gym)}${sec("Home", "🏠", ex.home)}</div>`;
  el.hidden = false;
  $("cl").onclick = () => { sel = null; paint(); ui(); };
}

buildBody();
ui();
resize();
tick();
})();
