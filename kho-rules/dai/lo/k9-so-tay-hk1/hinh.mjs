// 5 hình của Phần 4 (đường tròn), vẽ bằng code. Dùng chung cho xem.mjs (bản xem thử) và ghi.mjs (ghi DB dưới dạng ảnh SVG nhúng).
// ── 5 hình của Phần 4, vẽ bằng code (SVG) ──
const NET = 'stroke="#1f3a5f" stroke-width="2" fill="none"'
const TO = 'fill="#cfe3f7"'
const chu = (x, y, t, nghieng = true) => `<text x="${x}" y="${y}" font-size="17" font-family="Times New Roman, serif" ${nghieng ? 'font-style="italic"' : ''} fill="#1f3a5f">${t}</text>`
const diem = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#1f3a5f"/>`
const cuc = (cx, cy, r, doDeg) => { const a = (doDeg * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)] }
const [ax, ay] = cuc(110, 110, 80, 145), [bx, by] = cuc(110, 110, 80, 35)     // cung AB 110° phía trên
const [px, py] = cuc(110, 100, 80, 215), [qx, qy] = cuc(110, 100, 80, 325)   // dây AB phía dưới (viên phân)
export const HINH = {
  'hinh-tron': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" ${TO} stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="110" x2="190" y2="110" ${NET}/>${diem(110, 110)}${chu(96, 128, 'O')}${chu(146, 103, 'R')}</svg>`,
  'cung-tron': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" stroke="#9db4cc" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path d="M ${ax} ${ay} A 80 80 0 0 1 ${bx} ${by}" stroke="#d1495b" stroke-width="3.5" fill="none"/><line x1="110" y1="110" x2="${ax}" y2="${ay}" ${NET}/><line x1="110" y1="110" x2="${bx}" y2="${by}" ${NET}/>${diem(110, 110)}${diem(ax, ay)}${diem(bx, by)}${chu(104, 130, 'O')}${chu(ax - 20, ay - 2, 'A')}${chu(bx + 8, by - 2, 'B')}${chu(100, 96, 'n°', false)}${chu(150, 92, 'R')}${chu(104, 22, 'l')}</svg>`,
  'hinh-quat': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" stroke="#9db4cc" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path d="M 110 110 L ${ax} ${ay} A 80 80 0 0 1 ${bx} ${by} Z" ${TO} stroke="#1f3a5f" stroke-width="2"/>${diem(110, 110)}${chu(104, 130, 'O')}${chu(ax - 20, ay - 2, 'A')}${chu(bx + 8, by - 2, 'B')}${chu(100, 92, 'n°', false)}${chu(150, 92, 'R')}</svg>`,
  'vanh-khan': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="90" ${TO} stroke="#1f3a5f" stroke-width="2"/><circle cx="110" cy="110" r="52" fill="#fff" stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="110" x2="110" y2="20" ${NET}/><line x1="110" y1="110" x2="162" y2="110" ${NET}/>${diem(110, 110)}${chu(94, 128, 'O')}${chu(116, 46, 'R')}${chu(130, 104, 'r')}</svg>`,
  'vien-phan': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="190"><circle cx="110" cy="100" r="80" stroke="#1f3a5f" stroke-width="2" fill="none"/><path d="M ${px} ${py} A 80 80 0 0 0 ${qx} ${qy} Z" ${TO} stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="100" x2="${px}" y2="${py}" ${NET}/><line x1="110" y1="100" x2="${qx}" y2="${qy}" ${NET}/>${diem(110, 100)}${diem(px, py)}${diem(qx, qy)}${chu(104, 90, 'O')}${chu(px - 22, py + 12, 'A')}${chu(qx + 8, qy + 12, 'B')}${chu(146, 116, 'R')}${chu(88, 131, 'n°', false)}<line x1="110" y1="100" x2="110" y2="${py}" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="4 3"/>${diem(110, py)}${chu(104, py + 18, 'H')}</svg>`,
}

