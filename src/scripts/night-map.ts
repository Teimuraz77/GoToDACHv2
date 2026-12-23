// DACH at night, drawn with WebGL2: real borders (Natural Earth), real relief (heights from NOAA ETOPO,
// raised about 25 times; shading from Natural Earth, public domain) and 60 real cities. `stage` runs from 0 to 3:
// companies picked, messages out, almost all dark, three meetings. `warm` tints the lights without sending anything.
import map from '../data/dach-map.json';
import shading from '../assets/relief.webp';

type View = { yaw: number; pitch: number; dist: number; tz: number; cx: number; cy: number };
type Frame = { stage: number; warm?: number; view: View; time: number; wake: number; pointer?: { x: number; y: number } };

const cities = map.cities as [string, number, number][];
const { relief, borders } = map;
const HOME = 0; // Frankfurt
const WON = [1, 2, 3]; // Leipzig, Stuttgart, Vienna: the places in the written examples
const REPLIED = ['Hamburg', 'Köln', 'Linz'].map((n) => cities.findIndex((c) => c[0] === n)); // a few polite answers
const RISE = 0.05; // height of 1000 m on the map
const BEAM = 0.5;
const force = 'forceMap' in window; // for taking the still pictures on a machine without a graphics chip
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- relief ----------
const raw = Uint8Array.from(atob(relief.data), (c) => c.charCodeAt(0));
const cubic = (a: number, b: number, c: number, d: number, t: number) =>
	b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
const metres = (x: number, z: number) => {
	const u = ((x - relief.x0) / (relief.x1 - relief.x0)) * (relief.w - 1);
	const v = ((z - relief.z0) / (relief.z1 - relief.z0)) * (relief.h - 1);
	const i = Math.floor(u), j = Math.floor(v);
	const at = (a: number, b: number) => raw[clamp(b, 0, relief.h - 1) * relief.w + clamp(a, 0, relief.w - 1)] * 20;
	const row = (b: number) => cubic(at(i - 1, b), at(i, b), at(i + 1, b), at(i + 2, b), u - i);
	return Math.max(0, cubic(row(j - 1), row(j), row(j + 1), row(j + 2), v - j));
};
const ground = (x: number, z: number) => (metres(x, z) / 1000) * RISE;

