// Mock-up only. A small WebGL picture of one mesh: light from the upper left, a flat shadow, dark or glowing insides.
const VS = `#version 300 es
in vec3 p,n,c; in float d; uniform mat4 m; uniform vec3 eye,off; uniform float floorZ,shadow; out vec3 N,K,W; out float D;
void main(){ vec3 q=p; if(shadow>.5){ float h=p.z-floorZ; q=vec3(p.x+h*.55,p.y+h*.35,floorZ-.4); } N=n; K=c; D=d; W=p; gl_Position=m*vec4(q-off,1.); }`;
const FS = `#version 300 es
precision highp float; in vec3 N,K,W; in float D; uniform vec3 eye,ground; uniform float shadow,glow; out vec4 o;
void main(){ if(shadow>.5){ o=vec4(ground,1.); return; }
 vec3 n=normalize(N), v=normalize(eye-W), l=normalize(vec3(-.55,-.35,.8)); float a=mix(1.,.34,D*D*(3.-2.*D));
 vec3 k=pow(K,vec3(2.2)); float dif=max(dot(n,l),0.), sky=.5+.5*n.z, back=max(dot(n,normalize(vec3(.8,.3,-.1))),0.);
 vec3 c=k*(dif*1.15*a+(.16+.34*sky)*a)+k*vec3(.35,.28,.5)*back*.35*a+vec3(1.)*pow(max(dot(n,normalize(l+v)),0.),38.)*.13*a;
 if(glow>.5) c=mix(k*vec3(.75,.62,.52)*(dif*.8+.4),vec3(1.9,1.05,.38),smoothstep(.12,.62,D));
 c=c/(1.+c*.18); o=vec4(pow(c,vec3(1./2.2)),1.); }`;
export const viewer = (canvas) => {
  const g = canvas.getContext('webgl2', { antialias: true, alpha: true, preserveDrawingBuffer: true }); if (!g) return null;
  const pr = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); g.attachShader(pr, x); } g.linkProgram(pr); g.useProgram(pr);
  const at = (n) => g.getAttribLocation(pr, n), un = (n) => g.getUniformLocation(pr, n), buf = {}, U = Object.fromEntries(['m', 'eye', 'off', 'floorZ', 'shadow', 'ground', 'glow'].map((n) => [n, un(n)]));
  for (const [k, n, s] of [['pos', 'p', 3], ['nor', 'n', 3], ['col', 'c', 3], ['deep', 'd', 1]]) { buf[k] = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf[k]); g.enableVertexAttribArray(at(n)); g.vertexAttribPointer(at(n), s, g.FLOAT, false, 0, 0); } const ib = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.enable(g.DEPTH_TEST);
  let M = null, low = 0; const V = { az: -0.95, el: 0.5, zoom: 1, glow: 0, ground: [0.14, 0.09, 0.16] };
  const draw = () => {
    if (!M) return; const w = canvas.width, h = canvas.height, f = 4.2, a = w / h, R = M.radius * 1.03 / V.zoom, dist = R * f / Math.min(1, a) * 0.98;
    const D = [Math.cos(V.el) * Math.cos(V.az), Math.cos(V.el) * Math.sin(V.az), Math.sin(V.el)], X = [-Math.sin(V.az), Math.cos(V.az), 0], Y = [-Math.sin(V.el) * Math.cos(V.az), -Math.sin(V.el) * Math.sin(V.az), Math.cos(V.el)];
    const nr = dist * 0.2, fr = dist * 3, A = (fr + nr) / (nr - fr), B = 2 * fr * nr / (nr - fr), m = []; for (let i = 0; i < 3; i++) m.push(X[i] * f / a, Y[i] * f, -D[i] * A, D[i]); m.push(0, 0, -dist * A + B, dist);
    for (let i = 0; i < 3; i++) m[i * 4 + 3] = -D[i]; for (let i = 0; i < 3; i++) m[i * 4 + 2] = D[i] * A;
    g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.uniformMatrix4fv(U.m, false, m); g.uniform3fv(U.off, M.centre); g.uniform3f(U.eye, D[0] * dist, D[1] * dist, D[2] * dist + M.centre[2]); g.uniform1f(U.floorZ, low); g.uniform3fv(U.ground, V.ground); g.uniform1f(U.glow, V.glow);
    if (V.el > 0.05) { g.uniform1f(U.shadow, 1); g.drawElements(g.TRIANGLES, M.idx.length, g.UNSIGNED_INT, 0); }
    g.uniform1f(U.shadow, 0); g.drawElements(g.TRIANGLES, M.idx.length, g.UNSIGNED_INT, 0);
  };
  const show = (mesh) => { M = mesh; low = Infinity; for (let i = 2; i < mesh.pos.length; i += 3) if (mesh.pos[i] < low) low = mesh.pos[i]; for (const k in buf) { g.bindBuffer(g.ARRAY_BUFFER, buf[k]); g.bufferData(g.ARRAY_BUFFER, mesh[k], g.STATIC_DRAW); } g.bufferData(g.ELEMENT_ARRAY_BUFFER, mesh.idx, g.STATIC_DRAW); draw(); };
  return { V, draw, show, clear: () => { M = null; g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); } };
};
