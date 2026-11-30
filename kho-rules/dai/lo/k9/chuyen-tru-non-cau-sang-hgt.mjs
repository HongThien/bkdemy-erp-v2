// chuyen-tru-non-cau-sang-hgt.mjs [--ghi] — K9 (Thùy 30/11: "Chuyển câu sang hgt"; "Chuyển 9 câu"): chuyển 9 câu HÌNH TRỤ – NÓN – CẦU của đề giữa kì II
// từ kho Đại (dai_cau_hoi, mã T109…) sang kho hgt (hgt_cau_hoi, mã T309…), vì chủ đề NCD00164 của bản đồ nằm ở nhánh hgt.
// Hai kho là hai bảng, mã khác tiền tố ⇒ KHÔNG giữ được mã: tạo câu mới ở hgt (chép nguyên nội dung), đổi dòng của đề sang mã mới, câu cũ vào KHO RÁC
// (xoa_at — không xoá cứng, mã cũ không cấp lại). Ngoại lệ của luật mã gốc bất biến, Thùy đã gật riêng cho đúng 9 câu này (câu mới 21–27/11, chưa duyệt,
// chưa gán dạng, chưa có bài làm). Một transaction; mặc định CHẠY THỬ (ROLLBACK).
//   node --env-file=.env kho-rules/dai/lo/k9/chuyen-tru-non-cau-sang-hgt.mjs            (thử)
//   node --env-file=.env kho-rules/dai/lo/k9/chuyen-tru-non-cau-sang-hgt.mjs --ghi      (ghi thật; ghi bảng mã cũ → mới ra chuyen-tru-non-cau-3011.json)
import fs from 'node:fs'; import path from 'node:path'
import pg from 'pg'
import { bien } from '../../../../scripts/kho/cau-hinh.mjs'
const GHI = process.argv.includes('--ghi')
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const MA = ['T1090000002461', 'T1090000002487', 'T1090000002492', 'T1090000002506', 'T1090000002523', 'T1090000002577', 'T1090000002583', 'T1090000002623', 'T1090000002642']
const CHO = 'T309000000' // dạng chờ của kho hgt khối 9 (_kho_dang_cho)
const RE = '(hình trụ|hình nón|hình cầu|mặt cầu|khối trụ|khối nón|khối cầu)'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? bien('DATABASE_URL').gia_tri, ssl: { rejectUnauthorized: false } })
await c.connect()
const q = async (s, p = []) => (await c.query(s, p)).rows
let ma = 0
try {
  await c.query('begin'); await c.query("set local statement_timeout='60s'")
  // ── rào: đúng 9 câu, còn sống, chưa duyệt, chưa gán, mỗi câu đúng 1 dòng trong đề, không ở bài trên app / ô chấm ──
  const cu = await q(`select c.ma_cau, c.dang_chinh, c.da_duyet, c.xoa_at, c.noi_dung ~* $2 dung_chu_de, c.parent_ma_cau, c.ma_cum,
      (select count(*)::int from tai_lieu_cau t where t.ma_cau=c.ma_cau) so_de,
      (select count(*)::int from dai_bdm_gan_cau g where g.ma_cau=c.ma_cau) + (select count(*)::int from dai_bdm_de_xuat g where g.ma_cau=c.ma_cau)
        + (select count(*)::int from dai_bdm_cau_thieu_dang g where g.ma_cau=c.ma_cau) + (select count(*)::int from dai_bdm_kho_ds g where g.ma_cau=c.ma_cau) so_bdm,
      (select count(*)::int from bai_test_cau b where b.ma_cau=c.ma_cau) + (select count(*)::int from gami_session_problems b where b.ma_cau=c.ma_cau) so_dung,
      (select count(*)::int from dai_cau_hoi k where k.parent_ma_cau=c.ma_cau) so_ban_sao
    from dai_cau_hoi c where c.ma_cau = any($1) order by c.ma_cau for update`, [MA, RE])
  if (cu.length !== MA.length) throw new Error(`chỉ thấy ${cu.length}/${MA.length} câu ở dai_cau_hoi`)
  for (const r of cu) {
    const loi = [r.xoa_at && 'đã ở kho rác', r.da_duyet && 'đã duyệt', !r.dung_chu_de && 'đề không có chữ trụ / nón / cầu', r.dang_chinh !== 'T109000000' && `dạng ${r.dang_chinh} (không phải dạng chờ)`,
      r.so_de !== 1 && `nằm ở ${r.so_de} dòng tai_lieu_cau (cần đúng 1)`, r.so_bdm && `đã có ${r.so_bdm} dòng gán / đề xuất bản đồ`, r.so_dung && 'đang dùng ở bài trên app / ô chấm',
      r.so_ban_sao && 'có bản sao', (r.parent_ma_cau || r.ma_cum) && 'có câu gốc / cụm'].filter(Boolean)
    if (loi.length) throw new Error(`${r.ma_cau}: ${loi.join('; ')} — dừng, không chuyển gì`)
  }
  // ── cấp mã mới: cùng hai khoá với _kho_insert.mjs / fn_bdm_nhap_cau ──
  await c.query(`select pg_advisory_xact_lock(hashtextextended($1, 0))`, [`macau:hgt:${CHO}`])
  await c.query(`select pg_advisory_xact_lock(hashtext($1))`, [`hgt_cau_hoi:${CHO}`])
  if (!(await q(`select 1 from hgt_ban_do where ma_dang=$1`, [CHO])).length) throw new Error('hgt_ban_do không có dạng chờ ' + CHO)
  let stt = (await q(`select coalesce(max(nullif(substring(ma_cau from ${CHO.length + 1}), '')::int), 0) + 1 nxt from hgt_cau_hoi where ma_cau like $1 || '%' and substring(ma_cau from ${CHO.length + 1}) ~ '^[0-9]+$'`, [CHO]))[0].nxt
  const bang = []
  for (const r of cu) {
    const moi = CHO + String(stt++).padStart(3, '0')
    // 1) câu mới ở hgt — chép nguyên mọi cột nội dung; dạng = dạng chờ hgt K9; chưa duyệt
    const ins = await c.query(`insert into hgt_cau_hoi (ma_cau, dang_chinh, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, created_at, nguon, nguon_giai, clone_method,
        da_duyet, giai_method, loi_giai_ai, dap_an_ai, ai_model, ai_de_xuat_at, kiem_may, kiem_may_at, kiem_may_boi, kiem_may_ghi, dang_ai_de_xuat, kiem_may_lo, ten_de_goc, nguon_loai, muc_cau)
      select $2, $3, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, created_at, nguon, nguon_giai, clone_method,
        false, giai_method, loi_giai_ai, dap_an_ai, ai_model, ai_de_xuat_at, kiem_may, kiem_may_at, kiem_may_boi, kiem_may_ghi, $3, kiem_may_lo, ten_de_goc, nguon_loai, muc_cau
      from dai_cau_hoi where ma_cau=$1`, [r.ma_cau, moi, CHO])
    if (ins.rowCount !== 1) throw new Error(`${r.ma_cau}: chèn hgt ${ins.rowCount} dòng`)
    // 2) dòng của đề trỏ sang mã mới
    const tl = await q(`update tai_lieu_cau t set ma_cau=$2 where t.ma_cau=$1 returning (select p.tai_lieu_id from tai_lieu_phan p where p.id=t.phan_id) de`, [r.ma_cau, moi])
    if (tl.length !== 1) throw new Error(`${r.ma_cau}: đổi ${tl.length} dòng tai_lieu_cau`)
    // 3) hai mục JSON của đề khoá theo mã câu (nhãn câu, cảnh báo câu) + bump updated_at của đề
    for (const muc of ['nhanCau', 'canhBaoCau']) {
      await c.query(`update tai_lieu set cau_hinh = jsonb_set(cau_hinh, array['deThi', $4], ((cau_hinh #> array['deThi', $4]) - $2) || jsonb_build_object($3::text, cau_hinh #> array['deThi', $4, $2]))
        where id=$1 and (cau_hinh #> array['deThi', $4]) ? $2`, [tl[0].de, r.ma_cau, moi, muc])
    }
    // đề xác định kho của câu bằng cau_hinh.nhanhByCau[mã] (_de_thi_kho; không ghi = kho Đại) ⇒ câu hgt phải khai 'hinh_gt' như ghi.mjs vẫn làm
    await c.query(`update tai_lieu set cau_hinh = jsonb_set(cau_hinh, '{nhanhByCau}', coalesce(cau_hinh -> 'nhanhByCau', '{}'::jsonb) || jsonb_build_object($2::text, 'hinh_gt')), updated_at=now() where id=$1`, [tl[0].de, moi])
    const con = (await q(`select (cau_hinh::text like '%' || $2 || '%') con from tai_lieu where id=$1`, [tl[0].de, r.ma_cau]))[0].con
    if (con) throw new Error(`${r.ma_cau}: cấu hình đề ${tl[0].de} vẫn còn nhắc mã cũ`)
    // 4) nhãn nguồn hình
    const nh = await c.query(`update kho_hinh_nguon set kho='hgt', ma_cau=$2 where kho='dai' and ma_cau=$1`, [r.ma_cau, moi])
    // 5) câu cũ vào kho rác
    const xoa = await c.query(`update dai_cau_hoi set xoa_at=now() where ma_cau=$1 and xoa_at is null`, [r.ma_cau])
    if (xoa.rowCount !== 1) throw new Error(`${r.ma_cau}: không đưa được vào kho rác`)
    bang.push({ cu: r.ma_cau, moi, de: tl[0].de, nhan_hinh: nh.rowCount })
  }
  // ── kiểm sau: nội dung khớp từng câu; đề thấy câu mới ở kho hgt, không câu nào "đã xoá" ──
  for (const b of bang) {
    const k = (await q(`select (a.noi_dung = h.noi_dung and a.loi_giai is not distinct from h.loi_giai and a.dap_an is not distinct from h.dap_an and a.anh_de is not distinct from h.anh_de
        and a.loai_cau = h.loai_cau and a.created_at = h.created_at) khop, h.kho, h.da_duyet, h.xoa_at, a.xoa_at is not null cu_xoa from dai_cau_hoi a, hgt_cau_hoi h where a.ma_cau=$1 and h.ma_cau=$2`, [b.cu, b.moi]))[0]
    if (!k || !k.khop || k.kho !== 'hgt' || k.da_duyet || k.xoa_at || !k.cu_xoa) throw new Error(`${b.cu} → ${b.moi}: kiểm sau không khớp ${JSON.stringify(k)}`)
    const d = await q(`select stt, ma_cau, kho, xoa from fn_de_thi_cau($1)`, [b.de])
    const dong = d.find((x) => x.ma_cau === b.moi)
    if (!dong || dong.kho !== 'hgt' || dong.xoa || d.some((x) => x.ma_cau === b.cu) || d.some((x) => x.xoa)) throw new Error(`đề ${b.de}: fn_de_thi_cau không thấy ${b.moi} ở kho hgt / còn mã cũ / có câu đã xoá — ${JSON.stringify(dong)}`)
    b.stt = dong.stt; b.so_cau_de = d.length
    b.ten_de = (await q(`select ten from tai_lieu where id=$1`, [b.de]))[0].ten
  }
  for (const b of bang) console.log(`  ${b.cu} → ${b.moi} · câu ${b.stt}/${b.so_cau_de} · ${b.ten_de.slice(0, 78)}${b.nhan_hinh ? ' · nhãn hình ' + b.nhan_hinh : ''}`)
  console.log(`${GHI ? 'GHI THẬT' : 'CHẠY THỬ (sẽ ROLLBACK)'} — chuyển ${bang.length} câu dai → hgt · đổi ${bang.length} dòng đề · ${bang.length} câu cũ vào kho rác`)
  if (GHI) { await c.query('commit'); fs.writeFileSync(path.join(HERE, 'chuyen-tru-non-cau-3011.json'), JSON.stringify(bang.map(({ cu, moi, de, ten_de, stt }) => ({ cu, moi, de, ten_de, stt })), null, 1) + '\n'); console.log('✔ Đã ghi. Bảng mã cũ → mới: kho-rules/dai/lo/k9/chuyen-tru-non-cau-3011.json') }
  else { await c.query('rollback'); console.log('Đã ROLLBACK — DB không đổi. Thêm --ghi để ghi thật.') }
} catch (e) { ma = 1; try { await c.query('rollback') } catch {} ; console.error('✘ LỖI — đã rollback, DB không đổi:', e.message) } finally { await c.end() }
process.exit(ma)
