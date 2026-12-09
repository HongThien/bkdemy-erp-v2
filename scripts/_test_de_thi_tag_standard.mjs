// Kiểm: dấu ⭐ Standard trên ĐỀ ở Kho đề thi (Thùy 09/12, mig 202612091536 + 202612091543, spec-kho-cau-hoi §19).
// Mọi thứ trong 1 transaction rồi ROLLBACK. Chạy từ gốc repo: node scripts/_test_de_thi_tag_standard.mjs [--mig <tệp .sql>] [--khoi 9]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật) — khi đó so CŨ–MỚI từng dòng trước khi thử dấu.
//          Bản thử bỏ khoá ngoại tới tai_lieu (khoá ngoại giữ khoá bảng tai_lieu tới hết giao dịch — CLAUDE §2.0 K26).
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query("set statement_timeout = '30s'; set lock_timeout = '3s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, dk ? '' : them) }
async function loi(fn) { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
const thamSo = (k, d = null) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : d }
const MIG = thamSo('--mig'), KHOI = thamSo('--khoi', '9')
const MOI = ['sao', 'ghim', 'so_cho_de_xuat']
const boMoi = (r) => { const o = { ...r }; for (const k of MOI) delete o[k]; return o }
const CA = [['Toán', null, 'cho_duyet', null], ['Toán', KHOI, 'cho_duyet', null], ['Toán', KHOI, 'san_sang', null], ['Toán', null, 'de_cuong', null], ['Toán', '12', 'da_giao', null], ['Toán', null, 'cho_duyet', 'giữa']]
const goiDs = (m, k, tab, tim, truoc = null, them = '') => q(`select * from fn_de_thi_ds($1, $2, $3, $4, 25, $5, null, null${them})`, [m, k, tab, tim, truoc])
const t0 = Date.now()
await q('begin')
try {
  // ── so CŨ–MỚI (chỉ khi áp migration trong giao dịch) ──
  if (MIG) {
    const cu = [], cuDem = []
    let t1 = Date.now()
    for (const a of CA) { const r = await goiDs(...a); cu.push(r); if (r.length === 25) cu.push(await goiDs(...a, r[24].created_at)); else cu.push([]) }
    const msCu = Date.now() - t1
    for (const k of [null, KHOI]) cuDem.push((await q(`select fn_de_thi_dem('Toán', $1, null, null) v`, [k]))[0].v)
    const deMau = cu[2].slice(0, 12).map((r) => r.id)
    const cuThieu = await q(`select d, fn_de_thi_thieu(d) v from unnest($1::uuid[]) d`, [deMau])
    t1 = Date.now()
    await c.query(fs.readFileSync(MIG, 'utf8').replace(/ references public\.tai_lieu\(id\) on delete cascade/, ''))
    console.log(`(áp ${MIG.split(/[\\/]/).pop()} trong giao dịch, bỏ khoá ngoại: ${Date.now() - t1} ms)`)
    t1 = Date.now()
    const moi = []
    for (const a of CA) { const r = await goiDs(...a); moi.push(r); if (r.length === 25) moi.push(await goiDs(...a, r[24].created_at)); else moi.push([]) }
    const msMoi = Date.now() - t1
    let lech = 0, dong = 0
    cu.forEach((r, i) => { dong += r.length; if (JSON.stringify(r) !== JSON.stringify(moi[i].map(boMoi))) lech++ })
    kiem(`fn_de_thi_ds cũ–mới (chưa có dấu nào): ${cu.length} lượt · ${dong} dòng · lệch ${lech} lượt · ${msCu} → ${msMoi} ms`, lech === 0 && dong > 0)
    kiem('mọi dòng mới: sao = false, ghim = false, so_cho_de_xuat là số', moi.flat().every((r) => r.sao === false && r.ghim === false && Number.isInteger(r.so_cho_de_xuat)))
    const moiDem = []; for (const k of [null, KHOI]) moiDem.push((await q(`select fn_de_thi_dem('Toán', $1, null, null) v`, [k]))[0].v)
    kiem('fn_de_thi_dem cũ–mới khớp 4 số; khoá sao = 0', cuDem.every((d, i) => ['cho_duyet', 'san_sang', 'da_giao', 'de_cuong'].every((k) => d[k] === moiDem[i][k] && moiDem[i].sao[k] === 0)), JSON.stringify([cuDem, moiDem]))
    const moiThieu = await q(`select d, fn_de_thi_thieu(d) v from unnest($1::uuid[]) d`, [deMau])
    kiem(`fn_de_thi_thieu cũ–mới khớp mọi khoá cũ (${deMau.length} đề)`, cuThieu.every((r, i) => { const m = { ...moiThieu[i].v }; delete m.so_cho_de_xuat; return JSON.stringify(r.v) === JSON.stringify(m) }))
  }

  // ── dữ liệu thử ──
  const ds0 = await goiDs('Toán', KHOI, 'cho_duyet', null)
  if (ds0.length < 5) throw new Error('khối này có dưới 5 đề chờ duyệt — đổi --khoi')
  const A = ds0[3], B = ds0[ds0.length - 1]     // A: đề giữa trang · B: đề cuối trang
  const [tk] = await q(`select tk.id, k.nhan_su_id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!tk) throw new Error('không thấy trưởng khối Toán ' + KHOI)
  const claims = (id) => q(`select set_config('request.jwt.claims', $1, true)`, [id ? JSON.stringify({ sub: id, role: 'authenticated' }) : ''])
  const gan = (de, bat, tag = 'standard') => q(`select public.fn_tai_lieu_tag_gan($1, $2, $3) v`, [de, tag, bat])
  const doc = async (de) => (await q(`select public.fn_tai_lieu_tag($1) v`, [de]))[0].v
  // người KHÔNG phải trưởng khối Toán khối này
  let thuong = null
  for (const r of await q(`select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where ns.trang_thai = 'dang_lam' order by tk.id limit 60`)) {
    await claims(r.id)
    if ((await q(`select public.la_thanh_vien() tv, coalesce(public._truong_khoi_tro_len('Toán', $1), false) tk`, [KHOI])).every((x) => x.tv && !x.tk)) { thuong = r.id; break }
  }
  const [khac] = await q(`select id from tai_lieu where loai <> 'de_thi' limit 1`)

  // ── từ chối ──
  await claims(null)
  kiem('chưa đăng nhập: gắn bị từ chối', /Chỉ nhân sự/.test(await loi(() => gan(A.id, true)) ?? ''))
  kiem('chưa đăng nhập: đọc trả rỗng', (await doc(A.id)) == null)
  if (thuong) {
    await claims(thuong)
    kiem('nhân sự không phải trưởng khối: gắn bị từ chối', /Chỉ trưởng khối/.test(await loi(() => gan(A.id, true)) ?? ''))
    const d = await doc(A.id); kiem('nhân sự thường: đọc được, duoc_gan = false', d && d.standard === false && d.duoc_gan === false, JSON.stringify(d))
  } else console.log('  (bỏ qua ca "nhân sự thường": không tìm được tài khoản phù hợp trong 60 tài khoản đầu)')
  await claims(tk.id)
  kiem('tag lạ bị từ chối', /chỉ có standard/.test(await loi(() => gan(A.id, true, 'vip')) ?? ''))
  kiem('thiếu lệnh gắn / gỡ bị từ chối', /Thiếu lệnh/.test(await loi(() => gan(A.id, null)) ?? ''))
  kiem('tài liệu không phải đề thi bị từ chối', /Không thấy đề/.test(await loi(() => gan(khac.id, true)) ?? ''))

  // ── gắn ──
  const d0 = await doc(A.id); kiem('trưởng khối: đọc — chưa có dấu, được gắn', d0.standard === false && d0.duoc_gan === true && d0.at === null, JSON.stringify(d0))
  const g1 = (await gan(A.id, true))[0].v; kiem('gắn ⭐: trả standard = true + tên người gắn + giờ', g1.standard === true && !!g1.boi_ten && !!g1.at, JSON.stringify(g1))
  const g1b = (await gan(A.id, true))[0].v; kiem('gắn lần hai: không lỗi, giữ giờ gắn cũ', g1b.standard === true && g1b.at === g1.at)
  await gan(B.id, true)
  let t1 = Date.now(); const ds1 = await goiDs('Toán', KHOI, 'cho_duyet', null); const ms1 = Date.now() - t1
  kiem(`danh sách: 2 đề ⭐ ghim đầu, đúng thứ tự mới → cũ, rồi 25 dòng thường · ${ms1} ms`, ds1.length === 27 && ds1[0].id === A.id && ds1[1].id === B.id && ds1[0].ghim && ds1[0].sao && ds1[1].ghim && ds1.slice(2).every((r) => !r.ghim && !r.sao), `${ds1.length} dòng`)
  kiem('dòng thường không lặp đề ghim; nối tiếp đúng danh sách cũ', JSON.stringify(ds1.slice(2).map((r) => r.id)) === JSON.stringify([...ds0.filter((r) => r.id !== A.id && r.id !== B.id), ...(await goiDs('Toán', KHOI, 'cho_duyet', null, ds0[ds0.length - 1].created_at))].slice(0, 25).map((r) => r.id)))
  const ds2 = await goiDs('Toán', KHOI, 'cho_duyet', null, ds1[ds1.length - 1].created_at)
  kiem('trang hai: không có dòng ghim, không lặp đề ⭐', ds2.every((r) => !r.ghim && r.id !== A.id && r.id !== B.id))
  const dsS = await goiDs('Toán', KHOI, 'cho_duyet', null, null, ', true')
  kiem('lọc "chỉ đề ⭐": đúng 2 đề, sao = true, không ghim', dsS.length === 2 && dsS.every((r) => r.sao && !r.ghim) && dsS[0].id === A.id)
  kiem('lọc ⭐ ở tab khác (Sẵn sàng): 0 đề', (await goiDs('Toán', KHOI, 'san_sang', null, null, ', true')).length === 0)
  const dem = (await q(`select fn_de_thi_dem('Toán', $1, null, null) v`, [KHOI]))[0].v
  const demS = (await q(`select fn_de_thi_dem('Toán', $1, null, null, true) v`, [KHOI]))[0].v
  kiem('đếm: sao.cho_duyet = 2; lọc ⭐ thì cho_duyet = 2, san_sang = 0', dem.sao.cho_duyet === 2 && dem.sao.san_sang === 0 && demS.cho_duyet === 2 && demS.san_sang === 0 && dem.cho_duyet >= ds0.length, JSON.stringify([dem, demS]))

  // ── so_cho_de_xuat: đếm độc lập trên một đề ──
  const [doiChieu] = await q(`
    select count(*)::int n from fn_de_thi_cau($1) c cross join lateral _de_thi_dang_moi(c.kho, c.ma_cau) m
     where not c.xoa and m.he = 'moi' and m.id is null
       and not exists (select 1 from dai_bdm_de_xuat x where c.kho = 'dai' and c.loai_cau is distinct from 'dung_sai' and x.ma_cau = c.ma_cau)
       and not exists (select 1 from hgt_bdm_de_xuat x where c.kho = 'hgt' and c.loai_cau is distinct from 'dung_sai' and x.ma_cau = c.ma_cau)
       and not exists (select 1 from bdm_ds_de_xuat x where c.loai_cau = 'dung_sai' and x.kho = c.kho and x.ma_cau = c.ma_cau)
       and not exists (select 1 from dai_bdm_cau_thieu_dang x where c.kho = 'dai' and c.loai_cau is distinct from 'dung_sai' and x.ma_cau = c.ma_cau)
       and not exists (select 1 from hgt_bdm_cau_thieu_dang x where c.kho = 'hgt' and c.loai_cau is distinct from 'dung_sai' and x.ma_cau = c.ma_cau)`, [A.id])
  kiem(`so_cho_de_xuat của đề A = ${ds1[0].so_cho_de_xuat} khớp đếm độc lập (${doiChieu.n}); không vượt so_chua_dang (${ds1[0].so_chua_dang})`, ds1[0].so_cho_de_xuat === doiChieu.n && doiChieu.n <= ds1[0].so_chua_dang)

  // ── gỡ ──
  const g2 = (await gan(A.id, false))[0].v; kiem('gỡ ⭐: standard = false, không còn dòng', g2.standard === false && g2.at === null && (await q(`select 1 from tai_lieu_tag where tai_lieu_id = $1`, [A.id])).length === 0)
  const ds3 = await goiDs('Toán', KHOI, 'cho_duyet', null)
  kiem('sau gỡ: chỉ còn đề B ghim, đề A về đúng chỗ cũ', ds3[0].id === B.id && ds3[0].ghim && ds3.filter((r) => r.ghim).length === 1 && ds3.findIndex((r) => r.id === A.id) === 4)
} catch (e) { sai++; console.log('  ✘ LỖI:', e.message) }
await q('rollback'); await c.end()
console.log(`\n${ok} đạt · ${sai} hỏng · ${Date.now() - t0} ms (đã ROLLBACK, DB không đổi)`)
process.exit(sai ? 1 : 0)
