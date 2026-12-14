// Kiểm: đề ⭐ Standard đã duyệt lên ô Ôn thi của app học sinh + câu tự luận chỉ hiện đề (Thùy 14/12, mig 202612142058).
// Mọi thứ trong 1 transaction rồi ROLLBACK. Chạy từ gốc repo: node scripts/_test_on_thi_de_sao.mjs [--mig <tệp .sql>]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật) — khi đó so CŨ–MỚI danh sách đề của từng khối.
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query("set statement_timeout = '60s'; set lock_timeout = '3s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, dk ? '' : them) }
async function loi(fn) { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
const thamSo = (k, d = null) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : d }
const MIG = thamSo('--mig')
const claims = (id) => q(`select set_config('request.jwt.claims', $1, true)`, [id ? JSON.stringify({ sub: id, role: 'authenticated' }) : ''])
const KHOI_LOP = ['4', '4T', '5', '5T', '6', '7', '8', '8T', '9', '10', '11', '12']
const khoiDe = (k) => (['4T', '5T', '8T'].includes(k) ? k[0] : k)

await q('begin')
try {
  // một tài khoản học sinh đang học Toán cho mỗi khối lớp (lớp mới nhất của em phải đúng khối đó)
  const hs = {}
  for (const k of KHOI_LOP) {
    const [r] = await q(`select tk.id tk, tk.hoc_sinh_id hs from tai_khoan tk
       where tk.hoc_sinh_id is not null
         and (select l.khoi from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
               where hl.hoc_sinh_id = tk.hoc_sinh_id and hl.trang_thai = 'dang_hoc' and l.mon = 'Toán'
               order by hl.ngay_vao desc nulls last limit 1) = $1 limit 1`, [k])
    if (r) hs[k] = r
  }
  console.log('khối có tài khoản học sinh để thử:', Object.keys(hs).join(' · '))
  const ds = async (k) => { await claims(hs[k].tk); const [r] = await q(`select public.fn_hs_on_thi_ds('Toán') v`); return r.v }

  const cu = {}
  let t1 = Date.now()
  for (const k of Object.keys(hs)) cu[k] = await ds(k)
  const msCu = Date.now() - t1
  // bài thi thử có tự luận đã nộp (để so điểm cũ–mới)
  const [btt] = await q(`select bt.id, tk.id tk from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.trang_thai = 'da_nop'
      join tai_khoan tk on tk.hoc_sinh_id = bl.hoc_sinh_id
     where bt.loai = 'thi_thu' and exists (select 1 from bai_test_cau bc where bc.bai_test_id = bt.id and bc.loai_cau = 'tu_luan')
       and exists (select 1 from bai_test_cau bc where bc.bai_test_id = bt.id and bc.loai_cau <> 'tu_luan') limit 1`)
  let diemCu = null
  if (btt) { await claims(btt.tk); diemCu = (await q(`select public.fn_hs_thi_thu_diem($1) v`, [btt.id]))[0].v }

  if (MIG) {
    await claims(null)
    t1 = Date.now()
    await c.query(fs.readFileSync(MIG, 'utf8'))
    console.log(`(áp ${MIG.split(/[\\/]/).pop()} trong giao dịch: ${Date.now() - t1} ms)`)
  }

  // ── 1. Danh sách đề: cũ ⊆ mới; phần thêm = đúng đề ⭐ đã duyệt của khối ──
  const moi = {}
  t1 = Date.now()
  for (const k of Object.keys(hs)) moi[k] = await ds(k)
  const msMoi = Date.now() - t1
  console.log(`fn_hs_on_thi_ds ${Object.keys(hs).length} khối: ${msCu} → ${msMoi} ms`)
  await claims(null)
  for (const k of Object.keys(hs)) {
    const idCu = new Set(cu[k].map((d) => d.id)), idMoi = new Set(moi[k].map((d) => d.id))
    const [dung] = await q(`select coalesce(array_agg(t.id::text), '{}') ids from tai_lieu t
       where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and (
         (t.duyet_at is not null and public._de_thi_ky(t.cau_hinh, t.ten) = any (public._hs_on_thi_ky_mo()))
         or (t.hs_mo_at is not null and coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong')
         or (t.duyet_at is not null and exists (select 1 from tai_lieu_tag g where g.tai_lieu_id = t.id and g.tag = 'standard')))`, [khoiDe(k)])
    const mat = [...idCu].filter((x) => !idMoi.has(x)).length
    const khop = dung.ids.length === idMoi.size && dung.ids.every((x) => idMoi.has(x))
    const dc = moi[k].filter((d) => d.tab === 'de_cuong').length
    kiem(`khối ${k}: ${idCu.size} → ${idMoi.size} đề (${dc} đề cương · ${idMoi.size - dc} đề thi), không mất đề cũ, khớp luật 3 nhánh`, mat === 0 && (MIG ? khop : true), `mất ${mat}, luật ${dung.ids.length}`)
  }
  if (!MIG) console.log('  (không có --mig: chỉ đọc hiện trạng, bỏ phần thử hàm mới nếu DB chưa có)')

  // ── 2. Quyền gọi ──
  const [qy] = await q(`select has_function_privilege('authenticated', 'public.fn_hs_on_thi_luyen_sinh(uuid, boolean)', 'execute') luyen,
      has_function_privilege('anon', 'public.fn_hs_on_thi_luyen_sinh(uuid, boolean)', 'execute') luyen_anon,
      has_function_privilege('authenticated', 'public._hs_on_thi_thay(uuid, timestamptz, timestamptz, jsonb, text)', 'execute') thay,
      has_function_privilege('authenticated', 'public.fn_hs_on_thi_ds(text)', 'execute') ds,
      has_function_privilege('authenticated', 'public.fn_hs_thi_thu_bat_dau(uuid)', 'execute') thi,
      has_function_privilege('authenticated', 'public.fn_hs_thi_thu_diem(uuid)', 'execute') diem,
      (select count(*) from pg_proc where proname = 'fn_hs_on_thi_luyen_sinh') so_ban`)
  kiem('quyền: học sinh gọi được ds · luyện · thi · điểm; khách không gọi được luyện; hàm nội bộ _hs_on_thi_thay đóng; luyện chỉ một bản',
    qy.luyen && !qy.luyen_anon && !qy.thay && qy.ds && qy.thi && qy.diem && Number(qy.so_ban) === 1, JSON.stringify(qy))

  // ── 3. Luyện tập đề cương có tự luận: gọi kiểu cũ (1 tham số) = như trước; kiểu mới = thêm câu tự luận, đúng thứ tự đề ──
  const kLuyen = Object.keys(hs).find((k) => moi[k].some((d) => d.tab === 'de_cuong'))
  if (kLuyen) {
    let chon = null
    for (const d of moi[kLuyen].filter((x) => x.tab === 'de_cuong')) {
      const [x] = await q(`select count(*) filter (where loai_cau = 'tu_luan') tl, count(*) filter (where loai_cau <> 'tu_luan') may from public.fn_de_thi_cau($1) where not xoa`, [d.id])
      if (+x.tl > 0 && +x.may > 0) { chon = { ...d, ...x }; break }
    }
    if (chon) {
      await claims(hs[kLuyen].tk)
      const [a] = await q(`select public.fn_hs_on_thi_luyen_sinh(p_de => $1) v`, [chon.id])
      const [b] = await q(`select public.fn_hs_on_thi_luyen_sinh(p_de => $1, p_tu_luan => true) v`, [chon.id])
      await claims(null)
      const cauB = await q(`select thu_tu, loai_cau, ma_cau from bai_test_cau where bai_test_id = $1 order by thu_tu`, [b.v.bai_test_id])
      const thuTuDe = (await q(`select ma_cau from public.fn_de_thi_cau($1) where not xoa order by stt`, [chon.id])).map((r) => r.ma_cau)
      const dungThuTu = cauB.every((r, i) => i === 0 || thuTuDe.indexOf(r.ma_cau) > thuTuDe.indexOf(cauB[i - 1].ma_cau))
      kiem(`luyện khối ${kLuyen} "${chon.ten.slice(0, 40)}…": kiểu cũ ${a.v.so_cau} câu (bỏ ${a.v.so_bo_qua}) · kiểu mới ${b.v.so_cau} câu, ${b.v.so_tu_luan} tự luận chỉ xem, đúng thứ tự đề`,
        a.v.so_cau < b.v.so_cau && b.v.so_tu_luan > 0 && b.v.so_cau === cauB.length && dungThuTu && a.v.so_tu_luan === 0, JSON.stringify([a.v, b.v]))
      const [mas] = await q(`select count(*) n from bai_lam_cau lc join bai_test_cau bc on bc.id = lc.bai_test_cau_id where bc.bai_test_id = $1`, [b.v.bai_test_id])
      kiem('lượt luyện vừa sinh chưa có dòng chấm nào (câu tự luận không đẻ dòng)', Number(mas.n) === 0)
    } else console.log('  (không tìm được đề cương vừa có tự luận vừa có câu máy chấm để thử luyện)')
  }

  // ── 4. Thi thử: đề khối 4 có câu đã xoá vào rác vào thi được; đề cuối kì I ⭐ đã duyệt vào thi được ──
  for (const k of ['4', '6', '9'].filter((x) => hs[x])) {
    const de = moi[k].find((d) => d.tab === 'de_thi' && !d.bai_thi_id)
    if (!de) { console.log(`  (khối ${k}: không có đề thi chưa làm để thử)`); continue }
    await claims(hs[k].tk)
    let r = null
    const e = await loi(async () => { r = (await q(`select public.fn_hs_thi_thu_bat_dau($1) v`, [de.id]))[0].v })
    await claims(null)
    kiem(`thi thử khối ${k} "${de.ten.slice(0, 40)}…" (${de.ky}): mở được, ${r?.so_cau} câu, ${r?.so_tu_luan} tự luận`, !e && r?.bai_test_id && r.so_cau > 0, e ?? '')
  }
  const hsKhac = hs['7'] ?? hs['9']
  if (hs['6'] && hsKhac) {
    const de = moi['6'].find((d) => d.tab === 'de_thi')
    await claims(hsKhac.tk)
    const e = await loi(() => q(`select public.fn_hs_thi_thu_bat_dau($1)`, [de.id]))
    await claims(null)
    kiem('em khối khác không vào thi được đề khối 6', !!e && /không thuộc khối/.test(e), e ?? 'không lỗi')
  }

  // ── 5. Điểm thi thử của bài có tự luận đã nộp: hết "đang chấm", điểm chỉ tính câu máy chấm ──
  if (btt) {
    await claims(btt.tk)
    const [d] = await q(`select public.fn_hs_thi_thu_diem($1) v`, [btt.id])
    await claims(null)
    console.log('    điểm cũ:', JSON.stringify(diemCu), '\n    điểm mới:', JSON.stringify(d.v))
    kiem('điểm thi thử: cũ đang_cham = true, mới = false; điểm = phần máy chấm; có so_tu_luan',
      (!MIG || diemCu.dang_cham === true) && d.v.dang_cham === false && Number(d.v.diem) === Number(diemCu.tn_diem) && Number(d.v.toi_da) === Number(diemCu.tn_toi_da) && d.v.so_tu_luan > 0)
  }
} catch (e) { sai++; console.error('LỖI:', e.message) } finally { await q('rollback').catch(() => {}); await c.end() }
console.log(`\n${ok} đạt · ${sai} hỏng · ${Date.now() - 0 > 0 ? 'đã ROLLBACK' : ''}`)
process.exit(sai ? 1 : 0)
