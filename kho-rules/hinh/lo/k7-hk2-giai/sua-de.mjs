// Sửa chữ bốn đề in sai / thiếu điều kiện (a022 ý d · dc25.4 · a225 · a345) ở bản của lô này, còn chờ duyệt. bai.json đã sửa trước; kho sửa theo bai.json.
// node --env-file=.env kho-rules/hinh/lo/k7-hk2-giai/sua-de.mjs [--ghi]   (mặc định chạy thử, rollback)
import pg from 'pg'
import { DE } from './goc.mjs'
const CU = { a022: ['d', 'tia đối của tia $EM$', 'tia đối của tia $ME$'], 'dc25.4': ['', 'cân tại $A$ ($\\widehat{A}<90^\\circ$)', 'cân tại $A$'], a345: ['', 'cắt đường thẳng $AB$ tại', 'cắt $AB$ tại'], a225: ['', 'có $DE<DF$, $I$', 'có $I$'] }
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('begin')
try {
  for (const [id, [y, moi, cu]] of Object.entries(CU)) {
    const b = DE.get(id), sau = y ? b.y.find((v) => v.nhan === y).hoi : b.loi_dan, truoc = sau.replace(moi, () => cu)
    if (sau === truoc) throw new Error(id + ': bai.json chưa sửa')
    const d = await c.query('select 1 from hinh_hoc_cau_hoi where bai_y=$1 and da_duyet', [b.hhb]); if (d.rowCount) throw new Error(id + ': đã duyệt')
    const u = y ? await c.query('update hinh_hoc_cau_hoi set cau_hoi_y=$1 where ma_cau=$2 and cau_hoi_y=$3 and xoa_at is null', [sau, b.hhc[y], truoc]) : await c.query('update hinh_hoc_bai_y set loi_dan=$1, updated_at=now() where ma_bai_y=$2 and loi_dan=$3', [sau, b.hhb, truoc])
    if (u.rowCount !== 1) throw new Error(id + ': chữ trong kho không khớp bản cũ')
    const r = (await c.query('select noi_dung from hinh_hoc_cau_hoi where bai_y=$1 and xoa_at is null order by nhan_y', [b.hhb])).rows
    if (!(y ? r.some((x) => x.noi_dung.includes(moi)) : r.every((x) => x.noi_dung.includes(moi)))) throw new Error(id + ': noi_dung chưa đổi theo')
    console.log(id, b.hhb, 'ok')
  }
  await c.query(process.argv.includes('--ghi') ? 'commit' : 'rollback'); console.log(process.argv.includes('--ghi') ? 'ĐÃ GHI' : 'CHẠY THỬ (đã hoàn lại)')
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
