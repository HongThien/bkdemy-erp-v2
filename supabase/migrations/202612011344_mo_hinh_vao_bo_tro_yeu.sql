-- 30/11/2026 · Thùy: mô hình Hình–Luyện "tính như nhóm" ⇒ CHỌN ĐƯỢC trong popup Bổ trợ và đi CHUNG luồng Yếu (duyệt phương án 30/11 — spec-bo-tro.md §7.5a).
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
  if md5(pg_get_functiondef('public._kho_nhanh_cua_dang(text,text)'::regprocedure)) <> 'b8f9276a4824fc93d18d694ea464d2ad'
     or md5(pg_get_functiondef('public._btyeu_la_hinh_mh(text)'::regprocedure)) <> '7c0ed68c57c3d38a2a29c638282a22bd'
     or md5(pg_get_functiondef('public._mastery_luot_do_hinh_luyen(uuid[],boolean,timestamp with time zone,timestamp with time zone)'::regprocedure)) <> 'ab14a5a6eaceebc5cd8e2c3987629a5c'
     or md5(pg_get_functiondef('public._btk_nhom_hs(uuid[],text)'::regprocedure)) <> 'da840886ff6758b8b35d4817b2eece30'
     or md5(pg_get_functiondef('public.fn_btk_goi_y(uuid,text)'::regprocedure)) <> '6c3e9f98efe381df95f71bace542f6fd'
     or md5(pg_get_functiondef('public.fn_btk_goi_y_tat_ca(uuid,text)'::regprocedure)) <> '9f62f04766b42123ae8370bfa7453325'
     or md5(pg_get_functiondef('public.fn_btk_dang_nhom(uuid,text,text)'::regprocedure)) <> '8fafa9b8b65e4ffb7c105ab725f41cae'
     or md5(pg_get_functiondef('public.fn_btk_luu(uuid,uuid,text,text[],integer,integer,text)'::regprocedure)) <> 'b6cb75c8c795ef782a0ccfeaf02c1aba'
     or md5(pg_get_functiondef('public._btk_duyet_chay(uuid)'::regprocedure)) <> 'c9dd03f19d66f7defc6a6e20937ae2e8'
     or md5(pg_get_functiondef('public._btnhe_dang_chot(uuid,text)'::regprocedure)) <> '11bca22254580bd81fcaf7e4454b85a1' then
    raise exception 'Hàm bổ trợ / registry đã bị đổi sau lúc sinh migration — sinh lại từ bản đang chạy';
  end if;
  if md5(pg_get_viewdef('public.hmh_ban_do'::regclass, true)) <> 'ad99d35259bf1329c90b4c1dd3cb7fde' or md5(pg_get_viewdef('public.hmh_cau_hoi'::regclass, true)) <> 'dd036e3f0044510fa362a3ef667ff679' then
    raise exception 'View hmh_ban_do / hmh_cau_hoi đã bị đổi sau lúc sinh migration — sinh lại';
  end if;
end $chk$;

create or replace view public.hmh_ban_do with (security_invoker = true) as
 SELECT b.ma AS ma_dang,
    (btrim(mh.ten) || ' · bài '::text) || COALESCE(NULLIF(regexp_replace(split_part(b.ma, '.'::text, 4), '^0+'::text, ''::text), ''::text), split_part(b.ma, '.'::text, 4)) AS ten_dang,
    mh.khoi,
    NULL::text AS ma_chu_de,
    NULL::text AS ten_chu_de,
    NULL::text AS ma_chuyen_de,
    'Hình · mô hình — dạy và chấm trên giấy'::text AS ten_chuyen_de,
    b.cap AS muc_do
   FROM hinh_baitoan b
     JOIN hinh_mo_hinh mh ON mh.id = b.mo_hinh_id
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
  WHERE g.la_mo_hinh is distinct from false;

