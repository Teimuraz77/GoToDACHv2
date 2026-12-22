// DACH at night: real borders and 60 real cities on a plane, drawn with a small
// perspective camera on a 2D canvas. `stage` runs from 0 to 3 (the four sprint steps).
import map from '../data/dach-map.json';

type View = { yaw: number; pitch: number; dist: number; tx: number; tz: number; cx: number; cy: number };
export type Frame = { stage: number; view: View; time: number; pointer?: { x: number; y: number } };

const WHITE = [235, 238, 247], COPPER = [226, 140, 82], GOLD = [255, 212, 128];
const HOME = 0; // Frankfurt
const WON = [1, 2, 3]; // Leipzig, Stuttgart, Vienna: the same places as the written examples
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const cities = map.cities as [string, number, number][];

const glow = (c: number[]) => {
	const s = document.createElement('canvas');
	s.width = s.height = 64;
	const g = s.getContext('2d')!;
	const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
	const rgb = c.join(',');
	r.addColorStop(0, `rgba(${rgb},1)`);
	r.addColorStop(0.12, `rgba(${rgb},.75)`);
	r.addColorStop(0.35, `rgba(${rgb},.18)`);
	r.addColorStop(1, `rgba(${rgb},0)`);
	g.fillStyle = r;
	g.fillRect(0, 0, 64, 64);
	return s;
};

