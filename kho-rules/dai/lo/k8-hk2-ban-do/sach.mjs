// Đoán nhãn sách của từng đề lớp 8 theo chương đề có hỏi (Thùy 19/12: "phân biệt đề dùng sách cánh diều và kết nối"). Không đụng DB.
//   node gom.mjs → node hinh-de.mjs → node sach.mjs   ⇒ sach.json (nhãn từng đề, kèm chứng cứ) + số câu mỗi dạng theo sách
// Cách phân biệt lớp 8 học kì 2 (spec-so-tay-kien-thuc.md §2b.2):
//   Kết nối: Phân thức và Hình chóp học ở học kì 2; giữa kì 2 đã hỏi tam giác đồng dạng; Thalès, dữ liệu thuộc học kì 1.
//   Cánh Diều: Phân thức, Hàm số, Hình chóp thuộc học kì 1; giữa kì 2 hỏi dữ liệu + xác suất + Thalès, đường trung bình, phân giác; chưa có đồng dạng.
import { readFileSync, writeFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8')), cay = J('cay.json')
const C = new Map(J('../k8-hk2-loc-trung/cau-loc.json').map((c) => [c.ma_cau, c])), DE = new Map([...J('../k8-hk2-nguon/de.json').map((d) => [d.id.slice(0, 8), d]), ...J('../k8-hk2-nguon/de-them.json').map((d) => [d.de8, d])])
const NH = (cd, n) => cd === 'NCD00280' ? 'PT' : cd === 'NCD00282' ? 'XS' : cd === 'NCD00283' ? 'HC' : cd === 'NCD00279' ? 'DL' : ['NNB02373', 'NNB02374'].includes(n) ? 'PTr' : 'HS'
const B = new Map([...DE.keys()].map((k) => [k, { PT: 0, PTr: 0, HS: 0, XS: 0, HC: 0, DL: 0, HK1: 0 }]))
for (const c of cay.chu_de) for (const n of c.chuyen_de.flatMap((h) => h.nhom)) for (const m of new Set(n.dang.flatMap((d) => d.cau.map((r) => r.ma)))) for (const d of C.get(m).de_thi) B.get(d)[NH(c.id, n.id)]++
for (const x of cay.ngoai) if (x.dang === 'HK1') for (const d of C.get(x.ma).de_thi) B.get(d).HK1++
const T = (ten) => DE.get(ten).ten, H = J('hinh-de.json')
// nhãn theo trường sau khi đọc bảng dấu hiệu; đề chỉ có vài câu trích, hoặc dấu hiệu trái nhau ⇒ chưa rõ
const KN = [/Lương Thế Vinh/, /THCS Ba Đình/, /Cầu Diễn/, /Chúc Sơn/, /Đa Tốn/, /Hát Môn/, /Lê Ngọc Hân/, /Lê Quý Đôn/, /Mai Dịch/, /Mỹ Đình 2/, /Ngô Sĩ Liên/, /Nguyễn Công Trứ/, /Nguyễn Khê/, /Nguyễn (Trường )?Tộ/, /Phan Chu Trinh/, /Phan Đình Giót/, /Phú Xuyên/, /Hai Bà Trưng/, /Phú Thị/, /Phương Liệt/, /Tả Thanh Oai/, /Tam Hưng/, /Tây Mỗ/, /Thăng Long/, /Thành Công/, /Thọ Lộc/, /Amsterdam/, /Trần Duy Hưng/, /xã Đông Anh/, /Uy Nỗ/, /Trần Quốc Tuấn/, /Văn Yên/, /Thanh Trì/]
const CDI = [/Chương Dương/, /Cự Khối/, /Đức Giang/, /Ái Mộ/, /Gia Quất/, /Khương Thượng/, /Lý Sơn/, /Ngô Gia Tự/, /Ngọc Lâm/, /Ngọc Thụy/, /Nguyễn B[iìỉ]nh Khiêm/, /Phúc Đồng/, /Phúc Lợi/, /Thanh Mỹ/, /Thanh Quan/, /Việt Hưng/]
const TEN = { PT: 'phân thức', PTr: 'phương trình', HS: 'hàm số', XS: 'xác suất', HC: 'hình chóp', DL: 'dữ liệu' }, TH = { thales: 'Thalès', phan_giac: 'phân giác', trung_binh: 'đường trung bình', dong_dang: 'đồng dạng', pytago: 'Pythagore' }
export const nhan = [...DE.keys()].map((k) => { const d = DE.get(k), t = d.ten.normalize('NFC'), b = B.get(k), h = H[k] ?? {}
  let sach = CDI.some((r) => r.test(t)) ? 'Cánh Diều' : KN.some((r) => r.test(t)) ? 'Kết nối' : /Nghĩa Tân/.test(t) && d.nam === 2024 ? 'Kết nối' : 'chưa rõ'
  const cc = Object.entries(b).filter(([x, v]) => v && TEN[x]).map(([x, v]) => TEN[x] + ' ' + v).concat(Object.entries(h).filter(([x, v]) => v && TH[x]).map(([x, v]) => TH[x] + ' ' + v)).join(', ')
  // rào: chứng cứ của chính đề mà trái hẳn nhãn trường ⇒ báo để đọc lại
  const giua = /gk2/.test(d.loai), trai = sach === 'Cánh Diều' ? b.HC > 0 || b.PT >= 4 && b.PT > b.DL + b.XS || giua && h.dong_dang > 1 : sach === 'Kết nối' ? giua && (h.thales > 1 || b.DL > 1 && !h.dong_dang) : false
  return { de: k, ten: d.ten, loai: d.loai, nam: d.nam, sach, chung_cu: cc, ...(trai ? { trai: true } : {}) } })
if (process.argv[1].endsWith('sach.mjs')) {
  const S = new Map(nhan.map((x) => [x.de, x.sach])), dang = {}
  for (const d of cay.chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang)) { const o = dang[d.id] = { kn: 0, cd: 0, cr: 0 }; for (const r of d.cau) { const s = new Set(C.get(r.ma).de_thi.map((x) => S.get(x))); if (s.has('Kết nối')) o.kn++; if (s.has('Cánh Diều')) o.cd++; if (s.has('chưa rõ')) o.cr++ } }
  writeFileSync(new URL('sach.json', import.meta.url), JSON.stringify({ de: nhan, dang }, null, 1))
  for (const x of nhan) console.log(x.trai ? '!!' : '  ', x.sach.padEnd(9), x.de.padEnd(22), x.loai, x.nam, '|', x.chung_cu, '|', x.ten.replace(/Đề .{0,25}(học )?kì (2|II) ?/i, '').slice(0, 70))
  console.log(Object.entries(Object.groupBy(nhan, (x) => x.sach)).map(([k, l]) => k + ' ' + l.length).join(' · ')); console.log(Object.entries(dang).map(([k, o]) => k + ' ' + o.kn + '/' + o.cd + '/' + o.cr).join(' · '))
}