create or replace view public.hmh_cau_hoi with (security_invoker = true) as
 SELECT b.ma AS ma_cau,
    b.ma AS dang_chinh,
    NULL::text AS ma_cum,
    NULLIF(btrim(concat_ws('
'::text, NULLIF(btrim(fn_hl_gia_thiet_hieu_luc(b.id)), ''::text), NULLIF(btrim(b.phat_bieu), ''::text))), ''::text) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(NULLIF(btrim(g.loi_giai), ''::text), 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    NULLIF(btrim(g.loi_giai), ''::text) AS loi_giai,
    COALESCE(NULLIF(btrim(b.anh_chuan), ''::text), NULLIF(btrim(mh.anh_cau_hinh), ''::text)) AS anh_de,
    NULLIF(btrim(g.anh_loi_giai), ''::text) AS anh_dap_an,
    true AS kho_chuan,
    true AS da_duyet,
    NULL::timestamp with time zone AS xoa_at,
    1::smallint AS thu_tu,
    b.created_at
   FROM hinh_baitoan b
     JOIN hinh_mo_hinh mh ON mh.id = b.mo_hinh_id
     LEFT JOIN LATERAL ( SELECT x.loi_giai,
            x.anh_loi_giai
           FROM hinh_cach_giai x
          WHERE x.baitoan_id = b.id
          ORDER BY x.la_mac_dinh DESC NULLS LAST, x.thu_tu
         LIMIT 1) g ON true
UNION ALL
 SELECT (b.ma || '~'::text) || substr(v.id::text, 1, 8) AS ma_cau,
    b.ma AS dang_chinh,
    NULL::text AS ma_cum,
    btrim(v.de_bai) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(NULLIF(btrim(v.loi_giai), ''::text), 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    NULLIF(btrim(v.loi_giai), ''::text) AS loi_giai,
    NULLIF(btrim(v.anh), ''::text) AS anh_de,
    NULLIF(btrim(v.anh_loi_giai), ''::text) AS anh_dap_an,
    true AS kho_chuan,
    true AS da_duyet,
    NULL::timestamp with time zone AS xoa_at,
    COALESCE(v.thu_tu, 1)::smallint AS thu_tu,
    v.created_at
   FROM hinh_baitoan_bien_the v
     JOIN hinh_baitoan b ON b.id = v.baitoan_id
  WHERE COALESCE(btrim(v.de_bai), ''::text) <> ''::text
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
                    COALESCE(NULLIF(btrim(y.loi_giai), ''::text), 'Đáp án: '::text || btrim(y.dap_an))), E'\n\n'::text ORDER BY y.thu_tu)
                    FILTER (WHERE COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS loi_giai,
            count(*) > 0 AND bool_and(COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS du,
            (array_agg(btrim(y.anh_de) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_de), ''::text) IS NOT NULL))[1] AS anh_de,
            (array_agg(btrim(y.anh_loi_giai) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_loi_giai), ''::text) IS NOT NULL))[1] AS anh_loi_giai
           FROM hinh_y y
          WHERE y.bai_id = bk.id) yy ON true
  WHERE bk.mo_hinh_id IS NOT NULL;

CREATE OR REPLACE FUNCTION public._kho_nhanh_cua_dang(p_mon text, p_ma_dang text)
 RETURNS text
 LANGUAGE sql
 STABLE
