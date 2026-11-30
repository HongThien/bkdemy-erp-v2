// Dựng bản đồ mới K9 học kì II từ đề xuất đã chốt (kho-rules/dai/ban-do-moi-k9-hk2-de-xuat.md, §2–§5) — Thùy 27/11.
//   node --input-type=module - < scripts/kho/bdm-k9-hk2-dung.mjs            (thử: chạy trong transaction rồi ROLLBACK, in kế hoạch)
//   node --input-type=module - --ghi < scripts/kho/bdm-k9-hk2-dung.mjs      (COMMIT)
// Chỉ THÊM (chuyên đề / nhóm / dạng mới) và ĐỔI TÊN chuyên đề, nhóm, chủ đề đã chốt; không xoá, không đụng dòng có sẵn khác.
// Thêm bài học Hình "chờ vào kho hình" cho K9 học kì II (mã in ra; dùng DANG_HINH_K9=<mã> khi ghi đề).
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const MD = fs.readFileSync('kho-rules/dai/ban-do-moi-k9-hk2-de-xuat.md', 'utf8').split(/\r?\n/)
const a = MD.findIndex((l) => l.startsWith('## 2.')), b = MD.findIndex((l) => l.startsWith('## 6.'))
const tables = []
for (let i = a; i < b; i++) {
  if (!MD[i].startsWith('|')) continue
  const rows = []; while (i < b && MD[i].startsWith('|')) rows.push(MD[i++])
  const cell = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
  tables.push(rows.slice(2).map(cell).map((c) => ({ ten: c[1].replace(/\*\*/g, ''), mo_ta: c[2] })))
}
const clean = (s) => s.replace(/\s+/g, ' ').trim()
// cấu hình: bảng thứ i ↔ (chủ đề, chuyên đề, nhóm)
const CD = (id, ten) => ({ id, ten }), NEW = null
const PLAN = [
  { cde: 'NCD00161', cde_ten: null, cd: { id: 'NCH00313', ten: 'Hàm số y = ax² (a ≠ 0)' }, nhom: { id: 'NNB01075', ten: 'Hàm số y = ax²' } },
  { cde: 'NCD00161', cd: { id: 'NCH00313' }, nhom: { ten: 'Đồ thị hàm số y = ax²' } },
  { cde: 'NCD00161', cd: { id: 'NCH00313' }, nhom: { ten: 'Parabol và đường thẳng' } },
  { cde: 'NCD00161', cd: { ten: 'Phương trình bậc hai một ẩn' }, nhom: { ten: 'Nhận biết và giải phương trình bậc hai dạng đặc biệt' } },
  { cde: 'NCD00161', cd: { ten: 'Phương trình bậc hai một ẩn' }, nhom: { ten: 'Giải phương trình bậc hai bằng công thức nghiệm' } },
  { cde: 'NCD00161', cd: { ten: 'Phương trình bậc hai một ẩn' }, nhom: { ten: 'Phương trình bậc hai chứa tham số' } },
  { cde: 'NCD00161', cd: { ten: 'Định lí Viète và ứng dụng' }, nhom: { ten: 'Định lí Viète, nhẩm nghiệm, tìm hai số' } },
  { cde: 'NCD00161', cd: { ten: 'Định lí Viète và ứng dụng' }, nhom: { ten: 'Biểu thức đối xứng của hai nghiệm' } },
  { cde: 'NCD00161', cd: { ten: 'Định lí Viète và ứng dụng' }, nhom: { ten: 'Viète với phương trình chứa tham số' } },
  { cde: 'NCD00162', cd: { id: 'NCH00314' }, nhom: { id: 'NNB01076' } },
  { cde: 'NCD00162', cd: { ten: 'Tần số ghép nhóm' }, nhom: { ten: 'Bảng và biểu đồ tần số ghép nhóm' } },
  { cde: 'NCD00163', cd: { id: 'NCH00315' }, nhom: { id: 'NNB01077' } },
  { cde: 'NCD00164', cde_ten: 'Hình học không gian – hình trụ, nón, cầu', cd: { id: 'NCH00316' }, nhom: { ten: 'Hình trụ' } },
  { cde: 'NCD00164', cd: { id: 'NCH00316' }, nhom: { ten: 'Hình nón' } },
  { cde: 'NCD00164', cd: { id: 'NCH00316' }, nhom: { ten: 'Hình cầu' } },
]
if (tables.length !== PLAN.length) throw new Error(`đề xuất có ${tables.length} bảng, kế hoạch ${PLAN.length}`)
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set statement_timeout='60s'")
const one = async (s, p = []) => (await c.query(s, p)).rows[0]
const ra = { chuyenDe: {}, nhom: [], dang: 0, ten_doi: [] }
const cdMoi = {} // tên → id
const nextTt = {}
let nDang = 0, nNhom = 0, nCd = 0
for (const [i, p] of PLAN.entries()) {
  if (p.cde_ten) { await c.query(`update dai_bdm_chu_de set ten=$2, updated_at=now() where id=$1 and ten<>$2`, [p.cde, p.cde_ten]); ra.ten_doi.push(`chủ đề ${p.cde} → ${p.cde_ten}`) }
  let cdId = p.cd.id
  if (!cdId) {
    cdId = cdMoi[p.cd.ten]
    if (!cdId) {
      cdId = (await one(`insert into dai_bdm_chuyen_de(ten) values ($1) returning id`, [p.cd.ten])).id; cdMoi[p.cd.ten] = cdId; nCd++
      const tt = (await one(`select coalesce(max(thu_tu),0)+1 t from dai_bdm_o where chu_de_id=$1`, [p.cde])).t
      await c.query(`insert into dai_bdm_o(chu_de_id, chuyen_de_id, thu_tu) values ($1,$2,$3)`, [p.cde, cdId, tt])
    }
  } else if (p.cd.ten) { await c.query(`update dai_bdm_chuyen_de set ten=$2, updated_at=now() where id=$1 and ten<>$2`, [cdId, p.cd.ten]); ra.ten_doi.push(`chuyên đề ${cdId} → ${p.cd.ten}`) }
  let nId = p.nhom.id
  if (!nId) {
    const tt = (await one(`select coalesce(max(thu_tu),0)+1 t from dai_bdm_nhom where chu_de_id=$1 and chuyen_de_id=$2`, [p.cde, cdId])).t
    nId = (await one(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, thu_tu) values ($1,$2,$3,$4) returning id`, [p.cde, cdId, p.nhom.ten, tt])).id; nNhom++
  } else if (p.nhom.ten) { await c.query(`update dai_bdm_nhom set ten=$2, updated_at=now() where id=$1 and ten<>$2`, [nId, p.nhom.ten]); ra.ten_doi.push(`nhóm ${nId} → ${p.nhom.ten}`) }
  const co = (await one(`select count(*)::int n from dai_bdm_dang_bai where nhom_id=$1`, [nId])).n
  if (co > 0) throw new Error(`nhóm ${nId} đã có ${co} dạng — dừng, không ghi đè`)
  const ids = []
  for (const [k, d] of tables[i].entries()) {
    const r = await one(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, thu_tu) values ($1,$2,$3,$4) returning id`, [nId, clean(d.ten), clean(d.mo_ta), k + 1]); ids.push(r.id); nDang++
  }
  ra.nhom.push({ bang: i + 1, chu_de: p.cde, chuyen_de: cdId, nhom: nId, dang: ids })
}
// Hình K9 học kì II — chờ vào kho hình
const cdeHinh = (await one(`insert into dai_bdm_chu_de(khoi, ten, thu_tu, nhanh) values ('9','Hình học học kì II — chờ vào kho hình',(select max(thu_tu)+1 from dai_bdm_chu_de where khoi='9'),'hinh') returning id`)).id
const bai = await one(`insert into hinh_hoc_bai(khoi, ten_bai, thu_tu, chu_de_id, ten_chuyen_de) values ('9','Hình học học kì II (chờ phân loại vào kho hình)',(select max(thu_tu)+1 from hinh_hoc_bai where khoi='9'),$1,'Hình học học kì II — chờ vào kho hình') returning ma_bai`, [cdeHinh])
ra.hinh = { chu_de: cdeHinh, ma_bai: bai.ma_bai }
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${nCd} chuyên đề · +${nNhom} nhóm · +${nDang} dạng · đổi tên ${ra.ten_doi.length}: ${ra.ten_doi.join(' | ')}`)
console.log(`Hình chờ: chủ đề ${cdeHinh} · bài ${bai.ma_bai}  → DANG_HINH_K9=${bai.ma_bai}`)
if (GHI) { await c.query('commit'); fs.writeFileSync('kho-rules/dai/lo/toanmath/batch/k9-hk2-ban-do-ids.json', JSON.stringify(ra, null, 1)); console.log('đã COMMIT · ids → kho-rules/dai/lo/toanmath/batch/k9-hk2-ban-do-ids.json') } else await c.query('rollback')
await c.end()