// ---------- shaders ----------
const HEAD = `#version 300 es
precision highp float;`;
const CAMERA = `
uniform vec2 size; uniform float dpr, focal, yaw, pitch, dist, tz; uniform vec2 centre;
vec4 project(vec3 p){
	float sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch);
	float a=p.x,b=p.z-tz,rx=a*cy-b*sy,rz=a*sy+b*cy,w=dist-rz*cp-p.y*sp;
	return vec4((centre.x*2.-1.)*w+2.*rx*focal/size.x,-((centre.y*2.-1.)*w+2.*(rz*sp-p.y*cp)*focal/size.y),w*1.0834-.4167,w);
}`;
const LAND_V = `${HEAD}${CAMERA}
in vec4 a; in vec3 n; uniform vec4 box; out vec3 N; out vec2 uv, xz; out float m, w;
void main(){ N=n; m=a.w; xz=a.xz; uv=(a.xz-box.xy)/(box.zw-box.xy); gl_Position=project(a.xyz); w=gl_Position.w; }`;
const LAND_F = `${HEAD}
in vec3 N; in vec2 uv, xz; in float m, w; out vec4 o;
uniform sampler2D light, shade; uniform vec3 tint, lamp; uniform float won, dpr, near; uniform vec2 size;
void main(){
	vec3 l=texture(light,uv).rgb;
	float inside=smoothstep(.42,.58,l.b); if(inside<.01) discard;
	vec3 n=normalize(N);
	float moon=clamp(dot(n,normalize(vec3(-.62,.62,-.48))),0.,1.);
	moon=clamp(moon+(texture(shade,uv).r-.5)*(.9+smoothstep(200.,1800.,m)*.5),0.,1.);
	vec3 c=mix(vec3(.018,.027,.055),vec3(.105,.15,.26),pow(moon,1.7));
	c+=vec3(.16,.2,.3)*smoothstep(1300.,3000.,m)*moon;
	float q=m/200.,e=fwidth(q);
	float contour=(1.-smoothstep(0.,1.4,abs(fract(q-.5)-.5)/max(e,1e-4)))*smoothstep(.9,.25,e)*step(60.,m);
	c+=vec3(.2,.27,.42)*contour*.26;
	vec2 g=xz/.0337; float f=max(fwidth(g.x),fwidth(g.y));
	float dot_=(1.-smoothstep(.06,.06+f*1.2,length(fract(g)-.5)))*smoothstep(.55,.12,f);
	c+=vec3(.34,.42,.62)*dot_*.3;
	float lit=.35+moon*1.5;
	c+=tint*l.r*lit*.62+vec3(1.,.72,.34)*l.g*won*lit*.95;
	float d=distance(vec2(gl_FragCoord.x,size.y*dpr-gl_FragCoord.y)/dpr,lamp.xy);
	c+=vec3(.75,.58,.36)*lamp.z*exp(-d*d/16000.)*(moon*.42+contour*.4+dot_*.6);
	c=mix(c,vec3(.02,.027,.05),smoothstep(near+.35,near+2.2,w)*.8);
	o=vec4(c,1.)*inside;
}`;
const LINE_V = `${HEAD}${CAMERA}
in vec3 a; out float w; void main(){ gl_Position=project(a); w=gl_Position.w; }`;
const LINE_F = `${HEAD}
in float w; uniform float near; out vec4 o;
void main(){ float k=mix(.62,.16,smoothstep(near,near+2.,w)); o=vec4(vec3(.5,.6,.82)*k,0.); }`;
const GLOW_V = `${HEAD}${CAMERA}
in vec3 a; in vec4 c; in float s; out vec4 col;
void main(){ col=c; gl_Position=project(a); gl_PointSize=s*focal/gl_Position.w*dpr; }`;
const GLOW_F = `${HEAD}
in vec4 col; out vec4 o;
void main(){ float r=length(gl_PointCoord-.5)*2.; if(r>1.) discard;
	float k=exp(-r*r*90.)*1.5+exp(-r*r*16.)*.5+pow(1.-r,3.)*.2; o=vec4(mix(col.rgb,vec3(1.),exp(-r*r*140.)*.75)*k*col.a,0.); }`;
const ARC_V = `${HEAD}${CAMERA}
in vec2 t; in vec4 span; in vec4 go; out float u, side; out vec2 k;
vec3 at(float u){ vec2 p=mix(span.xy,span.zw,u); return vec3(p.x,go.w*mix(1.,1.,u)+sin(3.14159*u)*(.07+distance(span.xy,span.zw)*.3),p.y); }
void main(){ u=t.x*go.x; side=t.y; k=go.yz; vec4 p=project(at(u)),q=project(at(u+.02));
	vec2 d=normalize((q.xy/q.w-p.xy/p.w)*size+1e-6); p.xy+=vec2(-d.y,d.x)*t.y*2.2/size*2.*p.w; gl_Position=p; }`;
const ARC_F = `${HEAD}
in float u, side; in vec2 k; out vec4 o;
void main(){ float edge=pow(1.-abs(side),1.4), tail=u<k.x?exp((u-k.x)*9.):0.;
	o=vec4((vec3(.85,.5,.27)*.3+vec3(1.,.8,.5)*tail*1.1)*edge*k.y,0.); }`;
const BEAM_V = `${HEAD}${CAMERA}
in vec2 t; in vec4 b; out vec2 v;
void main(){ v=t; vec4 p=project(vec3(b.x,b.y+t.y*b.w*${BEAM},b.z)); p.x+=t.x*34./size.x*2.*p.w; gl_Position=p; }`;
const BEAM_F = `${HEAD}
in vec2 v; out vec4 o; uniform float won;
void main(){ float x=abs(v.x); float k=exp(-x*x*420.)*1.3+exp(-x*x*26.)*.3; o=vec4(vec3(1.,.8,.45)*k*pow(1.-v.y,.75)*won,0.); }`;

const WHITE = [0.8, 0.86, 1], COPPER = [1, 0.52, 0.24], GOLD = [1, 0.8, 0.44];

