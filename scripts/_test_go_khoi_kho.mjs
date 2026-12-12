// Kiểm mig 202612121530: gỡ khỏi kho · xoá câu vào rác · cổng duyệt đề. Mọi thứ trong 1 giao dịch rồi ROLLBACK.
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect(); await c.query("set statement_timeout = '60s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (t, d, x = '') => { d ? ok++ : sai++; console.log(d ? '  ✔' : '  ✘', t, d ? '' : x) }
const loi = async (fn) => { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
await q('begin')
try {
  const [tk] = await q(`select tk.id, k.khoi from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`)
  await q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: tk.id, role: 'authenticated' })])
  const [A] = await q(`select t.id de, c.ma_cau from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau c on c.phan_id = p.id
     join dai_cau_hoi h on h.ma_cau = c.ma_cau and h.xoa_at is null and h.da_duyet and h.loai_cau = 'trac_nghiem'
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = h.ma_cau) limit 1`, [tk.khoi])
  console.log('trưởng khối', tk.khoi, '· đề', A?.de, '· câu', A?.ma_cau)
  const [t0] = await q(`select o_kho from fn_de_thi_duyet_kho($1,$2)`, [A.de, A.ma_cau]); kiem('trước: câu đang ở kho', !!t0?.o_kho, JSON.stringify(t0))
  const r = await q(`select fn_de_thi_go_khoi_kho($1,$2) v`, [A.de, A.ma_cau]); kiem('gỡ khỏi kho trả o_kho null', r[0].v.o_kho === null, JSON.stringify(r[0].v).slice(0, 200))
  const [d1] = await q(`select da_duyet from dai_cau_hoi where ma_cau=$1`, [A.ma_cau]); kiem('da_duyet = false', d1.da_duyet === false)
  const [d2] = await q(`select count(*)::int n from tai_lieu_cau where ma_cau=$1`, [A.ma_cau]); kiem('đề vẫn giữ dòng câu', d2.n >= 1)
  const [g] = await q(`select count(*)::int n from dai_bdm_gan_cau where ma_cau=$1`, [A.ma_cau]); kiem('giữ dòng gán dạng', g.n >= 1)
  const e1 = await loi(() => q(`select fn_de_thi_duyet($1)`, [A.de])); kiem('cổng: đề còn câu chưa vào kho ⇒ từ chối', !!e1 && /chưa duyệt vào kho|thiếu đáp án|câu đã xoá/.test(e1), String(e1))
  const e2 = await loi(() => q(`select fn_de_thi_xoa_cau_vao_rac($1,$2,'')`, [A.de, A.ma_cau])); kiem('xoá không lý do ⇒ từ chối', /lý do/.test(e2 ?? ''), String(e2))
  await q(`select fn_de_thi_xoa_cau_vao_rac($1,$2,'thử')`, [A.de, A.ma_cau])
  const [x] = await q(`select xoa_at is not null xoa from dai_cau_hoi where ma_cau=$1`, [A.ma_cau]); kiem('xoá ⇒ vào kho rác', x.xoa)
  const [d3] = await q(`select count(*)::int n from tai_lieu_cau where ma_cau=$1 and phan_id in (select id from tai_lieu_phan where tai_lieu_id=$2)`, [A.ma_cau, A.de]); kiem('đề gốc vẫn giữ dòng câu', d3.n === 1)
  await q(`select set_config('request.jwt.claims', '', true)`)
  const e3 = await loi(() => q(`select fn_de_thi_go_khoi_kho($1,$2)`, [A.de, A.ma_cau])); kiem('chưa đăng nhập ⇒ từ chối', !!e3, String(e3))
} catch (e) { sai++; console.log('LỖI', e.message) } finally { await q('rollback'); await c.end() }
console.log(`\n${ok} đạt · ${sai} lỗi`)
