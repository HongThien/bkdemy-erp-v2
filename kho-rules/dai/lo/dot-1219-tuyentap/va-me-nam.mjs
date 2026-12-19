// va-me-nam.mjs [--ghi] — Thùy duyệt 19/12: HHC026223 ý d "tia đối của tia ME" ⇒ "tia EM" (bản in sai chữ); đề Ngôi Sao Hà Nội (T3755-32) in tháng 02/2023 ⇒ năm học 2022-2023.
import pg from 'pg'
const GHI = process.argv.includes('--ghi'), ID = '409e42ad-d2e1-4a82-bf13-59e27243ab19', A = 'tia đối của tia $ME$ lấy điểm $Q$', B = 'tia đối của tia $EM$ lấy điểm $Q$'
const CU = 'Đề ôn tập giữa học kì 2 Toán 7 năm 2023-2024 — Trường liên cấp Tiểu học và THCS Ngôi Sao Hà Nội (Đề 01)', MOI = CU.replace('2023-2024', '2022-2023')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect(); await c.query('begin')
try {
  const n = async (ten, q, p) => { const r = await c.query(q, p); console.log(ten, r.rowCount); return r.rowCount }
  if (await n('câu', `update hinh_hoc_cau_hoi set noi_dung = replace(noi_dung, $1, $2) where ma_cau = 'HHC026223' and not da_duyet and position($1 in noi_dung) > 0`, [A, B]) !== 1) throw new Error('câu không khớp')
  if (await n('đề', `update tai_lieu set ten = $2, cau_hinh = jsonb_set(cau_hinh, '{deThi,nam}', '2022'), updated_at = now() where id = $1 and ten = $3`, [ID, MOI, CU]) !== 1) throw new Error('đề không khớp')
  await n('tên đề gốc ở câu Đại', `update dai_cau_hoi set ten_de_goc = $1 where ten_de_goc = $2`, [MOI, CU])
  const { rows } = await c.query(`select table_name t, column_name k from information_schema.columns c join information_schema.tables using (table_schema, table_name) where table_schema = 'public' and table_type = 'BASE TABLE' and column_name in ('ten_de_goc','ten_de')`)
  for (const { t, k } of rows) { const r = await c.query(`select count(*)::int n from ${t} where ${k} = $1`, [CU]); if (r.rows[0].n) console.log('còn tên cũ ở', t, k, r.rows[0].n) }
  const r = await c.query(`select right(h.noi_dung, 190) d, (select ten || ' · ' || (cau_hinh#>>'{deThi,nam}') from tai_lieu where id = $1) t from hinh_hoc_cau_hoi h where ma_cau = 'HHC026223'`, [ID]); console.log(r.rows[0])
  await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? '✔ đã ghi' : 'thử, đã rollback')
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
