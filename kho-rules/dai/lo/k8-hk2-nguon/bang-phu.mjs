// Bảng phủ nguồn (loại đề × năm) + danh sách 44 đề 2023–2024 nhờ người tải. Không đụng DB.
//   node kho-rules/dai/lo/k8-hk2-nguon/bang-phu.mjs ⇒ bang-phu.json
import { readFileSync, writeFileSync } from 'node:fs'
const N = new URL('./', import.meta.url), doc = (f) => JSON.parse(readFileSync(new URL(f, N), 'utf8'))
const de = doc('de.json'), them = doc('de-them.json'), tm = doc('toanmath-hn-2023.json'), cau = doc('cau.json')
const LOAI = { 'de-gk2': 'Đề giữa kì 2', 'de-ck2': 'Đề cuối kì 2', 'dc-gk2': 'Đề cương giữa kì 2', 'dc-ck2': 'Đề cương cuối kì 2' }
const loaiCua = new Map([...de.map((d) => [d.id.slice(0, 8), d]), ...them.map((d) => [d.de8, d])]), dem = {}
for (const c of cau) for (const n of c.nguon) { const d = loaiCua.get(n.de); const k = d.loai + '|' + d.nam; (dem[k] ??= new Set()).add(c.ma_cau) }
const ra = []
for (const l of Object.keys(LOAI)) for (const nam of [2023, 2024, 2025]) {
  const k = l + '|' + nam, tl = tm.filter((x) => (x.loai === 'gk2' ? 'de-gk2' : x.loai === 'ck2' ? 'de-ck2' : x.loai) === l)
  ra.push({ loai: LOAI[l], nam: `${nam}–${nam + 1}`, erp: de.filter((d) => d.loai === l && d.nam === nam).length, ma_de_them: them.filter((d) => d.loai === l && d.nam === nam && d.nguon === 'pdf').length, trich: them.filter((d) => d.loai === l && d.nam === nam && d.nguon === 'trich').length, can_tai: nam === 2023 ? tl.length : 0, cau: dem[k]?.size ?? 0 })
}
writeFileSync(new URL('bang-phu.json', N), JSON.stringify(ra, null, 1)); console.table(ra)
