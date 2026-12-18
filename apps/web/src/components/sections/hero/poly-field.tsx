/** A low-poly field in Alyzr indigo, behind the hero windows. Seeded, so server and client draw the same triangles. */

const W = 1600;
const H = 760;
const COLS = 14;
const ROWS = 7;

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Indigo, lighter toward the top, with a few violet and amber facets. */
function shade(y: number, r: number) {
  if (r > 0.985) return `hsl(40 96% ${74 + r * 4}%)`;
  if (r > 0.86) return `hsl(258 78% ${66 - y * 10 + r * 4}%)`;
  const light = 74 - y * 22 + (r - 0.5) * 12;
  return `hsl(238 ${78 - y * 8}% ${light.toFixed(1)}%)`;
}

const triangles = (() => {
  const rand = rng(20261218);
  const pts: [number, number][][] = [];
  for (let j = 0; j <= ROWS; j++) {
    const row: [number, number][] = [];
    for (let i = 0; i <= COLS; i++) {
      const edgeX = i === 0 || i === COLS;
      const edgeY = j === 0 || j === ROWS;
      const x = (i / COLS) * W + (edgeX ? 0 : (rand() - 0.5) * (W / COLS) * 0.8);
      const y = (j / ROWS) * H + (edgeY ? 0 : (rand() - 0.5) * (H / ROWS) * 0.8);
      row.push([Math.round(x), Math.round(y)]);
    }
    pts.push(row);
  }
  const out: { d: string; fill: string }[] = [];
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i], d = pts[j + 1][i + 1];
      const flip = rand() > 0.5;
      const pair = flip ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]];
      for (const tri of pair) {
        const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3 / H;
        out.push({ d: `M${tri.map((p) => p.join(" ")).join("L")}Z`, fill: shade(cy, rand()) });
      }
    }
  }
  return out;
})();

export function PolyField() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" className="poly">
      {triangles.map((t, i) => (
        <path key={i} d={t.d} fill={t.fill} stroke={t.fill} strokeWidth="0.6" />
      ))}
    </svg>
  );
}