AS $function$
  select case when p_mon = 'Toán' and p_ma_dang like 'NDB%' then 'bdm'
              when p_mon not in ('KHTN', 'Vật lý', 'Hóa học', 'Tiếng Anh', 'TSA') and exists (select 1 from hgt_ban_do where ma_dang = p_ma_dang) then 'hinh_gt'
              when p_mon not in ('KHTN', 'Vật lý', 'Hóa học', 'Tiếng Anh', 'TSA') and exists (select 1 from hinh_hoc_bai where ma_bai = p_ma_dang) then 'hinh_hoc'
              when p_mon not in ('KHTN', 'Vật lý', 'Hóa học', 'Tiếng Anh', 'TSA') and exists (select 1 from hinh_baitoan where ma = p_ma_dang) then 'hinh_mo_hinh' -- 14/10: bài mô hình = KP (ma_dang = hinh_baitoan.ma)
              when p_mon not in ('KHTN', 'Vật lý', 'Hóa học', 'Tiếng Anh', 'TSA') and exists (select 1 from hinh_mo_hinh where ma = p_ma_dang and la_mo_hinh is distinct from false) then 'hinh_mo_hinh' -- 30/11: MÔ HÌNH gốc (MH.nnn) = cấp đo chính, bổ trợ trên giấy
              else null end
$function$;

CREATE OR REPLACE FUNCTION public._btyeu_la_hinh_mh(p_ma_dang text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select p_ma_dang is not null and (exists (select 1 from hinh_baitoan where ma = p_ma_dang)
      or exists (select 1 from hinh_mo_hinh where ma = p_ma_dang and la_mo_hinh is distinct from false))   /* 30/11: mã mô hình gốc cũng học giấy + đo ở đường Hình–Luyện */
$function$;

CREATE OR REPLACE FUNCTION public._mastery_luot_do_hinh_luyen(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)
 RETURNS TABLE(hoc_sinh_id uuid, luot text, value numeric, t timestamp with time zone, src text, not_ma text, mo_hinh text, chu_de_id text)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  /* 30/11 Thùy: lượt đo Hình–Luyện quy về MÔ HÌNH GỐC của cây (cấp chính). Cùng luật nguồn với _mastery_cells_hinh_tai:
     một lần = một bài làm (phase + buổi / một bài app) · chỉ TEST tính · câu app đã có bản sao ở bảng chấm buổi thì lấy bản chấm buổi.
     not_ma = mã nốt nếu ô chấm / ý đã gắn nốt (NULL = ý chưa gán nốt — không đoán). */
  with m as (
    select g.hoc_sinh_id,
           sp.phase || ':' || coalesce(sp.buoi_hoc_id::text, 'd' || (g.graded_at at time zone 'Asia/Ho_Chi_Minh')::date::text) as luot,
           case g.result when 'correct' then 1.0 when 'partial' then 0.5 else 0 end as value,
           coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) as t,
           sp.phase as src,
           coalesce(sp.hinh_baitoan_id, y.baitoan_id) as bt_id,
           hbk.mo_hinh_id as mh_bai_kho
      from gami_grades g
      join gami_session_problems sp on sp.id = g.problem_id
      left join buoi_hoc bh on bh.id = sp.buoi_hoc_id
      left join hinh_y y on y.id = sp.hinh_y_id
      left join hinh_bai hbk on hbk.id = y.bai_id
     where g.hoc_sinh_id = any(p_hs) and (sp.hinh_baitoan_id is not null or sp.hinh_y_id is not null)
       and (sp.phase in ('et', 'mt') or (p_include_btvn and sp.phase = 'btvn'))
       and (p_since is null or coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) >= p_since)
       and (p_den is null or coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) < p_den)
    union all
    select bl.hoc_sinh_id, 'bl:' || bl.id,
           case blc.verdict when 'correct' then 1.0 when 'partial' then 0.5 else 0 end,
           coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at),
           case when bt.loai in ('et', 'de_thi', 'bo_tro_test', 'bu_test', 'htd_test') then 'et' else 'btvn' end,
           hb.id, mx.id
      from bai_lam_cau blc
      join bai_lam bl on bl.id = blc.bai_lam_id
      join bai_test bt on bt.id = bl.bai_test_id
      join bai_test_cau btc on btc.id = blc.bai_test_cau_id
      left join hinh_baitoan hb on hb.ma = btc.ma_dang
      left join hinh_mo_hinh mx on hb.id is null and mx.ma = btc.ma_dang   /* 30/11: bổ trợ giấy theo mô hình — câu = một bài kho, ma_dang = MH.nnn */
      left join buoi_hoc bh2 on bh2.id = bt.buoi_hoc_id
     where bl.hoc_sinh_id = any(p_hs) and blc.verdict is not null and (hb.id is not null or mx.id is not null)
       and not exists (select 1 from gami_grades gx where gx.bai_lam_cau_id = blc.id)
       and (bt.loai not in ('et', 'de_thi') or bl.trang_thai = 'da_nop')
       and (bt.loai in ('et', 'de_thi', 'bo_tro_test', 'bu_test', 'htd_test') or (p_include_btvn and bt.loai in ('btvn', 'giao_trinh')))
       and (p_since is null or coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at) >= p_since)
       and (p_den is null or coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at) < p_den)
  ),
  mm as (
    select m.hoc_sinh_id, m.luot, m.value, m.t, m.src, hb.ma as not_ma, coalesce(hb.mo_hinh_id, m.mh_bai_kho) as mh_id
      from m left join hinh_baitoan hb on hb.id = m.bt_id
  ),
  goc as materialized (   -- gốc cây tính MỘT lần cho mỗi nút
    select k.mh_id, g.ma, g.chu_de_id
      from (select distinct mm.mh_id from mm where mm.mh_id is not null) k
      join hinh_mo_hinh g on g.id = public.fn_hl_goc_mo_hinh(k.mh_id)
  )
  select mm.hoc_sinh_id, mm.luot, mm.value, mm.t, mm.src, mm.not_ma, goc.ma, goc.chu_de_id
    from mm join goc on goc.mh_id = mm.mh_id
