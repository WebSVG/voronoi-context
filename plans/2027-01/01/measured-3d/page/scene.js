// The 3D picture of the editor with two things added: a cut in any direction that can follow the eye, and places in mm as places on the screen
import { makeViewer } from './3d/viewer.js';
export const makeScene = (canvas, drawn) => {
  const v = makeViewer(canvas), { T, cam, scene, turn, r, body, plane, cap, shade, edge, skins } = v.inner, up = new T.Vector3(0, 0, 1), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cut = null, part = 1, from = 0, k = 1, now = null; // part: how far the plane has come in, 0 to 1
  const way = () => { const d = cam.position.clone().sub(turn.target).setZ(0).normalize(); return { d, u: new T.Vector3(-d.y, d.x, 0) }; };
  const place = () => {
    now = way(); if (!cut) return; const level = cut.level !== undefined, s = v.inner.size(), n = level ? up.clone() : now.d.clone(), big = Math.max(s.x, s.y, s.z), at = (level ? Math.min(cut.level * k, s.z * 0.999) : 0) + (1 - part) * big * 0.7;
    plane.normal.copy(n).negate(); plane.constant = at; const m = new T.Matrix4().makeBasis(level ? new T.Vector3(1, 0, 0) : now.u, level ? new T.Vector3(0, 1, 0) : up, n), mid = n.clone().multiplyScalar(at); if (!level) mid.z = s.z * 0.55;
    for (const e of [cap, shade, edge]) { e.quaternion.setFromRotationMatrix(m); e.position.copy(mid); e.scale.set(Math.max(s.x, s.y) * 1.2, level ? Math.max(s.x, s.y) * 1.2 : s.z * 1.1, 1); } r.shadowMap.needsUpdate = true;
  };
  turn.addEventListener('change', place); scene.onAfterRender = () => drawn();
  const open = (c) => { const was = cut; cut = c; v.cut(c ? { axis: 'x', at: 0.5, side: 1 } : null); if (c) { const same = was && (was.level === undefined) === (c.level === undefined); if (!same && !still) { from = performance.now(); part = 0; requestAnimationFrame(move); } else if (!same) part = 1; } place(); v.draw(); };
  const move = (t) => { part = Math.min(1, Math.max(0, (t - from) / 380)); part = 1 - (1 - part) ** 3; place(); v.draw(); if (part < 1) { const q = from; requestAnimationFrame((t2) => { if (q === from) move(t2); }); } };
  const pt = new T.Vector3(), eye = new T.Raycaster(), flat = new T.Plane(), hit = new T.Vector3();
  const toScreen = (p) => { p.multiplyScalar(k).project(cam); return [(p.x + 1) / 2 * canvas.clientWidth, (1 - p.y) / 2 * canvas.clientHeight]; };
  return {
    v, open, get cut() { return cut; }, get ready() { return body.visible && part > 0.98; },
    show(m) { if (!body.visible || !v.inner.hold.k) v.inner.hold.k = 100 / Math.max(m.size.w, m.size.h); k = v.inner.hold.k; v.show(m); if (cut) v.cut({ axis: 'x', at: 0.5, side: 1 }); place(); },
    /** look at it from the front with room for the measures around it. The size on the screen then stays while a size changes, so that you see the change */
    frame(size, el = 0.3, near = 0.8, lift = 0, az = -Math.PI / 2 + 0.35) { k = v.inner.hold.k = 100 / size; v.inner.rescale(k); v.look([az, el]); v.zoom(near); turn.target.z += lift; cam.position.z += lift; turn.update(); place(); },
    size() { return 100 / k; },
    /** a place of the upright drawing that faces you, and one of a level circle, on the screen */
    at: (x, z) => { now ||= way(); return toScreen(pt.copy(now.u).multiplyScalar(x).setZ(z)); }, ring: (rad, a, z) => toScreen(pt.set(rad * Math.cos(a), rad * Math.sin(a), z)), side: () => { now ||= way(); return Math.atan2(now.u.y, now.u.x); },
    /** back from the screen to mm, on the upright drawing */
    back(x, y) { now ||= way(); eye.setFromCamera({ x: x / canvas.clientWidth * 2 - 1, y: 1 - y / canvas.clientHeight * 2 }, cam); flat.setFromNormalAndCoplanarPoint(now.d, new T.Vector3()); return eye.ray.intersectPlane(flat, hit) ? [hit.dot(now.u) / k, hit.z / k] : null; }
  };
};
