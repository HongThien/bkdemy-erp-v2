// Biểu đồ Phần 3, vẽ bằng code từ số liệu đọc ở ảnh của đề gốc (trường `hinh` trong k6-hk2-ban-do/ket-qua.json). Cột dùng lại hàm của sổ tay lớp 7.
import { cot } from '../k7-hk2-so-tay/bieu-do.mjs'
const MUC = '#33404d', LUOI = '#cfd6de'
export const SO_LIEU = { muoi: [9, 7, 8, 5, 6], tao: [20, 25, 35, 40], tre: [100, 150, 250, 200, 150], truong: [[10, 9, 5], [8, 6, 7]] }
const SAO = (x, y) => `<path transform="translate(${x} ${y})" d="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 4.4 : 10.5, a = -Math.PI / 2 + (i * Math.PI) / 5; return (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1) }).join('')}Z" fill="#e08a2c"/>`
const TAO = (x, y, nua) => `<g transform="translate(${x} ${y})"><path d="M0 -6C-3 -9 -11 -8 -11 1C-11 8 -5 12 0 10${nua ? 'Z' : 'C5 12 11 8 11 1C11 -8 3 -9 0 -6Z'}" fill="#c0392b"/><path d="M0 -6C0 -9 1 -11 3 -13" stroke="#6b4a12" stroke-width="2" fill="none"/></g>`
const tranh = (ten, hang, ve, chuThich, dau) => { // hang: [tên, số biểu tượng (có thể lẻ nửa)]
  const H = 34, h = 40 + H * hang.length + 40; let s = `<text x="230" y="24" text-anchor="middle" font-weight="bold">${ten}</text>`
  hang.forEach(([n, k], i) => { const y = 38 + i * H; s += `<rect x="20" y="${y}" width="110" height="${H}" fill="#f3f6f9" stroke="${LUOI}"/><rect x="130" y="${y}" width="310" height="${H}" fill="#fff" stroke="${LUOI}"/><text x="75" y="${y + 22}" text-anchor="middle">${n}</text>`; for (let j = 0; j < Math.ceil(k); j++) s += ve(154 + j * 31, y + H / 2, j + 1 > k) })
  const y = 38 + hang.length * H + 24; return `<svg viewBox="0 0 460 ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:460px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="460" height="${h}" rx="8" fill="#fff"/>${s}${chuThich.map(([t, nua], i) => ve(dau + i * 170, y - 5, nua) + `<text x="${dau + 18 + i * 170}" y="${y}">${t}</text>`).join('')}</svg>`
}
const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu']
export const BIEU_DO = {
  'diem-muoi-tranh': tranh('Số điểm 10 môn Toán của lớp 6A', THU.map((t, i) => [t, SO_LIEU.muoi[i]]), SAO, [['= 1 điểm 10', false]], 170),
  'diem-muoi-cot': cot({ ten: 'Số điểm 10 môn Toán của lớp 6A trong tuần', dv: 'Số điểm 10', max: 10, buoc: 2, nhan: THU, day: [SO_LIEU.muoi] }),
  tao: tranh('Khối lượng táo bán được', [9, 10, 11, 12].map((t, i) => ['Tháng ' + t, SO_LIEU.tao[i] / 10]), TAO, [['= 10 tấn', false], ['= 5 tấn', true]], 110),
  'tre-em': cot({ ten: 'Số trẻ em được sinh ra từ 1998 đến 2002', dv: 'Số trẻ em', max: 300, buoc: 50, nhan: ['1998', '1999', '2000', '2001', '2002'], day: [SO_LIEU.tre] }),
  'den-truong': cot({ ten: 'Phương tiện đến trường của học sinh lớp 6B', dv: 'Số học sinh', max: 12, buoc: 2, nhan: ['Xe đạp', 'Xe đạp điện', 'Đi bộ'], day: SO_LIEU.truong, chuThich: ['Nam', 'Nữ'] }),
}
