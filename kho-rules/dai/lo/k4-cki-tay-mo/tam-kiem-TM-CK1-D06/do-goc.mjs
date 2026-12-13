// Đo góc E, K trên ảnh 300 dpi bằng khớp đường thẳng (PCA) các điểm ảnh tối
import fs from 'node:fs';
import { PNG } from 'pngjs';
const f = process.argv[2];
const png = PNG.sync.read(fs.readFileSync(f));
const { width, height, data } = png;
function dark(x, y) {
  const i = (y * width + x) * 4;
  return (data[i] + data[i + 1] + data[i + 2]) / 3 < 110;
}
function fit(x0, x1, y0, y1) {
  const pts = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (dark(x, y)) pts.push([x, y]);
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  let sxx = 0, syy = 0, sxy = 0;
  for (const [x, y] of pts) { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); }
  const th = 0.5 * Math.atan2(2 * sxy, sxx - syy); // hướng trục chính
  return { n, mx, my, dx: Math.cos(th), dy: Math.sin(th) };
}
function huongTu(L, vx, vy) { // chọn chiều của đường hướng ra xa đỉnh (vx,vy)
  let dx = L.dx, dy = L.dy;
  if ((L.mx - vx) * dx + (L.my - vy) * dy < 0) { dx = -dx; dy = -dy; }
  return [dx, dy];
}
function giao(A, B) { // giao hai đường
  const det = A.dx * (-B.dy) - A.dy * (-B.dx);
  const t = ((B.mx - A.mx) * (-B.dy) - (B.my - A.my) * (-B.dx)) / det;
  return [A.mx + t * A.dx, A.my + t * A.dy];
}
function goc(A, B, ten) {
  const [vx, vy] = giao(A, B);
  const a = huongTu(A, vx, vy), b = huongTu(B, vx, vy);
  const d = Math.acos(a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI;
  console.log(ten, 'đỉnh', vx.toFixed(1), vy.toFixed(1), 'số điểm', A.n, B.n, 'góc', d.toFixed(2));
}
const r = JSON.parse(process.argv[3]);
for (const [ten, a, b] of r) goc(fit(...a), fit(...b), ten);
