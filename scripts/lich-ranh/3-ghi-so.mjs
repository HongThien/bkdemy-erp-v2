// Ghi khung rảnh hằng tuần từ bảng "Bổ trợ ôn thi CK1" vào sổ hs_lich_ranh — qua ĐÚNG hàm ghi của app (fn_hs_lich_ranh_ghi).
// LR_MODE=thu ⇒ ROLLBACK (mặc định) · LR_MODE=ghi ⇒ COMMIT. Người ghi = nhân sự NS001 (người ra lệnh nhập), ghi chú nêu rõ nguồn bảng.
import fs from 'node:fs'
import pg from 'pg'
process.loadEnvFile('.env')
const S = process.env.LR_DIR, GHI = process.env.LR_MODE === 'ghi'
const { kq } = JSON.parse(fs.readFileSync(`${S}/lr_khop.json`, 'utf8'))
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows
const [tk] = await q(`select tk.id from tai_khoan tk join nhan_su n on n.id = tk.nhan_su_id where n.ma_ns = 'NS001' and n.trang_thai = 'dang_lam'`)
if (!tk) throw new Error('không thấy tài khoản NS001')
await c.query('begin')
await c.query(`set local statement_timeout = '8s'`)
await c.query(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: tk.id, role: 'authenticated' })])
const [truoc] = await q(`select count(*)::int n from hs_lich_ranh where dong_at is null`)
let moi = 0, trung = 0; const loi = [], ids = []
for (const e of kq) for (const k of e.khung) {
  const gc = 'Bảng bổ trợ ôn thi CK1' + (k.chu ? ` · ${k.chu}` : '')
  await c.query('savepoint s')
  try {
    const [r] = await q(`select public.fn_hs_lich_ranh_ghi($1, 'hang_tuan', $2::smallint, null, $3::time, $4::time, 'ranh', 'nhan_su', $5) j`, [e.hs, k.thu, k.tu, k.den, gc])
    if (r.j.trung) trung++; else { moi++; ids.push(r.j.id) }
    await c.query('release savepoint s')
  } catch (err) { await c.query('rollback to savepoint s'); loi.push(`${e.lop} ${e.ho_ten} T${k.thu} ${k.tu}–${k.den}: ${err.message}`) }
}
const [sau] = await q(`select count(*)::int n, count(distinct hoc_sinh_id)::int em from hs_lich_ranh where dong_at is null`)
console.log(`${GHI ? 'GHI THẬT' : 'THỬ (rollback)'} · sổ trước ${truoc.n} → sau ${sau.n} dòng / ${sau.em} em · mới ${moi} · trùng dòng có sẵn ${trung} · lỗi ${loi.length}`)
for (const l of loi) console.log('  ✗', l)
const [ng] = await q(`select count(*)::int n, count(distinct nguoi)::int nguoi, min(n2.ho_ten) ten from hs_lich_ranh r join nhan_su n2 on n2.id = r.nguoi where r.id = any($1::uuid[])`, [ids])
console.log('  người ghi của dòng mới:', ng)
// Nhãn mà hệ sẽ đưa ra cho đúng các khung vừa ghi, vào lần tới của thứ đó (kiểm đầu–cuối: mong "chac"; "ban" = trùng giờ học / buổi đã xếp)
const nhom = {}
for (const e of kq) for (const k of e.khung) (nhom[`${k.thu}|${k.tu}|${k.den}`] ??= []).push(e)
const dem = {}, ban = []
for (const [key, es] of Object.entries(nhom)) {
  const [thu, tu, den] = key.split('|')
  const rows = await q(`
    with d as (select g::date ngay from generate_series((now() at time zone 'Asia/Ho_Chi_Minh')::date + 1, (now() at time zone 'Asia/Ho_Chi_Minh')::date + 7, interval '1 day') g where extract(isodow from g)::int + 1 = $2::int)
    select d.ngay, x.* from d, lateral public._hs_ranh_nhan($1::uuid[], d.ngay, $3::time, $4::time) x`, [es.map((e) => e.hs), thu, tu, den])
  for (const r of rows) {
    const v = Object.values(r); const nhan = r.nhan ?? v[2]; dem[nhan] = (dem[nhan] ?? 0) + 1
    if (nhan !== 'chac') { const e = es.find((x) => x.hs === (r.hs ?? r.hoc_sinh_id ?? v[1])); ban.push(`${e?.lop} ${e?.ho_ten} · T${thu} ${tu}–${den} (${String(r.ngay.getDate()).padStart(2, '0')}/${r.ngay.getMonth() + 1}): ${nhan} — ${r.ly_do ?? v[3]}`) }
  }
}
console.log('  nhãn của các khung vừa ghi (lần tới):', dem)
for (const b of ban.sort()) console.log('   ·', b)
await c.query(GHI ? 'commit' : 'rollback')
if (GHI) fs.writeFileSync(`${S}/lr_da_ghi.json`, JSON.stringify(ids))
await c.end()
