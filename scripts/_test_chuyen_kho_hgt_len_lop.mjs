// Kiểm: câu HÌNH GIẢI TÍCH ⇄ chuyển được sang Kho trên lớp như Đại số (Thùy 08/12, mig 202612081754) — 1 transaction rồi ROLLBACK.
// Chạy từ gốc repo: node scripts/_test_chuyen_kho_hgt_len_lop.mjs [--mig <tệp .sql>]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật) và so hàm rào cũ–mới.
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query("set statement_timeout = '30s'; set lock_timeout = '3s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, them) }
async function loi(fn) { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
const iMig = process.argv.indexOf('--mig'), MIG = iMig >= 0 ? process.argv[iMig + 1] : null
const KHOI = '10'
const chuyen = async (kho, ma, dich, vai = null) => (await q(`select public.fn_kho_cau_chuyen_3kho($1, $2::text[], $3, $4) r`, [kho, ma, dich, vai]))[0].r
const t0 = Date.now()
await q('begin')
try {
  const [tk] = await q(`select tk.id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!tk) throw new Error('không tìm được tài khoản trưởng khối ' + KHOI)
  await q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: tk.id, role: 'authenticated' })])
  // ứng viên: câu khối 10 đã xếp dạng, không phải bản sao / cụm / Đúng/Sai, không nằm trong tài liệu nào
  const ungVien = async (kho) => (await q(`select h.ma_cau from ${kho}_cau_hoi h join ${kho}_bdm_gan_cau g on g.ma_cau = h.ma_cau
     where h.xoa_at is null and h.parent_ma_cau is null and h.ma_cum is null and h.loai_cau <> 'dung_sai' and h.ma_cau like $1
       and not exists (select 1 from tai_lieu_cau t where t.ma_cau = h.ma_cau) order by h.ma_cau desc limit 60`, [(kho === 'dai' ? 'T1' : 'T3') + KHOI + '%'])).map((r) => r.ma_cau)
  const uvHgt = await ungVien('hgt'), uvDai = await ungVien('dai')
  const [vuongTl] = await q(`select h.ma_cau from hgt_cau_hoi h join hgt_bdm_gan_cau g on g.ma_cau = h.ma_cau
     where h.xoa_at is null and h.parent_ma_cau is null and h.loai_cau <> 'dung_sai' and h.ma_cau like 'T310%' and exists (select 1 from tai_lieu_cau t where t.ma_cau = h.ma_cau) limit 1`)
  const [dsHgt] = await q(`select h.ma_cau from hgt_cau_hoi h where h.xoa_at is null and h.parent_ma_cau is null and h.ma_cum is null and h.loai_cau = 'dung_sai' and h.ma_cau like 'T310%'
       and not exists (select 1 from tai_lieu_cau t where t.ma_cau = h.ma_cau) limit 1`)

  if (MIG) {
    const eCu = await loi(() => chuyen('hgt', [uvHgt[0]], 'lop', 'giang'))
    kiem('TRƯỚC migration: Hình giải tích bị chặn sang Kho trên lớp', /chưa có Kho trên lớp/.test(eCu ?? ''), eCu ?? '(không lỗi)')
    const mauHh = (await q(`select ma_cau from hinh_hoc_cau_hoi where xoa_at is null order by ma_cau desc limit 60`)).map((r) => r.ma_cau)
    const mauDai = (await q(`select t.ma_cau from tai_lieu_cau t where t.ma_cau like 'T1%' limit 40`)).map((r) => r.ma_cau).concat(uvDai)
    const cuD = (await q(`select public._kho3_vuong('dai', $1::text[]) v`, [mauDai]))[0].v, cuH = (await q(`select public._kho3_vuong('hinh_hoc', $1::text[]) v`, [mauHh]))[0].v
    const t1 = Date.now(); await c.query(fs.readFileSync(MIG, 'utf8')); console.log(`  (áp ${MIG.split(/[\\/]/).pop()} trong giao dịch: ${Date.now() - t1} ms)`)
    const moiD = (await q(`select public._kho3_vuong('dai', $1::text[]) v`, [mauDai]))[0].v, moiH = (await q(`select public._kho3_vuong('hinh_hoc', $1::text[]) v`, [mauHh]))[0].v
    kiem(`hàm rào cũ = mới với câu Đại (${mauDai.length} mã, ${Object.keys(cuD).length} câu vướng)`, JSON.stringify(cuD) === JSON.stringify(moiD))
    kiem(`hàm rào cũ = mới với câu Hình–Học (${mauHh.length} mã, ${Object.keys(cuH).length} câu vướng)`, JSON.stringify(cuH) === JSON.stringify(moiH))
  }

  const vH = (await q(`select public._kho3_vuong('hgt', $1::text[]) v`, [uvHgt]))[0].v
  const hgt = uvHgt.find((m) => !(m in vH))
  const vD = (await q(`select public._kho3_vuong('dai', $1::text[]) v`, [uvDai]))[0].v
  const dai = uvDai.find((m) => !(m in vD))
  if (!hgt || !dai) throw new Error(`không tìm được câu chưa dùng để thử (hgt ${hgt ?? '∅'} / ${uvHgt.length} ứng viên · dai ${dai ?? '∅'} / ${uvDai.length})`)
  console.log(`câu Hình giải tích chưa dùng ${hgt} · câu Đại chưa dùng ${dai}`)

  const [goc] = await q(`select h.noi_dung, h.loi_giai, h.dap_an, g.dang_bai_id from hgt_cau_hoi h join hgt_bdm_gan_cau g on g.ma_cau = h.ma_cau where h.ma_cau = $1`, [hgt])
  await q(`insert into kho_cau_tag (kho, ma, tag, mon, boi) values ('hgt', $1, 'standard', 'Toán', public.current_nhan_su_id()) on conflict do nothing`, [hgt])
  const r1 = await chuyen('hgt', [hgt], 'lop', 'luyen')
  const moi = r1.ok?.[0]?.ma_moi?.[0]
  kiem('câu Hình giải tích ⇄ sang Kho trên lớp: không lỗi, nhận mã LOP…', r1.loi.length === 0 && /^LOP/.test(moi ?? ''), JSON.stringify(r1))
  const [l] = await q(`select dang_bai_id, vai, noi_dung, loi_giai, dap_an, nguon_ma_cau, xoa_at from dai_cau_lop where ma_cau = $1`, [moi])
  kiem('câu lớp: đúng dạng đang xếp, vai luyện, đề + lời giải + đáp án y câu cũ', l && l.dang_bai_id === goc.dang_bai_id && l.vai === 'luyen' && l.noi_dung === goc.noi_dung
    && l.loi_giai === goc.loi_giai && l.dap_an === goc.dap_an && l.nguon_ma_cau === hgt && !l.xoa_at)
  const [cu] = await q(`select xoa_at is not null rac, kiem_may_ghi from hgt_cau_hoi where ma_cau = $1`, [hgt])
  kiem('câu cũ vào kho rác, ghi rõ đã sang Kho trên lớp', cu.rac && cu.kiem_may_ghi.includes(moi), cu.kiem_may_ghi?.slice(0, 80))
  const [so] = await q(`select kho_cu, ma_cu, kho_moi, ma_moi from kho_cau_chuyen_kho where ma_cu = $1`, [hgt])
  kiem('sổ chuyển kho: hgt → dai_lop', so?.kho_cu === 'hgt' && so.kho_moi === 'dai_lop' && so.ma_moi === moi, JSON.stringify(so))
  const [{ sao_moi, sao_cu }] = await q(`select exists (select 1 from kho_cau_tag where kho = 'dai_lop' and ma = $1 and tag = 'standard') sao_moi,
      exists (select 1 from kho_cau_tag where kho = 'hgt' and ma = $2) sao_cu`, [moi, hgt])
  kiem('dấu ⭐ đi theo sang câu lớp', sao_moi && !sao_cu)

  // chiều ngược: Trên lớp → Kho bài tập ⇒ về đúng kho Hình giải tích, giữ dạng
  const r2 = await chuyen('dai_lop', [moi], 'bai_tap')
  const ve = r2.ok?.[0]?.ma_moi?.[0]
  const [v] = await q(`select h.da_duyet, g.dang_bai_id from hgt_cau_hoi h left join hgt_bdm_gan_cau g on g.ma_cau = h.ma_cau where h.ma_cau = $1`, [ve])
  kiem('chiều ngược: câu lớp về Kho bài tập của Hình giải tích (mã T3…), giữ dạng, đã duyệt', r2.loi.length === 0 && /^T3/.test(ve ?? '') && v?.dang_bai_id === goc.dang_bai_id && v.da_duyet, JSON.stringify(r2))

  if (vuongTl) {
    const r3 = await chuyen('hgt', [vuongTl.ma_cau], 'lop', 'giang')
    kiem('câu Hình giải tích đang nằm trong tài liệu ⇒ không chuyển, nêu lý do', r3.ok.length === 0 && /tài liệu|đã /.test(r3.loi?.[0]?.loi ?? ''), r3.loi?.[0]?.loi?.slice(0, 110))
  }
  if (dsHgt) {
    const r4 = await chuyen('hgt', [dsHgt.ma_cau], 'lop', 'giang')
    kiem('câu Đúng/Sai Hình giải tích ⇒ không chuyển', r4.ok.length === 0 && r4.loi.length === 1, r4.loi?.[0]?.loi?.slice(0, 110))
  }
  const r5 = await chuyen('dai', [dai], 'lop', 'giang')
  kiem('câu Đại số vẫn chuyển sang Kho trên lớp như cũ', r5.loi.length === 0 && /^LOP/.test(r5.ok?.[0]?.ma_moi?.[0] ?? ''), JSON.stringify(r5).slice(0, 120))
  const e6 = await loi(() => chuyen('hinh_luyen', ['X'], 'lop', 'giang'))
  kiem('Hình–Luyện vẫn chặn (chưa có Kho trên lớp)', /Hình–Luyện chưa có Kho trên lớp/.test(e6 ?? ''), e6 ?? '(không lỗi)')
  const e7 = await loi(() => chuyen('hgt', [hgt], 'lop', null))
  kiem('thiếu vai ⇒ chặn', /chọn vai/i.test(e7 ?? ''), e7 ?? '(không lỗi)')
} catch (e) { sai++; console.log('LỖI', e.message) }
await q('rollback'); await c.end()
console.log(`\n${ok} đạt · ${sai} sai (đã ROLLBACK · ${Date.now() - t0} ms)`)
