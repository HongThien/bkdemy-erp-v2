// Thử nhóm câu trùng (spec-kho-cau-hoi §20, mig 202612092059). Mọi thứ trong 1 transaction rồi ROLLBACK.
//   node scripts/_test_kho_cau_trung.mjs [--mig <tệp .sql>] [--khoi 8]      (--mig: áp tệp trong transaction trước khi thử — dùng khi CHƯA migrate)
import { readFileSync } from 'node:fs'
import pg from 'pg'
const a = process.argv.slice(2), lay = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null }
const KHOI = lay('--khoi') ?? '8', MIG = lay('--mig')
const env = readFileSync('.env', 'utf8').split(/\r?\n/).find((l) => l.startsWith('DATABASE_URL=')).slice(13).trim()
const db = new pg.Client({ connectionString: env }); await db.connect()
const q = async (s, p = []) => (await db.query(s, p)).rows
let dat = 0, rot = 0
const kiem = (ten, ok, them = '') => { ok ? dat++ : rot++; console.log(`${ok ? '✔' : '✘'} ${ten}${ok || !them ? '' : ' — ' + them}`) }
const loi = async (f) => { await db.query('savepoint s'); try { await f(); await db.query('release savepoint s'); return null } catch (e) { await db.query('rollback to savepoint s'); return e.message } }
await db.query('begin')
try {
  const dsGoi = () => q(`select id, so_chua_dang, so_cho_de_xuat from fn_de_thi_ds('Toán', $1, 'de_cuong', null, 25, null, null, null, true)`, [KHOI])
  let t0 = Date.now(); const dsCu = await dsGoi(); const msCu = Date.now() - t0
  if (MIG) await db.query(readFileSync(MIG, 'utf8'))
  t0 = Date.now(); const dsMoi = await dsGoi(); const msMoi = Date.now() - t0
  const trongBang = (await q(`select count(*)::int n from kho_cau_trung where go_at is null`))[0].n
  kiem(`fn_de_thi_ds (đề cương ⭐ K${KHOI}) ${dsCu.length} dòng: ${msCu} → ${msMoi} ms${trongBang ? ` (bảng đang có ${trongBang} dòng)` : ''}`, msMoi < Math.max(2000, msCu * 2))
  if (!trongBang) kiem('bảng rỗng: fn_de_thi_ds cũ–mới khớp', JSON.stringify(dsCu) === JSON.stringify(dsMoi))

  // ── dữ liệu thử: X, X2 = hai câu CHỜ DUYỆT chưa có dạng, có đề xuất, ở hai đề ⭐ khác nhau · Y = một câu ĐÃ Ở KHO (cùng khối) ──
  const cho = await q(`select t.id de, c.ma_cau, x.dang_bai_id dang from tai_lieu t join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
      cross join lateral fn_de_thi_cau(t.id) c join dai_bdm_de_xuat x on x.ma_cau = c.ma_cau
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and c.kho = 'dai' and not c.xoa and not c.da_duyet and c.loai_cau = 'tu_luan'
       and not exists (select 1 from dai_bdm_gan_cau a where a.ma_cau = c.ma_cau) and not exists (select 1 from kho_cau_trung k where k.ma_cau = c.ma_cau)
       and (select count(*) from tai_lieu_cau tc where tc.ma_cau = c.ma_cau) = 1
     order by c.ma_cau limit 400`, [KHOI])
  const X = cho[0], X2 = cho.find((r) => r.de !== X.de), X3 = cho.find((r) => r.de !== X.de && r.ma_cau !== X2.ma_cau)
  const [Y] = await q(`select ma_cau from dai_cau_hoi where xoa_at is null and da_duyet and ma_cau like $1 and not exists (select 1 from kho_cau_trung k where k.ma_cau = dai_cau_hoi.ma_cau) order by ma_cau limit 1`, ['T1' + KHOI.padStart(2, '0') + '%'])
  if (!X || !X2 || !X3 || !Y) throw new Error('không đủ dữ liệu thử')
  const thieu = async (de) => (await q(`select fn_de_thi_thieu($1) v`, [de]))[0].v
  const dk = async (de, ma) => (await q(`select * from fn_de_thi_duyet_kho($1, $2)`, [de, ma]))[0]
  const th0 = await thieu(X.de), dk0 = await dk(X.de, X.ma_cau)
  kiem('trước khi đánh dấu: trung = null, so_trung = 0', dk0.trung === null && th0.so_trung === 0)

  // ── ca 1: X trùng với Y (Y đã ở kho) ──
  await q(`insert into kho_cau_trung (kho, mon, ma_cau, nhom, kieu, ly_do) values ('dai', 'Toán', $1, $2, 'chu', 'thử'), ('dai', 'Toán', $2, $2, 'chu', 'thử')`, [X.ma_cau, Y.ma_cau])
  const v = await q(`select ma_cau, da_co, ma_trong_kho, so_ban from kho_cau_trung_v where nhom = $1 order by ma_cau`, [Y.ma_cau])
  const vX = v.find((r) => r.ma_cau === X.ma_cau), vY = v.find((r) => r.ma_cau === Y.ma_cau)
  kiem('view: bản chờ duyệt da_co = true, trỏ đúng câu kho; câu kho da_co = false', vX?.da_co === true && vX.ma_trong_kho === Y.ma_cau && vX.so_ban === 2 && vY?.da_co === false)
  const th1 = await thieu(X.de), dk1 = await dk(X.de, X.ma_cau)
  kiem('fn_de_thi_thieu: so_trung = 1 · so_chua_dang giảm 1 · tong / so_chan giữ nguyên', th1.so_trung === 1 && th1.so_chua_dang === th0.so_chua_dang - 1 && th1.tong === th0.tong && th1.so_chan === th0.so_chan, JSON.stringify([th0.so_chua_dang, th1.so_chua_dang]))
  kiem('fn_de_thi_thieu: câu trùng không còn lỗi "dang_cho"', !th1.cau.some((c) => c.ma_cau === X.ma_cau && c.loi.includes('dang_cho')))
  kiem('fn_de_thi_duyet_kho: trung.da_co = true, có mã + tên dạng của câu kho; các cột cũ không đổi', dk1.trung?.da_co === true && dk1.trung.ma_trong_kho === Y.ma_cau && JSON.stringify({ ...dk1, trung: null }) === JSON.stringify(dk0), JSON.stringify(dk1.trung))

  // ── quyền ──
  const [tk] = await q(`select tk.id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!tk) throw new Error('không thấy trưởng khối Toán ' + KHOI)
  const claims = (id) => q(`select set_config('request.jwt.claims', $1, true)`, [id ? JSON.stringify({ sub: id, role: 'authenticated' }) : ''])
  let thuong = null
  for (const r of await q(`select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where ns.trang_thai = 'dang_lam' order by tk.id limit 60`)) {
    await claims(r.id)
    if ((await q(`select public.la_thanh_vien() tv, coalesce(public._truong_khoi_tro_len('Toán', $1), false) tk`, [KHOI])).every((x) => x.tv && !x.tk)) { thuong = r.id; break }
  }
  await claims(null)
  kiem('chưa đăng nhập: gỡ bị từ chối', /not a member/.test(await loi(() => q(`select fn_kho_cau_trung_go($1, $2)`, [X.de, X.ma_cau])) ?? ''))
  if (thuong) { await claims(thuong); kiem('không phải trưởng khối: gỡ bị từ chối', /Chỉ trưởng khối/.test(await loi(() => q(`select fn_kho_cau_trung_go($1, $2)`, [X.de, X.ma_cau])) ?? '')) }
  await claims(tk.id)
  const e1 = await loi(() => q(`select fn_de_thi_duyet_vao_kho($1, $2, $3, 'bai_tap')`, [X.de, X.ma_cau, X.dang]))
  kiem('trưởng khối duyệt bản trùng: bị chặn "đã có trong kho"', /đã có trong kho/.test(e1 ?? ''), e1 ?? 'không báo lỗi')
  const go = (await q(`select fn_kho_cau_trung_go($1, $2) v`, [X.de, X.ma_cau]))[0].v
  kiem('trưởng khối gỡ: trả dòng mới, trung = null; dòng giữ lại với go_at', go.trung === null && (await q(`select go_at, go_boi from kho_cau_trung where ma_cau = $1`, [X.ma_cau]))[0].go_at != null)
  const th2 = await thieu(X.de)
  kiem('sau gỡ: fn_de_thi_thieu về như trước', JSON.stringify(th2) === JSON.stringify(th0))
  kiem('gỡ lần hai: báo không còn đánh dấu', /không có đánh dấu trùng/.test(await loi(() => q(`select fn_kho_cau_trung_go($1, $2)`, [X.de, X.ma_cau])) ?? ''))

  // ── ca 2: X2 và X3 trùng nhau, CHƯA bản nào ở kho ⇒ cả hai duyệt được; duyệt X2 thì X3 tự thành "đã có trong kho" ──
  await claims(null)
  await q(`insert into kho_cau_trung (kho, mon, ma_cau, nhom, kieu) values ('dai', 'Toán', $1, $1, 'toan'), ('dai', 'Toán', $2, $1, 'toan')`, [X2.ma_cau, X3.ma_cau])
  const p2 = await dk(X2.de, X2.ma_cau), p3 = await dk(X3.de, X3.ma_cau), th3a = await thieu(X3.de)
  kiem('hai bản cùng chờ duyệt: da_co = false cả hai, so_ban = 2, không tính so_trung', p2.trung?.da_co === false && p3.trung?.da_co === false && p2.trung.so_ban === 2 && th3a.so_trung === 0)
  await claims(tk.id)
  const d2 = (await q(`select fn_de_thi_duyet_vao_kho($1, $2, $3, 'bai_tap') v`, [X2.de, X2.ma_cau, X2.dang]))[0].v
  kiem('duyệt một bản: vào kho bình thường, bản đó không mang da_co', d2.o_kho === 'bai_tap' && d2.trung?.da_co === false)
  const p3b = await dk(X3.de, X3.ma_cau), th3b = await thieu(X3.de)
  kiem('bản còn lại tự thành "đã có trong kho" (không trigger, suy lúc đọc)', p3b.trung?.da_co === true && p3b.trung.ma_trong_kho === X2.ma_cau && th3b.so_trung === 1 && p3b.trung.dang_trong_kho != null, JSON.stringify(p3b.trung))
  kiem('không có dòng gán / duyệt nào sinh ra cho bản còn lại', (await q(`select (select count(*) from dai_bdm_gan_cau where ma_cau = $1)::int g, (select da_duyet from dai_cau_hoi where ma_cau = $1) d`, [X3.ma_cau])).every((r) => r.g === 0 && r.d === false))
} catch (e) { rot++; console.error('LỖI:', e.message) }
await db.query('rollback'); await db.end()
console.log(`\n${dat} đạt · ${rot} rớt (đã ROLLBACK, DB không đổi)`)
process.exit(rot ? 1 : 0)