export function createMap(canvas: HTMLCanvasElement, labels: { meeting: string; vienna: string }) {
	const g = canvas.getContext('2d')!;
	const sprites = { w: glow(WHITE), c: glow(COPPER), g: glow(GOLD) };
	let W = 0, H = 0;

	const resize = () => {
		const d = Math.min(devicePixelRatio || 1, 2);
		W = canvas.clientWidth;
		H = canvas.clientHeight;
		canvas.width = W * d;
		canvas.height = H * d;
		g.setTransform(d, 0, 0, d, 0, 0);
	};

	const draw = ({ stage, view, time, pointer }: Frame) => {
		g.clearRect(0, 0, W, H);
		const sy = Math.sin(view.yaw), cy = Math.cos(view.yaw), sp = Math.sin(view.pitch), cp = Math.cos(view.pitch);
		const f = Math.min(W, H * 1.15) * 0.95;
		// Returns screen x, y and scale for a point on the ground (x, z) at height h.
		const P = (x: number, z: number, h = 0): [number, number, number] => {
			const a = x - view.tx, b = z - view.tz;
			const rx = a * cy - b * sy, rz = a * sy + b * cy;
			const depth = view.dist - rz * cp - h * sp;
			const k = f / Math.max(depth, 0.15);
			return [W * view.cx + rx * k, H * view.cy + (rz * sp - h * cp) * k, k / f];
		};

		// Ground
		g.fillStyle = 'rgb(118,138,186)';
		for (let i = 0; i < map.land.length; i += 2) {
			const [x, y, k] = P(map.land[i], map.land[i + 1]);
			if (x < 0 || x > W || y < 0 || y > H) continue;
			g.globalAlpha = Math.min(0.85, 0.3 + k * k * 1.5);
			const s = 0.9 + k * 2.3;
			g.fillRect(x, y, s, s);
		}
		g.globalAlpha = 0.6;
		g.strokeStyle = 'rgb(150,170,215)';
		g.lineWidth = 1;
		for (const b of map.borders) {
			g.beginPath();
			for (let i = 0; i < b.length; i += 2) {
				const [x, y] = P(b[i], b[i + 1]);
				i ? g.lineTo(x, y) : g.moveTo(x, y);
			}
			g.closePath();
			g.stroke();
		}

		const reason = clamp(stage), send = clamp(stage - 1), won = ease(clamp(stage - 2));
		g.globalCompositeOperation = 'lighter';

		// Messages: arcs from Frankfurt
		if (send > 0 && won < 1) {
			const [, hx, hz] = cities[HOME];
			cities.forEach(([, x, z], i) => {
				if (i === HOME) return;
				const p = ease(clamp(send * 1.7 - (i / cities.length) * 0.7));
				if (!p) return;
				const lift = 0.08 + Math.hypot(x - hx, z - hz) * 0.3;
				g.beginPath();
				for (let j = 0; j <= 20; j++) {
					const u = (j / 20) * p;
					const [px, py] = P(hx + (x - hx) * u, hz + (z - hz) * u, Math.sin(Math.PI * u) * lift);
					j ? g.lineTo(px, py) : g.moveTo(px, py);
				}
				g.globalAlpha = 0.42 * (1 - won);
				g.strokeStyle = `rgb(${COPPER})`;
				g.stroke();
				const u = p < 1 ? p : (time * 0.16 + i * 0.37) % 1;
				const [px, py, k] = P(hx + (x - hx) * u, hz + (z - hz) * u, Math.sin(Math.PI * u) * lift);
				const s = 20 * k + 6;
				g.globalAlpha = 0.9 * (1 - won);
				g.drawImage(sprites.g, px - s / 2, py - s / 2, s, s);
			});
		}

		// Cities, one light per company
		cities.forEach(([, x, z], i) => {
			const [px, py, k] = P(x, z);
			const isWon = WON.includes(i);
			const near = pointer ? clamp(1 - Math.hypot(px - pointer.x, py - pointer.y) / 150) : 0;
			const on = ease(clamp(reason * 1.8 - ((i * 7) % cities.length) / cities.length * 0.8));
			const flicker = 0.9 + 0.1 * Math.sin(time * 1.3 + i * 2.1);
			const fade = isWon ? 1 : 1 - won * 0.8;
			const s = (52 + near * 40 + (isWon ? won * 24 : 0)) * (0.35 + k * 1.25);
			const put = (img: HTMLCanvasElement, a: number) => {
				if (a <= 0.01) return;
				g.globalAlpha = Math.min(1, a);
				g.drawImage(img, px - s / 2, py - s / 2, s, s);
			};
			put(sprites.w, (1 - on) * flicker * fade * (1 - near));
			put(sprites.c, on * flicker * fade * (isWon ? 1 - won : 1));
			put(sprites.g, Math.max(near, isWon ? won : 0));
		});

		// Meetings: three beams
		if (won > 0) {
			WON.forEach((c, n) => {
				const [name, x, z] = cities[c];
				const up = ease(clamp(won * 1.6 - n * 0.3));
				if (!up) return;
				const [bx, by, k] = P(x, z);
				const [tx, ty] = P(x, z, 0.62 * up);
				const l = g.createLinearGradient(bx, by, tx, ty);
				l.addColorStop(0, `rgba(${GOLD},.95)`);
				l.addColorStop(1, `rgba(${GOLD},.12)`);
				g.strokeStyle = l;
				for (const [w, a] of [[k * 26, 0.12], [k * 9, 0.3], [2, 1]]) {
					g.globalAlpha = a;
					g.lineWidth = w;
					g.beginPath();
					g.moveTo(bx, by);
					g.lineTo(tx, ty);
					g.stroke();
				}
				g.globalCompositeOperation = 'source-over';
				g.globalAlpha = clamp(up * 3 - 2);
				g.fillStyle = '#F4F1EA';
				g.font = '600 15px "Schibsted Grotesk Variable", sans-serif';
				g.textAlign = 'center';
				g.fillText(c === 3 ? labels.vienna : name, tx, ty - 28);
				g.fillStyle = `rgb(${GOLD})`;
				g.font = '400 14px "Schibsted Grotesk Variable", sans-serif';
				g.fillText(labels.meeting, tx, ty - 10);
				g.globalCompositeOperation = 'lighter';
			});
		}
		g.globalAlpha = 1;
		g.globalCompositeOperation = 'source-over';
	};

	new ResizeObserver(resize).observe(canvas);
	resize();
	return draw;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const VIEWS = [
	{ yaw: 0.0, pitch: 1.16, dist: 2.35 },
	{ yaw: -0.28, pitch: 0.92, dist: 1.95 },
	{ yaw: 0.22, pitch: 0.72, dist: 2.0 },
	{ yaw: 0.06, pitch: 0.6, dist: 2.6 },
];

export function startMaps(root: HTMLElement) {
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const labels = { meeting: root.dataset.meeting!, vienna: root.dataset.vienna! };
	const heroCanvas = root.querySelector<HTMLCanvasElement>('.hero canvas')!;
	const storyCanvas = root.querySelector<HTMLCanvasElement>('.story canvas')!;
	const story = root.querySelector<HTMLElement>('.story')!;
	const steps = [...root.querySelectorAll<HTMLElement>('.step')];
	const hero = createMap(heroCanvas, labels);
	const tale = createMap(storyCanvas, labels);
	let pointer: { x: number; y: number } | undefined;
	let shown = 0;

	heroCanvas.parentElement!.addEventListener('pointermove', (e) => {
		const r = heroCanvas.getBoundingClientRect();
		pointer = e.pointerType === 'mouse' ? { x: e.clientX - r.left, y: e.clientY - r.top } : undefined;
	});
	heroCanvas.parentElement!.addEventListener('pointerleave', () => (pointer = undefined));

	// How far the reader is through the steps: 0 at the first, 3 at the last.
	const progress = () => {
		const mid = innerHeight * (innerWidth < 860 ? 0.72 : 0.5);
		const c = steps.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
		if (mid <= c[0]) return 0;
		for (let i = 0; i < c.length - 1; i++) if (mid < c[i + 1]) return i + (mid - c[i]) / (c[i + 1] - c[i]);
		return c.length - 1;
	};

	const tick = (ms: number) => {
		const t = still ? 0 : ms / 1000;
		const small = innerWidth < 860;
		if (heroCanvas.getBoundingClientRect().bottom > 0) {
			const s = scrollY / innerHeight;
			hero({
				stage: 0.55, time: t, pointer,
				view: { yaw: -0.34 + Math.sin(t * 0.09) * 0.07, pitch: 0.86 - (still ? 0 : s * 0.3), dist: small ? 2.5 : 1.82, tx: 0, tz: 0, cx: small ? 0.5 : 0.69, cy: small ? 0.25 : 0.47 },
			});
		}
		const r = story.getBoundingClientRect();
		if (r.top < innerHeight && r.bottom > 0) {
			const goal = progress();
			shown = still ? goal : lerp(shown, goal, 0.12);
			const i = Math.min(2, Math.floor(shown)), k = ease(shown - i);
			const a = VIEWS[i], b = VIEWS[i + 1];
			tale({
				stage: shown, time: t,
				view: { yaw: lerp(a.yaw, b.yaw, k), pitch: lerp(a.pitch, b.pitch, k), dist: lerp(a.dist, b.dist, k) * (small ? 1.12 : 1), tx: 0, tz: 0, cx: small ? 0.5 : lerp(0.68, 0.65, clamp(shown - 1)), cy: lerp(0.5, 0.58, clamp(shown - 2)) },
			});
		}
		requestAnimationFrame(tick);
	};
	requestAnimationFrame(tick);
}