export function createMap(canvas: HTMLCanvasElement, tags: HTMLElement[]) {
	const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: !force });
	if (!gl) return null;
	const chip = gl.getExtension('WEBGL_debug_renderer_info');
	if (!force && chip && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(chip.UNMASKED_RENDERER_WEBGL))) return null;

	const program = (v: string, f: string) => {
		const p = gl.createProgram()!;
		for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
			const s = gl.createShader(type)!;
			gl.shaderSource(s, src);
			gl.compileShader(s);
			gl.attachShader(p, s);
		}
		gl.linkProgram(p);
		if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Map shader failed');
		const u: Record<string, WebGLUniformLocation> = {};
		for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
			const name = gl.getActiveUniform(p, i)!.name;
			u[name] = gl.getUniformLocation(p, name)!;
		}
		return { p, u };
	};
	// One buffer per call: [attribute, floats per vertex] pairs, interleaved.
	const layout = (p: WebGLProgram, buffer: WebGLBuffer, parts: [string, number][], each = 0) => {
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		const stride = parts.reduce((n, [, c]) => n + c, 0) * 4;
		let offset = 0;
		for (const [name, count] of parts) {
			const at = gl.getAttribLocation(p, name);
			gl.enableVertexAttribArray(at);
			gl.vertexAttribPointer(at, count, gl.FLOAT, false, stride, offset);
			gl.vertexAttribDivisor(at, each);
			offset += count * 4;
		}
	};
	const buffer = (data: Float32Array | number) => {
		const b = gl.createBuffer()!;
		gl.bindBuffer(gl.ARRAY_BUFFER, b);
		gl.bufferData(gl.ARRAY_BUFFER, data as Float32Array, typeof data === 'number' ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
		return b;
	};
	const vao = (fill: () => void) => {
		const v = gl.createVertexArray()!;
		gl.bindVertexArray(v);
		fill();
		gl.bindVertexArray(null);
		return v;
	};

	// Land: a grid with heights, cut to the borders by the light texture
	const land = program(LAND_V, LAND_F);
	const NX = 260, NZ = 230, verts = new Float32Array(NX * NZ * 7);
	const { x0, x1, z0, z1 } = relief;
	for (let j = 0, o = 0; j < NZ; j++) for (let i = 0; i < NX; i++, o += 7) {
		const x = lerp(x0, x1, i / (NX - 1)), z = lerp(z0, z1, j / (NZ - 1)), e = 0.012;
		verts.set([x, ground(x, z), z, metres(x, z), (ground(x - e, z) - ground(x + e, z)) * 1.6, 2 * e, (ground(x, z - e) - ground(x, z + e)) * 1.6], o);
	}
	const index = new Uint32Array((NX - 1) * (NZ - 1) * 6);
	for (let j = 0, o = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++, o += 6) {
		const a = j * NX + i;
		index.set([a, a + 1, a + NX, a + 1, a + NX + 1, a + NX], o);
	}
	const landVao = vao(() => {
		layout(land.p, buffer(verts), [['a', 4], ['n', 3]]);
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
	});

	// Light texture: blue = inside the borders, red = city light, green = light of the three meetings
	const paint = document.createElement('canvas');
	paint.width = 1024;
	paint.height = Math.round((1024 * (z1 - z0)) / (x1 - x0));
	const g = paint.getContext('2d')!;
	const px = (x: number) => ((x - x0) / (x1 - x0)) * paint.width, pz = (z: number) => ((z - z0) / (z1 - z0)) * paint.height;
	g.fillStyle = '#000';
	g.fillRect(0, 0, paint.width, paint.height);
	g.globalCompositeOperation = 'lighten';
	g.fillStyle = '#00f';
	for (const b of borders) {
		g.beginPath();
		for (let i = 0; i < b.length; i += 2) g.lineTo(px(b[i]), pz(b[i + 1]));
		g.fill();
	}
	g.globalCompositeOperation = 'lighter';
	cities.forEach(([, x, z], i) => {
		const won = WON.includes(i), r = won ? 105 : 62;
		const h = g.createRadialGradient(px(x), pz(z), 0, px(x), pz(z), r);
		for (const s of [0, 0.15, 0.35, 0.6, 1]) h.addColorStop(s, won ? `rgba(120,255,0,${(1 - s) ** 2.4})` : `rgba(190,0,0,${(1 - s) ** 2.4})`);
		g.fillStyle = h;
		g.fillRect(px(x) - r, pz(z) - r, r * 2, r * 2);
	});
	gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, paint);
	gl.generateMipmap(gl.TEXTURE_2D);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

	// Relief shading, flat grey until the picture has loaded
	gl.activeTexture(gl.TEXTURE1);
	gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128]));
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	const picture = new Image();
	picture.onload = () => {
		gl.activeTexture(gl.TEXTURE1);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
		gl.generateMipmap(gl.TEXTURE_2D);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
	};
	picture.src = shading.src;

	const line = program(LINE_V, LINE_F);
	const loops = borders.map((b) => {
		const p: number[] = [];
		for (let i = 0; i < b.length; i += 2) p.push(b[i], ground(b[i], b[i + 1]) + 0.003, b[i + 1]);
		return { n: b.length / 2, v: vao(() => layout(line.p, buffer(new Float32Array(p)), [['a', 3]])) };
	});

	const glow = program(GLOW_V, GLOW_F), dots = new Float32Array(cities.length * 8);
	const dotBuffer = buffer(dots.byteLength), dotVao = vao(() => layout(glow.p, dotBuffer, [['a', 3], ['c', 4], ['s', 1]]));

	const arc = program(ARC_V, ARC_F), SEG = 40, strip = new Float32Array((SEG + 1) * 4);
	for (let i = 0; i <= SEG; i++) strip.set([i / SEG, -1, i / SEG, 1], i * 4);
	const spans = new Float32Array((cities.length - 1) * 4), goes = new Float32Array((cities.length - 1) * 4);
	cities.slice(1).forEach(([, x, z], i) => spans.set([cities[HOME][1], cities[HOME][2], x, z], i * 4));
	const goBuffer = buffer(goes.byteLength);
	const arcVao = vao(() => {
		layout(arc.p, buffer(strip), [['t', 2]]);
		layout(arc.p, buffer(spans), [['span', 4]], 1);
		layout(arc.p, goBuffer, [['go', 4]], 1);
	});

	const beam = program(BEAM_V, BEAM_F), beams = new Float32Array(12), beamBuffer = buffer(beams.byteLength);
	const beamVao = vao(() => {
		layout(beam.p, buffer(new Float32Array([-1, 0, 1, 0, -1, 1, 1, 1])), [['t', 2]]);
		layout(beam.p, beamBuffer, [['b', 4]], 1);
	});

	const heights = cities.map(([, x, z]) => ground(x, z) + 0.004);
	let W = 0, H = 0, dpr = 1;
	const resize = () => {
		dpr = Math.min(devicePixelRatio || 1, 2);
		W = canvas.clientWidth;
		H = canvas.clientHeight;
		canvas.width = Math.round(W * dpr);
		canvas.height = Math.round(H * dpr);
	};
	new ResizeObserver(resize).observe(canvas);
	resize();

	return ({ stage, warm: tinted, view, time, wake, pointer }: Frame) => {
		if (!W || !H) return;
		const focal = Math.min(W, H * 1.15) * 0.95;
		const sy = Math.sin(view.yaw), cy = Math.cos(view.yaw), sp = Math.sin(view.pitch), cp = Math.cos(view.pitch);
		const spot = (x: number, y: number, z: number) => {
			const b = z - view.tz, rx = x * cy - b * sy, rz = x * sy + b * cy, w = view.dist - rz * cp - y * sp;
			return [W * view.cx + (rx * focal) / w, H * view.cy + ((rz * sp - y * cp) * focal) / w];
		};
		const send = clamp(stage), reason = tinted ?? send, lost = ease(clamp(stage - 1)), won = ease(clamp(stage - 2));
		const use = ({ p, u }: ReturnType<typeof program>) => {
			gl.useProgram(p);
			gl.uniform2f(u.size, W, H);
			gl.uniform2f(u.centre, view.cx, view.cy);
			for (const [k, v] of Object.entries({ dpr, focal, yaw: view.yaw, pitch: view.pitch, dist: view.dist, tz: view.tz, won, near: view.dist - 0.9 })) if (u[k]) gl.uniform1f(u[k], v);
			return u;
		};

		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.enable(gl.DEPTH_TEST);

		const u = use(land), dim = (1 - lost * 0.9) * clamp(wake * 1.2 - 0.2);
		const warm = ease(clamp(reason * 1.3 - 0.15));
		gl.uniform4f(u.box, x0, z0, x1, z1);
		gl.uniform1i(u.shade, 1);
		gl.uniform3f(u.tint, ...(WHITE.map((v, i) => lerp(v * 0.62, COPPER[i], warm) * dim) as [number, number, number]));
		gl.uniform3f(u.lamp, pointer?.x ?? 0, pointer?.y ?? 0, pointer ? 1 : 0);
		gl.bindVertexArray(landVao);
		gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);

		use(line);
		gl.depthMask(false);
		for (const l of loops) {
			gl.bindVertexArray(l.v);
			gl.drawArrays(gl.LINE_LOOP, 0, l.n);
		}
		gl.disable(gl.DEPTH_TEST);

		if (send > 0 && lost < 1) {
			const [, hx, hz] = cities[HOME];
			const far = 1.1;
			cities.slice(1).forEach(([, x, z], i) => {
				const p = ease(clamp(send * 1.7 - (Math.hypot(x - hx, z - hz) / far) * 0.7));
				goes.set([p, p < 1 ? p : ((time * 0.16 + i * 0.37) % 1.25), 1 - lost, heights[HOME]], i * 4);
			});
			use(arc);
			gl.bindVertexArray(arcVao);
			gl.bindBuffer(gl.ARRAY_BUFFER, goBuffer);
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, goes);
			gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, cities.length - 1);
		}

		cities.forEach(([, x, z], i) => {
			const isWon = WON.includes(i), [sx, sz] = pointer ? spot(x, heights[i], z) : [0, 0];
			const near = pointer ? clamp(1 - Math.hypot(sx - pointer.x, sz - pointer.y) / 170) : 0;
			const on = ease(clamp(reason * 1.8 - ((i * 7) % cities.length) / cities.length * 0.8));
			const awake = ease(clamp(wake * 2 - Math.hypot(x - cities[HOME][1], z - cities[HOME][2]) * 0.9));
			const gold = Math.max(near, isWon ? won : 0);
			const c = [0, 1, 2].map((n) => lerp(lerp(WHITE[n], COPPER[n], on * (1 - lost)), GOLD[n], gold));
			const a = awake * (0.92 + 0.08 * Math.sin(time * 1.3 + i * 2.1)) * (isWon ? Math.max(1 - lost * 0.86, won) : REPLIED.includes(i) ? 1 - lost * 0.25 - won * 0.6 : 1 - lost * 0.86);
			dots.set([x, heights[i], z, c[0], c[1], c[2], a, 0.1 + near * 0.05 + (isWon ? won * 0.08 : 0)], i * 8);
		});
		use(glow);
		gl.bindVertexArray(dotVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
		gl.bufferSubData(gl.ARRAY_BUFFER, 0, dots);
		gl.drawArrays(gl.POINTS, 0, cities.length);

		if (won > 0) {
			WON.forEach((c, n) => beams.set([cities[c][1], heights[c], cities[c][2], ease(clamp(won * 1.6 - n * 0.3))], n * 4));
			use(beam);
			gl.bindVertexArray(beamVao);
			gl.bindBuffer(gl.ARRAY_BUFFER, beamBuffer);
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, beams);
			gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 3);
		}
		tags.forEach((tag, n) => {
			// The first three name the meetings, the rest are the polite answers
			const beam = n < 3, up = beam ? (won > 0 ? beams[n * 4 + 3] : 0) : 0, c = beam ? WON[n] : REPLIED[n - 3];
			const [x, y] = spot(cities[c][1], heights[c] + (beam ? BEAM * up : 0.03), cities[c][2]);
			tag.style.opacity = String(beam ? clamp(up * 3 - 2) : clamp(lost * 2 - 1) * clamp(1 - won * 3));
			tag.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
		});
		gl.depthMask(true);
		gl.bindVertexArray(null);
	};
}

