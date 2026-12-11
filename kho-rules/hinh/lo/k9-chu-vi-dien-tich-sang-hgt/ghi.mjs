// K9 · chuyên đề chu vi – diện tích hình tròn: kho Hình (HH00106 · HH00107) → kho Hình giải tích (NCD00164 › NCH00747). Thùy 11/12.
// MỘT transaction. Mặc định chạy thử rồi ROLLBACK; `--ghi` mới COMMIT.
// Chạy: node kho-rules/hinh/lo/k9-chu-vi-dien-tich-sang-hgt/ghi.mjs [--ghi]   (cwd = repo)
//
// Làm gì:
//  1. Câu ⭐ (120 câu một ý + 2 câu a/b tách 4 + 20 bài nhiều ý tách 42) ⇒ câu MỚI ở hgt_cau_hoi (dạng chờ K9), gán dạng bản đồ mới
//     (hgt_bdm_gan_cau nguồn ai) + đã duyệt (duyet_nguon ai) · câu không có dạng ⇒ chưa duyệt + hgt_bdm_cau_thieu_dang.
//     ⭐ · Kho Test · nhận xét đi theo (UPDATE chuyển, câu tách thì thêm dòng cho ý sau). Sổ kho_cau_chuyen_kho.
//  2. Đề thi / đề cương + sổ tay đang chứa câu cũ ⇒ trỏ mã mới (nhanhByCau = hinh_gt). Giáo trình Hình, giáo trình buổi, ET, BTVN
//     (đã dạy, có điểm) GIỮ mã cũ — lịch sử đo bám mã gốc.
//  3. Câu cũ (⭐ đã chuyển + câu không nhãn): còn được tài liệu / học sinh / Kho Test / game trỏ ⇒ rút khỏi kho (rut_khoi_kho);
//     không ai trỏ ⇒ kho rác (xoa_at). Không xoá cứng dòng nào.
//  4. 40 bài nhiều ý của 2 bài ⇒ kho rác. Bản luyện tự chép ở Hình–Luyện (chưa gán mô hình) ⇒ bỏ qua (fn_hl_bo_qua_bai).
//  5. 2 bài HH00106 · HH00107: không xoá cứng (câu cũ, ô chấm, mastery bám mã) ⇒ bỏ chủ đề + bỏ duyệt + đổi tên "đã chuyển".
//     Lý thuyết 2 bài chép sang lý thuyết 2 nhóm bên HGT (đang trống).
import fs from 'fs'
import pg from 'pg'
process.loadEnvFile('.env')
const GHI = process.argv.includes('--ghi')
const D = 'kho-rules/hinh/lo/k9-chu-vi-dien-tich-sang-hgt'
const rd = f => JSON.parse(fs.readFileSync(`${D}/${f}`, 'utf8'))
const don = rd('out_don.json'), ys = rd('out_y.json')
const CHO = 'T309000000', CHU_DE = 'NCD00164', BAI = ['HH00106', 'HH00107']
const LY = 'Thùy 11/12: chuyên đề chu vi – diện tích hình tròn K9 chuyển sang Hình giải tích (NCD00164 › NCH00747)'
const DANG_OK = new Set(rd('dang.json').map(d => d.id))

