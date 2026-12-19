// BD[mã] = biểu đồ, hình vẽ lại bằng code từ số liệu đọc trên ảnh đề. SUA[mã] = đề ghi lại (kẻ bảng, gộp ý của cùng một bài, sửa chữ gõ sai); số liệu giữ nguyên.
import { M, dai } from './dang-so.mjs'
import { cot, duong, quat, toaDo, quay, chop3, chop4, khung, chu, tieuDe, truc } from '../k8-hk2-so-tay/hinh.mjs'
const MAU = ['#1f6fa8', '#e08a2c', '#2f7d5b', '#a03468', '#5b4a8a', '#8a6410', '#5b6b7b'], XANH = MAU[0], CAM = MAU[1], f = (x) => +x.toFixed(1), vn = (x) => String(x).replace('.', ',')
const L8 = (n) => [...'ABCDEG'].slice(0, n).map((c) => '8' + c)
// hai đường gấp khúc; số ghi phía trên đường cao hơn, phía dưới đường thấp hơn
const duong2 = ({ ten, dv, max, buoc, nhan, day, chuThich }) => {
  const T = 68, D = 250, b = 502 / nhan.length, X = (i) => 46 + b * (i + 0.5), Y = (v) => D - (v / max) * (D - T); let s = tieuDe(ten) + truc(max, buoc, T, D, dv)
  day.forEach((d, j) => { s += `<polyline points="${d.map((v, i) => f(X(i)) + ',' + f(Y(v))).join(' ')}" fill="none" stroke="${MAU[j]}" stroke-width="2.5"/>` })
  day.forEach((d, j) => d.forEach((v, i) => { const w = day[1 - j][i], tren = v > w || (v === w && !j); s += `<circle cx="${f(X(i))}" cy="${f(Y(v))}" r="4.5" fill="${MAU[j]}"/>` + chu(X(i), Y(v) + (tren ? -11 : 21), vn(v), `font-weight="bold" font-size="15" fill="${MAU[j]}" paint-order="stroke" stroke="#fff" stroke-width="4"`) }))
  nhan.forEach((n, i) => (s += chu(X(i), D + 20, n, 'font-size="15"'))); chuThich.forEach((t, j) => (s += `<line x1="${148 + j * 150}" x2="${172 + j * 150}" y1="290" y2="290" stroke="${MAU[j]}" stroke-width="3"/><text x="${180 + j * 150}" y="295" font-size="15">${t}</text>`))
  return khung(306, ten, s)
}
// quạt nhiều phần, tên dài: chú thích bên phải; phần quá nhỏ thì số ghi ở chú thích
const quatR = ({ ten, phan, rong = 560, soO = true }) => {
  const R = 100, cx = 126, cy = 152, n = phan.length, b = Math.min(32, 210 / n), y0 = cy - (n * b) / 2; let g = -Math.PI / 2, s = tieuDe(ten, rong); const d = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  phan.forEach(([t, p, nhan], i) => { const e = g + (p / 50) * Math.PI, A = d(g, R), B = d(e, R), G = d((g + e) / 2, R * 0.68), c = nhan ?? vn(p) + '%'; s += `<path d="M${cx} ${cy}L${f(A[0])} ${f(A[1])}A${R} ${R} 0 ${p > 50 ? 1 : 0} 1 ${f(B[0])} ${f(B[1])}Z" fill="${MAU[i]}" stroke="#fff" stroke-width="1.5"/>` + (p >= 7 ? chu(G[0], G[1] + 5, c, 'fill="#fff" font-weight="bold" font-size="15"') : '') + `<rect x="256" y="${f(y0 + i * b + 4)}" width="16" height="16" fill="${MAU[i]}"/><text x="282" y="${f(y0 + i * b + 17)}">${t}${p < 7 ? `: ${c}` : ''}</text>`; g = e })
  return khung(268, ten, s, rong)
}
// biểu đồ tranh: mỗi hình một số lượng, nửa hình là một nửa
const HINH = {
  gio: `<path d="M3 11H25L22 24H6Z" fill="${CAM}"/><path d="M6 11C6 1 22 1 22 11" fill="none" stroke="${CAM}" stroke-width="2.4"/>`,
  sach: `<rect x="4" y="3" width="20" height="21" rx="2" fill="${XANH}"/><rect x="8" y="7" width="12" height="3" fill="#fff"/><rect x="4" y="20" width="20" height="2" fill="#fff"/>`,
  cuoi: `<circle cx="14" cy="14" r="11.5" fill="#f4c542" stroke="#8a6410"/><circle cx="10" cy="11" r="1.6" fill="#33404d"/><circle cx="18" cy="11" r="1.6" fill="#33404d"/><path d="M8 16C10 21 18 21 20 16" fill="none" stroke="#33404d" stroke-width="1.8"/>`,
}
let ma = 0
const tranh = ({ ten, hinh, day, ghi }) => {
  const B = 34, x0 = 176, w = 560; let s = tieuDe(ten)
  day.forEach(([t, n], i) => { const y = 42 + i * B; s += `<line x1="12" x2="548" y1="${y}" y2="${y}" stroke="#dfe4ea"/><text x="18" y="${y + 22}">${t}</text>`
    for (let k = 0; k < Math.ceil(n); k++) { const nua = k + 1 > n, id = 'nua' + ++ma; s += `<g transform="translate(${x0 + k * 34} ${y + 3})">${nua ? `<clipPath id="${id}"><rect width="14" height="28"/></clipPath><g clip-path="url(#${id})">${HINH[hinh]}</g>` : HINH[hinh]}</g>` } })
  const y = 42 + day.length * B; s += `<line x1="12" x2="548" y1="${y}" y2="${y}" stroke="#dfe4ea"/><g transform="translate(18 ${y + 8})">${HINH[hinh]}</g><text x="54" y="${y + 28}" font-size="15">${ghi}</text>`
  return khung(y + 44, ten, s)
}
// tia Am: lượng nước còn lại trong bể
const be = () => { const X = (x) => 60 + x * 22, Y = (y) => 240 - y * 0.235, m = '#33404d', ng = 'font-style="italic"'; return khung(268, 'Đồ thị lượng nước còn lại', `<line x1="60" x2="396" y1="240" y2="240" stroke="${m}" stroke-width="1.6"/><polygon points="404,240 394,236 394,244" fill="${m}"/><line x1="60" x2="60" y1="240" y2="24" stroke="${m}" stroke-width="1.6"/><polygon points="60,14 56,24 64,24" fill="${m}"/><g stroke="#8a96a3" stroke-dasharray="5 4"><line x1="60" x2="${X(6)}" y1="${Y(650)}" y2="${Y(650)}"/><line x1="${X(6)}" x2="${X(6)}" y1="${Y(650)}" y2="240"/></g><line x1="60" y1="${Y(800)}" x2="${X(14)}" y2="${Y(450)}" stroke="${XANH}" stroke-width="2.4"/><circle cx="60" cy="${Y(800)}" r="4" fill="${MAU[3]}"/><circle cx="${X(6)}" cy="${Y(650)}" r="4" fill="${MAU[3]}"/>` + chu(74, Y(800) - 8, 'A', ng) + chu(X(14) + 10, Y(450) + 6, 'm', ng) + chu(40, Y(800) + 5, '800') + chu(40, Y(650) + 5, '650') + chu(X(6), 258, '6') + chu(50, 256, 'O', ng) + `<text x="72" y="22" font-size="14" font-style="italic">y (lít)</text><text x="364" y="258" font-size="14" font-style="italic">x (phút)</text>`, 420, 380) }
const THAN = { ten: 'Sản lượng sản xuất than ở tỉnh Quảng Ninh', dv: 'Triệu tấn', max: 50, buoc: 10, nhan: [2017, 2018, 2019, 2020], day: [[35.5, 38, 42.9, 47.5]] }
const lop5 = (ten) => ({ ten, dv: 'Số học sinh', max: 40, buoc: 10, nhan: L8(5), day: [[34, 28, 27, 25, 34]] })
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'], traiCay = [['Măng cụt', 30], ['Chuối', 20], ['Cam', 20], ['Lê', 30]]
export const BD = {
  2927: cot({ ten: 'Số học sinh tham gia Câu lạc bộ vẽ', dv: 'Số học sinh', max: 8, buoc: 2, nhan: ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], day: [[3, 2, 6, 1], [5, 4, 6, 8]], chuThich: ['Học kì I', 'Học kì II'] }),
  3241: cot({ ten: 'Số vật liệu xuất bán và tồn lại', dv: 'Tấn', max: 40, buoc: 10, nhan: ['Kho 1', 'Kho 2', 'Kho 3', 'Kho 4'], day: [[30, 35, 33, 34], [20, 15, 17, 15]], chuThich: ['Xuất bán', 'Tồn lại'] }),
  2915: quatR({ ten: 'Kế hoạch chi tiêu hàng tháng', phan: [['Tiết kiệm', 20], ['Ăn uống', 35], ['Chi phí sinh hoạt', 30], ['Đi lại', 15]], rong: 440 }),
  2934: tranh({ ten: 'Số giỏ trái cây bán được trong mùa hè', hinh: 'gio', day: [['Bốn mùa', 7.5], ['Tươi xanh', 4], ['Miệt Vườn', 3], ['Phù Sa', 3.5], ['Xanh Sạch', 1], ['Quả Ngọt', 6]], ghi: '100 giỏ trái cây; nửa hình là 50 giỏ' }),
  2941: tranh({ ten: 'Số sách trong tủ sách của bạn An', hinh: 'sach', day: [['Toán và khoa học', 6], ['Tác phẩm văn học', 4], ['Lịch sử', 2], ['Tiếng Anh', 3], ['Truyện tranh', 5]], ghi: '4 quyển sách' }),
  3935: tranh({ ten: 'Xếp loại học lực của học sinh khối 8', hinh: 'cuoi', day: [['Tốt', 3], ['Khá', 6], ['Đạt', 7], ['Chưa đạt', 1]], ghi: '10 học sinh' }),
  2950: quatR({ ten: 'Tỉ lệ mỗi loại quả bán được', phan: [['Lê', 20], ['Cam', 30], ['Ổi', 35], ['Táo', 15]], rong: 440 }),
  2964: be(),
  2972: duong({ ten: 'Số vé bán được trong tuần từ 13/2 đến 19/2', dv: 'Số vé', max: 200, buoc: 50, nhan: THU, so: [123, 105, 151, 129, 166, 187, 175] }),
  3124: quatR({ ten: 'Tỉ lệ ngân sách xây dựng công viên', phan: [['Tượng đài và nhà tưởng niệm', 7], ['Hạng mục vui chơi giải trí', 12], ['Trồng cây xanh', 25], ['Giải phóng mặt bằng, xây hạ tầng', 43], ['Hồ điều hoà', 13]] }),
  3131: duong2({ ten: 'Kết quả học tập học kì II của lớp 8A và lớp 8B', dv: 'Số học sinh', max: 20, buoc: 5, nhan: ['Tốt', 'Khá', 'Đạt', 'Chưa đạt'], day: [[10, 15, 13, 2], [5, 13, 17, 6]], chuThich: ['Lớp 8A', 'Lớp 8B'] }),
  3136: cot({ ten: 'Số học sinh đạt từ 7 điểm trở lên môn Toán', dv: 'Số học sinh', max: 40, buoc: 10, nhan: L8(6), day: [[30, 22, 32, 25, 28, 24]] }),
  3141: cot({ ten: 'Số học sinh đăng kí câu lạc bộ Toán và Văn', dv: 'Số học sinh', max: 20, buoc: 5, nhan: L8(4), day: [[8, 12, 10, 5], [16, 4, 8, 8]], chuThich: ['Toán', 'Văn'] }),
  3260: cot({ ten: 'Doanh thu của 5 cửa hàng trong tháng 4', dv: 'Triệu đồng', max: 35, buoc: 5, nhan: [...'ABCDE'], day: [[15, 17, 13, 20, 30]] }),
  3270: toaDo({ ten: 'Đồ thị hàm số', x0: -3, x1: 5, y0: -4, y1: 4, dt: [{ a: 1, b: -1, mau: XANH }], diem: [[2, 1, '', 0, 0], [3, 2, '', 0, 0], [-1, -2, '', 0, 0]] }),
  3420: duong2({ ten: 'Tỉ lệ dân thành thị và nông thôn của thế giới', dv: '%', max: 80, buoc: 20, nhan: [1950, 1970, 2000, 2020], day: [[29.6, 36.6, 46.7, 56.2], [70.4, 63.4, 53.3, 43.8]], chuThich: ['Thành thị', 'Nông thôn'] }),
  3635: quatR({ ten: 'Cơ cấu nguồn điện quốc gia năm 2015', phan: [['Diesel và thuỷ điện nhỏ', 5], ['Tua bin khí', 20], ['Thuỷ điện', 35], ['Nhiệt điện dầu', 1], ['Nhiệt điện than', 35], ['Nhập khẩu', 3], ['Nhiệt điện chạy khí', 1]] }),
  3808: chop3({ duongCao: false, do: { SMab: ' ', BC: '11 cm' }, ten: 'Hình chóp S.ABC, SM = 7 cm, BC = 11 cm' }),
  3926: chop3({ H: true, I: true }),
  3961: cot({ ten: 'Kim ngạch xuất khẩu của tỉnh Bình Dương', dv: 'Tỉ đô la Mỹ', max: 30, buoc: 5, nhan: [2016, 2017, 2018, 2019, 2020], day: [[19.257, 21.908, 24.032, 25.287, 27.775]] }),
  3962: cot({ ten: 'Số sản phẩm bán được trong hai tháng đầu', dv: 'Số sản phẩm', max: 700, buoc: 100, nhan: ['An Bình', 'Hưng Thịnh', 'Thành Phát'], day: [[400, 594, 285], [502, 628, 306]], chuThich: ['Tháng thứ nhất', 'Tháng thứ hai'] }),
  4018: cot(THAN), 'X-GK26-VietHung-De02-4': cot(THAN),
  4030: cot({ ten: 'Phần thưởng của tổ 2', dv: 'Số lượng', max: 20, buoc: 5, nhan: ['Tháng 10', 'Tháng 11'], day: [[13, 16], [14, 15]], chuThich: ['Vở', 'Thước'] }),
  4076: cot({ ten: 'Số người yêu thích mỗi loại nước uống', dv: 'Số người', max: 400, buoc: 100, nhan: ['Nước chanh', 'Trà tắc', 'Nước lọc', 'Nước dừa'], day: [[280, 371, 234, 199]] }),
  4195: toaDo({ ten: 'Bốn điểm trên mặt phẳng toạ độ', x0: -3, x1: 4, y0: -3, y1: 4, diem: [[1, 2, 'A', 13, -6], [0, -2, 'B', 14, 12], [-1, 0, 'C', -8, -9], [2, 1, 'D', 13, -6]] }),
  5253: toaDo({ ten: 'Bốn điểm trên mặt phẳng toạ độ', x0: -4, x1: 4, y0: -3, y1: 4, diem: [[-2, 1, 'A', -13, -6], [-1, 2, 'B', -13, -6], [2, -1, 'C', 14, 12], [1, -2, 'D', 14, 12]] }),
  4208: cot({ ten: 'Hiện trạng sử dụng đất năm 2020', dv: 'Nghìn ha', max: 180, buoc: 30, nhan: ['Sản xuất nông nghiệp', 'Lâm nghiệp', 'Đất ở'], day: [[156, 20.3, 39.8], [83.7, 9, 17.3]], chuThich: ['Hà Nội', 'Hải Dương'] }),
  4324: cot({ ten: 'Số điều hoà và quạt hơi nước bán được', dv: 'Chiếc', max: 350, buoc: 50, nhan: ['Tháng 6', 'Tháng 7', 'Tháng 8'], day: [[250, 320, 260], [200, 285, 240]], chuThich: ['Điều hoà', 'Quạt hơi nước'] }),
  4325: quatR({ ten: 'Kế hoạch chi tiêu hằng tháng', phan: [['Ăn uống', 35], ['Tiết kiệm', 30], ['Đi lại', 15], ['Chi phí sinh hoạt', 20]], rong: 440 }),
  4379: duong2({ ten: 'Số học sinh đăng kí câu lạc bộ', dv: 'Số học sinh', max: 16, buoc: 4, nhan: ['8A1', '8A2', '8A3', '8A4'], day: [[10, 8, 5, 8], [12, 14, 14, 12]], chuThich: ['Cầu lông', 'Cờ vua'] }),
  4398: duong({ ten: 'Số lượt người nước ngoài đến Việt Nam', dv: 'Nghìn lượt người', max: 20000, buoc: 5000, nhan: [2018, 2019, 2020, 2021], so: [15497.8, 18008.6, 3837.3, 157.3] }),
  4688: cot({ ten: 'Trị giá xuất khẩu, nhập khẩu hàng hoá', dv: 'Tỉ USD', max: 100, buoc: 20, nhan: ['Quý I/2020', 'Quý I/2021', 'Quý I/2022'], day: [[63.4, 78.56, 89.1], [59.59, 76.1, 87.64]], chuThich: ['Xuất khẩu', 'Nhập khẩu'] }),
  4689: cot({ ten: 'Trị giá xuất khẩu của ngành khai khoáng', dv: 'Triệu đô la Mỹ', max: 3500, buoc: 500, nhan: [2018, 2019, 2020, 2021], day: [[3172.1, 2879, 2275, 2506.6]] }),
  5113: cot(lop5('Số học sinh khối lớp 8')), 'X-GK25-AiMo-De4-8': cot(lop5('Số học sinh đăng kí câu lạc bộ vẽ')),
  HHC025716: chop4({ do: { SO: '12 cm', CD: '6,5 cm' } }), HHC025206: chop4({ M: true, cheo: false, do: { CD: '10 cm' } }),
  'X-GK25-AiMo-De3-10': quatR({ ten: 'Màu sắc yêu thích nhất', phan: [['Xanh', 35], ['Trắng', 15], ['Tím', 10], ['Vàng', 25], ['Đỏ', 15]], rong: 440 }),
  'X-GK25-NgocLam-T802-8': duong({ ten: 'Tuổi thọ trung bình của người Việt Nam', dv: 'Tuổi', max: 100, buoc: 20, nhan: [1989, 1999, 2009, 2019], so: [65.2, 68.2, 72.8, 73.6] }),
  'X-GK26-NgocLam-802-8': duong({ ten: 'Số li trà sữa bán được trong tuần', dv: 'Số li', max: 80, buoc: 20, nhan: ['CN', ...THU.slice(0, 6)], so: [50, 42, 35, 20, 35, 48, 62] }),
  'X-GK25-AiMo-De2-8': cot({ ten: 'Số công nhân xếp loại Tốt', dv: 'Số người', max: 60, buoc: 10, nhan: ['Đội 1', 'Đội 2', 'Đội 3', 'Đội 4'], day: [[50, 48, 12, 18], [30, 18, 25, 52]], chuThich: ['Quý III', 'Quý IV'] }),
  'X-GK25-VietHung-DuBi-9': quatR({ ten: 'Trái cây yêu thích', phan: traiCay, rong: 440 }), 'X-GK25-VietHung-De02-9': quatR({ ten: 'Trái cây yêu thích', phan: traiCay, rong: 440 }),
  'X-GK26-NgocLam-802-2': cot({ ten: 'Số đôi dép bán ra', dv: 'Số đôi', max: 50, buoc: 10, nhan: [34, 35, 36, 37, 38, 39].map((x) => 'Cỡ ' + x), day: [[20, 24, 34, 42, 16, 14]] }),
  'X-GK26-NgocLam-802-6': quatR({ ten: 'Trình độ chuyên môn kĩ thuật năm 2020', phan: [['Cao đẳng', 3.8, 'x%'], ['Đại học trở lên', 11.1], ['Trung cấp', 4.4], ['Sơ cấp', 4.7], ['Không có trình độ CMKT', 76]] }),
  'X-CK26-NgoGiaTu-De2-6': cot({ ten: 'Số học sinh tham gia câu lạc bộ Vẽ', dv: 'Số học sinh', max: 16, buoc: 4, nhan: ['Lớp 6', 'Lớp 7', 'Lớp 8', 'Lớp 9'], day: [[4, 8, 9, 12], [6, 7, 10, 15]], chuThich: ['Nam', 'Nữ'] }),
  3970: quay(10),
}
for (const m of '3917 X-TM13676-1 4029 4673 2909 X-GK25-PhucDong-802-9 2935 4017 3423 X-GK25-NgocLam-T802-7 X-GK26-NgocLam-802-7'.split(' ')) BD[m] = quay(8)
// Không cần hình: đề đủ chữ, hình trong đề chỉ để minh hoạ.
export const DU_CHU = new Set('3809 HHC025238 3424 3426 3553'.split(' '))

