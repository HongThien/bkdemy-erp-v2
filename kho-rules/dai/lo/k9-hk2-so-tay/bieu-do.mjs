// Biểu đồ của Phần 3, Phần 4, vẽ bằng code từ số liệu trong đề (hoặc trong ảnh đề). Gọi trong .md bằng dòng [[BĐ:ten]].
const XANH = '#1f6fa8', MAU = [XANH, '#e08a2c', '#2f7d5b', '#a03468'], MUC = '#33404d', LUOI = '#dfe4ea', f = (x) => +x.toFixed(1), vn = (x) => String(x).replace('.', ',')
const chu = (x, y, t, o = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" ${o}>${t}</text>`
const khung = (h, ten, trong, w = 560) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="${w}" height="${h}" rx="8" fill="#fff"/>${trong}</svg>`
const T = 40, D = 224, truc = (max, buoc, dv, ngang) => { let s = `<text x="10" y="18" font-size="14" font-style="italic">${dv}</text><text x="548" y="${D + 42}" text-anchor="end" font-size="14" font-style="italic">${ngang}</text>`; for (let v = 0; v <= max; v += buoc) { const y = D - (v / max) * (D - T); s += `<line x1="46" x2="548" y1="${f(y)}" y2="${f(y)}" stroke="${v ? LUOI : MUC}"/><text x="40" y="${f(y + 5)}" text-anchor="end" font-size="14">${v}</text>` } return s }
const cot = ({ ten, dv, ngang, max, buoc, nhan, so, duoi = '', lien }) => { // lien = các cột liền nhau (số liệu ghép nhóm)
  const b = (lien ? 440 : 502) / nhan.length, x0 = lien ? 76 : 46, r = lien ? b : Math.min(54, b * 0.5)
  return khung(D + 52, ten, truc(max, buoc, dv, ngang) + nhan.map((n, i) => { const c = x0 + b * (i + 0.5), h = (so[i] / max) * (D - T); return `<rect x="${f(c - r / 2)}" y="${f(D - h)}" width="${f(r)}" height="${f(h)}" fill="${XANH}" stroke="#fff"/>` + chu(c, D - h - 5, vn(so[i]) + duoi, 'font-size="14"') + chu(c, D + 20, n, 'font-size="15"') }).join(''))
}
const duong = ({ ten, dv, ngang, max, buoc, nhan, so, duoi = '' }) => { const b = 502 / nhan.length, P = so.map((v, i) => [46 + b * (i + 0.5), D - (v / max) * (D - T)])
  return khung(D + 52, ten, truc(max, buoc, dv, ngang) + `<polyline points="${P.map((p) => p.map(f).join()).join(' ')}" fill="none" stroke="${XANH}" stroke-width="2.5"/>` + P.map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${XANH}"/>` + chu(x, y - 11, vn(so[i]) + duoi, 'font-weight="bold" font-size="15"') + chu(x, D + 20, nhan[i], 'font-size="15"')).join('')) }
const quat = ({ ten, phan }) => { const R = 92, cx = 130, cy = 108, tong = phan.reduce((a, p) => a + p[1], 0); if (Math.abs(tong - 100) > 1e-9) throw new Error(ten + ' cộng ra ' + tong)
  let g = -Math.PI / 2, s = ''; const d = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  phan.forEach(([n, p], i) => { const e = g + (p / 50) * Math.PI, A = d(g, R), B = d(e, R), G = d((g + e) / 2, R * (p < 10 ? 0.78 : 0.66)); s += `<path d="M${cx} ${cy}L${f(A[0])} ${f(A[1])}A${R} ${R} 0 ${p > 50 ? 1 : 0} 1 ${f(B[0])} ${f(B[1])}Z" fill="${MAU[i]}" stroke="#fff" stroke-width="2"/>` + chu(G[0], G[1] + 5, vn(p) + '%', 'fill="#fff" font-weight="bold" font-size="15"') + `<rect x="262" y="${46 + i * 32}" width="18" height="18" fill="${MAU[i]}"/><text x="290" y="${61 + i * 32}">${n}</text>`; g = e })
  return khung(216, ten, s, 440) }
