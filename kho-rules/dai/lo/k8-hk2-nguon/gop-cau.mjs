// Gộp mọi câu Đại Hà Nội của học kì 2 lớp 8 về một tệp. Không đụng DB.
//   node kho-rules/dai/lo/k8-hk2-nguon/gop-cau.mjs
// Vào: erp.json (câu Kho đề thi) · chep/*.json (mã đề khác trong cùng PDF, kho chưa nhập) · trich-2023.json (câu trích trên toanmath)
// Ra: de-them.json (đề thêm) · cau.json — ma_cau giữ nguyên với câu đã ở kho; câu mới mang mã tạm "X-<đề>-<số>" (KHÔNG phải mã kho)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const N = new URL('./', import.meta.url), doc = (f) => JSON.parse(readFileSync(new URL(f, N), 'utf8')), ghi = (f, d) => writeFileSync(new URL(f, N), JSON.stringify(d, null, 1))
const de = doc('de.json').map((d) => ({ ...d, de8: d.id.slice(0, 8), nguon: 'erp' }))
const truong = { LySon: 'THCS Lý Sơn', PhucLoi: 'THCS Phúc Lợi', MaiDich: 'THCS Mai Dịch', NgocLam: 'THCS Ngọc Lâm', PhucDong: 'THCS Phúc Đồng', NgoGiaTu: 'THCS Ngô Gia Tự', DaTon: 'THCS Đa Tốn', VietHung: 'THCS Việt Hưng', AiMo: 'THCS Ái Mộ', NghiaTan: 'THCS Nghĩa Tân' }
const ra = doc('erp.json').map((c) => ({ ...c, noi: 'erp' })), them = []
for (const f of readdirSync(new URL('chep/', N)).sort()) {
  const k = f.replace('.json', ''), [ky, tr, ma] = k.split('-'), nam = 2000 + +ky.slice(2) - 1
  const loai = (ky.startsWith('GK') ? 'de-gk2' : 'de-ck2')
  them.push({ de8: k, ten: `${loai === 'de-gk2' ? 'Giữa' : 'Cuối'} học kì 2 Toán 8 năm ${nam}-${nam + 1} — ${truong[tr]} (${ma})`, nam, loai, nguon: 'pdf' })
  doc('chep/' + f).forEach((c, i) => ra.push({ ma_cau: `X-${k}-${i + 1}`, kho: 'moi', noi: 'pdf', nguon: [{ de: k, stt: i + 1, phan: c.so }], loai: c.loai, de: c.de + (c.hinh_ta ? `\n[Hình: ${c.hinh_ta}]` : ''), ...(c.lua_chon ? { lua_chon: c.lua_chon } : {}), ...(c.menh_de ? { menh_de: c.menh_de } : {}), ...(c.co_hinh ? { co_hinh: true } : {}) }))
}
const tm = new Map(doc('toanmath-hn-2023.json').map((x) => [x.id, x])), stt = {}
for (const c of doc('trich-2023.json')) {
  const t = tm.get(c.toanmath), k = `TM${c.toanmath}`
  if (!stt[k]) { stt[k] = 0; them.push({ de8: k, ten: t.ten, nam: 2023, loai: t.loai === 'gk2' ? 'de-gk2' : 'de-ck2', nguon: 'trich' }) }
  const n = ++stt[k]
  ra.push({ ma_cau: `X-${k}-${n}`, kho: 'moi', noi: 'trich', nguon: [{ de: k, stt: n, phan: 'câu trích' }], loai: c.loai, de: c.de, ...(c.lua_chon ? { lua_chon: c.lua_chon } : {}), ...(c.thieu_hinh ? { co_hinh: true } : {}) })
}
ghi('de-them.json', them); ghi('cau.json', ra)
console.log(`đề: ERP ${de.length} + PDF ${them.filter((d) => d.nguon === 'pdf').length} + trích ${them.filter((d) => d.nguon === 'trich').length} · câu: ERP ${ra.filter((c) => c.noi === 'erp').length} + PDF ${ra.filter((c) => c.noi === 'pdf').length} + trích ${ra.filter((c) => c.noi === 'trich').length} = ${ra.length}`)
