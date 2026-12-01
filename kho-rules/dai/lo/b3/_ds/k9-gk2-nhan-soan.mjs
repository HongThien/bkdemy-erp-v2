// k9-gk2-nhan-soan.mjs — CHỈ ĐỌC DB. Nhân chứng thứ hai cho đợt B3 k9-gk2: nhãn dạng mà TRẠM SOẠN ĐỀ đã ghi (dang= / chac= ở dòng đầu câu của tệp soạn)
// cho từng câu của 38 đề giữa kì II, nối với mã câu trên DB bằng KHOÁ TỰ NHIÊN (tên đề + nhãn câu gốc `cau_hinh.deThi.nhanCau[mã]`), không nối theo vị trí.
//   node kho-rules/dai/lo/b3/_ds/k9-gk2-nhan-soan.mjs   (chạy từ gốc repo) ⇒ kho-rules/dai/lo/b3/_ds/k9-gk2-nhan-soan.json
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const pg = createRequire(path.join(process.cwd(), 'package.json'))('pg')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const MA = new Set(JSON.parse(fs.readFileSync('kho-rules/dai/lo/b3/_ds/k9-gk2-ma-cau.json', 'utf8')))
const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect(); await c.query('begin read only')
const de = (await c.query(`select t.ten, t.cau_hinh -> 'deThi' -> 'nhanCau' nhan from tai_lieu t where t.loai='de_thi' and t.ten ilike '%giữa học kì 2 Toán 9%' and t.created_at >= '2026-11-21'`)).rows
await c.query('rollback'); await c.end()
const chuan = (s) => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()
// nhãn câu: cổng ghi đề đổi số La Mã của tệp soạn ("Bài IV.1") thành số thường ("Bài 4.1") ⇒ đưa cả hai về số thường rồi mới so ĐÚNG nhãn
const LA = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 }
const nhanChuan = (s) => chuan(s).replace(/\b(X|IX|VIII|VII|VI|V|IV|III|II|I)\b/g, (x) => String(LA[x])).toLowerCase()
// tệp soạn: tên đề → { nhãn câu → {dang, chac, kho} }
const soan = new Map()
for (const B of ['B055', 'B056', 'B057']) {
  const dir = path.join('kho-rules/dai/lo/toanmath/batch', B)
  for (const f of fs.readdirSync(dir).filter((f) => /^B\d+-\d+\.soan\.md$/.test(f))) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n'); const ten = chuan((s.match(/^# ĐỀ \| (.+)$/m) || [])[1])
    const m = new Map(); const trungNhan = new Set()
    for (const k of s.split(/^### /m).slice(1)) {
      const dau = k.slice(0, k.indexOf('\n')); const o = dau.split('|').map((x) => x.trim())
      if (m.has(nhanChuan(o[0]))) trungNhan.add(nhanChuan(o[0])) // hai câu cùng nhãn sau chuẩn hoá ⇒ không dùng nhãn đó để nối
      m.set(nhanChuan(o[0]), { dang: (dau.match(/dang=([^\s|]+)/) || [])[1] ?? null, chac: (dau.match(/chac=([^\s|]+)/) || [])[1] ?? null, kho: (dau.match(/kho=([^\s|]+)/) || [])[1] ?? null, tep: f.replace('.soan.md', '') })
    }
    for (const t of trungNhan) m.delete(t)
    soan.set(ten, m)
  }
}
const ra = {}; let khongDe = 0, khongNhan = 0
for (const d of de) {
  const m = soan.get(chuan(d.ten)); if (!m) { khongDe++; continue }
  for (const [ma, nhan] of Object.entries(d.nhan || {})) {
    if (!MA.has(ma)) continue
    // nhãn câu trên đề có thể là "Bài 2a" (câu tách ý) trong khi tệp soạn ghi "Bài 2.a" / "Bài 2" ⇒ chỉ nhận khi khớp ĐÚNG nhãn
    const x = m.get(nhanChuan(nhan)); if (!x) { khongNhan++; continue }
    if (x.kho && x.kho !== 'dai') { khongNhan++; continue } // câu trong đợt là câu kho Đại; nhãn trỏ tới câu kho khác ⇒ nối nhầm, bỏ
    ra[ma] = { ...x, nhan: chuan(nhan) }
  }
}
fs.writeFileSync('kho-rules/dai/lo/b3/_ds/k9-gk2-nhan-soan.json', JSON.stringify(ra, null, 1))
const v = Object.values(ra); const dm = v.filter((x) => /^NDB/.test(x.dang ?? ''))
console.log(`đề trên DB ${de.length} · không thấy tệp soạn cùng tên ${khongDe} · câu trong đợt ${MA.size} · nối được ${v.length} (không khớp nhãn ${khongNhan}) · có mã dạng ${dm.length} (cao ${dm.filter((x) => x.chac === 'cao').length}) · để trống ${v.length - dm.length}`)