// ---- đề ghi lại
export const SUA = {}
const thay = (m, ...c) => { let s = SUA[m] ?? M.get(dai(m)).de; for (const [a, b] of c) { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw Error(`${m}: không thấy "${a}"`); s = s.replace(a, () => b) } SUA[m] = s }
// các dòng "Tên: v; v; v" liền nhau thành bảng
const ke = (m, ...dau) => { const s = (SUA[m] ?? M.get(dai(m)).de).split('\n'); let n = 0; SUA[m] = s.map((l) => { const d = dau.find((x) => l.startsWith(x + ':')); if (!d) return l; n++; return `| ${d} | ${l.slice(d.length + 1).replace(/\.\s*$/, '').split(';').map((x) => x.trim().replace(/^(…|\?)$/, ' ')).join(' | ')} |` }).join('\n'); if (n !== dau.length) throw Error(m + ': thiếu dòng bảng') }
const bang = (...r) => r.map((x) => '| ' + x.join(' | ') + ' |').join('\n'), T = (n) => Array(n).fill(' ')
thay('3272', ['b) Rút gọn biểu thức $P=B-A$.', 'a) Tính giá trị của biểu thức $A$ khi $x=-3$.\nb) Rút gọn biểu thức $P=B-A$.'])
thay('3274', ['b) Xác định', 'a) Vẽ đường thẳng $(d)$ khi $m=1$.\nb) Xác định'])
thay('4701', ['$x>2$', '$x>3$'])
thay('4437', ['\nc) Xác suất thực nghiệm này có thể thay đổi nếu xem xét một khoảng thời gian khác.\nd)', '\nc)'], ['ngày trời có mưa.', 'ngày trời có mưa. Mỗi câu sau đúng hay sai?'])
thay('4250', [/Cho \$\\begin\{cases\}[\s\S]*?\\end\{cases\}\$ và/, 'Cho $2a=by+cz$; $2b=ax+cz$; $2c=ax+by$ và'])
thay('3555', ['\nc) ', '\na) '], ['\nd) ', '\nb) '], ['\ne) ', '\nc) '])
thay('3129', [/\s*\(bảng có hai hàng[\s\S]*$/, '\n' + bang(['$x$', '$-1$', ' '], ['$y=3x-2$', ' ', '$5$'])])
thay('3420', ['7,949 triệu người', '7949 triệu người'])
thay('X-GK26-NghiaTan-De2-3', ['25,000', '25000'])
thay('X-GK25-PhucDong-802-9', ['được chưa thành', 'được chia thành'], ['Số xuất hiện trên thẻ là số chia 3', 'Mũi tên chỉ vào hình quạt ghi số chia 3'])
thay('X-GK25-PhucLoi-De2-9', ['số chẵn chấm.', 'số chẵn chấm”.'])
ke('3709', 'Số ngày', 'Số hạt nảy mầm'); ke('3848', 'Thời điểm (phút)', 'Nhiệt độ ($^\\circ$C)'); ke('3422', 'Loại hạt điều', 'Khối lượng thu hoạch được'); ke('4018', 'Năm', 'Sản lượng (triệu tấn)'); ke('5113', 'Lớp', 'Số học sinh')
ke('4689', 'Năm', 'Trị giá xuất khẩu (triệu đô la Mỹ)'); ke('4688', 'Giai đoạn', 'Giai đoạn', 'Xuất khẩu', 'Nhập khẩu', 'Tỉ số giá trị xuất khẩu và nhập khẩu'); ke('2950', 'Quả', 'Khối lượng (kg)')
thay('4689', ['nghành', 'ngành'], ['triệu đô la Mỹ và so năm 2020', 'triệu đô la Mỹ so với năm 2018 và so với năm 2020'])
thay('3422', ['Khối lượng thu hoạch được |', 'Khối lượng thu hoạch được (kg) |'])
thay('3005', [/Kỹ năng gói bánh \|.*\n.*/, bang(['Kỹ năng gói bánh', 'Thành thạo', 'Biết gói cơ bản', 'Không biết gói'], ['Số học sinh', 35, 60, 55])])
thay('3553', [/Ba môn \(Toán[\s\S]*?\$227\$ phiếu/, bang(['Ý kiến', 'Tỉ lệ', 'Số phiếu'], ['Ba môn (Toán, Văn, Ngoại ngữ)', '82%', 1485], ['Bốn môn (Toán, Văn, Ngoại ngữ và một môn thứ tư)', '5%', 90], ['Bốn môn (Toán, Văn, Ngoại ngữ và môn Tổ hợp)', '13%', 227])])
thay('3554', [/Số vụ tai nạn giao thông trong[\s\S]*?Trên \$4\$ vụ: \$2\$ ngày/, bang(['Số vụ trong một ngày', 0, 1, 2, 3, 4, 'Trên 4'], ['Số ngày', 4, 7, 9, 6, 2, 2])])
thay('4197', [/Lớp 8A: sĩ số[\s\S]*?\$50\$\./, bang(['Lớp', '8A', '8B', '8C', '8D'], ['Sĩ số', 40, 41, 43, 44], ['Số học sinh dự thi', 40, 40, 39, 50])])
thay('2965', [/Ngày 1: bán[\s\S]*?480 triệu đồng\./, bang(['Ngày', 1, 2, 3, 4], ['Số xe bán được', 8, 7, 6, 10], ['Doanh thu (triệu đồng)', 230, 300, 380, 480])])
thay('3131', [/hoàn thành bảng số liệu sau \([\s\S]*?\)\./, 'hoàn thành bảng số liệu sau:\n' + bang(['Lớp', 'Tốt', 'Khá', 'Đạt', 'Chưa đạt'], ['8A', ...T(4)], ['8B', ...T(4)])])
thay('4325', [/: hàng thứ nhất ghi Loại[\s\S]*?để trống\./, ':\n' + bang(['Loại chi tiêu', 'Ăn uống', 'Chi phí sinh hoạt', 'Đi lại', 'Tiết kiệm'], ['Tỉ lệ (%)', ...T(4)])])
thay('4324', [/: hàng thứ nhất ghi Tháng[\s\S]*?để trống\./, ':\n' + bang(['Tháng', 'Tháng 6', 'Tháng 7', 'Tháng 8'], ['Điều hoà (chiếc)', ...T(3)], ['Quạt hơi nước (chiếc)', ...T(3)])])
thay('2972', [/ \(hàng "Thứ" gồm[\s\S]*?\): …/, ':\n' + bang(['Thứ', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Chủ nhật'], ['Số vé (vé)', ...T(7)])], ['ngày thứ 3', 'ngày thứ ba'])
thay('4208', [/ \(hai hàng Hà Nội[\s\S]*?nghìn ha\)/, ':\n' + bang(['Diện tích (nghìn ha)', 'Đất sản xuất nông nghiệp', 'Đất lâm nghiệp', 'Đất ở'], ['Hà Nội', ...T(3)], ['Hải Dương', ...T(3)])])
thay('3961', [/ \(số liệu trên biểu đồ viết dấu chấm[\s\S]*?\)/, ''])
thay('3132', [' (mỗi dòng ghi quốc gia và tên các câu lạc bộ của quốc gia đó):', ':'], [/Anh: Manchester[\s\S]*?Inter Miami\./, bang(['Quốc gia', 'Các câu lạc bộ'], ['Anh', 'Manchester United; Watford; Reading'], ['Pháp', 'Marseille; AS Monaco'], ['Tây Ban Nha', 'Valencia; Mallorca; Sevilla'], ['Mỹ', 'LA Galaxy; Inter Miami'])])
thay('X-TM13676-1', ['1; 2; 3; 4; 5; 6; 7; 8', '$1;2;3;4;5;6;7;8$'])
thay('X-GK25-NgocLam-T802-8', ['ở hình 6 biểu diễn', 'dưới đây biểu diễn']); thay('X-GK26-NgocLam-802-2', ['ở hình 1 biểu diễn', 'dưới đây biểu diễn']); thay('X-GK26-NgocLam-802-6', ['ở Hình 3 biểu diễn', 'dưới đây biểu diễn'], ['Giá trị của x là: …', 'Giá trị của $x$ là bao nhiêu?']); thay('5113', ['Biểu đồ hình 1 biểu diễn', 'Biểu đồ dưới đây biểu diễn'])
thay('HHC025238', [' (như hình bên)', '']); thay('X-GK25-AiMo-De4-8', ['cau lạc bộ', 'câu lạc bộ']); thay('X-GK25-AiMo-De2-8', [' và vẽ bảng vào giấy kiểm tra', ' theo mẫu sau:'], ['Biểu đồ kép (hình bên)', 'Biểu đồ cột kép dưới đây'])
for (const m of ['X-GK25-VietHung-DuBi-9', 'X-GK25-VietHung-De02-9']) thay(m, ['số học sinh 8A yêu thích', 'số học sinh khối 8 yêu thích'])
thay('X-GK26-NghiaTan-De3-3', ['dự định xe máy', 'dự định đi xe máy'], ['Nếu gọi vận lúc về mà người đó đã di chuyển là y km/h.', 'Gọi vận tốc lúc về của người đó là $y$ (km/h).'], ['quãng đường s từ', 'quãng đường từ'])
thay('X-GK26-NghiaTan-De2-2', [/với \$m ?\\ne ?1\$/, 'với $m\\ne 1$ (1)'])
thay('4597', ['$x\\in Z$ để $A\\in Z$', '$x\\in\\mathbb{Z}$ để $A\\in\\mathbb{Z}$'])
thay('2950', ['hình quạt tròn bên cho biết', 'hình quạt tròn dưới đây cho biết'])
thay('4453', ['$100m$', '$100$ m'])
thay('3124', ['tròn ở hình vẽ biểu diễn', 'tròn dưới đây biểu diễn'])
thay('3131', ['Biểu đồ đoạn thẳng trong hình', 'Biểu đồ đoạn thẳng dưới đây'])
// số của năm 2020 dời sang phải cho khỏi đè đường
BD[4398] = BD[4398].replace(/<text x="([\d.]+)"([^>]*)>3837,3</, (m, x, o) => `<text x="${+x + 34}"${o}>3837,3<`)
