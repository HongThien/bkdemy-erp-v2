// Dựng bản đồ mới K8 học kì II từ đề xuất đã chốt (kho-rules/dai/ban-do-moi-k8-hk2-de-xuat.md, §2–§6) — Thùy 30/11.
//   node scripts/kho/bdm-k8-hk2-dung.mjs          (thử: chạy trong transaction rồi ROLLBACK, in kế hoạch)
//   node scripts/kho/bdm-k8-hk2-dung.mjs --ghi    (COMMIT)
// Chỉ THÊM (5 chủ đề · 6 chuyên đề · 15 nhóm · dạng mới); không xoá, không đụng dòng có sẵn. Dừng nếu nhóm đã có dạng.
// Hình K8 chờ: dùng bài HH08000000 ("Chưa phân dạng — Hình học 8") ĐÃ CÓ sẵn — không tạo bài chờ mới.
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const MD = fs.readFileSync('kho-rules/dai/ban-do-moi-k8-hk2-de-xuat.md', 'utf8').split(/\r?\n/)
const a = MD.findIndex((l) => l.startsWith('## 2.')), b = MD.findIndex((l) => l.startsWith('## 7.'))
const tables = []
for (let i = a; i < b; i++) {
  if (!MD[i].startsWith('|')) continue
  const rows = []; while (i < b && MD[i].startsWith('|')) rows.push(MD[i++])
  const cell = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
  tables.push(rows.slice(2).map(cell).map((c) => ({ ten: c[1].replace(/\*\*/g, ''), mo_ta: c[2] })))
}
const clean = (s) => s.replace(/\s+/g, ' ').trim()
const CDE = { dl: 'Dữ liệu và biểu đồ', pt: 'Phân thức đại số', ph: 'Phương trình bậc nhất và hàm số bậc nhất', xs: 'Xác suất', hc: 'Hình chóp' }
const CD = { dl: 'Thu thập, phân loại, biểu diễn và phân tích dữ liệu', pt: 'Phân thức đại số', pt1: 'Phương trình bậc nhất một ẩn', hs: 'Hàm số bậc nhất và đồ thị', xs: 'Xác suất của biến cố', hc: 'Hình chóp' }
// bảng thứ i ↔ (chủ đề, chuyên đề, nhóm) — đúng thứ tự trong md
const PLAN = [
  ['dl', 'dl', 'Phân loại dữ liệu và chọn cách biểu diễn'],
  ['dl', 'dl', 'Đọc biểu đồ, tính toán số liệu, lập bảng và vẽ biểu đồ'],
  ['pt', 'pt', 'Khái niệm, tính chất cơ bản'],
  ['pt', 'pt', 'Bốn phép tính phân thức'],
  ['pt', 'pt', 'Biểu thức phân thức và bài toán liên quan'],
  ['ph', 'pt1', 'Giải phương trình bậc nhất một ẩn'],
  ['ph', 'pt1', 'Giải bài toán bằng cách lập phương trình'],
  ['ph', 'hs', 'Hàm số, mặt phẳng toạ độ, đồ thị và hệ số góc'],
  ['ph', 'hs', 'Vị trí hai đường thẳng và giao điểm'],
  ['ph', 'hs', 'Bài toán thực tế ứng dụng hàm số bậc nhất'],
  ['xs', 'xs', 'Xác suất theo tỉ số kết quả'],
  ['xs', 'xs', 'Xác suất thực nghiệm và xác suất từ dữ liệu'],
  ['hc', 'hc', 'Hình chóp tam giác đều'],
  ['hc', 'hc', 'Hình chóp tứ giác đều'],
  ['hc', 'hc', 'Bài toán thực tế và tính độ dài'],
]
if (tables.length !== PLAN.length) throw new Error(`đề xuất có ${tables.length} bảng, kế hoạch ${PLAN.length}`)
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set statement_timeout='60s'")
const one = async (s, p = []) => (await c.query(s, p)).rows[0]
const ra = { chu_de: {}, chuyen_de: {}, nhom: [] }
let nCde = 0, nCd = 0, nNhom = 0, nDang = 0
for (const [i, [cde, cd, nhomTen]] of PLAN.entries()) {
  if (!ra.chu_de[cde]) {
    ra.chu_de[cde] = (await one(`insert into dai_bdm_chu_de(khoi, ten, nhanh, kho, thu_tu) values ('8',$1,'toan','dai',(select coalesce(max(thu_tu),0)+1 from dai_bdm_chu_de where khoi='8')) returning id`, [CDE[cde]])).id; nCde++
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
  ra.nhom.push({ bang: i + 1, chu_de: cdeId, chuyen_de: cdId, nhom: nId, ten: nhomTen, dang: ids })
}
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${nCde} chủ đề · +${nCd} chuyên đề · +${nNhom} nhóm · +${nDang} dạng`)
for (const n of ra.nhom) console.log(`  ${n.chu_de} › ${n.chuyen_de} › ${n.nhom} «${n.ten}» ${n.dang[0]}…${n.dang[n.dang.length - 1]} (${n.dang.length} dạng)`)
if (GHI) { await c.query('commit'); fs.writeFileSync('kho-rules/dai/lo/toanmath/batch/k8-hk2-ban-do-ids.json', JSON.stringify(ra, null, 1)); console.log('đã COMMIT · ids → kho-rules/dai/lo/toanmath/batch/k8-hk2-ban-do-ids.json') } else await c.query('rollback')
await c.end()
