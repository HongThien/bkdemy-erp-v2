// Kiểm: chuyển kho Đại số ↔ Hình giải tích cho câu MANG DẤU DUYỆT RỖNG và câu ĐÃ ĐƯỢC DÙNG (mig 202612151709) —
// mọi thứ trong 1 transaction rồi ROLLBACK, đóng vai trưởng khối Toán thật.
// Chạy từ gốc repo: node scripts/_test_chuyen_kho_dau_duyet.mjs [--mig <tệp .sql>] [--khoi 10]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật).
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim().replace(/^"|"$/g, ''), ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query("set statement_timeout = '120s'; set lock_timeout = '3s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, them) }
// chạy fn trong savepoint rồi LUÔN quay lại (mỗi ca thử độc lập); trả { r } hoặc { loi }
async function thu(fn) { await q('savepoint s'); try { const r = await fn(); await q('rollback to savepoint s'); return { r } } catch (e) { await q('rollback to savepoint s'); return { loi: e.message } } }
const arg = (k) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : null }
const MIG = arg('--mig'), KHOI = arg('--khoi') ?? '10'
const VECTO = String.raw`(overrightarrow|\\vec|v[eé]c ?t[ơo]|vectơ)`
const chuyen = async (ma, dich) => (await q(`select public.fn_kho_cau_chuyen_kho($1::text[], $2) v`, [ma, dich]))[0].v
const gon = (s) => s.replace(/T[13]\d{6,}/g, '<mã>').replace(/«[^»]*»/g, '«…»')

// Câu trong ĐỀ THI Toán, còn sống, ở dạng chờ, chưa gán dạng / chủ đề Đ/S, không bản sao, không cụm, không bản chép lớp còn sống — kèm dấu duyệt + có được dùng ở đâu không
const SQL_CAU = `
  with x as (
    select distinct on (c.ma_cau) c.ma_cau, t.id de, t.khoi, public._de_thi_kho(t.cau_hinh, t.nhanh, t.mon, c.ma_cau) kho
      from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau c on c.phan_id = p.id
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.nhanh is null and t.khoi = any($1)
  )
  select x.*, coalesce(d.loai_cau, h.loai_cau) loai, coalesce(d.da_duyet, h.da_duyet) da_duyet,
         coalesce(d.noi_dung, h.noi_dung) ~* '${VECTO}' vecto,
         (exists (select 1 from bai_test_cau b where b.ma_cau = x.ma_cau) or exists (select 1 from gami_session_problems b where b.ma_cau = x.ma_cau)
           or exists (select 1 from bt_grades b where b.ma_cau = x.ma_cau) or exists (select 1 from tu_luyen_dang_lan b where b.ma_cau = x.ma_cau)
           or exists (select 1 from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu d2 on d2.id = p.tai_lieu_id
                       where tc.ma_cau = x.ma_cau and (d2.loai <> 'de_thi' or d2.nhanh is not null))) da_dung
    from x left join dai_cau_hoi d on x.kho = 'dai' and d.ma_cau = x.ma_cau left join hgt_cau_hoi h on x.kho = 'hgt' and h.ma_cau = x.ma_cau
   where x.kho in ('dai', 'hgt') and coalesce(d.xoa_at, h.xoa_at) is null
     and coalesce(d.dang_chinh, h.dang_chinh) = public._kho_dang_cho(x.kho, x.khoi)
     and coalesce(d.parent_ma_cau, h.parent_ma_cau) is null and coalesce(d.ma_cum, h.ma_cum) is null
     and not exists (select 1 from dai_bdm_gan_cau g where x.kho = 'dai' and g.ma_cau = x.ma_cau)
     and not exists (select 1 from hgt_bdm_gan_cau g where x.kho = 'hgt' and g.ma_cau = x.ma_cau)
     and not exists (select 1 from dai_bdm_kho_ds g where x.kho = 'dai' and g.ma_cau = x.ma_cau)
     and not exists (select 1 from hgt_bdm_kho_ds g where x.kho = 'hgt' and g.ma_cau = x.ma_cau)
     and not exists (select 1 from dai_cau_lop l where l.nguon_ma_cau = x.ma_cau and l.xoa_at is null)
     and exists (select 1 from hgt_ban_do b where b.ma_dang = public._kho_dang_cho('hgt', x.khoi))   -- khối có cả hai kho
   order by x.ma_cau`

