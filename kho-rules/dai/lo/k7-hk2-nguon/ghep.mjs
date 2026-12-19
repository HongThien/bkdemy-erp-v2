// Ghép mọi nguồn thành cau-tho.json (một dòng = một lượt câu trong một tài liệu). Không đụng DB.
// Nguồn: kho.json (ERP) · 2 tệp soạn chưa ghi ERP · chep/*.json (đọc từ PDF) · trich-2023.mjs (phần trích toanmath)
import fs from 'node:fs'; import trich from './trich-2023.mjs'
const O = 'kho-rules/dai/lo/k7-hk2-nguon/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const T = new Map(doc(O + 'tai-lieu.json').map((t) => [t.ma, t]))
const truong = (ten) => ten.replace(/^.*?—\s*/, '').replace(/\s*\((đề chính thức|không ghi mã đề|đề \d+|Đề số \d+|mã đề[^)]*|đề [^)]*|Đề [^)]*)\)/gi, '').trim()
const ra = []
for (const x of doc(O + 'kho.json')) {
  const t = T.get(x.de)
  ra.push({ id: x.ma_cau, kho: 1, tl: x.de, loai_tl: t.loai, ki: t.cuoi, nam: t.nam, truong: truong(t.ten), so: x.stt, loai: x.loai_cau, de: x.noi_dung, lua_chon: x.lua_chon ?? undefined, dap_an: x.dap_an ?? undefined, moc: String(x.loi_giai ?? '').slice(0, 600) || undefined, co_hinh: x.anh_de ? true : undefined, anh: x.anh_de ?? undefined, gan: x.gan ?? undefined, gan_nguon: x.gan_nguon ?? undefined, dx: x.dx ?? undefined, dx_chac: x.dx_chac ?? undefined, dx2: x.dx2 ?? undefined, thieu: x.thieu ?? undefined })
}
const SOAN = [['B079/B079-02', 'nt-gk24', 'THCS Nghĩa Tân, quận Cầu Giấy, Hà Nội', 2024, 'GK2'], ['B080/B080-03', 'nbk-gk24', 'THCS Nguyễn Bình Khiêm, Long Biên, Hà Nội', 2024, 'GK2']]
for (const [f, ma, tr, nam, ki] of SOAN) {
  const s = fs.readFileSync(`kho-rules/dai/lo/toanmath/batch/${f}.soan.md`, 'utf8').split(/^### /m).slice(1)
  for (const k of s) {
    const d = k.split('\n')[0]; if (!/kho=dai/.test(d)) continue
    const loai = d.match(/loai=(\w+)/)[1], da = d.match(/dap_an=([^|]*)/)[1].trim()
    let de = k.match(/\*\*Đề:\*\*([\s\S]*?)(?=\n\*\*(?:Hình|Phần 1|Lời giải|Chưa chắc))/)?.[1]?.trim() ?? ''
    const h = k.match(/\*\*Hình:\*\*\s*(\S+)/)?.[1], lg = k.split('**Phần 1.')[1] ?? ''
    let lc; if (loai === 'trac_nghiem') { const m = [...de.matchAll(/^([A-D])\.\s*(.*)$/gm)]; if (m.length >= 3) { lc = m.map((x) => x[2].trim()); de = de.slice(0, m[0].index).trim() } }
    ra.push({ id: `${ma}-${d.split('|')[0].trim().replace(/\s+/g, '')}`, tl: ma, loai_tl: 'DC', ki, nam, truong: tr, so: d.split('|')[0].trim(), loai, de, lua_chon: lc, dap_an: da === '—' ? undefined : da, moc: lg.slice(0, 600), co_hinh: h && !/^(—|không)/.test(h) ? true : undefined, sach: 'nghi Cánh Diều' })
  }
}
const CHEP = { kt25: ['THCS Khương Thượng', 2025, 'GK2'], cva25: ['THCS Chu Văn An', 2025, 'GK2'], nt25: ['THCS Ngọc Thụy', 2025, 'GK2'], nt24: ['THCS Ngọc Thụy', 2024, 'GK2'], nbk25: ['THCS Nguyễn Bình Khiêm', 2025, 'GK2'], tl25: ['THCS Thọ Lộc', 2025, 'CK2'], tl24: ['THCS Thọ Lộc', 2024, 'CK2'], ntc25: ['THCS Ngọc Thụy', 2025, 'CK2'], nbkc25: ['THCS Nguyễn Bình Khiêm', 2025, 'CK2'], gt24: ['THCS Gia Thụy', 2024, 'CK2'] }
// tl24 Bài 10: ảnh mất dấu ngoặc (lỗi phông khi quét); khôi phục theo đề cương cùng trường năm sau (tl25 Bài 6, cùng dãy bài)
const SUA = { '044': '(-7x)\\cdot(6+2x)', '045': '5x\\cdot(3x^2-4x+5)', '046': '(2y^3-y^2+y-4)\\cdot y^2', '047': '-2y^3\\cdot(-y^3-y+5y-1)', '048': '(3x^2-4)\\cdot(x+3)', '049': '(3x+5)\\cdot(2x-7)', '052': '(x^3+12x^2-5x):x', '053': '(-5x^4+15x^3-18x):(-5x)', '054': '(-x^6+5x^4-2x^3):0{,}5x^2' }
const thieu = []
for (const [ma, [tr, nam, ki]] of Object.entries(CHEP)) {
  if (!fs.existsSync(O + `chep/${ma}.json`)) { thieu.push(ma); continue }
  doc(O + `chep/${ma}.json`).forEach((x, i) => { const k = String(i + 1).padStart(3, '0'), sua = ma === 'tl24' && SUA[k]; ra.push({ id: `${ma}-${k}`, tl: ma, loai_tl: 'DC', ki, nam, truong: tr + ', Hà Nội', so: x.so, loai: x.loai, de: sua ? 'Thực hiện phép tính: $' + sua + '$' : x.de, lua_chon: x.lua_chon, co_hinh: x.co_hinh, hk1: x.hk1, nghi: x.nghi }) })
}
// 31 tài liệu 2023–2024 người tải 19/12: có bản chép đủ thì thôi dùng phần trích trên trang
const VE = doc(O + 'tai-ve-2023.json'), coBan = new Set()
for (const v of VE) {
  if (!fs.existsSync(O + `chep/${v.ma}.json`)) { thieu.push(v.ma); continue }
  coBan.add(v.ma)
  doc(O + `chep/${v.ma}.json`).forEach((x, i) => ra.push({ id: `${v.ma}-${String(i + 1).padStart(3, '0')}`, tl: v.ma, loai_tl: v.loai, ki: v.ki, nam: 2023, truong: v.truong + ', Hà Nội', so: x.so, loai: x.loai, de: x.de, lua_chon: x.lua_chon, co_hinh: x.co_hinh, hk1: x.hk1, nghi: x.nghi }))
}
const truongVe = (t) => VE.find((v) => v.truong.replace(/^TH&THCS |^THCS /, '').replace('Bỉnh', 'Bình') === t.truong && v.ki === t.ki && v.loai === t.ki)?.ma ?? (/Amsterdam/.test(t.truong) ? 'ams23c' : null)
for (const x of trich) if (!coBan.has(truongVe(x))) ra.push({ id: x.id, tl: 'tm23-' + x.truong + x.ki, loai_tl: x.ki, ki: x.ki, nam: 2023, truong: (/Phòng|Amsterdam/.test(x.truong) ? '' : 'THCS ') + x.truong + ', Hà Nội', loai: x.loai, de: x.de, lua_chon: x.lua_chon, co_hinh: x.co_hinh, trich: true })
// bỏ số điểm và lời chia lớp đứng đầu câu, không phải đề toán
for (const x of ra) x.de = x.de?.replace(/^\(?\d+([.,]\d+)?\s*(?:điểm|đ)\)?[.:]*\s*/i, '').replace(/^Lớp 7A0 làm câu 5b[^\n]*?[ab]\)\s*/, '')
fs.writeFileSync(O + 'cau-tho.json', JSON.stringify(ra, null, 1))
console.log(`${ra.length} lượt câu · ${new Set(ra.map((x) => x.tl)).size} tài liệu${thieu.length ? ' · CHƯA CÓ: ' + thieu.join(' ') : ''}`)