$function$;

CREATE OR REPLACE FUNCTION public._btk_nhom_hs(p_hs uuid[], p_mon text)
 RETURNS TABLE(hoc_sinh_id uuid, ma text, ten text, cha text, score numeric, n bigint, muc text, tin text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.hoc_sinh_id, m.nut, coalesce(nb.ten, hh.ten_bai, 'Mô hình · ' || mhl.ten, m.nut), coalesce(ch.ten, case when hh.ma_bai is not null or mhl.id is not null then 'Hình học' end),
         m.score, m.n, m.muc, m.tin
    from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), p_hs, true, null, null, array['nhom'], 5, 5, 3) m
    left join dai_bdm_nhom nb on nb.id = m.nut
    left join dai_bdm_chuyen_de ch on ch.id = nb.chuyen_de_id
    left join hinh_hoc_bai hh on hh.ma_bai = m.nut
    left join hinh_mo_hinh mhl on mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình Hình–Luyện "tính như nhóm" */
   where public._kho_ban_do_tbl(p_mon) = 'dai_ban_do' and m.cap = 'nhom' and m.score is not null
     and (nb.id is not null or hh.ma_bai is not null or mhl.id is not null) and public.la_thanh_vien()
$function$;

CREATE OR REPLACE FUNCTION public.fn_btk_goi_y(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v jsonb;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  with nh as (select * from public._btk_nhom_hs(array[p_hs], p_mon)),
  dg as (   -- dạng đã đo / chưa đạt trong nhóm — biết tick nhóm này sẽ đổ bao nhiêu dạng
    select coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom, count(*) filter (where m.muc <> 'dat')::int as chua_dat, count(*)::int as da_do,
           count(*) filter (where m.muc = 'yeu')::int as yeu
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
      left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
     where (m.cap = 'dang' or mhl.id is not null) group by 1
  )
  select jsonb_build_object(
    'khoi', v_lop.khoi,
    'so_nhom_do', (select count(*) from nh),
    'so_nhom_yeu', (select count(*) from nh where muc = 'yeu'),
    'dang_yeu', (select coalesce(sum(yeu), 0)::int from dg),   -- 13/11: cùng luật với nhóm (mastery theo lần), không lấy dang_yeu_hien_tai (luật 2 cửa sổ)
    'dang_yeu_trong_nhom_yeu', (select coalesce(sum(dg.yeu), 0)::int from dg join nh on nh.ma = dg.nhom where nh.muc = 'yeu'),
    'nhom', coalesce((select jsonb_agg(jsonb_build_object('ma', z.ma, 'ten', z.ten, 'cha', z.cha || case when exists (select 1 from hinh_mo_hinh mh2 where mh2.ma = z.ma and mh2.la_mo_hinh is distinct from false) then ' · kho ' || kb.k || ' bài in được' else '' end, 'p', round(100 * z.score)::int, 'n', z.n,
                         'muc', z.muc, 'tin', z.tin, 'dang_chua_dat', coalesce(dg.chua_dat, 0), 'dang_da_do', coalesce(dg.da_do, 0), 'dang_yeu', coalesce(dg.yeu, 0), 'tick', z.muc = 'yeu' and not (exists (select 1 from hinh_mo_hinh mh3 where mh3.ma = z.ma and mh3.la_mo_hinh is distinct from false) and kb.k < 3))
                       order by z.score, z.ten)
                      from (select * from nh order by score, ten limit 5) z left join dg on dg.nhom = z.ma left join lateral (select count(*)::int as k from hmh_cau_hoi c where z.cha = 'Hình học' and c.dang_chinh = z.ma and c.kho_chuan and c.xoa_at is null
                                    and exists (select 1 from hinh_mo_hinh mh1 where mh1.ma = z.ma and mh1.la_mo_hinh is distinct from false)) kb on true), '[]'::jsonb),
    'de_xuat', (select to_jsonb(dx) - 'tao_boi' - 'gui_boi' - 'duyet_boi' from bo_tro_de_xuat dx
                 where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
    'dang_bo_tro', exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu')
  ) into v;
  return v;
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btk_goi_y_tat_ca(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  return (
    with nh as (select * from public._btk_nhom_hs(array[p_hs], p_mon)),
    dg as (
      select coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom, count(*) filter (where m.muc <> 'dat')::int as chua_dat, count(*)::int as da_do
        from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
        left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
       where (m.cap = 'dang' or mhl.id is not null) group by 1
    )
    select coalesce(jsonb_agg(jsonb_build_object('ma', z.ma, 'ten', z.ten, 'cha', z.cha || case when exists (select 1 from hinh_mo_hinh mh2 where mh2.ma = z.ma and mh2.la_mo_hinh is distinct from false) then ' · kho ' || kb.k || ' bài in được' else '' end, 'p', round(100 * z.score)::int, 'n', z.n,
                     'muc', z.muc, 'tin', z.tin, 'dang_chua_dat', coalesce(dg.chua_dat, 0), 'dang_da_do', coalesce(dg.da_do, 0), 'tick', z.muc = 'yeu' and not (exists (select 1 from hinh_mo_hinh mh3 where mh3.ma = z.ma and mh3.la_mo_hinh is distinct from false) and kb.k < 3))
                   order by z.score, z.ten), '[]'::jsonb)
      from nh z left join dg on dg.nhom = z.ma left join lateral (select count(*)::int as k from hmh_cau_hoi c where z.cha = 'Hình học' and c.dang_chinh = z.ma and c.kho_chuan and c.xoa_at is null
                                    and exists (select 1 from hinh_mo_hinh mh1 where mh1.ma = z.ma and mh1.la_mo_hinh is distinct from false)) kb on true
  );
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btk_dang_nhom(p_hs uuid, p_mon text, p_nhom text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v jsonb;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  with ds as (
    select db.id as ma_dang, db.thu_tu from dai_bdm_dang_bai db where db.nhom_id = p_nhom
    union all
    select hh.ma_bai, 0 from hinh_hoc_bai hh where hh.ma_bai = p_nhom
    union all   /* 30/11: mô hình Hình–Luyện — không có dạng bên dưới, chính nó là mục duy nhất */
    select mh.ma, 0 from hinh_mo_hinh mh where mh.ma = p_nhom and mh.la_mo_hinh is distinct from false
  ),
  m as (select * from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) x0
             where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.la_mo_hinh is distinct from false)))
  select coalesce(jsonb_agg(jsonb_build_object('ma_dang', ds.ma_dang, 'ten_dang', t.ten_dang,
           'muc', coalesce(m.muc, 'chua_do'), 'p', case when m.score is not null then round(100 * m.score)::int end, 'n', coalesce(m.n, 0))
         order by case coalesce(m.muc, 'chua_do') when 'yeu' then 0 when 'can_luyen' then 1 when 'dat' then 2 else 3 end, m.score nulls last, ds.thu_tu), '[]'::jsonb)
    into v
    from ds left join m on m.nut = ds.ma_dang
    cross join lateral (select public._kho_ten_dang(p_mon, ds.ma_dang) as ten_dang) t
   where t.ten_dang is not null and not public._kho_dang_da_xoa_mem(ds.ma_dang);
  return v;
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btk_luu(p_id uuid, p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v_dx bo_tro_de_xuat; v_nhom jsonb; v_id uuid; v_me uuid := public.current_nhan_su_id();
begin
  if p_id is not null then
    select * into v_dx from bo_tro_de_xuat where id = p_id for update;
    if v_dx.id is null then raise exception 'Không thấy dòng bổ trợ.'; end if;
    p_hs := v_dx.hoc_sinh_id; p_mon := v_dx.mon;
  end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._btk_la_tk(p_mon, v_lop.khoi) then raise exception 'Không có quyền đề xuất bổ trợ khối % môn %', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  if p_muc not in (1, 2, 3, 4) or p_uu_tien not in (1, 2, 3) then raise exception 'Mức / ưu tiên không hợp lệ.'; end if;
  -- ảnh chụp nhóm do DB đọc lại (không tin số client gửi); nhóm em chưa đo vẫn nhận (p null)
  select jsonb_agg(jsonb_build_object('ma', x.ma,
           'ten', coalesce(m.ten, nb.ten, hh.ten_bai, 'Mô hình · ' || mhl.ten, x.ma), 'cha', coalesce(m.cha, ch.ten),
           'p', case when m.score is not null then round(100 * m.score)::int end, 'n', m.n, 'muc', m.muc) order by m.score nulls last)
    into v_nhom
    from (select distinct unnest(p_nhom) as ma) x
    left join public._btk_nhom_hs(array[p_hs], p_mon) m on m.ma = x.ma
    left join dai_bdm_nhom nb on nb.id = x.ma left join dai_bdm_chuyen_de ch on ch.id = nb.chuyen_de_id
    left join hinh_hoc_bai hh on hh.ma_bai = x.ma
    left join hinh_mo_hinh mhl on mhl.ma = x.ma and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình Hình–Luyện */
   where nb.id is not null or hh.ma_bai is not null or mhl.id is not null;
  if v_nhom is null then raise exception 'Nhóm không có trong bản đồ.'; end if;

  if p_id is null then
    if exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu') then
      raise exception 'Em đang có case bổ trợ % mở — chờ xong case rồi đề xuất tiếp.', p_mon;
    end if;
    if exists (select 1 from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai in ('nhap', 'cho_duyet', 'tra_lai')) then
      raise exception 'Em đã có trong Danh sách bổ trợ — sửa dòng đó.';
    end if;
    insert into bo_tro_de_xuat (hoc_sinh_id, mon, khoi, lop_id, nhom, muc, uu_tien, ghi_chu, tao_boi)
    values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, v_nhom, p_muc, p_uu_tien, coalesce(p_ghi_chu, ''), v_me)
    returning id into v_id;
    return v_id;
  end if;
  if v_dx.trang_thai not in ('nhap', 'tra_lai') then raise exception 'Dòng đã gửi trưởng bộ môn / đã xử lý — không sửa được.'; end if;
  update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''),
         trang_thai = 'nhap', khoi = v_lop.khoi, lop_id = v_lop.lop_id, updated_at = now()
   where id = p_id;
  return p_id;