const c = new pg.Client({ connectionString: process.env.DATABASE_URL })
await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows
const log = (...a) => console.log(...a)
try {
  await c.query('begin')
  await c.query(`set local statement_timeout = '60s'`)

  // ── 0. Câu gốc ─────────────────────────────────────────────────────────────────────────────────────────────────────
  const goc = Object.fromEntries((await q(`select * from hinh_hoc_cau_hoi where dang_chinh = any($1)`, [BAI])).map(r => [r.ma_cau, r]))
  const songTag = new Set((await q(`select ma from kho_cau_tag where kho = 'hinh_hoc' and tag = 'standard'`)).map(r => r.ma))

  // Kế hoạch câu mới: { nguon (mã gốc chính để chép thuộc tính), tag_src, nd, lg, da, loai, dang, chac, ly_do, cu (mã cũ tính sổ) }
  const plan = []
  for (const d of don) {
    const g = goc[d.ma]
    if (!g || g.xoa_at || !songTag.has(d.ma)) throw new Error(`câu ${d.ma} không còn là câu ⭐ sống`)
    plan.push({ g, tag_src: d.ma, cu: d.ma, nd: g.noi_dung, lg: g.loi_giai, da: g.dap_an, loai: g.loai_cau, dang: d.dang, chac: d.chac, ly_do: d.ly_do, tach: null })
  }
  for (const y of ys) {
    const laDon = !y.ma_y_goc
    const g = goc[laDon ? y.nguon : y.ma_y_goc]
    if (!g || g.xoa_at) throw new Error(`ý ${y.nguon}/${y.nhan} không thấy câu gốc sống`)
    if (!songTag.has(y.nguon)) throw new Error(`${y.nguon} không có ⭐`)
    if (!laDon && g.bai_y !== y.nguon) throw new Error(`ý ${y.ma_y_goc} không thuộc ${y.nguon}`)
    plan.push({ g, tag_src: y.nguon, cu: g.ma_cau, nd: y.de, lg: y.loi_giai, da: y.dap_an, loai: y.loai, dang: y.dang, chac: y.chac, ly_do: y.ly_do, tach: laDon ? y.nhan : null })
  }
  for (const p of plan) if (p.dang && !DANG_OK.has(p.dang)) throw new Error(`dạng lạ ${p.dang}`)
  log('câu mới sẽ tạo:', plan.length)

  // Câu tách (HHC002063 · HHC002367) không được nằm trong tài liệu nào — nếu có thì phải chèn thứ tự, chưa làm.
  const tachSrc = [...new Set(plan.filter(p => p.tach).map(p => p.cu))]
  const tlTach = await q(`select ma_cau from tai_lieu_cau where ma_cau = any($1)`, [tachSrc])
  if (tlTach.length) throw new Error('câu tách đang nằm trong tài liệu: ' + tlTach.map(r => r.ma_cau).join(','))

  // ── 1. Mã mới (cùng khoá + cách đếm với _kho_cau_hinh_sang) ───────────────────────────────────────────────────────────
  await c.query(`select pg_advisory_xact_lock(hashtextextended('macau:hgt:' || $1, 0))`, [CHO])
  await c.query(`select pg_advisory_xact_lock(hashtext('hgt_cau_hoi:' || $1))`, [CHO])
  let seq = (await q(`select coalesce(max(substr(ma_cau, length($1) + 1)::int), 0) n from hgt_cau_hoi
                       where ma_cau like $1 || '%' and substr(ma_cau, length($1) + 1) ~ '^[0-9]+$'`, [CHO]))[0].n
  for (const p of plan) { seq += 1; p.moi = CHO + String(seq).padStart(3, '0') }

  // ── 2. Câu mới ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  for (const p of plan) {
    const g = p.g
    await c.query(`insert into hgt_cau_hoi (ma_cau, dang_chinh, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, created_at,
                     nguon, nguon_giai, clone_method, da_duyet, giai_method, kiem_may, kiem_may_at, kiem_may_boi, kiem_may_ghi, dang_ai_de_xuat)
                   values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,false,$15,$16,$17,$18,$19,$2)`,
      [p.moi, CHO, p.loai, p.nd, p.tach || g.lua_chon == null ? null : JSON.stringify(g.lua_chon), p.tach || g.menh_de == null ? null : JSON.stringify(g.menh_de), p.da ?? null, p.lg, g.anh_de, g.anh_dap_an, g.created_at,
       g.nguon, g.nguon_giai, g.clone_method, g.giai_method, g.kiem_may, g.kiem_may_at,
       ['mcq-auto', 'claude_code', 'nguoi'].includes(g.kiem_may_boi) ? g.kiem_may_boi : null, g.kiem_may_ghi])
  }

  // ── 3. Dạng: gán + duyệt · không dạng ⇒ đánh dấu thiếu dạng ──────────────────────────────────────────────────────────
  const gan = plan.filter(p => p.dang), trong = plan.filter(p => !p.dang)
  for (const p of gan) await c.query(`insert into hgt_bdm_gan_cau (ma_cau, dang_bai_id, nguon) values ($1, $2, 'ai')`, [p.moi, p.dang])
  await c.query(`update hgt_cau_hoi set da_duyet = true, duyet_nguon = 'ai', duyet_at = coalesce(duyet_at, now()) where ma_cau = any($1) and not da_duyet`, [gan.map(p => p.moi)])
  for (const p of trong) await c.query(`insert into hgt_bdm_cau_thieu_dang (ma_cau, chu_de_id, ly_do, nguon) values ($1, $2, $3, 'ai')`,
    [p.moi, CHU_DE, 'Chuyển từ kho Hình 11/12 — chưa có dạng hợp trong chuyên đề: ' + (p.ly_do || '')])

  // ── 4. Thứ đi theo câu: ⭐ · Kho Test · nhận xét. Nguồn tách nhiều câu ⇒ dòng cũ chuyển sang câu đầu, các câu sau thêm dòng.
  const theoNguon = new Map()   // tag_src → [plan…]
  for (const p of plan) { if (!theoNguon.has(p.tag_src)) theoNguon.set(p.tag_src, []); theoNguon.get(p.tag_src).push(p) }
  for (const [src, ps] of theoNguon) {
    const t = await q(`select * from kho_cau_tag where kho = 'hinh_hoc' and ma = $1 and tag = 'standard'`, [src])
    if (t.length !== 1) throw new Error(`⭐ của ${src}: ${t.length} dòng`)
    await c.query(`update kho_cau_tag set kho = 'hgt', ma = $2 where kho = 'hinh_hoc' and ma = $1 and tag = 'standard'`, [src, ps[0].moi])
    for (const p of ps.slice(1)) await c.query(`insert into kho_cau_tag (kho, ma, tag, mon, boi, at) values ('hgt', $1, 'standard', $2, $3, $4)`, [p.moi, t[0].mon, t[0].boi, t[0].at])
  }
  const theoCu = new Map()      // mã câu cũ → [plan…] (câu tách: 1 cũ → nhiều mới)
  for (const p of plan) { if (!theoCu.has(p.cu)) theoCu.set(p.cu, []); theoCu.get(p.cu).push(p) }
  let nTest = 0, nNx = 0
  for (const [cu, ps] of theoCu) {
    const kt = await q(`select * from kho_test_cau where kho = 'hinh_hoc' and ma = $1`, [cu])
    for (const r of kt) {
      await c.query(`update kho_test_cau set kho = 'hgt', ma = $3 where kho = 'hinh_hoc' and ma = $1 and nguon = $2`, [cu, r.nguon, ps[0].moi])
      for (const p of ps.slice(1)) await c.query(`insert into kho_test_cau (kho, ma, nguon, mon, boi, tai_lieu_id, at) values ('hgt', $1, $2, $3, $4, $5, $6)`,
        [p.moi, r.nguon, r.mon, r.boi, r.tai_lieu_id, r.at])
      nTest++
    }
    nNx += (await c.query(`update kho_nhan_xet set mon = 'hgt', ma = $2 where doi_tuong = 'cau' and mon = 'hinh_hoc' and ma = $1`, [cu, ps[0].moi])).rowCount
  }
  log('⭐ chuyển:', theoNguon.size, '· Kho Test chuyển:', nTest, '· nhận xét chuyển:', nNx)

  // ── 5. Đề thi / đề cương + sổ tay ⇒ mã mới (câu 1–1). Giáo trình · buổi · ET · BTVN giữ mã cũ. ──────────────────────────
  const tl = await q(`select distinct d.id, d.loai, d.ten from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
                      where t.ma_cau = any($1) and d.loai in ('de_thi', 'so_tay')`, [[...theoCu.keys()]])
  let nDong = 0
  for (const d of tl) {
    let [{ cau_hinh: ch }] = await q(`select cau_hinh from tai_lieu where id = $1 for update`, [d.id])
    ch = ch ?? {}
    const caus = (await q(`select distinct t.ma_cau from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id where p.tai_lieu_id = $1 and t.ma_cau = any($2)`,
      [d.id, [...theoCu.keys()]])).map(r => r.ma_cau)
    let s = JSON.stringify(ch)
    for (const cu of caus) s = s.split(`"${cu}"`).join(`"${theoCu.get(cu)[0].moi}"`)
    ch = JSON.parse(s)
    ch.nhanhByCau = ch.nhanhByCau ?? {}
    for (const cu of caus) {
      const moi = theoCu.get(cu)[0].moi
      ch.nhanhByCau[moi] = 'hinh_gt'
      if (new RegExp(cu + '([^0-9]|$)').test(JSON.stringify(ch))) throw new Error(`cấu hình ${d.id} còn nhắc ${cu}`)
      nDong += (await c.query(`update tai_lieu_cau t set ma_cau = $3 from tai_lieu_phan p where p.id = t.phan_id and p.tai_lieu_id = $1 and t.ma_cau = $2`, [d.id, cu, moi])).rowCount
    }
    const kho = await q(`select public._de_thi_kho($1::jsonb, d.nhanh, d.mon, $2) k from tai_lieu d where d.id = $3`, [JSON.stringify(ch), theoCu.get(caus[0])[0].moi, d.id])
    if (kho[0].k !== 'hgt') throw new Error(`tài liệu ${d.id} không tra ra kho hgt (${kho[0].k})`)
    await c.query(`update tai_lieu set cau_hinh = $2::jsonb, updated_at = now() where id = $1`, [d.id, JSON.stringify(ch)])
  }
  log('tài liệu trỏ sang mã mới:', tl.length, '(dòng câu:', nDong + ')')

  // ── 6. Sổ mã cũ → mới ────────────────────────────────────────────────────────────────────────────────────────────────────
  // sổ khoá (kho_cu, ma_cu) duy nhất ⇒ câu tách ghi ý đầu; đủ danh sách ở kiem_may_ghi câu cũ + so-ma.json
  for (const [cu, ps] of theoCu) await c.query(`insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi) values ('Toán', '9', 'hinh_hoc', $1, 'hgt', $2)`, [cu, ps[0].moi])

  // ── 7. Câu cũ: còn bị trỏ ⇒ rút khỏi kho · không ai trỏ ⇒ kho rác ─────────────────────────────────────────────────────────
  const cuSong = Object.values(goc).filter(g => !g.xoa_at).map(g => g.ma_cau)
  const dangDung = new Set((await q(`select x.ma from unnest($1::text[]) x(ma) where
      exists (select 1 from tai_lieu_cau t where t.ma_cau = x.ma) or exists (select 1 from bai_test_cau t where t.ma_cau = x.ma)
      or exists (select 1 from gami_session_problems t where t.ma_cau = x.ma) or exists (select 1 from tu_luyen_dang_lan t where t.ma_cau = x.ma)
      or exists (select 1 from dtv_de t where t.ma_cau @> array[x.ma]) or exists (select 1 from nt_tang_toc_de t where t.ma_cau @> array[x.ma])
      or exists (select 1 from kho_test_cau t where t.kho = 'hinh_hoc' and t.ma = x.ma)`, [cuSong])).map(r => r.ma))
  const ghiChu = cu => theoCu.has(cu)
    ? `chuyển kho: đã sang kho Hình giải tích mã ${theoCu.get(cu).map(p => p.moi).join(', ')} — KHÔNG khôi phục (${LY})`
    : `bỏ khỏi kho — câu không nhãn ⭐ (${LY})`
  const rut = cuSong.filter(m => dangDung.has(m)), rac = cuSong.filter(m => !dangDung.has(m))
  for (const m of rut) await c.query(`update hinh_hoc_cau_hoi set rut_khoi_kho = true, kiem_may_ghi = concat_ws(' · ', $2::text, kiem_may_ghi) where ma_cau = $1`, [m, ghiChu(m)])
  for (const m of rac) await c.query(`update hinh_hoc_cau_hoi set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', $2::text, kiem_may_ghi) where ma_cau = $1`, [m, ghiChu(m)])
  log('câu cũ: rút khỏi kho', rut.length, '(⭐', rut.filter(m => theoCu.has(m)).length + ') · kho rác', rac.length, '(⭐', rac.filter(m => theoCu.has(m)).length + ')')

  // ── 8. Bài nhiều ý ⇒ kho rác · bản luyện tự chép ⇒ bỏ qua ───────────────────────────────────────────────────────────────
  const nY = (await c.query(`update hinh_hoc_bai_y set xoa_at = now(), updated_at = now() where dang_chinh = any($1) and xoa_at is null`, [BAI])).rowCount
  const hl = await q(`select id, mo_hinh_id, da_duyet from hinh_bai where nguon_ma_cau = any($1) and bo_qua_at is null`, [cuSong])
  if (hl.some(b => b.mo_hinh_id || b.da_duyet)) throw new Error('có bản luyện đã gán mô hình / đã duyệt')
  for (const b of hl) await c.query(`select public.fn_hl_bo_qua_bai($1, $2)`, [b.id, LY])
  log('bài nhiều ý vào kho rác:', nY, '· bản luyện bỏ qua:', hl.length)

  // ── 9. Hai bài + lý thuyết ─────────────────────────────────────────────────────────────────────────────────────────────
  const lt = Object.fromEntries((await q(`select ma_bai, noi_dung from hinh_hoc_bai_ly_thuyet where ma_bai = any($1)`, [BAI])).map(r => [r.ma_bai, r.noi_dung]))
  for (const [nhom, bai] of [['NNB02437', 'HH00106'], ['NNB02436', 'HH00107']]) {
    const n = (await c.query(`update dai_bdm_nhom set ly_thuyet = $2 where id = $1 and coalesce(ly_thuyet, '') = ''`, [nhom, lt[bai]])).rowCount
    if (n !== 1) throw new Error(`lý thuyết nhóm ${nhom} không còn trống`)
  }
  await c.query(`update hinh_hoc_bai set chu_de_id = null, da_duyet = false, duyet_boi = null, duyet_at = null,
                   ten_bai = ten_bai || ' — ĐÃ CHUYỂN sang Hình giải tích (Diện tích và chu vi của hình tròn)'
                 where ma_bai = any($1) and ten_bai not like '%ĐÃ CHUYỂN%'`, [BAI])

  // ── 10. Kiểm ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const k = (await q(`select
      (select count(*) from hgt_cau_hoi where ma_cau = any($1)) moi,
      (select count(*) from hgt_cau_hoi where ma_cau = any($1) and da_duyet) duyet,
      (select count(*) from hgt_bdm_gan_cau where ma_cau = any($1)) gan,
      (select count(*) from kho_cau_tag where kho = 'hgt' and ma = any($1)) sao,
      (select count(*) from hinh_hoc_cau_hoi where dang_chinh = any($2) and xoa_at is null and not rut_khoi_kho) hinh_con_trong_kho,
      (select count(*) from kho_cau_tag g where g.kho = 'hinh_hoc' and (g.ma in (select ma_cau from hinh_hoc_cau_hoi where dang_chinh = any($2))
                                                                     or g.ma in (select ma_bai_y from hinh_hoc_bai_y where dang_chinh = any($2)))) sao_hinh_con`,
    [plan.map(p => p.moi), BAI]))[0]
  log('kiểm:', k)
  if (+k.moi !== plan.length || +k.gan !== gan.length || +k.duyet !== gan.length || +k.sao !== plan.length || +k.hinh_con_trong_kho !== 0 || +k.sao_hinh_con !== 0)
    throw new Error('kiểm lệch')

  fs.writeFileSync(`${D}/so-ma.json`, JSON.stringify(plan.map(p => ({ cu: p.cu, nguon: p.tag_src, tach: p.tach, moi: p.moi, dang: p.dang || null, chac: p.chac })), null, 1))
  if (GHI) { await c.query('commit'); log('ĐÃ GHI') } else { await c.query('rollback'); log('chạy thử — ROLLBACK') }
} catch (e) {
  await c.query('rollback').catch(() => {})
  console.error('LỖI — ROLLBACK:', e.message)
  process.exitCode = 1
} finally { await c.end() }
