// Bộ sách của từng trường Hà Nội (Đại 7 học kì 2): CD = Cánh Diều · KN = Kết nối · ? = chưa rõ. Thùy 19/12: "m cần phân biệt đề dùng sách cánh diều và kết nối đấy".
// Dấu hiệu Toán 7: KN học kì 2 có tỉ lệ thức + đại lượng tỉ lệ, biến cố "chắc chắn / không thể / ngẫu nhiên", hình hộp + lăng trụ; thống kê ở học kì 1.
//   CD học kì 2 có thống kê (phân loại dữ liệu, biểu đồ đoạn thẳng, quạt tròn), xác suất kiểu "tập hợp các kết quả có thể xảy ra / thuận lợi", tam giác bằng nhau; tỉ lệ thức và hình khối ở học kì 1.
// Mốc kiểm: đề Đan Phượng 2023–2024 in rõ "Cánh Diều", có thống kê + xác suất kiểu tập hợp kết quả, không có tỉ lệ thức, không hình khối: đúng dấu hiệu trên.
// chac: 2 = chắc (chữ in trên tài liệu, hoặc đề giữa kì tách rõ) · 1 = nghiêng về (chỉ có đề cuối kì, hoặc suy theo trường cùng quận)
import fs from 'node:fs'
const N = [
  ['CD', 2, 'đề giữa kì có thống kê và xác suất, không có hoặc chỉ một, hai câu tỉ lệ', 'Ban Mai|Chương Dương|Đức Giang|Gia Quất|Nghĩa Tân|Ngọc Lâm|Ngọc Thụy|Ngô Sĩ Liên|Nguyễn B[iỉì]nh Khi[êe]m|Phúc Đồng|Phúc Lợi|Thanh Mỹ|Việt Hưng|Cự Khối|Chu Văn An'],
  ['CD', 2, 'có thống kê, xác suất kiểu tập hợp kết quả; không hình khối', 'Ba Vì|Bắc Từ Liêm|Tây Hồ'],
  ['CD', 2, 'danh mục lý thuyết ôn tập đúng chương V, VI, VII của Cánh Diều', 'Phú Thượng|Vĩnh Hưng'],
  ['KN', 2, 'đề cương ghi chương đúng số của sách Kết nối (VI tỉ lệ thức, VII đa thức, IX quan hệ trong tam giác, X hình khối)', 'Đoàn Thị Điểm|Thăng Long'],
  ['KN', 1, 'đề cương cuối kì có tỉ lệ thức, hình hộp và lăng trụ; đề cương năm 2025–2026 cùng tên trường lại theo Cánh Diều, có thể là hai trường trùng tên', 'Chu Văn An \\(đề cương'],
  ['CD', 2, 'đầu đề in "Môn: Toán 7 – Cánh Diều"', 'Đan Phượng'],
  ['CD', 2, 'đề có 4 câu thống kê, xác suất kiểu tập hợp kết quả (kèm vài câu tỉ lệ ôn học kì 1)', 'THCS Cầu Giấy'],
  ['CD', 1, 'đề cuối kì có thống kê, không có tỉ lệ thức', 'Lê Ngọc Hân|Lý Sơn|Trần Đăng Ninh'],
  ['CD', 1, 'các trường cùng quận Long Biên đều dùng Cánh Diều; đề cuối kì không có tỉ lệ thức, không hình khối', 'Ngô Gia Tự|Gia Thụy'],
  ['CD', 1, 'xác suất kiểu tập hợp kết quả, không tỉ lệ thức, không hình khối', 'Phan Đình Giót'],
  ['KN', 2, 'đề giữa kì gần như toàn tỉ lệ thức, đại lượng tỉ lệ; không thống kê, không xác suất', 'Bát Tràng|Giảng Võ|Bắc Hồng|Cổ Loa|Đa Tốn|La Phù|Lê Quý Đôn|Lý Thường Kiệt|Mai Dịch|Mỹ Đình 1|Nguyễn Công Trứ|Nguyễn Trãi|Nguyễn Trường Tộ|Phan Chu Trinh|Phùng Hưng|Quảng Bị|Quỳnh Mai|Tả Thanh Oai|Tam Hiệp|Thành Công|Thọ Lộc|Thụy Phương|Trần Duy Hưng|Phú Diễn|Yên Hòa|Thực nghiệm|Chúc Sơn|Đông Anh|Uy Nỗ|Xuân Đỉnh'],
  ['KN', 2, 'đề, đề cương cuối kì có tỉ lệ thức và hình hộp, lăng trụ', 'Ba Đình|Ngôi Sao|Archimedes|Hát Môn|Hoài Đức|Phú Xuyên|Phú Thị|Sơn Tây|Tam Hưng|Tân Triều'],
  ['KN', 2, 'ma trận, đề cương ghi chương "Một số hình khối trong thực tiễn" và "Quan hệ giữa các yếu tố trong tam giác"', 'Vạn Phúc'],
  ['KN', 1, 'đề cuối kì có hình khối hoặc tỉ lệ thức, biến cố kiểu chắc chắn / không thể', 'Đại Mỗ|Vĩnh Quỳnh|Nguyễn Du|Thanh Trì|Thạch Thất|Hai Bà Trưng'],
  ['?', 0, 'chỉ có đa thức và hình, không đủ dấu hiệu', 'Khương Thượng|Đống Đa|Hoàng Hoa Thám'],
  ['?', 0, 'trường chuyên tự soạn đề', 'Amsterdam'],
]
const M = N.flatMap(([s, c, vi, ds]) => ds.split('|').map((t) => ({ t, s, c, vi, re: new RegExp(t, 'i') })))
export const sachCua = (truong) => {
  const x = truong.normalize('NFC').split(',')[0]   // chỉ xét tên trường, tên quận đứng sau không tính
  return M.filter((m) => m.re.test(x)).sort((a, b) => b.t.length - a.t.length)[0] ?? { t: x, s: '?', c: 0, vi: 'chưa xét' }
}
export const TEN = { CD: 'Cánh Diều', KN: 'Kết nối', '?': 'Chưa rõ' }
if (process.argv[1]?.endsWith('bo-sach.mjs')) {
  const O = 'kho-rules/dai/lo/k7-hk2-nguon/', d = JSON.parse(fs.readFileSync(O + 'cau-tho.json', 'utf8')), T = new Map()
  for (const x of d) if (!T.has(x.tl)) T.set(x.tl, { tl: x.tl, truong: x.truong, loai: x.loai_tl, ki: x.ki, nam: x.nam })
  const ra = [...T.values()].map((t) => { const m = sachCua(t.truong); return { ...t, sach: m.s, chac: m.c, vi: m.vi } }).sort((a, b) => a.sach.localeCompare(b.sach) || a.truong.localeCompare(b.truong, 'vi'))
  fs.writeFileSync(O + 'bo-sach.json', '[\n' + ra.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n')
  for (const s of ['CD', 'KN', '?']) { const a = ra.filter((x) => x.sach === s); console.log(TEN[s], a.length, 'tài liệu ·', new Set(a.map((x) => sachCua(x.truong).t)).size, 'trường · chỉ nghiêng về:', [...new Set(a.filter((x) => x.chac === 1).map((x) => sachCua(x.truong).t))].join(', ')) }
  const c = ra.filter((x) => x.vi === 'chưa xét'); if (c.length) console.log('CHƯA XÉT', c.map((x) => x.truong))
}
