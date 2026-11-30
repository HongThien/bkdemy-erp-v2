// k8-hk2-phan-dang.mjs — chép kết quả PHÂN DẠNG (bản đồ K8 học kì II, 82 dạng NDB03832–03913) vào dòng tiêu đề câu của tệp soạn.
//   node kho-rules/dai/lo/toanmath/k8-hk2-phan-dang.mjs <bảng.json>          — chạy thử: in việc sẽ đổi, KHÔNG sửa tệp
//   node kho-rules/dai/lo/toanmath/k8-hk2-phan-dang.mjs <bảng.json> --sua    — sửa dòng `### … | dang=— | chac=— | THIẾU DẠNG: …` của đúng câu đó
// Bảng: [{ma:"B012-01", nhan:"Câu 1", dang:"NDB…" | "—", chac:"cao"|"vua"|"—", ly_do:"…"}]. Chỉ sửa dòng tiêu đề (không đụng đề, lời giải);
// chỉ câu `kho=dai` đang `dang=—`; mã dạng phải có trong batch/k8-hk2-ban-do-ids.json; lệch một câu ⇒ dừng, không sửa gì. KHÔNG đụng DB
// (trường dang= của tệp soạn chưa vào DB — spec-giai-bai §C10 mục 11; gán thật trên DB đi luồng B3, spec-ban-do-toan §3.4).
import fs from 'node:fs'; import path from 'node:path'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const [TEP, CO] = process.argv.slice(2); const SUA = CO === '--sua'
if (!TEP) { console.error('Dùng: k8-hk2-phan-dang.mjs <bảng.json> [--sua]'); process.exit(2) }
const bang = JSON.parse(fs.readFileSync(TEP, 'utf8'))
const ids = JSON.parse(fs.readFileSync(path.join(HERE, 'batch/k8-hk2-ban-do-ids.json'), 'utf8'))
const HOP_LE = new Set(ids.nhom.flatMap((n) => n.dang))
const loi = []; const doi = new Map() // tệp → nội dung mới
const theoTep = {}; for (const b of bang) (theoTep[b.ma] ||= []).push(b)
let n = 0
for (const [ma, ds] of Object.entries(theoTep)) {
  const f = path.join(HERE, 'batch', ma.split('-')[0], ma + '.soan.md')
  if (!fs.existsSync(f)) { loi.push(`${ma}: không có tệp soạn`); continue }
  const L = fs.readFileSync(f, 'utf8').split('\n')
  for (const b of ds) {
    if (b.dang !== '—' && !HOP_LE.has(b.dang)) { loi.push(`${ma} ${b.nhan}: mã ${b.dang} không có trong bản đồ HK2`); continue }
    if (b.dang === '—' ? b.chac !== '—' || !/^(THIẾU DẠNG|KHÔNG THUỘC CHỦ ĐỀ|THIẾU HÌNH|ĐỀ LỖI): /.test(b.ly_do) : !['cao', 'vua'].includes(b.chac)) { loi.push(`${ma} ${b.nhan}: mức chắc / lý do sai khuôn`); continue }
    if (/\|/.test(b.ly_do)) { loi.push(`${ma} ${b.nhan}: lý do chứa dấu |`); continue }
    const viTri = L.map((l, i) => [l, i]).filter(([l]) => l.startsWith('### ') && l.slice(4).split('|')[0].trim() === b.nhan)
    if (viTri.length !== 1) { loi.push(`${ma} ${b.nhan}: tìm thấy ${viTri.length} dòng tiêu đề`); continue }
    const [l, i] = viTri[0]; const cr = l.endsWith('\r') ? '\r' : ''; const o = l.replace(/\r$/, '').split('|').map((x) => x.trim())
    const kv = Object.fromEntries(o.slice(1).filter((x) => /^[a-z_]+=/.test(x)).map((x) => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)]))
    if (kv.kho !== 'dai' || kv.dang !== '—' || kv.chac !== '—') { loi.push(`${ma} ${b.nhan}: dòng không phải kho=dai | dang=— | chac=— (đang ${kv.kho} / ${kv.dang} / ${kv.chac})`); continue }
    const iDang = o.findIndex((x) => x.startsWith('dang='))
    L[i] = [...o.slice(0, iDang), `dang=${b.dang}`, `chac=${b.chac}`, b.ly_do].join(' | ') + cr; n++
  }
  doi.set(f, L.join('\n'))
}
if (loi.length) { console.log('✘ dừng, không sửa gì —', loi.length, 'lỗi:'); for (const x of loi) console.log('  - ' + x); process.exit(1) }
const dem = {}; for (const b of bang) dem[b.chac] = (dem[b.chac] || 0) + 1
console.log(`${SUA ? 'ĐÃ SỬA' : 'THỬ'}: ${n} dòng tiêu đề trong ${doi.size} tệp · cao ${dem.cao || 0} · vừa ${dem.vua || 0} · trống ${dem['—'] || 0}`)
if (SUA) for (const [f, s] of doi) fs.writeFileSync(f, s)
