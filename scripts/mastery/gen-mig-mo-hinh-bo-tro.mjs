// Sinh migration 3 "mô hình Hình–Luyện vào luồng bổ trợ Yếu" từ THÂN HÀM / VIEW ĐANG CHẠY. Chỉ ĐỌC DB.
// Dùng: node gen-mig3.mjs <file .sql ra>
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(process.cwd() + '/')
const pg = require('pg')
const env = Object.fromEntries(readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: env.DATABASE_URL_RO ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
await db.query('begin read only')
const TEN = ['_kho_nhanh_cua_dang', '_btyeu_la_hinh_mh', '_mastery_luot_do_hinh_luyen', '_btk_nhom_hs', 'fn_btk_goi_y', 'fn_btk_goi_y_tat_ca', 'fn_btk_dang_nhom', 'fn_btk_luu', '_btk_duyet_chay', '_btnhe_dang_chot']
const F = {}
for (const t of TEN) {
  const r = await db.query(`select pg_get_functiondef(p.oid) def, md5(pg_get_functiondef(p.oid)) md5, p.oid::regprocedure::text sig from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname = $1`, [t])
  if (r.rows.length !== 1) throw new Error(`${t}: ${r.rows.length} bản`)
  F[t] = r.rows[0]
}
const V = {}
for (const v of ['hmh_ban_do', 'hmh_cau_hoi']) {
  const r = await db.query(`select pg_get_viewdef('public.${v}'::regclass, true) def, md5(pg_get_viewdef('public.${v}'::regclass, true)) md5`)
  V[v] = r.rows[0]
}
await db.query('rollback'); await db.end()

const thay = (ten, def, cu, moi) => {
  const n = def.split(cu).length - 1
  if (n !== 1) throw new Error(`${ten}: chuỗi cần thay khớp ${n} lần (phải đúng 1): «${cu.slice(0, 90)}»`)
  return def.replace(cu, () => moi)
}
const GOC = `la_mo_hinh is distinct from false`   // nút mà fn_hl_goc_mo_hinh dừng lại = mô hình GỐC

// ── registry: mã mô hình gốc là một "dạng" của nhánh hinh_mo_hinh
let nhanh = F._kho_nhanh_cua_dang.def
nhanh = thay('_kho_nhanh_cua_dang', nhanh, `then 'hinh_mo_hinh' -- 14/10: bài mô hình = KP (ma_dang = hinh_baitoan.ma)`,
  `then 'hinh_mo_hinh' -- 14/10: bài mô hình = KP (ma_dang = hinh_baitoan.ma)
              when p_mon not in ('KHTN', 'Vật lý', 'Hóa học', 'Tiếng Anh', 'TSA') and exists (select 1 from hinh_mo_hinh where ma = p_ma_dang and ${GOC}) then 'hinh_mo_hinh' -- 30/11: MÔ HÌNH gốc (MH.nnn) = cấp đo chính, bổ trợ trên giấy`)

let laHinh = F._btyeu_la_hinh_mh.def
laHinh = thay('_btyeu_la_hinh_mh', laHinh, `exists (select 1 from hinh_baitoan where ma = p_ma_dang)`,
  `(exists (select 1 from hinh_baitoan where ma = p_ma_dang)
      or exists (select 1 from hinh_mo_hinh where ma = p_ma_dang and ${GOC}))   /* 30/11: mã mô hình gốc cũng học giấy + đo ở đường Hình–Luyện */`)

// ── mastery: bài test bổ trợ giấy theo mô hình (bai_test_cau.ma_dang = MH.nnn) tính vào mô hình
let luot = F._mastery_luot_do_hinh_luyen.def
luot = thay('_mastery_luot_do_hinh_luyen', luot, `hb.id, null::uuid\n`, `hb.id, mx.id\n`)
luot = thay('_mastery_luot_do_hinh_luyen', luot, `      join hinh_baitoan hb on hb.ma = btc.ma_dang\n`,
  `      left join hinh_baitoan hb on hb.ma = btc.ma_dang\n      left join hinh_mo_hinh mx on hb.id is null and mx.ma = btc.ma_dang   /* 30/11: bổ trợ giấy theo mô hình — câu = một bài kho, ma_dang = MH.nnn */\n`)
luot = thay('_mastery_luot_do_hinh_luyen', luot, `     where bl.hoc_sinh_id = any(p_hs) and blc.verdict is not null\n       and not exists (select 1 from gami_grades gx`,
  `     where bl.hoc_sinh_id = any(p_hs) and blc.verdict is not null and (hb.id is not null or mx.id is not null)\n       and not exists (select 1 from gami_grades gx`)

// ── popup / lưu / duyệt / sau giờ
let nhomHs = F._btk_nhom_hs.def
nhomHs = thay('_btk_nhom_hs', nhomHs, `coalesce(nb.ten, hh.ten_bai, m.nut), coalesce(ch.ten, case when hh.ma_bai is not null then 'Hình học' end),`,
  `coalesce(nb.ten, hh.ten_bai, 'Mô hình · ' || mhl.ten, m.nut), coalesce(ch.ten, case when hh.ma_bai is not null or mhl.id is not null then 'Hình học' end),`)
nhomHs = thay('_btk_nhom_hs', nhomHs, `    left join hinh_hoc_bai hh on hh.ma_bai = m.nut\n`,
  `    left join hinh_hoc_bai hh on hh.ma_bai = m.nut\n    left join hinh_mo_hinh mhl on mhl.ma = m.nut and mhl.${GOC}   /* 30/11: mô hình Hình–Luyện "tính như nhóm" */\n`)
nhomHs = thay('_btk_nhom_hs', nhomHs, `and (nb.id is not null or hh.ma_bai is not null) and public.la_thanh_vien()`,
  `and (nb.id is not null or hh.ma_bai is not null or mhl.id is not null) and public.la_thanh_vien()`)

// Khuôn chung: nguồn "dạng của nhóm" = ô cấp dạng + (30/11) ô cấp nhóm của MÔ HÌNH — mô hình là dạng duy nhất của chính nó
const dangCuaNhom = (ten, def) => {
  def = thay(ten, def, `array['dang'], 5, 5, 3)`, `array['dang', 'nhom'], 5, 5, 3)`)
  def = thay(ten, def, `left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut`,
    `left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.${GOC}   /* 30/11: mô hình = dạng duy nhất của chính nó */`)
  def = thay(ten, def, `coalesce(hh.ma_bai, db.nhom_id)`, `coalesce(hh.ma_bai, db.nhom_id, mhl.ma)`)
  return def
}
let goiY = dangCuaNhom('fn_btk_goi_y', F.fn_btk_goi_y.def)
goiY = thay('fn_btk_goi_y', goiY, `     where m.cap = 'dang' group by 1`, `     where (m.cap = 'dang' or mhl.id is not null) group by 1`)
let goiYTc = dangCuaNhom('fn_btk_goi_y_tat_ca', F.fn_btk_goi_y_tat_ca.def)
goiYTc = thay('fn_btk_goi_y_tat_ca', goiYTc, `       where m.cap = 'dang' group by 1`, `       where (m.cap = 'dang' or mhl.id is not null) group by 1`)

// ── popup: mô hình ghi rõ số bài kho IN ĐƯỢC; kho < 3 bài (không đủ 1 luyện + chừa 2 cho test) thì KHÔNG tick sẵn — tránh mở ca rỗng
const KB = `left join lateral (select count(*)::int as k from hmh_cau_hoi c where z.cha = 'Hình học' and c.dang_chinh = z.ma and c.kho_chuan and c.xoa_at is null
                                    and exists (select 1 from hinh_mo_hinh mh1 where mh1.ma = z.ma and mh1.${GOC})) kb on true`
const CHA = `'cha', z.cha || case when exists (select 1 from hinh_mo_hinh mh2 where mh2.ma = z.ma and mh2.${GOC}) then ' · kho ' || kb.k || ' bài in được' else '' end,`
const TICK = `'tick', z.muc = 'yeu' and not (exists (select 1 from hinh_mo_hinh mh3 where mh3.ma = z.ma and mh3.${GOC}) and kb.k < 3))`
goiY = thay('fn_btk_goi_y', goiY, `'cha', z.cha,`, CHA)
goiY = thay('fn_btk_goi_y', goiY, `'tick', z.muc = 'yeu')`, TICK)
goiY = thay('fn_btk_goi_y', goiY, `from (select * from nh order by score, ten limit 5) z left join dg on dg.nhom = z.ma)`, `from (select * from nh order by score, ten limit 5) z left join dg on dg.nhom = z.ma ${KB})`)
goiYTc = thay('fn_btk_goi_y_tat_ca', goiYTc, `'cha', z.cha,`, CHA)
goiYTc = thay('fn_btk_goi_y_tat_ca', goiYTc, `'tick', z.muc = 'yeu')`, TICK)
goiYTc = thay('fn_btk_goi_y_tat_ca', goiYTc, `      from nh z left join dg on dg.nhom = z.ma
`, `      from nh z left join dg on dg.nhom = z.ma ${KB}
`)

let duyet = dangCuaNhom('_btk_duyet_chay', F._btk_duyet_chay.def)
duyet = thay('_btk_duyet_chay', duyet, `     where m.cap = 'dang'\n  ),`, `     where (m.cap = 'dang' or mhl.id is not null)\n  ),`)
let nheChot = dangCuaNhom('_btnhe_dang_chot', F._btnhe_dang_chot.def)
nheChot = thay('_btnhe_dang_chot', nheChot, `array['dang', 'nhom'], 5, 5, 3) where cap = 'dang'`,
  `array['dang', 'nhom'], 5, 5, 3) x0
     where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.${GOC}))`)

let dangNhom = F.fn_btk_dang_nhom.def
dangNhom = thay('fn_btk_dang_nhom', dangNhom, `    select hh.ma_bai, 0 from hinh_hoc_bai hh where hh.ma_bai = p_nhom\n`,
  `    select hh.ma_bai, 0 from hinh_hoc_bai hh where hh.ma_bai = p_nhom
    union all   /* 30/11: mô hình Hình–Luyện — không có dạng bên dưới, chính nó là mục duy nhất */
    select mh.ma, 0 from hinh_mo_hinh mh where mh.ma = p_nhom and mh.${GOC}\n`)
dangNhom = thay('fn_btk_dang_nhom', dangNhom, `array['dang'], 5, 5, 3) where cap = 'dang')`,
  `array['dang', 'nhom'], 5, 5, 3) x0
             where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.${GOC})))`)

let luu = F.fn_btk_luu.def
luu = thay('fn_btk_luu', luu, `'ten', coalesce(m.ten, nb.ten, hh.ten_bai, x.ma), 'cha', coalesce(m.cha, ch.ten),`,
  `'ten', coalesce(m.ten, nb.ten, hh.ten_bai, 'Mô hình · ' || mhl.ten, x.ma), 'cha', coalesce(m.cha, ch.ten),`)
luu = thay('fn_btk_luu', luu, `    left join hinh_hoc_bai hh on hh.ma_bai = x.ma\n   where nb.id is not null or hh.ma_bai is not null;`,
  `    left join hinh_hoc_bai hh on hh.ma_bai = x.ma\n    left join hinh_mo_hinh mhl on mhl.ma = x.ma and mhl.${GOC}   /* 30/11: mô hình Hình–Luyện */\n   where nb.id is not null or hh.ma_bai is not null or mhl.id is not null;`)

const chot = TEN.map((t) => `     or md5(pg_get_functiondef('public.${F[t].sig.replace(/'/g, "''")}'::regprocedure)) <> '${F[t].md5}'`).join('\n').replace(/^\s+or /, '  if ')
const sql = `-- 30/11/2026 · Thùy: mô hình Hình–Luyện "tính như nhóm" ⇒ CHỌN ĐƯỢC trong popup Bổ trợ và đi CHUNG luồng Yếu (duyệt phương án 30/11 — spec-bo-tro.md §7.5a).
-- VÌ SAO: luồng bổ trợ là "nhóm quyết, DẠNG thực thi" + lấy câu theo dạng từ kho câu; mô hình không có dạng trong lõi và kho của nó là bài kho nhiều ý
--   (hinh_bai → hinh_y) ⇒ chỉ cho tick thì ca rỗng. Hệ đã có sẵn cổng nối "nhánh hinh_mo_hinh" (14/10: dạng = bài mô hình, dạy + chấm trên GIẤY,
--   view hmh_ban_do / hmh_cau_hoi, fn_btyeu_in_sinh_hinh, app HS báo "học trên giấy") ⇒ mở rộng đúng cổng đó, KHÔNG dựng đường mới:
-- LÀM GÌ:
--   (1) mã MÔ HÌNH GỐC (MH.nnn) là một "dạng" của nhánh hinh_mo_hinh: _kho_nhanh_cua_dang · _btyeu_la_hinh_mh · view hmh_ban_do (tên "Mô hình · …").
--   (2) kho câu của "dạng" đó = BÀI KHO của cây mô hình, MỘT bài = MỘT câu (đề nguyên văn đủ ý + lời giải ghép từng ý): view hmh_cau_hoi.
--       Bài thiếu lời giải ở bất kỳ ý nào ⇒ kho_chuan = false ⇒ không tự chọn (TA không có gì để chấm). Bài bị bỏ qua ⇒ xoa_at.
--   (3) popup / lưu / duyệt / sau giờ nhận mô hình: _btk_nhom_hs · fn_btk_goi_y · fn_btk_goi_y_tat_ca · fn_btk_dang_nhom · fn_btk_luu · _btk_duyet_chay ·
--       _btnhe_dang_chot. Mô hình vào case như MỘT dòng bo_tro_yeu_dang mã MH.nnn (nó là "dạng" duy nhất của chính nó).
--   (4) test cuối ca (bo_tro_test, ca 📄 giấy) tính mastery mô hình: _mastery_luot_do_hinh_luyen nhận bai_test_cau.ma_dang = MH.nnn.
-- KHÔNG ĐỔI: mọi hàm của ca (in phiếu, đóng ca, nhập Đ/S, app HS / TA) — chúng đã xử lý nhánh hinh_mo_hinh; hành vi với nhóm Đại / bài học Hình–Học.
--   (5) popup ghi số bài kho in được của mô hình; kho < 3 bài (không đủ 1 bài luyện + chừa 2 cho test) thì KHÔNG tick sẵn — tránh mở ca rỗng.
-- GIỚI HẠN ĐÃ BIẾT: chấm theo BÀI (Đúng / Sai một bài), chưa theo từng ý · chưa né bài em đã làm ở MT / BTVN (chỉ né trong cùng ca) ·
--   Kết quả tuần của bổ trợ + Mục tiêu tuần Phần 2 chưa hiện mô hình · MH.126 / MH.132 chưa có lời giải ⇒ phiếu báo "chưa có câu".
-- MẤT GÌ: không xoá gì. Sinh bằng gen-mig3.mjs từ thân hàm / view ĐANG CHẠY; chốt chặn dưới dừng nếu phiên khác đã đổi sau lúc sinh.
do $chk$ begin
${chot} then
    raise exception 'Hàm bổ trợ / registry đã bị đổi sau lúc sinh migration — sinh lại từ bản đang chạy';
  end if;
  if md5(pg_get_viewdef('public.hmh_ban_do'::regclass, true)) <> '${V.hmh_ban_do.md5}' or md5(pg_get_viewdef('public.hmh_cau_hoi'::regclass, true)) <> '${V.hmh_cau_hoi.md5}' then
    raise exception 'View hmh_ban_do / hmh_cau_hoi đã bị đổi sau lúc sinh migration — sinh lại';
  end if;
end $chk$;

create or replace view public.hmh_ban_do with (security_invoker = true) as
${V.hmh_ban_do.def.trimEnd().replace(/;$/, '')}
UNION ALL   -- 30/11: MÔ HÌNH gốc là một "dạng" (cấp đo chính của Hình–Luyện)
 SELECT g.ma AS ma_dang,
    'Mô hình · '::text || btrim(g.ten) AS ten_dang,
    g.khoi,
    NULL::text AS ma_chu_de,
    NULL::text AS ten_chu_de,
    NULL::text AS ma_chuyen_de,
    'Hình · mô hình — dạy và chấm trên giấy'::text AS ten_chuyen_de,
    NULL::smallint AS muc_do
   FROM hinh_mo_hinh g
  WHERE g.${GOC};

create or replace view public.hmh_cau_hoi with (security_invoker = true) as
${V.hmh_cau_hoi.def.trimEnd().replace(/;$/, '')}
UNION ALL   -- 30/11: kho của MÔ HÌNH gốc = bài kho nhiều ý của cả cây; MỘT bài kho = MỘT câu (đề nguyên văn + lời giải ghép từng ý)
 SELECT bk.ma_bai AS ma_cau,
    g.ma AS dang_chinh,
    NULL::text AS ma_cum,
    NULLIF(btrim(bk.de_bai), ''::text) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(yy.loi_giai, 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    yy.loi_giai,
    COALESCE(NULLIF(btrim(bk.anh_de), ''::text), yy.anh_de) AS anh_de,
    yy.anh_loi_giai AS anh_dap_an,
    COALESCE(yy.du, false) AS kho_chuan,
    COALESCE(bk.da_duyet, false) AS da_duyet,
    bk.bo_qua_at AS xoa_at,
    1::smallint AS thu_tu,
    bk.created_at
   FROM hinh_bai bk
     JOIN hinh_mo_hinh g ON g.id = fn_hl_goc_mo_hinh(bk.mo_hinh_id)
     LEFT JOIN LATERAL ( SELECT string_agg(concat(
                    CASE WHEN NULLIF(btrim(y.nhan_hien_thi), ''::text) IS NOT NULL THEN btrim(y.nhan_hien_thi) || ') '::text END,
                    COALESCE(NULLIF(btrim(y.loi_giai), ''::text), 'Đáp án: '::text || btrim(y.dap_an))), E'\\n\\n'::text ORDER BY y.thu_tu)
                    FILTER (WHERE COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS loi_giai,
            count(*) > 0 AND bool_and(COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS du,
            (array_agg(btrim(y.anh_de) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_de), ''::text) IS NOT NULL))[1] AS anh_de,
            (array_agg(btrim(y.anh_loi_giai) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_loi_giai), ''::text) IS NOT NULL))[1] AS anh_loi_giai
           FROM hinh_y y
          WHERE y.bai_id = bk.id) yy ON true
  WHERE bk.mo_hinh_id IS NOT NULL;

${[nhanh, laHinh, luot, nhomHs, goiY, goiYTc, dangNhom, luu, duyet, nheChot].map((d) => d.trimEnd() + ';').join('\n\n')}
`
writeFileSync(process.argv[2], sql)
console.log('đã ghi', process.argv[2], sql.length, 'ký tự')
