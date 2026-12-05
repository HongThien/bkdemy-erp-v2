-- ============================================================================
-- BẢN NHÁP đợt 5 Kho Test — CHƯA ÁP. Để ở docs/ (không ở supabase/migrations/): checkout dùng chung, phiên khác chạy
-- `npm run migrate` sẽ áp nhầm. Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_rut_khoi_luyen.sql, chạy thử
-- trong giao dịch (đo trước–sau K19 · câu Kho Test không còn ra cho học sinh · câu khác ra như cũ) rồi ROLLBACK, áp `--only`.
-- ----------------------------------------------------------------------------
-- kho_test_rut_khoi_luyen  (đợt 5 — cuối — của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12 (câu 1, chốt): vào Kho Test là RỜI kho bài tập — câu test không còn tới học sinh qua tự luyện · bổ trợ · bù · đuổi · đề trên
--   app · bài in giấy, và không được GỢI Ý cho giáo trình / BTVN (chọn tay vẫn được). Không thì học sinh luyện trước đúng câu sẽ thi (lộ đề).
--   Chỗ chặn = đúng các cửa đang có, không thêm cửa mới:
--     · cổng câu cho học sinh `_kho_dk_mcq_sql` · `_kho_dk_tln_sql` (16 hàm đi qua: tự luyện · bù · bổ trợ · đuổi · đề trên app · phiếu bản đồ);
--     · các hàm chọn câu BÀI IN GIẤY tự viết điều kiện (`_btnhe_chon_loai` · `_btyeu_chon_cau_giay` · `_htd_chon_cau_bat_ky`) + bộ đếm
--       câu in được của đuổi (`fn_duoi_so_cau_giay`) — đúng 5 hàm đang dùng `_kho_dk_du_hinh_sql` + 1 hàm tự chép điều kiện đó;
--     · gợi ý giáo trình / BTVN: `fn_tl_bdm_goi_y_uu(p_test = false)` (fn_tl_bdm_goi_y gọi vào) · `_tl_hh_goi_y_uu(false)` · `_tl_hh_goi_y_nguyen_bai`.
--   Điều kiện MỘT nguồn `fn_kho_dk_ngoai_test_sql()`, chỉ dùng cột ma_cau (cổng còn chạy trên view bdm_cau_hoi và bảng KHTN):
--     (a) dấu tự rơi trên đúng mã câu — tra chỉ mục (ma, nguon) mới;  (b) mã mở rộng `fn_kho_test_ma_mo_rong()`: họ gốc–bản sao do người chọn ·
--     mọi ý của bài nhiều ý Hình–Học. Không dùng một danh sách gộp cả 8.600 dấu: đo 05/12 mất ~65 ms mỗi lượt gọi — quá nặng cho tự luyện.
--   Cổng chạy trong hàm quyền chủ (đã soát 05/12: mọi cửa của học sinh là security definer) ⇒ đọc được kho_test_cau dù RLS chỉ cho nhân sự.
--   Dạng hết câu trắc nghiệm sau khi rút ⇒ luật cũ tự lo (spec-kho-cau-hoi §3.6: 0 MCQ ⇒ trả lời ngắn; không có cả hai ⇒ app báo, học giấy).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá dữ liệu, không drop hàm. Thu hẹp TẬP CÂU học sinh được giao: mọi câu đang mang dấu Kho Test (đếm 05/12: Đại 7.737 / 59.589 câu
--   kho chuẩn; 45 dạng Đại hết câu trắc nghiệm cho app — danh sách: docs/kho-test/dot5-dang-thieu-cau-luyen.md). Gợi ý giáo trình / BTVN
--   không còn đưa ra câu Kho Test. Muốn trả lại: bỏ dấu câu ở popup 🎯 (trưởng khối) — câu về kho luyện ngay.
-- ============================================================================

create index if not exists kho_test_cau_ma_idx on public.kho_test_cau (ma, nguon);

-- ── 1. Mã câu Kho Test phải MỞ RỘNG (không tra thẳng được bằng mã câu) ──────────────────────────────────────────────
-- người chọn ⇒ cả họ gốc–bản sao (Đại · HGT · Hình–Học) · Hình–Học bài nhiều ý (mọi nguồn) ⇒ mọi ý của bài. Dấu tự rơi Đại / HGT và
-- câu đơn Hình–Học đã là mã câu ⇒ không cần ở đây (tra chỉ mục ở điều kiện bên dưới).
create function public.fn_kho_test_ma_mo_rong() returns table (ma_cau text)
language sql stable set search_path to 'public' as $$
  select q.ma_cau from kho_test_cau t join dai_cau_hoi q on q.ma_cau = t.ma where t.kho = 'dai' and t.nguon = 'chon'
  union all
  select q.ma_cau from kho_test_cau t join dai_cau_hoi q on q.parent_ma_cau = t.ma where t.kho = 'dai' and t.nguon = 'chon'
  union all
  select q.ma_cau from kho_test_cau t join hgt_cau_hoi q on q.ma_cau = t.ma where t.kho = 'hgt' and t.nguon = 'chon'
  union all
  select q.ma_cau from kho_test_cau t join hgt_cau_hoi q on q.parent_ma_cau = t.ma where t.kho = 'hgt' and t.nguon = 'chon'
  union all
  select q.ma_cau from kho_test_cau t join hinh_hoc_cau_hoi q on q.bai_y = t.ma where t.kho = 'hinh_hoc'
  union all
  select q.ma_cau from kho_test_cau t join hinh_hoc_cau_hoi q on q.ma_cau = t.ma where t.kho = 'hinh_hoc' and t.nguon = 'chon'
  union all
  select q.ma_cau from kho_test_cau t join hinh_hoc_cau_hoi q on q.parent_ma_cau = t.ma where t.kho = 'hinh_hoc' and t.nguon = 'chon'
$$;

-- ── 2. Điều kiện "câu KHÔNG ở Kho Test" — MỘT nguồn, đoạn SQL cho bảng / view câu có bí danh c ─────────────────────────
create function public.fn_kho_dk_ngoai_test_sql() returns text
language sql immutable as $$
  select $d$(not exists (select 1 from public.kho_test_cau kt where kt.ma = c.ma_cau and kt.nguon = 'bai_test')$d$
      || $d$ and not exists (select 1 from public.fn_kho_test_ma_mo_rong() kx where kx.ma_cau = c.ma_cau))$d$
$$;

-- ── 3. Cổng câu cho học sinh (spec-kho-cau-hoi §3.6) ────────────────────────────────────────────────────────────────
create or replace function public._kho_dk_mcq_sql(p_cautbl text)
 returns text language sql stable
as $function$
  select '(c.kho_chuan and ' || public._kho_dk_du_hinh_sql() || ' and ' || public.fn_kho_dk_ngoai_test_sql()   -- Kho Test (§16): rời luyện
      || ' and ((c.loai_cau = ''trac_nghiem'' and c.dap_an is not null)'
      || case when public._kho_form_tn_cua(p_cautbl) is null then ''
              else format(' or exists (select 1 from %I f where f.ma_cau = c.ma_cau and f.da_duyet and f.xoa_at is null)', public._kho_form_tn_cua(p_cautbl)) end
      || '))'
$function$;

create or replace function public._kho_dk_tln_sql()
 returns text language sql immutable
as $function$
  select $d$(c.kho_chuan and c.loai_cau = 'tra_loi_ngan' and c.dap_an is not null and $d$ || public._kho_dk_du_hinh_sql()
      || ' and ' || public.fn_kho_dk_ngoai_test_sql() || ')'   -- Kho Test (§16): rời luyện
$function$;

-- ── 4. Bài IN GIẤY (bổ trợ sau giờ · bổ trợ yếu · đuổi) — thân cũ + điều kiện Kho Test ─────────────────────────────────
create or replace function public._btnhe_chon_loai(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer, p_loai text)
 returns text[] language plpgsql security definer set search_path to 'public'
as $function$
declare v_fp text := $x$md5(coalesce(c.noi_dung, '') || '|' || coalesce(c.anh_de, '') || '|' || coalesce(c.lua_chon::text, ''))$x$;
  v_tru text[] := coalesce(p_tru, '{}'); v_da text[]; v_out text[];
  v_dk text := case p_loai when 'tu_luan' then $d$c.loai_cau = 'tu_luan' and coalesce(c.loi_giai, '') <> ''$d$
                           when 'tra_loi_ngan' then $d$c.loai_cau = 'tra_loi_ngan' and c.dap_an is not null$d$
                           when 'tl_tln' then $d$((c.loai_cau = 'tu_luan' and coalesce(c.loi_giai, '') <> '') or (c.loai_cau = 'tra_loi_ngan' and c.dap_an is not null))$d$ end;
begin
  if coalesce(p_n, 0) <= 0 or v_dk is null then return '{}'; end if;
  execute format($q$select coalesce(array_agg(distinct %2$s), '{}') from %1$I c where c.ma_cau = any($1)$q$, p_cautbl, v_fp) into v_da using v_tru;
  execute format($q$select coalesce(array_agg(s.ma_cau), '{}') from (
      select x.ma_cau from (
        select distinct on (%2$s) c.ma_cau, random() as r from %1$I c
         where c.dang_chinh = $1 and c.xoa_at is null and c.kho_chuan and %3$s and %4$s and %5$s
           and c.ma_cau <> all($2) and %2$s <> all($3)
         order by %2$s, r) x order by x.r limit $4) s$q$, p_cautbl, v_fp, public._kho_dk_du_hinh_sql(), v_dk, public.fn_kho_dk_ngoai_test_sql())
    into v_out using p_ma_dang, v_tru, v_da, p_n;
  return v_out;
end $function$;

create or replace function public._btyeu_chon_cau_giay(p_cautbl text, p_ma_dang text, p_ma_cum text, p_tru text[], p_n integer, p_giu_lai integer default 0)
 returns text[] language plpgsql security definer set search_path to 'public'
as $function$
declare
  v_fp text := $x$md5(coalesce(c.noi_dung, '') || '|' || coalesce(c.anh_de, '') || '|' || coalesce(c.lua_chon::text, ''))$x$;
  v_dk text := public._btyeu_dk_dang_sql(p_cautbl, p_ma_dang);   -- bộ câu của app: đi trước
  v_tru text[] := coalesce(p_tru, '{}'); v_da text[]; v_out text[];
begin
  if coalesce(p_n, 0) <= 0 then return '{}'; end if;
  execute format($q$select coalesce(array_agg(distinct %2$s), '{}') from %1$I c where c.ma_cau = any($1)$q$, p_cautbl, v_fp) into v_da using v_tru;
  execute format($q$select coalesce(array_agg(y.ma_cau order by y.rn), '{}') from (
      select x.ma_cau, row_number() over (order by x.ok desc, x.r) as rn, count(*) over () as tot from (
        select distinct on (%2$s) c.ma_cau, (%3$s) as ok, random() as r from %1$I c
         where c.dang_chinh = $1 and c.xoa_at is null and ($4::text is null or c.ma_cum = $4) and c.kho_chuan and %4$s and %5$s
           and c.loai_cau <> 'keo_tha' and (c.dap_an is not null or coalesce(to_jsonb(c) ->> 'loi_giai', '') <> '')
           and c.ma_cau <> all($2) and %2$s <> all($3)
         order by %2$s, (%3$s) desc, random()) x) y
     where y.rn <= greatest(0, least($5, y.tot - $6))$q$, p_cautbl, v_fp, v_dk, public._kho_dk_du_hinh_sql(), public.fn_kho_dk_ngoai_test_sql())
    into v_out using p_ma_dang, v_tru, v_da, p_ma_cum, p_n, greatest(coalesce(p_giu_lai, 0), 0);
  return v_out;
end $function$;

create or replace function public._htd_chon_cau_bat_ky(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer)
 returns text[] language plpgsql security definer set search_path to 'public'
as $function$
declare v_out text[] := '{}'; v_more text[];
begin
  execute format($q$
    select coalesce(array_agg(ma_cau), '{}') from (
      select c.ma_cau from %1$I c
      where c.dang_chinh = $1 and c.xoa_at is null and c.kho_chuan
        and not (c.noi_dung ~* '\[\s*hình' and coalesce(c.anh_de, '') = '') -- 13/10: câu thiếu hình (cùng luật _kho_dk_du_hinh_sql)
        and %2$s   -- Kho Test (§16): rời luyện
        and c.ma_cau <> all($2)
      order by random() limit $3) s
  $q$, p_cautbl, public.fn_kho_dk_ngoai_test_sql()) into v_out using p_ma_dang, p_tru, p_n;
  if coalesce(array_length(v_out, 1), 0) < p_n then -- cạn câu chưa gặp ⇒ lặp lại (cùng tinh thần _btyeu_chon_cau)
    execute format($q$
      select coalesce(array_agg(ma_cau), '{}') from (
        select c.ma_cau from %1$I c
        where c.dang_chinh = $1 and c.xoa_at is null and c.kho_chuan
        and not (c.noi_dung ~* '\[\s*hình' and coalesce(c.anh_de, '') = '') -- 13/10: câu thiếu hình (cùng luật _kho_dk_du_hinh_sql)
        and %2$s   -- Kho Test (§16): rời luyện
          and c.ma_cau <> all($2)
        order by random() limit $3) s
    $q$, p_cautbl, public.fn_kho_dk_ngoai_test_sql()) into v_more using p_ma_dang, v_out, p_n - coalesce(array_length(v_out, 1), 0);
    v_out := v_out || v_more;
  end if;
  return v_out;
end $function$;

create or replace function public.fn_duoi_so_cau_giay(p_mon text, p_khoi text, p_nhanh text[])
 returns jsonb language plpgsql stable set search_path to 'public'
as $function$
declare
  v_out jsonb := '{}'::jsonb;
  v_part jsonb;
  v_nh text;
begin
  if p_khoi is null or not public._kho_co_mon(p_mon) then return v_out; end if;   -- môn chưa có kho ⇒ rỗng, KHÔNG rơi về kho Toán
  foreach v_nh in array coalesce(p_nhanh, '{}'::text[]) loop
    execute format($q$
      select coalesce(jsonb_object_agg(t.dang_chinh, t.n), '{}'::jsonb)
        from (select c.dang_chinh, count(*) as n
                from %2$I c
               where c.dang_chinh in (select b.ma_dang from %1$I b where b.khoi = $1)
                 and c.xoa_at is null and c.kho_chuan and %3$s and %4$s   -- = điều kiện của _htd_chon_cau_bat_ky (in phiếu đuổi)
               group by c.dang_chinh) t
    $q$, public._kho_ban_do_tbl(p_mon, v_nh), public._kho_cau_tbl(p_mon, v_nh), public._kho_dk_du_hinh_sql(), public.fn_kho_dk_ngoai_test_sql())
      into v_part using p_khoi;
    v_out := v_out || v_part;
  end loop;
  return v_out;
end $function$;

-- ── 5. Gợi ý giáo trình / BTVN (p_test = false): bỏ câu Kho Test — thân đợt 3 + một điều kiện ──────────────────────────
create or replace function public.fn_tl_bdm_goi_y_uu(p_nhom text, p_dang_bai text[], p_so jsonb, p_tru text[], p_test boolean, p_lop uuid)
returns text[] language plpgsql stable as $function$
declare
  v_out text[];
  v_tong int := coalesce((p_so->>'_tong')::int, 0);
begin
  with v as materialized (
    select x.* from _tl_bdm_cau_vi_tri(_tl_bdm_khoi_nhom(p_nhom), _tl_bdm_mon_nhom(p_nhom)) x
     where x.nhom_id = p_nhom
       and (p_dang_bai is null or x.dang_bai_id = any (p_dang_bai)
            or (x.dang_bai_id is null and array_position(p_dang_bai, null) is not null))   -- NULL trong danh sách = câu chưa phân
       and not (x.ma_cau = any (coalesce(p_tru, '{}')))
  ),
  t as materialized (select * from _tl_bdm_so_lan_dung(array(select v.ma_cau from v))),
  h as materialized (select * from fn_kho_test_hang(array(select v.ma_cau from v))),   -- đợt 5: cả giáo trình cũng cần (để BỎ câu test)
  l as materialized (   -- lần gần nhất LỚP này đã có câu trong một bài test (ET · MT gán buổi) — chỉ khi ra bài test cho một lớp
    select tc.ma_cau, max(d.ngay) as ngay
      from tai_lieu d join tai_lieu_phan p on p.tai_lieu_id = d.id join tai_lieu_cau tc on tc.phan_id = p.id
     where p_test and p_lop is not null and d.lop_id = p_lop and d.loai in ('et', 'mt_buoi')
       and tc.ma_cau in (select v.ma_cau from v)
     group by 1
  ),
  u as (
    select v.*, coalesce(t.n, 0) as dung, coalesce(db.thu_tu, 2147483647) as db_tt, coalesce(v.dang_bai_id, '') as dbk,
           case when p_test then coalesce(h.hang, 2) else 0 end as hang, l.ngay as lop_ngay
      from v
      left join t on t.ma_cau = v.ma_cau
      left join h on h.ma_cau = v.ma_cau
      left join l on l.ma_cau = v.ma_cau
      left join tl_bdm_dang_bai_v db on db.id = v.dang_bai_id
     where p_test or coalesce(h.hang, 2) = 2   -- giáo trình / BTVN (p_test = false): câu Kho Test KHÔNG được gợi ý (spec §16.1)
  ),
  r1 as (
    select u.*,
           row_number() over (partition by loai_cau, dbk, cum order by hang, lop_ngay nulls first, dung, (not la_goc), ma_cau) as rn_cum,
           min(dung)    over (partition by loai_cau, dbk, cum) as cum_min
      from u
  ),
  r2 as (select r1.*, row_number() over (partition by loai_cau, dbk order by hang, lop_ngay nulls first, rn_cum, cum_min, cum) as r_db from r1),
  r3 as (select r2.*, row_number() over (partition by loai_cau order by hang, r_db, db_tt, dbk) as r_loai,
                      row_number() over (partition by dbk order by hang, r_db, dung, ma_cau) as r_dbk
           from r2),
  chon as (
    select r3.* from r3
     where r3.r_loai <= coalesce((p_so->>r3.loai_cau)::int, 0)
  ),
  them as (
    select r3.* from r3
     where not exists (select 1 from chon c where c.ma_cau = r3.ma_cau)
     order by r3.r_dbk, r3.db_tt, r3.dbk
     limit greatest(v_tong - (select count(*) from chon), 0)
  ),
  tat as (select * from chon union all select * from them)
  select coalesce(array_agg(ma_cau order by db_tt, dbk,
                  case loai_cau when 'trac_nghiem' then 1 when 'tra_loi_ngan' then 2 when 'tu_luan' then 3 else 4 end, r_loai), '{}')
    into v_out from tat;
  return v_out;
end $function$;

create or replace function public._tl_hh_goi_y_uu(p_bai text, p_n integer, p_tru text[], p_test boolean, p_lop uuid) returns text[]
language sql stable security definer set search_path to 'public' as $function$
  with v as materialized (select * from _tl_hh_cau_chuan(p_bai) x where not (x.ma_cau = any (coalesce(p_tru, '{}')))),
       t as materialized (select tc.ma_cau, count(*) n from tai_lieu_cau tc where tc.ma_cau in (select v.ma_cau from v) group by 1),
       h as materialized (select * from fn_kho_test_hang(array(select v.ma_cau from v))),
       l as materialized (
         select tc.ma_cau, max(d.ngay) as ngay
           from tai_lieu d join tai_lieu_phan p on p.tai_lieu_id = d.id join tai_lieu_cau tc on tc.phan_id = p.id
          where p_test and p_lop is not null and d.lop_id = p_lop and d.loai in ('et', 'mt_buoi')
            and tc.ma_cau in (select v.ma_cau from v)
          group by 1)
  select coalesce(array_agg(ma_cau order by r), '{}') from (
    select v.ma_cau, row_number() over (order by case when p_test then coalesce(h.hang, 2) else 0 end, l.ngay nulls first,
                                                 coalesce(t.n, 0), (not v.la_goc), v.thu_tu, v.ma_cau) r
      from v left join t on t.ma_cau = v.ma_cau left join h on h.ma_cau = v.ma_cau left join l on l.ma_cau = v.ma_cau
     where p_test or coalesce(h.hang, 2) = 2   -- giáo trình (p_test = false): câu Kho Test KHÔNG được gợi ý (spec §16.1)
  ) s where r <= greatest(coalesce(p_n, 0), 0)
$function$;

-- Giáo trình Hình: gợi ý NGUYÊN BÀI — bài có ý nào ở Kho Test thì bỏ cả bài.
create or replace function public._tl_hh_goi_y_nguyen_bai(p_bai text, p_n integer, p_tru text[])
 returns text[] language sql stable set search_path to 'public'
as $function$
  with v as materialized (
         select x.ma_cau, x.la_goc, x.thu_tu, q.nhan_y, coalesce(q.bai_y, q.ma_cau) dv
           from _tl_hh_cau_chuan(p_bai) x join hinh_hoc_cau_hoi q on q.ma_cau = x.ma_cau),
       dung as materialized (select tc.ma_cau, count(*) n from tai_lieu_cau tc where tc.ma_cau in (select ma_cau from v) group by 1),
       h as materialized (select * from fn_kho_test_hang(array(select ma_cau from v))),
       don_vi as (
         select v.dv, count(*)::int so_y, max(coalesce(d.n, 0)) dung, bool_and(v.la_goc) la_goc, min(v.thu_tu) thu_tu
           from v left join dung d on d.ma_cau = v.ma_cau left join h on h.ma_cau = v.ma_cau
          group by v.dv
         having not bool_or(v.ma_cau = any (coalesce(p_tru, '{}')))
            and not bool_or(coalesce(h.hang, 2) < 2)),   -- Kho Test (§16): bài có ý ở Kho Test không được gợi ý
       xep as (
         select u.*, coalesce(sum(u.so_y) over (order by u.dung, (not u.la_goc), u.thu_tu, u.dv rows between unbounded preceding and 1 preceding), 0) truoc
           from don_vi u)
  select coalesce(array_agg(v.ma_cau order by x.dung, (not x.la_goc), x.thu_tu, x.dv, v.nhan_y nulls first, v.thu_tu, v.ma_cau), '{}')
    from xep x join v on v.dv = x.dv
   where x.truoc < greatest(coalesce(p_n, 0), 0)
$function$;

-- Quyền: 2 hàm mới là "fn_" vì hàm chạy quyền người gọi (fn_duoi_so_cau_giay, gợi ý giáo trình — nhân sự) cũng dùng; học sinh gọi thẳng
-- thì RLS của kho_test_cau trả rỗng (không lộ gì) — đường của học sinh luôn đi qua hàm quyền chủ.
revoke execute on function public.fn_kho_test_ma_mo_rong(), public.fn_kho_dk_ngoai_test_sql() from public, anon;
grant execute on function public.fn_kho_test_ma_mo_rong(), public.fn_kho_dk_ngoai_test_sql() to authenticated;