// ---------- the two scenes on the homepage ----------
const VIEWS = [
	{ yaw: 0, pitch: 1.12, dist: 2.3 },
	{ yaw: 0.26, pitch: 0.62, dist: 2.2 },
	{ yaw: -0.24, pitch: 0.8, dist: 2.1 },
	{ yaw: 0.06, pitch: 0.5, dist: 2.5 },
];

export function startMaps(root: HTMLElement) {
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const box = root.querySelector<HTMLElement>('.hero')!, story = root.querySelector<HTMLElement>('.story')!;
	const heroCanvas = box.querySelector('canvas')!, stage = story.querySelector<HTMLElement>('.stage')!;
	const steps = [...story.querySelectorAll<HTMLElement>('.step')];
	const small = () => innerWidth < 860;

	// How far the reader is through the steps: 0 at the first, 3 at the last.
	const progress = () => {
		const mid = innerHeight * (small() ? 0.8 : 0.5);
		const c = steps.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
		if (mid <= c[0]) return 0;
		for (let i = 0; i < c.length - 1; i++) if (mid < c[i + 1]) return i + (mid - c[i]) / (c[i + 1] - c[i]);
		return c.length - 1;
	};

	// No fast graphics: still pictures of the same scenes, one per step.
	let flat = false;
	const goFlat = () => {
		flat = true;
		root.classList.add('flat');
		const show = () => (stage.dataset.step = String(Math.round(progress())));
		addEventListener('scroll', show, { passive: true });
		show();
	};
	let hero: ReturnType<typeof createMap> = null;
	try {
		hero = createMap(heroCanvas, []);
	} catch {}
	if (!hero) return goFlat();
	heroCanvas.addEventListener('webglcontextlost', goFlat);

	let tale: ReturnType<typeof createMap>, pointer: { x: number; y: number } | undefined, lamp: typeof pointer;
	let shown = 0, first = 0, busy = 0, odd = false, last = 0, slow = 0;
	new IntersectionObserver(([e], me) => {
		if (!e.isIntersecting) return;
		tale = createMap(stage.querySelector('canvas')!, [...stage.querySelectorAll<HTMLElement>('.tag')]);
		me.disconnect();
	}, { rootMargin: '1200px' }).observe(story);

	const touch = () => (busy = performance.now());
	addEventListener('scroll', touch, { passive: true });
	box.addEventListener('pointermove', (e) => {
		const r = heroCanvas.getBoundingClientRect();
		pointer = e.pointerType === 'mouse' ? { x: e.clientX - r.left, y: e.clientY - r.top } : undefined;
		touch();
	});
	box.addEventListener('pointerleave', () => (pointer = undefined));

	const tick = (ms: number) => {
		if (flat) return;
		requestAnimationFrame(tick);
		// Two seconds' worth of frames slower than 12 a second: this machine is better off with the pictures
		if (last && !force && !document.hidden) slow = ms - last > 80 && ms - last < 1000 ? slow + 1 : Math.max(0, slow - 1);
		last = ms;
		if (slow > 20) return goFlat();
		first ||= ms;
		odd = !odd;
		const waking = ms - first < 2600;
		if (odd && !waking && ms - busy > 900) return; // half the frames while nobody moves anything
		const t = still ? 0 : ms / 1000, phone = small();
		if (box.getBoundingClientRect().bottom > 0) {
			const s = still ? 0 : scrollY / innerHeight;
			lamp = pointer && (lamp && !still ? { x: lerp(lamp.x, pointer.x, 0.16), y: lerp(lamp.y, pointer.y, 0.16) } : pointer);
			hero!({
				stage: 0, warm: 0.55, time: t, pointer: lamp, wake: still ? 1 : clamp((ms - first - 150) / 2200),
				view: { yaw: -0.34 + Math.sin(t * 0.09) * 0.07, pitch: 0.8 - s * 0.3, dist: phone ? 3.1 : 1.86, tz: 0, cx: phone ? 0.5 : 0.69, cy: phone ? 0.215 : 0.44 },
			});
		}
		const r = story.getBoundingClientRect();
		if (tale && r.top < innerHeight && r.bottom > 0) {
			const goal = progress();
			shown = still ? goal : lerp(shown, goal, 0.12);
			if (Math.abs(shown - goal) > 0.002) touch();
			const i = Math.min(2, Math.floor(shown)), k = ease(shown - i), a = VIEWS[i], b = VIEWS[i + 1];
			tale({
				stage: shown, time: t, wake: 1,
				view: { yaw: lerp(a.yaw, b.yaw, k), pitch: lerp(a.pitch, b.pitch, k), dist: lerp(a.dist, b.dist, k) * (phone ? 1.12 : 1), tz: 0, cx: phone ? 0.5 : 0.69 - 0.04 * clamp(shown - 2), cy: lerp(0.5, 0.6, clamp(shown - 2)) },
			});
		}
	};
	requestAnimationFrame(tick);
}