end $function$;

CREATE OR REPLACE FUNCTION public._btk_duyet_chay(p_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v bo_tro_de_xuat; v_chan text; v_lv_cu smallint; v_case uuid; v_truoc uuid; v_n integer := 0;
  v_nhom text[]; v_uid uuid := public.jwt_uid(); v_ly_do text;
begin
  select * into v from bo_tro_de_xuat where id = p_id for update;
  if v.id is null then raise exception 'Không thấy dòng bổ trợ.'; end if;
  if v.trang_thai <> 'cho_duyet' then raise exception 'Dòng không ở trạng thái chờ duyệt.'; end if;

  -- (1) trần 70 em / 20 Cao — cùng hàm màn duyệt cũ (trigger trg_btyeu_suc_chua vẫn chặn lần nữa khi mở case)
  if v.muc <> 1 and not exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = v.hoc_sinh_id and y.mon = v.mon and y.trang_thai = 'dang_xu') then -- L1 sau giờ: không mở case khối ⇒ không kiểm trần
    v_chan := public.fn_btyeu_kiem_suc_chua(v.hoc_sinh_id, v.mon, v.uu_tien::int);
    if v_chan is not null then raise exception '%', v_chan; end if;
  end if;

  -- (2) mức: ghi log trước rồi trạng thái (y như duyetLevel)
  select level into v_lv_cu from hs_level where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and loai = 'kien_thuc';
  select string_agg(n->>'ten', ', ') into v_ly_do from jsonb_array_elements(v.nhom) n;
  v_ly_do := 'Trưởng khối đề xuất (Dashboard học tập) — nhóm: ' || coalesce(v_ly_do, '') || case when v.ghi_chu <> '' then ' · ' || v.ghi_chu else '' end;
  insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
  values (v.hoc_sinh_id, v.mon, 'kien_thuc', coalesce(v_lv_cu, 0), null, jsonb_build_object('nguon', 'truong_khoi_de_xuat', 'de_xuat_id', v.id),
          v.muc, v_ly_do, v_uid);
  insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (v.hoc_sinh_id, v.mon, 'kien_thuc', v.muc, now())
  on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();

  -- 11/11 Thùy: L1 = bổ trợ SAU GIỜ ⇒ KHÔNG mở case vào hàng xếp của Lộc; em vào HÀNG CHỜ SAU GIỜ (fn_btnhe_cho) chờ khởi tạo ca.
  if v.muc = 1 then
    update bo_tro_de_xuat set trang_thai = 'da_duyet', duyet_boi = public.current_nhan_su_id(), duyet_at = now(),
           case_id = null, so_dang = (select count(*) from public._btnhe_dang_chot(v.hoc_sinh_id, v.mon)), updated_at = now()
     where id = p_id;
    -- 13/11: đếm SAU khi dòng đã duyệt (_btnhe_dang_chot đọc lượt chốt da_duyet mới nhất)
    update bo_tro_de_xuat set so_dang = (select count(*) from public._btnhe_dang_chot(v.hoc_sinh_id, v.mon)) where id = p_id;
    return jsonb_build_object('case_id', null, 'sau_gio', true, 'so_dang', (select so_dang from bo_tro_de_xuat where id = p_id));
  end if;

  -- (3) mở case mới hoặc gộp vào case đang mở (y như moHoacGopCaseBoTroYeu)
  select id into v_case from bo_tro_yeu where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and trang_thai = 'dang_xu';
  if v_case is null then
    select id into v_truoc from bo_tro_yeu where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and trang_thai = 'hoan_thanh' order by created_at desc limit 1;
    insert into bo_tro_yeu (hoc_sinh_id, lop_id, mon, nguon, ly_do, actor, case_truoc_id, uu_tien)
    values (v.hoc_sinh_id, v.lop_id, v.mon, 'thu_cong', v_ly_do, v_uid, v_truoc, v.uu_tien)
    returning id into v_case;
  end if;

  -- (4) dạng vào case: "nhóm quyết, dạng thực thi" — mọi dạng ĐÃ ĐO chưa đạt của nhóm tick; nhóm mà mọi dạng đạt ⇒ dạng thấp nhất
  select array_agg(n->>'ma') into v_nhom from jsonb_array_elements(v.nhom) n;
  with dg as (
    select m.nut as ma_dang, m.score, m.n, m.muc, coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[v.hoc_sinh_id], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
      left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
     where (m.cap = 'dang' or mhl.id is not null)
  ),
  ung as (select dg.*, row_number() over (partition by dg.nhom order by dg.score, dg.n desc, dg.ma_dang) as rn from dg where dg.nhom = any(v_nhom)),
  chon as (
    select u.* from ung u
     where (u.muc <> 'dat' or u.rn = 1)
       and public._kho_ten_dang(v.mon, u.ma_dang) is not null and not public._kho_dang_da_xoa_mem(u.ma_dang)
  ),
  ins as (
    insert into bo_tro_yeu_dang (bo_tro_yeu_id, ma_dang, nguon, diem_luc_mo, so_lan_do_luc_mo)
    select v_case, c.ma_dang, 'duyet', c.score, least(c.n, 32767)::smallint from chon c
    on conflict (bo_tro_yeu_id, ma_dang) do nothing
    returning 1
  )
  select count(*) into v_n from ins;

  update bo_tro_de_xuat set trang_thai = 'da_duyet', duyet_boi = public.current_nhan_su_id(), duyet_at = now(),
         case_id = v_case, so_dang = v_n, updated_at = now()
   where id = p_id;
  return jsonb_build_object('case_id', v_case, 'so_dang', v_n);
