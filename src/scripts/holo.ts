// 오프닝 배경: 일렁이는 입체 그리드 바닥, 홀로그램을 쏘아 올리는 고리, 떠오르는 픽셀
const HUES = ['#ffd229', '#3eeb6e', '#38dec8', '#ea52f0'];
export function startHolo(canvas: HTMLCanvasElement, stands: HTMLElement[], calm: boolean, onFrame: (t: number) => void) {
  const c = canvas.getContext('2d')!;
  let w = 0, h = 0, raf = 0, pulse = -9, born = performance.now();
  let rowInk: CanvasGradient, spots: { x: number; y: number; r: number }[] = [];
  const dust = Array.from({ length: 64 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: 2 + (i % 4) * 1.5, v: 0.012 + (i % 5) * 0.006, k: HUES[i % 4] }));
  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    rowInk = c.createLinearGradient(0, 0, w, 0);
    HUES.forEach((k, i) => rowInk.addColorStop(0.1 + i * 0.27, k));
    spots = stands.filter((e) => e.offsetWidth).map((e) => {
      const r = e.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: Math.min(h - 26, r.bottom + h * 0.085), r: Math.min(w * 0.44, Math.max(r.width * 0.62, 90)) };
    });
    if (calm) draw(born + 4000);
  }
  function draw(now: number) {
    const t = (now - born) / 1000, hz = h * 0.5, f = Math.max(w * 0.62, 520), cam = h / f * 1.15;
    const COLS = 46, ROWS = 32, age = t - pulse;
    c.clearRect(0, 0, w, h);
    const pts: number[][][] = [];
    for (let r = 0; r <= ROWS; r++) {
      // 앞으로 천천히 흘러온다
      const z = 1.05 + (r + 1 - ((t * 0.35) % 1)) * 0.22, line: number[][] = [];
      const wz = r + Math.floor(t * 0.35);
      for (let i = 0; i <= COLS; i++) {
        const x = (i / COLS - 0.5) * 9.5;
        let y = 0.11 * Math.sin(x * 1.3 + t * 0.7) * Math.cos(wz * 0.33 + t * 0.32) + 0.06 * Math.sin(x * 2.9 - t * 0.9 + wz * 0.5);
        if (age < 3) { const q = Math.hypot(x, z - 1.8) - age * 2.2; y += 0.2 * Math.exp(-q * q * 5) * (1 - age / 3); }
        line.push([w / 2 + (x * f) / z / 1.4, hz + ((cam - y) * f) / z / 2.1]);
      }
      pts.push(line);
    }
    c.lineWidth = 1;
    pts.forEach((line, r) => {
      c.globalAlpha = 0.62 * Math.pow(1 - r / (ROWS + 1), 1.3); c.strokeStyle = rowInk;
      c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    });
    for (let band = 0; band < 4; band++) {
      c.globalAlpha = 0.3 - band * 0.07;
      const a = band * 8;
      c.beginPath();
      for (let i = 0; i <= COLS; i++) for (let r = a; r <= Math.min(ROWS, a + 8); r++) { const [x, y] = pts[r][i]; r === a ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
    }
    c.globalCompositeOperation = 'lighter';
    for (const s of spots) {
      const g = c.createLinearGradient(0, s.y, 0, s.y - h * 0.62);
      g.addColorStop(0, '#6f8dff38'); g.addColorStop(0.5, '#6f8dff14'); g.addColorStop(1, '#6f8dff00');
      c.globalAlpha = 0.85 + 0.15 * Math.sin(t * 1.7); c.fillStyle = g;
      // 여러 겹으로 겹쳐 빛의 가장자리를 풀어 준다
      c.globalAlpha /= 9;
      for (let k = 1; k <= 14; k++) {
        const q = s.r * (k / 14);
        c.beginPath(); c.moveTo(s.x - q * 0.8, s.y); c.lineTo(s.x - q * 1.1, s.y - h * 0.62); c.lineTo(s.x + q * 1.1, s.y - h * 0.62); c.lineTo(s.x + q * 0.8, s.y); c.fill();
      }
      c.strokeStyle = rowInk;
      [[1, 3, [26, 9], 14], [0.8, 1.5, [], 0], [0.62, 5, [6, 12], -10]].forEach(([k, lw, dash, sp]: any) => {
        c.globalAlpha = 0.85; c.lineWidth = lw; c.setLineDash(dash); c.lineDashOffset = -t * sp;
        c.beginPath(); c.ellipse(s.x, s.y, s.r * k, s.r * k * 0.13, 0, 0, 7); c.stroke();
      });
      c.setLineDash([]);
    }
    for (const p of dust) {
      const y = 1 - ((p.y + t * p.v) % 1);
      c.globalAlpha = Math.sin(y * Math.PI) * 0.6; c.fillStyle = p.k;
      c.fillRect(Math.round(p.x * w), Math.round(y * h), p.s, p.s);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  const loop = (now: number) => { draw(now); onFrame((now - born) / 1000); raf = requestAnimationFrame(loop); };
  size();
  addEventListener('resize', size);
  if (!calm) raf = requestAnimationFrame(loop);
  return {
    ripple() { pulse = (performance.now() - born) / 1000; },
    clear() { spots = []; if (calm) draw(born + 4000); },
    stop() { cancelAnimationFrame(raf); removeEventListener('resize', size); },
  };
}
