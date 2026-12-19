// Biểu đồ của Phần 4, vẽ bằng code từ số liệu ghi trong đề (cau-dang.json). Gọi trong .md bằng đoạn [[BĐ:ten]].
const XANH = '#1f6fa8', CAM = '#e08a2c', MUC = '#33404d', LUOI = '#dfe4ea', f = (x) => +x.toFixed(1), vn = (x) => String(x).replace('.', ',')
const chu = (x, y, t, o = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" ${o}>${t}</text>`
const khung = (h, ten, trong, w = 560) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="${w}" height="${h}" rx="8" fill="#fff"/>${ten ? chu(w / 2, 24, ten, 'font-weight="bold"') : ''}${trong}</svg>`
const truc = (max, buoc, tren, day, dv) => { let s = `<text x="10" y="${tren - 12}" font-size="14" font-style="italic">${dv}</text>`; for (let v = 0; v <= max; v += buoc) { const y = day - (v / max) * (day - tren); s += `<line x1="46" x2="548" y1="${f(y)}" y2="${f(y)}" stroke="${v ? LUOI : MUC}"/><text x="40" y="${f(y + 5)}" text-anchor="end" font-size="14">${v}</text>` } return s }
export const cot = ({ ten, dv, max, buoc, nhan, day: so, chuThich, duoi = '' }) => {
  const T = 66, D = 250, b = 502 / nhan.length, k = so.length, r = Math.min(46, (b * 0.74) / k); let s = truc(max, buoc, T, D, dv)
  nhan.forEach((n, i) => { const c = 46 + b * (i + 0.5); so.forEach((d, j) => { const h = (d[i] / max) * (D - T), x = c + (j - k / 2) * r; s += `<rect x="${f(x + 1)}" y="${f(D - h)}" width="${f(r - 2)}" height="${f(h)}" fill="${j ? CAM : XANH}"/>` + chu(x + r / 2, D - h - 5, vn(d[i]) + duoi, 'font-size="14"') }); n.split('|').forEach((t, q) => (s += chu(c, D + 20 + q * 17, t, 'font-size="15"'))) })
  if (chuThich) chuThich.forEach((t, j) => (s += `<rect x="${150 + j * 150}" y="284" width="16" height="12" fill="${j ? CAM : XANH}"/><text x="${172 + j * 150}" y="295" font-size="15">${t}</text>`))
  return khung(306, ten, s)
}
export const duong = ({ ten, dv, max, buoc, nhan, so }) => {
  const T = 66, D = 250, b = 502 / nhan.length, P = so.map((v, i) => [46 + b * (i + 0.5), D - (v / max) * (D - T)])
  return khung(284, ten, truc(max, buoc, T, D, dv) + `<polyline points="${P.map((p) => p.map(f).join()).join(' ')}" fill="none" stroke="${XANH}" stroke-width="2.5"/>` + P.map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${XANH}"/>` + chu(x, y - 11, vn(so[i]), 'font-weight="bold" font-size="15"') + chu(x, D + 20, nhan[i], 'font-size="15"')).join(''))
}
export const quat = ({ ten, phan }) => { // phan: [tên, phần trăm để vẽ, chữ ghi trên hình]
  const M = [XANH, CAM, '#2f7d5b', '#a03468', '#6b7785'], R = 92, cx = 130, cy = 138, tong = phan.reduce((a, p) => a + p[1], 0); if (Math.abs(tong - 100) > 1e-9) throw new Error(ten + ' cộng ra ' + tong)
  let g = -Math.PI / 2, s = ''; const d = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  phan.forEach(([n, p, t], i) => { const e = g + (p / 50) * Math.PI, A = d(g, R), B = d(e, R), G = d((g + e) / 2, R * 0.64); s += `<path d="M${cx} ${cy}L${f(A[0])} ${f(A[1])}A${R} ${R} 0 ${p > 50 ? 1 : 0} 1 ${f(B[0])} ${f(B[1])}Z" fill="${M[i]}" stroke="#fff" stroke-width="2"/>` + (t ? chu(G[0], G[1] + 5, t, 'fill="#fff" font-weight="bold" font-size="15"') : ''); s += `<rect x="262" y="${76 + i * 32}" width="18" height="18" fill="${M[i]}"/><text x="290" y="${91 + i * 32}">${n}</text>`; g = e })
  return khung(246, ten, s, 440)
}
export const BIEU_DO = {
  'hoat-dong': cot({ ten: 'Hoạt động trong thời gian rảnh rỗi', dv: 'Tỉ số phần trăm (%)', max: 40, buoc: 10, nhan: ['Nghe nhạc', 'Xem ti vi', 'Chơi|thể thao', 'Đọc sách', 'Hoạt động|khác'], day: [[20, 10, 30, 25, 15]], duoi: '%' }),
  'ti-vi': cot({ ten: 'Số ti vi bán được trong 6 tháng cuối năm 2024', dv: 'Số ti vi (cái)', max: 40, buoc: 10, nhan: [7, 8, 9, 10, 11, 12].map((t) => 'Tháng ' + t), day: [[12, 15, 14, 20, 31, 35], [8, 10, 15, 22, 27, 30]], chuThich: ['Cửa hàng A', 'Cửa hàng B'] }),
  'sea-games': duong({ ten: 'Số huy chương vàng của Việt Nam tại SEA Games', dv: 'Huy chương vàng', max: 250, buoc: 50, nhan: ['2015', '2017', '2019', '2021', '2023', '2025'], so: [73, 58, 98, 205, 136, 87] }),
  'nhom-mau': quat({ ten: 'Nhóm máu của học sinh khối 7', phan: [['Nhóm máu O', 10, '10%'], ['Nhóm máu AB', 45, '45%'], ['Nhóm máu A', 15, '15%'], ['Nhóm máu B', 30, '']] }),
  'the-thao': quat({ ten: 'Môn thể thao ưa thích nhất', phan: [['Bóng chuyền', 20, '20%'], ['Bóng rổ', 25, '25%'], ['Cầu lông', 15, '15%'], ['Bóng đá', 40, '']] }),
  'hoc-luc': quat({ ten: 'Xếp loại học lực của học sinh khối 6', phan: [['Giỏi', 25, '25x%'], ['Đạt', 15, '15x%'], ['Khá', 60, '60%']] }),
}