const TD = 'Tần số tương đối (%)'
export const BIEU_DO = {
  'da': cot({ ten: 'Số tạ đá bán được trong tháng 6', dv: 'Tần số', ngang: 'Số tạ đá', max: 7, buoc: 1, nhan: [15, 16, 17, 18, 19, 20, 22, 25], so: [3, 3, 4, 5, 4, 3, 6, 2] }),
  'tu-hoc': cot({ ten: 'Tần số tương đối của thời gian tự học', dv: TD, ngang: 'Thời gian (phút)', max: 60, buoc: 10, nhan: [60, 90, 120, 150, 180], so: [6.25, 21.875, 50, 15.625, 6.25], duoi: '%' }),
  'ket-qua': quat({ ten: 'Kết quả học tập lớp 8A', phan: [['Tốt', 40], ['Khá', 27.5], ['Đạt', 25], ['Chưa đạt', 7.5]] }),
  'chieu-cao': cot({ ten: 'Chiều cao học sinh lớp 9A', dv: 'Tần số', ngang: 'Chiều cao (cm)', max: 25, buoc: 5, nhan: ['[140;150)', '[150;160)', '[160;170)', '[170;180)'], so: [10, 15, 20, 5], lien: 1 }),
  'nhom-cot': cot({ ten: 'Tần số tương đối ghép nhóm', dv: TD, ngang: 'Nhóm', max: 40, buoc: 10, nhan: ['[10;15)', '[15;20)', '[20;25)', '[25;30)', '[30;35)'], so: [10, 30, 17.5, 20, 22.5], duoi: '%', lien: 1 }),
  'bong-den': duong({ ten: 'Tuổi thọ bóng đèn', dv: TD, ngang: 'Tuổi thọ (năm)', max: 40, buoc: 10, nhan: ['1,25', '1,75', '2,25', '2,75', '3,25'], so: [15, 20, 30, 25, 10], duoi: '%' }),
  'do-tuoi': cot({ ten: 'Độ tuổi đại biểu', dv: TD, ngang: 'Độ tuổi', max: 40, buoc: 10, nhan: ['[25;35)', '[35;45)', '[45;55)', '[55;65)'], so: [33.75, 28.75, 26.25, 11.25], duoi: '%', lien: 1 }),
  'du-lich': cot({ ten: 'Số lần đi du lịch năm 2024', dv: 'Số người', ngang: 'Số lần đi du lịch', max: 400, buoc: 100, nhan: ['0 lần', '1 lần', '2 lần', 'Trên 2 lần'], so: [165, 350, 170, 115] }),
}
const bang = (dong) => `$\\def\\arraystretch{1.35}\\begin{array}{|l|${'c|'.repeat(dong[0].length - 1)}}\\hline ${dong.map((r) => r.map((x, i) => (i ? String(x).replace('%', '\\%') : `\\text{${x}}`)).join(' & ')).join(' \\\\ \\hline ')} \\\\ \\hline\\end{array}$`
const o = (dong) => bang(dong).replace('{|l|', '{|c|').replace(/\\text\{([\d,{}]+)\}/g, '$1')
// Số liệu nằm trong ẢNH của đề: gõ lại thành bảng / biểu đồ, chèn sau câu dẫn. Tổng đã đối chiếu với cỡ mẫu đề cho.
export const ANH_DE = {
  T1090000003621: bang([['Điểm', 7, 8, 9, 10], ['Số học sinh', 6, 14, 16, 4]]), T1090000003502: '[[BĐ:da]]',
  T1090000003900: o([[3, 2, 2, 4, 5, 5, 6, 7, 3, 4], [4, 4, 5, 4, 6, 6, 7, 3, 4, 5]]), T1090000004274: o([['2{,}3', '3{,}2', '1{,}5', '2{,}8', '1{,}2', '2{,}6', '4{,}7', '3{,}1', '4{,}3', '2{,}9'], ['3{,}7', '2{,}3', '3{,}5', '4{,}9', '0{,}4', '0{,}6', '1{,}5', '4{,}6', '1{,}7', '3{,}4']]),
  T1090000003956: bang([['Chiều cao (cm)', '[150;155)', '[155;160)', '[160;165)', '[165;170)'], ['Số học sinh', 5, 12, 15, 8]]), T1090000003553: bang([['Tuổi thọ (ngày)', '[30;40)', '[40;50)', '[50;60)'], ['Tần số', 14, 24, 22]]),
  T1090000003585: '[[BĐ:chieu-cao]]', T1090000003614: '[[BĐ:do-tuoi]]', T1090000003926: '[[BĐ:du-lich]]', T1090000003631: bang([['Thời gian (phút)', '[0;10)', '[10;20)', '[20;30)'], ['Tần số tương đối', '30%', '45%', '25%']]),
}