end $function$;

CREATE OR REPLACE FUNCTION public._btnhe_dang_chot(p_hs uuid, p_mon text)
 RETURNS TABLE(ma_dang text, ten_dang text, nhom text, nhom_yeu boolean, score numeric, n integer, thu_tu integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with dx as (
    select d.nhom from bo_tro_de_xuat d
     where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.trang_thai = 'da_duyet' and d.muc = 1
       and d.tao_at = (select max(d2.tao_at) from bo_tro_de_xuat d2 where d2.hoc_sinh_id = p_hs and d2.mon = p_mon)
  ),
  nchot as (select e->>'ma' as nhom, o::int as stt from dx, jsonb_array_elements(dx.nhom) with ordinality t(e, o)),
  m as materialized (
    select * from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) x0
     where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.la_mo_hinh is distinct from false))
  ),
  dg as (
    select m.nut as ma_dang, m.score, m.n, m.muc, coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom
      from m left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
  ),
  x as (
    select dg.*, nc.stt,
           row_number() over (partition by dg.nhom order by dg.score, dg.n desc, dg.ma_dang) as rn,
           bool_or(dg.muc = 'yeu') over (partition by dg.nhom) as co_yeu
      from dg join nchot nc on nc.nhom = dg.nhom
  ),
  chon as (select * from x where x.muc = 'yeu' or (not x.co_yeu and x.rn = 1 and x.muc <> 'dat'))
  select c.ma_dang, t.ten_dang::text, c.nhom, true, c.score, c.n::int,
         (row_number() over (order by c.stt, c.score, c.ma_dang))::int
    from chon c cross join lateral (select public._kho_ten_dang(p_mon, c.ma_dang) as ten_dang) t
   where t.ten_dang is not null and not public._kho_dang_da_xoa_mem(c.ma_dang)
$function$;
