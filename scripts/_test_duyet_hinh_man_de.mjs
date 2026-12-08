// Kiểm: câu HÌNH duyệt được ngay trên màn đề — Hình học → bài học · Hình luyện → mô hình (Thùy 08/12, mig 202612081808).
// Mọi thứ trong 1 transaction rồi ROLLBACK. Chạy từ gốc repo: node scripts/_test_duyet_hinh_man_de.mjs [--mig <tệp .sql>] [--khoi 8]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật).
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
const MIG = thamSo('--mig'), KHOI = thamSo('--khoi', '8')
const t0 = Date.now()
const KHONG_CHO = `not exists (select 1 from kho_nhan_xet n where n.doi_tuong = 'cau' and n.ma = h.ma_cau and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id))`
await q('begin')
try {
  if (MIG) { const t1 = Date.now(); await c.query(fs.readFileSync(MIG, 'utf8')); console.log(`(áp ${MIG.split(/[\\/]/).pop()} trong giao dịch: ${Date.now() - t1} ms)`) }

  // A: câu Hình tự luận của một đề khối này — chưa duyệt, đang ở bài "chưa phân dạng", chưa có bản luyện, chưa có bản chép trên lớp
  const [A] = await q(`select t.id de, h.ma_cau, h.noi_dung, h.loi_giai
      from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau tc on tc.phan_id = p.id join hinh_hoc_cau_hoi h on h.ma_cau = tc.ma_cau
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and h.xoa_at is null and h.loai_cau = 'tu_luan' and not h.da_duyet and h.bai_y is null
       and right(h.dang_chinh, 6) = '000000' and h.parent_ma_cau is null
       and not exists (select 1 from hinh_bai b where b.nguon_ma_cau = h.ma_cau)
       and not exists (select 1 from hinh_hoc_cau_lop l where l.nguon_ma_cau = h.ma_cau and l.xoa_at is null) and ${KHONG_CHO}
     order by t.created_at desc limit 1`, [KHOI])
  // B: câu Hình đã có bản luyện nhiều ý, chưa gán mô hình, chưa bị bỏ qua (đề bất kỳ của khối)
  const [B] = await q(`select t.id de, h.ma_cau, b.id bai, (select count(*)::int from hinh_y y where y.bai_id = b.id) so_y
      from hinh_bai b join hinh_hoc_cau_hoi h on h.ma_cau = b.nguon_ma_cau join tai_lieu_cau tc on tc.ma_cau = h.ma_cau
      join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu t on t.id = p.tai_lieu_id
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and h.xoa_at is null and b.bo_qua_at is null and b.mo_hinh_id is null and not b.da_duyet
       and h.loai_cau = 'tu_luan' and (select count(*) from hinh_y y where y.bai_id = b.id) > 1
       and not exists (select 1 from hinh_y y where y.bai_id = b.id and y.baitoan_id is not null)
     limit 1`, [KHOI])
  // C: câu Hình trắc nghiệm · D: câu Đại — cùng khối, đề bất kỳ
  const [C] = await q(`select t.id de, h.ma_cau from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau tc on tc.phan_id = p.id join hinh_hoc_cau_hoi h on h.ma_cau = tc.ma_cau
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and h.xoa_at is null and h.loai_cau = 'trac_nghiem' limit 1`, [KHOI])
  const [D] = A ? await q(`select tc.ma_cau from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join dai_cau_hoi h on h.ma_cau = tc.ma_cau where p.tai_lieu_id = $1 and h.xoa_at is null limit 1`, [A.de]) : []
  const [bh] = await q(`select ma_bai, ten_bai from hinh_hoc_bai where khoi = $1 and right(ma_bai, 6) <> '000000' order by ma_bai limit 1`, [KHOI])
  const [bhCho] = await q(`select ma_bai from hinh_hoc_bai where khoi = $1 and right(ma_bai, 6) = '000000' limit 1`, [KHOI])
  const [mh] = await q(`select id, ma, ten from hinh_mo_hinh where phan = 'luyen' and neo_baitoan_id is null and la_mo_hinh and khoi = $1 order by ma limit 1`, [KHOI])
  const [nhanh] = await q(`select id from hinh_mo_hinh where phan = 'luyen' and neo_baitoan_id is not null limit 1`)
  const [tk] = await q(`select tk.id, k.nhan_su_id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!A || !bh || !mh || !tk) throw new Error('thiếu dữ liệu thử: ' + JSON.stringify({ A: !!A, bh, mh, tk: !!tk }))
  console.log(`khối ${KHOI} · đề ${A.de} · câu A ${A.ma_cau} · câu B ${B?.ma_cau ?? '—'} (${B?.so_y ?? 0} ý) · câu TN ${C?.ma_cau ?? '—'} · bài học ${bh.ma_bai} · mô hình ${mh.ma}`)
  const claims = (id) => q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: id, role: 'authenticated' })])
  await claims(tk.id)
  const doc = async (de, ma) => (await q(`select * from fn_de_thi_duyet_hinh($1, $2)`, [de, ma]))[0]
  const ghi = (de, ma, loai, dichId, dich, vai = null) => loi(() => q(`select public.fn_de_thi_duyet_hinh_vao_kho($1, $2, $3, $4, $5, $6)`, [de, ma, loai, dichId, dich, vai]))

  // ── đọc ──
  const t1 = Date.now(); const ds = await q(`select * from fn_de_thi_duyet_hinh($1)`, [A.de]); const ms = Date.now() - t1
  const a0 = ds.find((x) => x.ma_cau === A.ma_cau)
  kiem(`đọc cả đề: ${ds.length} câu Hình · ${ms} ms`, ds.length > 0 && ms < 2000, `${ms} ms`)
  kiem('câu A: chưa ở kho nào, đang ở bài chờ, chưa có bản luyện, người xem được duyệt', !!a0 && a0.hoc_kho === null && a0.bai_cho === true && a0.luyen === null && a0.duoc_duyet === true, JSON.stringify(a0))
  if (D) kiem('câu Đại số không nằm trong danh sách câu Hình', !ds.some((x) => x.ma_cau === D.ma_cau))

  // ── các ca từ chối (chưa ghi gì) ──
  kiem('chưa chọn Hình học / Hình luyện ⇒ chặn', /Chọn Hình học hay Hình luyện/.test(await ghi(A.de, A.ma_cau, null, bh.ma_bai, 'bai_tap') ?? ''))
  kiem('Hình học + bài "chưa phân dạng" ⇒ chặn', /không phải bài học/.test(await ghi(A.de, A.ma_cau, 'hoc', bhCho?.ma_bai ?? 'HH08000000', 'bai_tap') ?? ''))
  kiem('Hình học + mã bài không có ⇒ chặn', /Không có bài học/.test(await ghi(A.de, A.ma_cau, 'hoc', 'HH99999', 'bai_tap') ?? ''))
  kiem('Hình học + Trên lớp thiếu vai ⇒ chặn', /Chọn vai/.test(await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'lop') ?? ''))
  kiem('Hình luyện + Trên lớp ⇒ chặn', /chưa có Kho trên lớp/.test(await ghi(A.de, A.ma_cau, 'luyen', mh.id, 'lop', 'giang') ?? ''))
  kiem('Hình luyện + mã mô hình sai ⇒ chặn', /Mô hình không hợp lệ/.test(await ghi(A.de, A.ma_cau, 'luyen', 'khong-phai-uuid', 'bai_tap') ?? ''))
  if (nhanh) kiem('Hình luyện + nhánh (không phải mô hình gốc) ⇒ chặn', /mô hình LUYỆN/.test(await ghi(A.de, A.ma_cau, 'luyen', nhanh.id, 'bai_tap') ?? ''))
  if (C) kiem('câu Hình trắc nghiệm + Hình luyện ⇒ chặn', /chỉ nhận bài tự luận/.test(await ghi(C.de, C.ma_cau, 'luyen', mh.id, 'bai_tap') ?? ''))
  if (D) kiem('câu Đại số ⇒ chặn', /không phải câu Hình/.test(await ghi(A.de, D.ma_cau, 'hoc', bh.ma_bai, 'bai_tap') ?? ''))
  kiem('câu ngoài đề ⇒ chặn', /không nằm trong đề/.test(await ghi(A.de, 'HHC000000', 'hoc', bh.ma_bai, 'bai_tap') ?? ''))

  // ── HÌNH HỌC ──
  const e1 = await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'bai_tap')
  const [h1] = await q(`select dang_chinh, da_duyet, duyet_nguon, duyet_boi, noi_dung = $2 as dung_de from hinh_hoc_cau_hoi where ma_cau = $1`, [A.ma_cau, A.noi_dung])
  kiem('Hình học → Kho bài tập: câu về bài học đã chọn, đã duyệt, người ký = người bấm, đề không đổi',
    !e1 && h1.dang_chinh === bh.ma_bai && h1.da_duyet && h1.duyet_nguon === 'nguoi' && h1.duyet_boi === tk.nhan_su_id && h1.dung_de, e1 ?? JSON.stringify(h1))
  let a = await doc(A.de, A.ma_cau)
  kiem('màn đề: "đã vào Kho bài tập", tên bài học đúng, hết là bài chờ', a.hoc_kho === 'bai_tap' && a.bai_hoc === bh.ma_bai && a.bai_hoc_ten === bh.ten_bai && a.bai_cho === false && !!a.duyet_boi_ten, JSON.stringify(a))
  const e2 = await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'test'); a = await doc(A.de, A.ma_cau)
  kiem('Hình học → Kho Test', !e2 && a.hoc_kho === 'test', e2 ?? JSON.stringify(a))
  const e3 = await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'bai_tap'); a = await doc(A.de, A.ma_cau)
  kiem('chọn lại Kho bài tập ⇒ bỏ dấu Kho Test', !e3 && a.hoc_kho === 'bai_tap', e3 ?? JSON.stringify(a))
  const e4 = await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'lop', 'giang'); await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'lop', 'giang')
  const lop = await q(`select l.ma_cau, l.vai, l.da_duyet, l.dang_bai_id, l.noi_dung = h.noi_dung as dung_de, l.loi_giai is not distinct from h.loi_giai as dung_giai
      from hinh_hoc_cau_lop l join hinh_hoc_cau_hoi h on h.ma_cau = l.nguon_ma_cau where l.nguon_ma_cau = $1 and l.xoa_at is null`, [A.ma_cau])
  a = await doc(A.de, A.ma_cau)
  kiem('Hình học → Kho trên lớp (bấm hai lần): đúng MỘT bản chép HHL…, vai giảng, đã duyệt, đề + lời giải y câu gốc',
    !e4 && lop.length === 1 && /^HHL/.test(lop[0].ma_cau) && lop[0].vai === 'giang' && lop[0].da_duyet && lop[0].dang_bai_id === bh.ma_bai && lop[0].dung_de && lop[0].dung_giai && a.lop_ma.length === 1, e4 ?? JSON.stringify(lop))

  // ── HÌNH LUYỆN: câu chưa có bản luyện ⇒ chép ──
  const e5 = await ghi(A.de, A.ma_cau, 'luyen', mh.id, 'bai_tap')
  const bai = await q(`select b.id, b.ma_bai, b.mo_hinh_id, b.da_duyet, b.duyet_boi, b.trang_thai, b.can_tach_tay, b.khoi, b.de_bai = btrim($2) as dung_de,
        (select jsonb_agg(jsonb_build_object('tt', y.thu_tu, 'duyet', y.da_duyet, 'de', y.noi_dung = btrim($2), 'giai', y.loi_giai is not distinct from $3)) from hinh_y y where y.bai_id = b.id) y
      from hinh_bai b where b.nguon_ma_cau = $1`, [A.ma_cau, A.noi_dung, A.loi_giai])
  kiem('Hình luyện → Kho bài tập: MỘT bài luyện mới (HLB…) nhớ câu nguồn, đúng mô hình, đã duyệt, một ý chứa trọn đề + lời giải',
    !e5 && bai.length === 1 && /^HLB/.test(bai[0].ma_bai) && bai[0].mo_hinh_id === mh.id && bai[0].da_duyet && bai[0].duyet_boi === tk.nhan_su_id && bai[0].khoi === KHOI
      && bai[0].dung_de && bai[0].y?.length === 1 && bai[0].y[0].duyet && bai[0].y[0].de && bai[0].y[0].giai, e5 ?? JSON.stringify(bai))
  const coMoc = /(^|\s)\*{0,2}a\)\*{0,2}\s/.test(A.noi_dung) && /(^|\s)\*{0,2}b\)\*{0,2}\s/.test(A.noi_dung)
  kiem(`cờ "cần tách ý" đúng với đề (${coMoc ? 'đề có mốc a) b)' : 'đề một ý'})`, bai[0]?.can_tach_tay === coMoc, String(bai[0]?.can_tach_tay))
  a = await doc(A.de, A.ma_cau)
  kiem('màn đề: bản luyện "đã vào Kho bài tập" kèm mã + tên mô hình; phần Hình học không đổi',
    a.luyen?.o_kho === 'bai_tap' && a.luyen.mo_hinh_id === mh.id && a.luyen.mo_hinh_ten === mh.ten && a.luyen.ma_bai === bai[0]?.ma_bai && a.hoc_kho === 'bai_tap', JSON.stringify(a.luyen))
  const e6 = await ghi(A.de, A.ma_cau, 'luyen', mh.id, 'test'); a = await doc(A.de, A.ma_cau)
  const [{ n }] = await q(`select count(*)::int n from hinh_bai where nguon_ma_cau = $1`, [A.ma_cau])
  kiem('Hình luyện → Kho Test, không đẻ bài luyện thứ hai', !e6 && a.luyen?.o_kho === 'test' && n === 1, e6 ?? JSON.stringify(a.luyen))
  await q(`update hinh_bai set bo_qua_at = now(), bo_qua_ly_do = 'thử' where nguon_ma_cau = $1`, [A.ma_cau])
  kiem('bài luyện đang "bỏ qua" ⇒ chặn, kèm lý do', /bỏ qua/.test(await ghi(A.de, A.ma_cau, 'luyen', mh.id, 'bai_tap') ?? ''))

  // ── HÌNH LUYỆN: câu ĐÃ có bản luyện nhiều ý ⇒ dùng lại, không chép ──
  if (B) {
    const e7 = await ghi(B.de, B.ma_cau, 'luyen', mh.id, 'bai_tap')
    const [b2] = await q(`select b.id, b.mo_hinh_id, b.da_duyet, (select count(*)::int from hinh_y y where y.bai_id = b.id) so_y, (select bool_and(y.da_duyet) from hinh_y y where y.bai_id = b.id) y_duyet,
        (select count(*)::int from hinh_bai x where x.nguon_ma_cau = $1) n from hinh_bai b where b.nguon_ma_cau = $1`, [B.ma_cau])
    kiem(`câu đã có bản luyện ${B.so_y} ý: dùng lại bài đó (không chép), gán mô hình, duyệt mọi ý`,
      !e7 && b2.id === B.bai && b2.n === 1 && b2.so_y === B.so_y && b2.mo_hinh_id === mh.id && b2.da_duyet && b2.y_duyet, e7 ?? JSON.stringify(b2))
  } else console.log('  (khối này không có câu đã có bản luyện nhiều ý chưa gán mô hình — bỏ qua mục đó)')

  // ── người không phải trưởng khối ──
  const khac = await q(`select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where ns.trang_thai = 'dang_lam'
     and not exists (select 1 from _khoi_quan_ly() k where k.nhan_su_id = ns.id) limit 12`)
  let thu = false
  for (const k of khac) {
    await claims(k.id)
    const [{ d }] = await q(`select public._truong_khoi_tro_len('Toán', $1) d`, [KHOI])
    if (d) continue
    const [x] = await q(`select duoc_duyet from fn_de_thi_duyet_hinh($1, $2)`, [A.de, A.ma_cau])
    kiem('người không phải trưởng khối: xem được (duoc_duyet = false), bấm Duyệt bị chặn', x?.duoc_duyet === false && /Chỉ trưởng khối/.test(await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'bai_tap') ?? ''))
    thu = true; break
  }
  if (!thu) console.log('  (không tìm được tài khoản nhân sự không phải trưởng khối để thử — bỏ qua mục đó)')
  await q(`select set_config('request.jwt.claims', '', true)`)
  kiem('chưa đăng nhập ⇒ chặn', /not a member|nhân sự/.test(await ghi(A.de, A.ma_cau, 'hoc', bh.ma_bai, 'bai_tap') ?? ''))
} catch (e) { sai++; console.log('LỖI', e.message) }
await q('rollback'); await c.end()
console.log(`\n${ok} đạt · ${sai} sai (đã ROLLBACK · ${Date.now() - t0} ms)`)