const t0 = Date.now()
await q('begin')
try {
  if (MIG) { const t1 = Date.now(); await c.query(fs.readFileSync(MIG, 'utf8')); console.log(`(áp ${MIG.split(/[\\/]/).pop()} trong giao dịch: ${Date.now() - t1} ms)`) }
  const [{ auth }] = await q(`select has_function_privilege('authenticated', 'public._kho_cau_chuyen_kho(text[], text, uuid)', 'execute') auth`)
  kiem('hàm lõi vẫn ĐÓNG với người đăng nhập (chỉ gọi qua cửa có cổng)', auth === false)

  const [tk] = await q(`select tk.id, ns.ho_ten from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!tk) throw new Error(`không thấy trưởng khối Toán ${KHOI}`)
  const vai = (id) => q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: id, role: 'authenticated' })])
  await vai(tk.id)
  const cau = await q(SQL_CAU, [[KHOI]])
  const kho2 = (k) => (k === 'dai' ? 'hgt' : 'dai')
  const dangHgt = (await q(`select d.id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = $1 and cd.nhanh = 'hgt' order by d.id limit 1`, [KHOI]))[0]?.id
  const cdHgt = (await q(`select cd.id from dai_bdm_chu_de cd where cd.khoi = $1 and cd.nhanh = 'hgt' order by cd.thu_tu limit 1`, [KHOI]))[0]?.id
  const dangDai = (await q(`select d.id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = $1 and cd.nhanh = 'toan' order by d.id limit 1`, [KHOI]))[0]?.id
  console.log(`đóng vai ${tk.ho_ten} · khối ${KHOI} · ${cau.length} câu dạng chờ chưa gán trong đề thi (${cau.filter((x) => x.da_duyet).length} câu mang dấu duyệt)\n`)

  // ── 1. MỌI câu mang dấu duyệt rỗng của khối: chuyển sang kho kia (lô 50) ──
  console.log('1) Câu MANG DẤU DUYỆT (dạng chờ, chưa gán) — chuyển sang kho kia')
  for (const kho of ['dai', 'hgt']) {
    const ds = cau.filter((x) => x.kho === kho && x.da_duyet)
    const dem = new Map(); let nOk = 0, nGiu = 0
    for (let i = 0; i < ds.length; i += 50) {
      const lo = ds.slice(i, i + 50).map((x) => x.ma_cau)
      const t = await thu(() => chuyen(lo, kho2(kho)))
      if (t.loi) { dem.set(gon(t.loi), (dem.get(gon(t.loi)) ?? 0) + lo.length); continue }
      nOk += t.r.ok.length; nGiu += t.r.ok.filter((o) => o.giu_cau_cu).length
      for (const l of t.r.loi) { const k = gon(l.loi).replace(/^Câu <mã> /, ''); dem.set(k, (dem.get(k) ?? 0) + 1) }
    }
    kiem(`kho ${kho} → ${kho2(kho)}: ${nOk}/${ds.length} câu chuyển được (trong đó ${nGiu} câu cũ được GIỮ vì đã dùng)`, ds.length === 0 || nOk > 0)
    for (const [k, n] of dem) console.log(`      còn chặn ${n} câu: ${k}`)
  }

  // ── 2. Câu vectơ kho Đại mang dấu duyệt: chuyển → duyệt vào dạng Véc tơ, soát từng thứ ──
  console.log('\n2) Câu vectơ kho Đại MANG DẤU DUYỆT — đúng đường của màn đề: chuyển kho → ✓ Duyệt vào Kho bài tập')
  const vt = cau.filter((x) => x.kho === 'dai' && x.da_duyet && x.vecto)
  let dOk = 0; const dLoi = new Map()
  for (const r of vt) {
    const t = await thu(async () => {
      const v = await chuyen([r.ma_cau], 'hgt')
      if (!v.ok.length) throw new Error('CHUYỂN: ' + v.loi[0]?.loi)
      await q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'bai_tap', null)`, [r.de, v.ok[0].ma_moi, r.loai === 'dung_sai' ? cdHgt : dangHgt])
      const [s] = await q(`select o_kho, co_gan, kho from fn_de_thi_duyet_kho($1, $2)`, [r.de, v.ok[0].ma_moi])
      if (s?.o_kho !== 'bai_tap' || s.kho !== 'hgt') throw new Error('sau duyệt màn đọc sai: ' + JSON.stringify(s))
    })
    if (t.loi) dLoi.set(gon(t.loi), (dLoi.get(gon(t.loi)) ?? 0) + 1); else dOk++
  }
  if (!vt.length) console.log('  (khối này không có câu vectơ kho Đại mang dấu duyệt — bỏ qua)')
  else kiem(`${dOk}/${vt.length} câu vectơ kẹt: chuyển kho + duyệt vào dạng Véc tơ xong, màn đề đọc "đã ở Kho bài tập" (kho hgt)`, dOk === vt.length)
  for (const [k, n] of dLoi) console.log(`      ✘ ${n} câu: ${k}`)

  // ── 3. Câu cũ KHÔNG dùng ở đâu ⇒ kho rác; bản mới chưa duyệt; đề trỏ mã mới ──
  console.log('\n3) Soát dữ liệu sau khi chuyển')
  const sach = cau.find((x) => x.kho === 'dai' && x.da_duyet && !x.da_dung && x.loai !== 'dung_sai')
  if (sach) {
    const t = await thu(async () => {
      const v = await chuyen([sach.ma_cau], 'hgt'); const moi = v.ok[0]?.ma_moi
      const [cu] = await q(`select xoa_at is not null rac, da_duyet, kiem_may_ghi from dai_cau_hoi where ma_cau = $1`, [sach.ma_cau])
      const [m] = await q(`select da_duyet, dang_chinh, kho_chuan, (select noi_dung from dai_cau_hoi where ma_cau = $2) = noi_dung dung_de from hgt_cau_hoi where ma_cau = $1`, [moi, sach.ma_cau])
      const [{ n_cu, n_moi }] = await q(`select count(*) filter (where ma_cau = $1)::int n_cu, count(*) filter (where ma_cau = $2)::int n_moi from tai_lieu_cau where ma_cau in ($1, $2)`, [sach.ma_cau, moi])
      const [{ so }] = await q(`select count(*)::int so from kho_cau_chuyen_kho where kho_cu = 'dai' and ma_cu = $1 and ma_moi = $2`, [sach.ma_cau, moi])
      return { v, cu, m, n_cu, n_moi, so }
    })
    const x = t.r
    kiem('câu không dùng ở đâu: câu cũ vào kho rác, không báo "giữ"', !!x && x.cu.rac && !x.v.ok[0].giu_cau_cu, t.loi ?? '')
    kiem('bản mới ở kho Hình giải tích: CHƯA duyệt, dạng chờ kho đích, y đề', !!x && x.m.da_duyet === false && /^T3/.test(x.m.dang_chinh) && x.m.dung_de, JSON.stringify(x?.m))
    kiem('đề thi trỏ mã mới, không còn dòng nào trỏ mã cũ; sổ chuyển kho có dòng', !!x && x.n_cu === 0 && x.n_moi >= 1 && x.so === 1, JSON.stringify({ n_cu: x?.n_cu, n_moi: x?.n_moi, so: x?.so }))
  } else console.log('  (bỏ qua: không có câu mang dấu duyệt chưa dùng)')

  // ── 4. Câu ĐÃ DÙNG ⇒ câu cũ GIỮ NGUYÊN, tài liệu khác vẫn trỏ mã cũ, đề thi trỏ mã mới; không chuyển lần hai ──
  const dung = cau.find((x) => x.kho === 'dai' && x.da_dung && x.vecto) ?? cau.find((x) => x.kho === 'dai' && x.da_dung)
  if (dung) {
    const t = await thu(async () => {
      const [truoc] = await q(`select da_duyet, duyet_boi, duyet_at, xoa_at from dai_cau_hoi where ma_cau = $1`, [dung.ma_cau])
      const tlTruoc = await q(`select d.loai, d.nhanh is null nk, count(*)::int n from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu d on d.id = p.tai_lieu_id where tc.ma_cau = $1 group by 1, 2 order by 1`, [dung.ma_cau])
      const [{ app }] = await q(`select (select count(*) from bai_test_cau where ma_cau = $1)::int + (select count(*) from gami_session_problems where ma_cau = $1)::int app`, [dung.ma_cau])
      const v = await chuyen([dung.ma_cau], 'hgt'); const moi = v.ok[0]?.ma_moi
      const [sau] = await q(`select da_duyet, duyet_boi, duyet_at, xoa_at, kiem_may_ghi from dai_cau_hoi where ma_cau = $1`, [dung.ma_cau])
      const tlCu = await q(`select d.loai, d.nhanh is null nk, count(*)::int n from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu d on d.id = p.tai_lieu_id where tc.ma_cau = $1 group by 1, 2 order by 1`, [dung.ma_cau])
      const tlMoi = await q(`select d.loai, count(*)::int n from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu d on d.id = p.tai_lieu_id where tc.ma_cau = $1 group by 1`, [moi])
      const [{ app2 }] = await q(`select (select count(*) from bai_test_cau where ma_cau = $1)::int + (select count(*) from gami_session_problems where ma_cau = $1)::int app2`, [dung.ma_cau])
      const v2 = await chuyen([dung.ma_cau], 'hgt')
      const duyet = await q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'bai_tap', null)`, [dung.de, moi, dung.loai === 'dung_sai' ? cdHgt : dangHgt]).then(() => null, (e) => e.message)
      return { v, truoc, sau, tlTruoc, tlCu, tlMoi, app, app2, v2, duyet }
    })
    const x = t.r
    kiem(`câu đã dùng (${dung.ma_cau}): chuyển được, kết quả báo lý do giữ`, !!x && x.v.ok.length === 1 && !!x.v.ok[0].giu_cau_cu, t.loi ?? x?.v.loi?.[0]?.loi ?? x?.v.ok?.[0]?.giu_cau_cu ?? '')
    kiem('câu cũ GIỮ NGUYÊN: còn sống, dấu duyệt không đổi, có ghi chú mã mới', !!x && x.sau.xoa_at === null && x.sau.da_duyet === x.truoc.da_duyet && String(x.sau.duyet_at) === String(x.truoc.duyet_at) && /chuyển kho: đề thi/.test(x.sau.kiem_may_ghi ?? ''))
    kiem('tài liệu KHÔNG phải đề thi vẫn trỏ mã cũ y như trước; đề thi sang mã mới', !!x && JSON.stringify(x.tlCu) === JSON.stringify(x.tlTruoc.filter((r) => !(r.loai === 'de_thi' && r.nk))) && x.tlMoi.length === 1 && x.tlMoi[0].loai === 'de_thi', JSON.stringify({ truoc: x?.tlTruoc, cu: x?.tlCu, moi: x?.tlMoi }))
    kiem('bài trên app / ô chấm buổi học của câu cũ không đổi', !!x && x.app === x.app2, `${x?.app} → ${x?.app2}`)
    kiem('chuyển lần hai câu cũ đang được giữ ⇒ từ chối rõ ràng', !!x && x.v2.ok.length === 0 && /đã được chuyển sang kho khác với mã mới/.test(x.v2.loi[0]?.loi ?? ''), x?.v2.loi?.[0]?.loi ?? '')
    kiem('bản mới của câu đã dùng duyệt được vào dạng Véc tơ', !!x && x.duyet === null, x?.duyet ?? '')
  } else console.log('  (bỏ qua: không có câu đã dùng)')

  // ── 5. Đúng/Sai mang dấu duyệt (ý con cũng mang dấu duyệt rỗng) ──
  const ds = cau.find((x) => x.kho === 'dai' && x.da_duyet && x.loai === 'dung_sai' && !x.da_dung)
  if (ds) {
    const t = await thu(async () => {
      const [{ cu_duyet }] = await q(`select count(*) filter (where da_duyet)::int cu_duyet from dai_cau_menh_de where ma_cau_cha = $1 and xoa_at is null`, [ds.ma_cau])
      const v = await chuyen([ds.ma_cau], 'hgt'); const moi = v.ok[0]?.ma_moi
      const [y] = await q(`select count(*)::int n, count(*) filter (where da_duyet)::int duyet, count(*) filter (where dang_chinh !~ '^T3\\d\\d000000$')::int la from hgt_cau_menh_de where ma_cau_cha = $1 and xoa_at is null`, [moi])
      return { v, cu_duyet, y }
    })
    const x = t.r
    kiem(`câu Đúng/Sai (${x?.cu_duyet} ý cũ mang dấu duyệt): chuyển được; ý ở kho đích sinh lại CHƯA duyệt, dạng chờ kho đích`, !!x && x.v.ok.length === 1 && x.y.n > 0 && x.y.duyet === 0 && x.y.la === 0, t.loi ?? x?.v.loi?.[0]?.loi ?? JSON.stringify(x?.y))
  } else console.log('  (bỏ qua: không có câu Đúng/Sai mang dấu duyệt)')

  // ── 6. Rào PHẢI CÒN ──
  console.log('\n4) Rào phải còn chặn')
  const [gan] = await q(`select g.ma_cau from dai_bdm_gan_cau g join dai_cau_hoi d on d.ma_cau = g.ma_cau where d.xoa_at is null and d.parent_ma_cau is null and d.ma_cum is null and d.dang_chinh = public._kho_dang_cho('dai', $1) limit 1`, [KHOI])
  if (gan) { const t = await thu(() => chuyen([gan.ma_cau], 'hgt')); kiem('câu ĐÃ GÁN dạng bài (đang thật sự ở kho) ⇒ chặn', !!t.r && t.r.ok.length === 0 && /đã được xếp vào dạng bài/.test(t.r.loi[0]?.loi ?? ''), t.loi ?? t.r?.loi?.[0]?.loi ?? '(không lỗi)') }
  const [rac] = await q(`select ma_cau from dai_cau_hoi where xoa_at is not null and dang_chinh = public._kho_dang_cho('dai', $1) limit 1`, [KHOI])
  if (rac) { const t = await thu(() => chuyen([rac.ma_cau], 'hgt')); kiem('câu ở kho rác ⇒ chặn', !!t.r && /đang ở kho rác/.test(t.r.loi[0]?.loi ?? ''), t.loi ?? t.r?.loi?.[0]?.loi ?? '') }
  const [dangThat] = await q(`select d.ma_cau from dai_cau_hoi d join dai_ban_do b on b.ma_dang = d.dang_chinh where b.khoi = $1 and d.xoa_at is null and d.parent_ma_cau is null and d.ma_cum is null and d.dang_chinh <> public._kho_dang_cho('dai', $1) limit 1`, [KHOI])
  if (dangThat) { const t = await thu(() => chuyen([dangThat.ma_cau], 'hgt')); kiem('câu đã có dạng bản đồ cũ ⇒ chặn', !!t.r && /chỉ chuyển được câu chưa phân dạng/.test(t.r.loi[0]?.loi ?? ''), t.loi ?? t.r?.loi?.[0]?.loi ?? '') }
  // bản chép Kho trên lớp: còn sống ⇒ chặn; "↩ Gỡ khỏi kho" xong ⇒ chuyển được (trước đây bản chép đã vào rác vẫn chặn)
  const lop = cau.find((x) => x.kho === 'dai' && !x.da_duyet && !x.da_dung && x.loai !== 'dung_sai')
  if (lop && dangDai) {
    const t = await thu(async () => {
      await q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'giang')`, [lop.de, lop.ma_cau, dangDai])
      const v1 = await chuyen([lop.ma_cau], 'hgt')
      await q(`select public.fn_de_thi_go_khoi_kho($1, $2)`, [lop.de, lop.ma_cau])
      const v2 = await chuyen([lop.ma_cau], 'hgt')
      return { v1, v2 }
    })
    kiem('câu có bản chép CÒN SỐNG ở Kho trên lớp ⇒ chặn, chỉ cách gỡ', !!t.r && t.r.v1.ok.length === 0 && /bản chép ở Kho trên lớp/.test(t.r.v1.loi[0]?.loi ?? ''), t.loi ?? t.r?.v1.loi?.[0]?.loi ?? '(không lỗi)')
    kiem('bấm ↩ Gỡ khỏi kho xong ⇒ chuyển được', !!t.r && t.r.v2.ok.length === 1, t.r?.v2.loi?.[0]?.loi ?? '')
  }
  // người không phải trưởng khối của khối này
  const ungVien = await q(`select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where ns.trang_thai = 'dang_lam'
     and not exists (select 1 from _khoi_quan_ly() k where k.nhan_su_id = ns.id) order by tk.id limit 15`)
  let la = null
  for (const u of ungVien) { await vai(u.id); const [{ duoc }] = await q(`select public._truong_khoi_tro_len('Toán', $1) duoc`, [KHOI]); if (!duoc) { la = u; break } }
  const cauThu = vt[0] ?? cau.find((x) => x.kho === 'dai')
  if (la && cauThu) { const t = await thu(() => chuyen([cauThu.ma_cau], 'hgt')); kiem('người không phải trưởng khối ⇒ cổng vẫn chặn', !!t.loi && /trưởng khối/.test(t.loi), t.loi ?? '(không lỗi!)') }
  else console.log('  (bỏ qua ca "không phải trưởng khối": không tìm được tài khoản thử)')
  await vai(tk.id)

  // ── 7. Không đổi với câu CHƯA duyệt (đường cũ) ──
  console.log('\n5) Câu chưa mang dấu duyệt (đường vẫn chạy trước đây) — không được hỏng')
  const chua = cau.filter((x) => !x.da_duyet && !x.da_dung).filter((_, i) => i % 7 === 0).slice(0, 100)
  let cOk = 0; const cLoi = new Map()
  for (const kho of ['dai', 'hgt']) {
    const lo = chua.filter((x) => x.kho === kho).map((x) => x.ma_cau)
    for (let i = 0; i < lo.length; i += 50) {
      const t = await thu(() => chuyen(lo.slice(i, i + 50), kho2(kho)))
      if (t.loi) { cLoi.set(gon(t.loi), 1); continue }
      cOk += t.r.ok.length; for (const l of t.r.loi) cLoi.set(gon(l.loi), (cLoi.get(gon(l.loi)) ?? 0) + 1)
    }
  }
  kiem(`${cOk}/${chua.length} câu chưa duyệt chuyển được như cũ`, chua.length > 0 && cOk === chua.length, [...cLoi].map(([k, n]) => `${n}× ${k}`).join(' | '))
} catch (e) { sai++; console.error('LỖI SCRIPT:', e.message) } finally {
  await q('rollback').catch(() => {}); await c.end()
  console.log(`\n${ok} đạt · ${sai} hỏng · ${Math.round((Date.now() - t0) / 1000)} giây · đã ROLLBACK — không ghi gì`)
  process.exitCode = sai ? 1 : 0
}
