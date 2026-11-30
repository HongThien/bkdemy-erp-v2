// Dựng bản đồ mới K7 học kì II từ đề xuất đã chốt (kho-rules/dai/ban-do-moi-k7-hk2-de-xuat.md, mục 2–3) — Thùy duyệt 30/11.
//   node scripts/kho/bdm-k7-hk2-dung.mjs          (thử: chạy trong transaction rồi ROLLBACK, in kế hoạch)
//   node scripts/kho/bdm-k7-hk2-dung.mjs --ghi    (COMMIT; giữ khoá <BK_LV>/ghi.lock trong lúc ghi)
// Chỉ THÊM: 2 chủ đề (đa thức · xác suất) · 4 chuyên đề · 16 nhóm · dạng mới; không xoá, không đụng dòng có sẵn.
// Dừng nếu K7 đã có chủ đề trùng tên (chạy lại không nhân đôi). Khuôn: bdm-k8-hk2-dung.mjs.
// CHƯA dựng (chờ Thùy): thống kê (mục 4) · 2 dạng tỉ lệ thức (mục 5) · Hình Ch IX–X (mục 6).
import pg from 'pg'; import fs from 'fs'; import path from 'path'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const MD = fs.readFileSync('kho-rules/dai/ban-do-moi-k7-hk2-de-xuat.md', 'utf8').split(/\r?\n/)
const a = MD.findIndex((l) => l.startsWith('## 2.')), b = MD.findIndex((l) => l.startsWith('## 4.'))
const tables = []
for (let i = a; i < b; i++) {
  if (!MD[i].startsWith('|')) continue
  const rows = []; while (i < b && MD[i].startsWith('|')) rows.push(MD[i++])
  const cell = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
  tables.push(rows.slice(2).map(cell).map((c) => ({ ten: c[1].replace(/\*\*/g, ''), mo_ta: c[2].replace(/\*\*/g, '') })))
}
const clean = (s) => s.replace(/\s+/g, ' ').trim()
const CDE = { A: 'Biểu thức đại số và đa thức một biến', B: 'Biến cố và xác suất' }
const CD = { a1: 'Biểu thức đại số', a2: 'Đa thức một biến', a3: 'Các bài toán nâng cao về đa thức một biến', b1: 'Biến cố và xác suất của biến cố' }
// bảng thứ i ↔ (chủ đề, chuyên đề, nhóm) — đúng thứ tự trong md
const PLAN = [
  ['A', 'a1', 'Biểu thức đại số'],
  ['A', 'a2', 'Đơn thức một biến'],
  ['A', 'a2', 'Thu gọn, sắp xếp, bậc và hệ số của đa thức'],
  ['A', 'a2', 'Nghiệm của đa thức một biến'],
  ['A', 'a2', 'Cộng, trừ đa thức một biến'],
  ['A', 'a2', 'Nhân đa thức một biến'],
  ['A', 'a2', 'Chia đa thức một biến'],
  ['A', 'a2', 'Bài toán thực tế dùng đa thức'],
  ['A', 'a3', 'Xác định hệ số của đa thức'],
  ['A', 'a3', 'Giá trị của đa thức'],
  ['A', 'a3', 'Đa thức thoả mãn một hệ thức'],
  ['A', 'a3', 'Đa thức và tính chia hết'],
  ['B', 'b1', 'Kết quả có thể và kết quả thuận lợi'],
  ['B', 'b1', 'Biến cố chắc chắn, không thể, ngẫu nhiên'],
  ['B', 'b1', 'Tính xác suất của biến cố, một lần thực hiện'],
  ['B', 'b1', 'Xác suất khi thực hiện hai lần hoặc chọn hai đối tượng (nâng cao)'],
]
if (tables.length !== PLAN.length) throw new Error(`đề xuất có ${tables.length} bảng, kế hoạch ${PLAN.length}`)
// tên nhóm trong PLAN phải khớp dòng "**Nhóm n (mới) — <tên>" của md, đúng thứ tự (danh tính bám tên, không bám vị trí)
const nhomMd = MD.slice(a, b).filter((l) => /^\*\*Nhóm \d+ \(mới\) — /.test(l)).map((l) => l.replace(/^\*\*Nhóm \d+ \(mới\) — /, '').replace(/\s*\*\(.*$/, '').replace(/\*\*\s*$/, '').trim())
PLAN.forEach(([, , ten], i) => { if (nhomMd[i] !== ten) throw new Error(`nhóm thứ ${i + 1}: md «${nhomMd[i]}» ≠ kế hoạch «${ten}»`) })

const LOCK = path.join(process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec', 'ghi.lock')
if (GHI) fs.writeFileSync(LOCK, `bdm-k7-hk2-dung ${new Date().toISOString()}\n`, { flag: 'wx' }) // đã có khoá (phiên khác đang ghi) ⇒ ném lỗi, không ghi
const c = new pg.Client({ connectionString: env.DATABASE_URL })
try {
  await c.connect()
  await c.query('begin'); await c.query("set statement_timeout='60s'")
  const one = async (s, p = []) => (await c.query(s, p)).rows[0]
  const trung = (await c.query(`select id, ten from dai_bdm_chu_de where khoi='7' and ten = any($1)`, [Object.values(CDE)])).rows
  if (trung.length) throw new Error(`K7 đã có chủ đề trùng tên: ${trung.map((r) => `${r.id} «${r.ten}»`).join(', ')} — dừng, không dựng lại`)
  const ra = { chu_de: {}, chuyen_de: {}, nhom: [] }
  let nCde = 0, nCd = 0, nNhom = 0, nDang = 0
  for (const [i, [cde, cd, nhomTen]] of PLAN.entries()) {
    if (!ra.chu_de[cde]) {
      ra.chu_de[cde] = (await one(`insert into dai_bdm_chu_de(khoi, ten, nhanh, kho, thu_tu) values ('7',$1,'toan','dai',(select coalesce(max(thu_tu),0)+1 from dai_bdm_chu_de where khoi='7')) returning id`, [CDE[cde]])).id; nCde++
    }
    const cdeId = ra.chu_de[cde]
    if (!ra.chuyen_de[cd]) {
      ra.chuyen_de[cd] = (await one(`insert into dai_bdm_chuyen_de(ten) values ($1) returning id`, [CD[cd]])).id; nCd++
      const tt = (await one(`select coalesce(max(thu_tu),0)+1 t from dai_bdm_o where chu_de_id=$1`, [cdeId])).t
      await c.query(`insert into dai_bdm_o(chu_de_id, chuyen_de_id, thu_tu) values ($1,$2,$3)`, [cdeId, ra.chuyen_de[cd], tt])
    }
    const cdId = ra.chuyen_de[cd]
    const tt = (await one(`select coalesce(max(thu_tu),0)+1 t from dai_bdm_nhom where chu_de_id=$1 and chuyen_de_id=$2`, [cdeId, cdId])).t
    const nId = (await one(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, thu_tu) values ($1,$2,$3,$4) returning id`, [cdeId, cdId, nhomTen, tt])).id; nNhom++
    const ids = []
    for (const [k, d] of tables[i].entries()) {
      const r = await one(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, thu_tu) values ($1,$2,$3,$4) returning id`, [nId, clean(d.ten), clean(d.mo_ta), k + 1]); ids.push(r.id); nDang++
    }
    ra.nhom.push({ bang: i + 1, chu_de: cdeId, chuyen_de: cdId, nhom: nId, ten: nhomTen, dang: ids, ten_dang: tables[i].map((d) => clean(d.ten)) })
  }
  console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${nCde} chủ đề · +${nCd} chuyên đề · +${nNhom} nhóm · +${nDang} dạng`)
  for (const n of ra.nhom) console.log(`  ${n.chu_de} › ${n.chuyen_de} › ${n.nhom} «${n.ten}» ${n.dang[0]}…${n.dang[n.dang.length - 1]} (${n.dang.length} dạng)`)
  if (GHI) { await c.query('commit'); fs.writeFileSync('kho-rules/dai/lo/toanmath/batch/k7-hk2-ban-do-ids.json', JSON.stringify(ra, null, 1)); console.log('đã COMMIT · ids → kho-rules/dai/lo/toanmath/batch/k7-hk2-ban-do-ids.json') } else await c.query('rollback')
} catch (e) {
  try { await c.query('rollback') } catch {}
  console.error('❌', e.message); process.exitCode = 1
} finally {
  try { await c.end() } catch {}
  if (GHI) fs.unlinkSync(LOCK) // chỉ gỡ khoá do chính lượt này tạo (tạo thất bại thì đã ném lỗi trước khi vào try)
}
