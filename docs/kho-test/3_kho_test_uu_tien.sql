-- ============================================================================
-- BẢN NHÁP đợt 3 Kho Test — CHƯA ÁP. Để ở docs/ (không ở supabase/migrations/): checkout dùng chung, phiên khác chạy
-- `npm run migrate` sẽ áp nhầm. Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_uu_tien.sql, chạy thử
-- trong giao dịch (so cũ–mới khớp từng dòng khi Kho Test trống) rồi ROLLBACK, áp bằng `node scripts/migrate.mjs --only <file>`.
-- ----------------------------------------------------------------------------
-- kho_test_uu_tien  (đợt 3 của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12: "ET, MT sẽ ưu tiên lấy từ kho này trước" (Kho Test). Luật chốt (spec §16.1): ⚡ Sinh · ↻ Đổi · mã đề 2/3 lấy Kho Test
--   của ĐÚNG dạng trước — bài người chọn trước bài tự rơi — hết mới lấy kho bài tập cùng dạng (không chặn); trong mỗi tầng giữ luật gợi ý
--   cũ (ít dùng trước, gốc trước bản sao, rải họ). Có lớp (ET) ⇒ bài lớp đó CHƯA thi xếp trước, đã thi hết ⇒ lặp bài thi lâu nhất.
--   ⭐ Giáo trình / BTVN dùng CHUNG fn_tl_bdm_goi_y (fn_tl_bdm_dat_buoi · fn_tl_bdm_lui_goi_y) ⇒ không đổi hành vi của nó: thân hàm
--   chuyển sang fn_tl_bdm_goi_y_uu (thêm p_test, p_lop), fn_tl_bdm_goi_y giữ NGUYÊN chữ ký và gọi hàm mới với p_test = false.
--   Bậc ưu tiên thêm vào ĐẦU khoá xếp; p_test = false ⇒ bậc là hằng ⇒ thứ tự y hệt hôm nay (so từng dòng trước khi áp).
--   Hình–Học đối xứng: thân _tl_hh_goi_y → _tl_hh_goi_y_uu; cửa mới fn_tl_hh_goi_y_bai_uu cho ET / MT.
--   Mã đề 2/3 (fn_tl_bdm_et_ma_de) và Đúng/Sai MT (fn_mt_goi_y_ds) chỉ phục vụ bài test ⇒ luôn ưu tiên, không cần tham số.
--   Bậc Kho Test MỘT nguồn: fn_kho_test_hang (0 người chọn · 1 tự rơi · 2 ngoài) — cùng cách quy mã với spec §16.2; đợt 5 dùng lại.
--   Kho Test đang TRỐNG ⇒ áp xong mọi bài test ra câu y như hôm nay cho tới khi trưởng khối chọn bài.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá dữ liệu, không drop hàm. Thay thân 5 hàm (create or replace, GIỮ chữ ký): fn_tl_bdm_goi_y · _tl_hh_goi_y (thành vỏ gọi hàm
--   mới, kết quả không đổi) · fn_tl_bdm_et_ma_de · fn_mt_goi_y_ds (thêm bậc Kho Test vào đầu khoá xếp) · và thêm 4 hàm mới.
--   fn_tl_bdm_et_ma_de dùng bảng tạm mới _et_vt4 (thêm cột hang) — bảng tạm cũ _et_vt3 không còn ai dùng, tự mất cuối giao dịch.
-- ============================================================================

-- ── 1. Bậc Kho Test của một loạt mã câu (một nguồn cho mọi chỗ ưu tiên) ──────────────────────────────────────────
-- 0 = người chọn (dấu 'chon' trên mã gốc của họ) · 1 = tự rơi (dấu 'bai_test' trên đúng đơn vị đã thi) · 2 = ngoài Kho Test.
-- Mã không thấy ở kho nào ⇒ không có dòng (người gọi coi là 2). Chạy quyền người gọi: người không phải nhân sự không đọc được
-- kho_test_cau (RLS) ⇒ mọi câu bậc 2 — không lộ gì.
create function public.fn_kho_test_hang(p_ma text[]) returns table (ma_cau text, hang smallint)
language sql stable set search_path to 'public' as $$
  with c as (
    select q.ma_cau, 'dai'::text as kho, coalesce(q.parent_ma_cau, q.ma_cau) as goc, q.ma_cau as thi from dai_cau_hoi q where q.ma_cau = any (p_ma)
    union all
    select q.ma_cau, 'hgt', coalesce(q.parent_ma_cau, q.ma_cau), q.ma_cau from hgt_cau_hoi q where q.ma_cau = any (p_ma)
    union all
    select q.ma_cau, 'hinh_hoc', coalesce(q.bai_y, q.parent_ma_cau, q.ma_cau), coalesce(q.bai_y, q.ma_cau) from hinh_hoc_cau_hoi q where q.ma_cau = any (p_ma)
    union all
    select b.ma_bai, 'hinh_luyen', b.ma_bai, b.ma_bai from hinh_bai b where b.ma_bai = any (p_ma)
  )
  select c.ma_cau,
         (case when exists (select 1 from kho_test_cau t where t.kho = c.kho and t.ma = c.goc and t.nguon = 'chon') then 0
               when exists (select 1 from kho_test_cau t where t.kho = c.kho and t.ma = c.thi and t.nguon = 'bai_test') then 1
               else 2 end)::smallint
    from c
$$;

-- ── 2. Gợi ý câu theo dạng bài — thân cũ của fn_tl_bdm_goi_y + bậc Kho Test + lần thi gần nhất của lớp ────────────────
-- p_test = false ⇒ hang = 0, lop_ngay = NULL cho mọi câu ⇒ thứ tự đúng như fn_tl_bdm_goi_y trước mig này.
create function public.fn_tl_bdm_goi_y_uu(p_nhom text, p_dang_bai text[], p_so jsonb, p_tru text[], p_test boolean, p_lop uuid)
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
  h as materialized (select * from fn_kho_test_hang(case when p_test then array(select v.ma_cau from v) else '{}'::text[] end)),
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

-- Giáo trình / BTVN / luyện lại gọi hàm này (fn_tl_bdm_dat_buoi · fn_tl_bdm_lui_goi_y · client goiY) — kết quả không đổi.
create or replace function public.fn_tl_bdm_goi_y(p_nhom text, p_dang_bai text[], p_so jsonb, p_tru text[] default '{}'::text[])
returns text[] language plpgsql stable as $function$
begin
  return public.fn_tl_bdm_goi_y_uu(p_nhom, p_dang_bai, p_so, p_tru, false, null);
end $function$;

-- ── 3. Hình–Học: cùng cách — thân cũ của _tl_hh_goi_y + bậc Kho Test + lần thi của lớp ──────────────────────────────
create function public._tl_hh_goi_y_uu(p_bai text, p_n integer, p_tru text[], p_test boolean, p_lop uuid) returns text[]
language sql stable security definer set search_path to 'public' as $function$
  with v as materialized (select * from _tl_hh_cau_chuan(p_bai) x where not (x.ma_cau = any (coalesce(p_tru, '{}')))),
       t as materialized (select tc.ma_cau, count(*) n from tai_lieu_cau tc where tc.ma_cau in (select v.ma_cau from v) group by 1),
       h as materialized (select * from fn_kho_test_hang(case when p_test then array(select v.ma_cau from v) else '{}'::text[] end)),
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
  ) s where r <= greatest(coalesce(p_n, 0), 0)
$function$;

create or replace function public._tl_hh_goi_y(p_bai text, p_n integer, p_tru text[]) returns text[]
language sql stable security definer set search_path to 'public' as $function$
  select public._tl_hh_goi_y_uu(p_bai, p_n, p_tru, false, null)
$function$;

-- Cửa của ET / MT (Hình–Học): như fn_tl_hh_goi_y_bai + p_test, p_lop.
create function public.fn_tl_hh_goi_y_bai_uu(p_bai text, p_n integer, p_tru text[], p_test boolean, p_lop uuid) returns text[]
language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not la_thanh_vien() then raise exception 'Chỉ nhân sự mới đọc được kho.' using errcode = '42501'; end if;
  return _tl_hh_goi_y_uu(p_bai, p_n, p_tru, coalesce(p_test, false), p_lop);
end $function$;

-- ── 4. Mã đề 2/3: thêm bậc Kho Test sau "cùng gốc với câu đề 1" (bản sao của câu đề 1 vẫn trước nhất) ─────────────────
create or replace function public.fn_tl_bdm_et_ma_de(p_khoi text, p_base jsonb)
 returns jsonb language plpgsql
as $function$   -- volatile: dùng bảng tạm (đọc vị trí câu 1 lần), không ghi gì lâu dài
declare
  b record;
  v_loai text; v_goc text; v_cands text[]; v_picks text[]; v_fresh text; v_dup text;
  v_used text[] := array(select e->>'ma_cau' from jsonb_array_elements(p_base) e);   -- đề 2/3 khác MỌI câu gốc khi còn đủ câu
  v_made jsonb := '{}'; v_form jsonb := '{}';
begin
  -- _et_vt4 (Kho Test 05/12): như _et_vt3 + cột hang (bậc Kho Test). Tên mới vì bảng tạm cũ cùng phiên có khuôn khác.
  create temp table if not exists _et_vt4 (ma_cau text, cum text, dang_bai_id text, la_goc boolean, loai_cau text, goc text, hang smallint not null default 2) on commit drop;
  truncate _et_vt4;
  -- chỉ tính vị trí câu của MÔN có dạng bài trong đề (Toán · KHTN — registry tl_bdm_dang_bai_v)
  insert into _et_vt4 (ma_cau, cum, dang_bai_id, la_goc, loai_cau) select x.ma_cau, x.cum, x.dang_bai_id, x.la_goc, x.loai_cau
    from (select distinct v.mon from tl_bdm_dang_bai_v v where v.id in (select e->>'dang_bai' from jsonb_array_elements(p_base) e)) m
    cross join lateral _tl_bdm_cau_vi_tri(p_khoi, m.mon) x
   where x.dang_bai_id in (select e->>'dang_bai' from jsonb_array_elements(p_base) e);
  -- Hình học: dạng bài = bài học (mã HH…), cả bài là 1 "cụm" (không còn cụm Hình học)
  insert into _et_vt4 (ma_cau, cum, dang_bai_id, la_goc, loai_cau) select h.ma_cau, h.dang_chinh, h.dang_chinh, h.parent_ma_cau is null, h.loai_cau
    from hinh_hoc_cau_hoi h
   where h.dang_chinh in (select e->>'dang_bai' from jsonb_array_elements(p_base) e)
     and h.ma_cau in (select x.ma_cau from _tl_hh_cau_chuan(h.dang_chinh) x);
  update _et_vt4 v set goc = coalesce(k.parent_ma_cau, k.ma_cau) from (
    select ma_cau, parent_ma_cau from dai_cau_hoi where ma_cau in (select ma_cau from _et_vt4) union all
    select ma_cau, parent_ma_cau from hgt_cau_hoi where ma_cau in (select ma_cau from _et_vt4) union all
    select ma_cau, parent_ma_cau from hinh_hoc_cau_hoi where ma_cau in (select ma_cau from _et_vt4) union all
    select ma_cau, parent_ma_cau from khtn_cau_hoi where ma_cau in (select ma_cau from _et_vt4) union all
    select ma_cau, parent_ma_cau from vatly_cau_hoi where ma_cau in (select ma_cau from _et_vt4) union all
    select ma_cau, parent_ma_cau from hoahoc_cau_hoi where ma_cau in (select ma_cau from _et_vt4)) k
   where k.ma_cau = v.ma_cau;
  -- Kho Test (Thùy 01/12, spec-kho-cau-hoi §16): bậc 0 người chọn · 1 tự rơi · 2 ngoài — Kho Test trống ⇒ mọi câu 2 ⇒ thứ tự như cũ
  update _et_vt4 v set hang = h.hang from fn_kho_test_hang(array(select ma_cau from _et_vt4)) h where h.ma_cau = v.ma_cau;
  for b in select e->>'ma_cau' as ma, e->>'dang_bai' as db, coalesce(e->>'form', 'tra_loi_ngan') as form, o
             from jsonb_array_elements(p_base) with ordinality as t(e, o) order by o loop
    select v.loai_cau into v_loai from _et_vt4 v where v.ma_cau = b.ma;
    -- gốc của câu đề 1 (câu gốc ⇒ chính nó; câu clone ⇒ parent) — đọc thẳng kho, kể cả khi câu đề 1 không còn kho chuẩn
    v_goc := coalesce((select coalesce(x.parent_ma_cau, x.ma_cau) from (
               select ma_cau, parent_ma_cau from dai_cau_hoi where ma_cau = b.ma union all
               select ma_cau, parent_ma_cau from hgt_cau_hoi where ma_cau = b.ma union all
               select ma_cau, parent_ma_cau from hinh_hoc_cau_hoi where ma_cau = b.ma union all
               select ma_cau, parent_ma_cau from khtn_cau_hoi where ma_cau = b.ma union all
               select ma_cau, parent_ma_cau from vatly_cau_hoi where ma_cau = b.ma union all
               select ma_cau, parent_ma_cau from hoahoc_cau_hoi where ma_cau = b.ma) x limit 1), b.ma);
    -- ⭐⭐ Thùy 04/11 "nếu có câu clone thì phải chọn câu clone": ưu tiên SỐ 1 = câu cùng GỐC (clone của câu đề 1, hoặc gốc + clone
    --   anh em khi câu đề 1 là clone), rồi (Kho Test 05/12) câu Kho Test, rồi cùng loại câu → câu gốc khác cùng dạng bài.
    -- ⭐ Thùy 04/11 "đề 2 3 bị giống đề 1": ứng viên = cùng DẠNG BÀI + in được cùng form; cùng gốc / Kho Test / cùng loại câu chỉ là ƯU TIÊN.
    v_cands := array(
      select v.ma_cau from _et_vt4 v
        join lateral (
          select to_jsonb(c.lua_chon) lc, to_jsonb(c.menh_de) md, exists (select 1 from dai_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet) tn
            from dai_cau_hoi c where c.ma_cau = v.ma_cau
          union all
          select to_jsonb(c.lua_chon), to_jsonb(c.menh_de), exists (select 1 from hgt_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet)
            from hgt_cau_hoi c where c.ma_cau = v.ma_cau
          union all
          select to_jsonb(c.lua_chon), to_jsonb(c.menh_de), exists (select 1 from hinh_hoc_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet and f.xoa_at is null)
            from hinh_hoc_cau_hoi c where c.ma_cau = v.ma_cau
          union all
          select to_jsonb(c.lua_chon), to_jsonb(c.menh_de), exists (select 1 from khtn_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet and f.xoa_at is null)
            from khtn_cau_hoi c where c.ma_cau = v.ma_cau
          union all
          select to_jsonb(c.lua_chon), to_jsonb(c.menh_de), exists (select 1 from vatly_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet and f.xoa_at is null)
            from vatly_cau_hoi c where c.ma_cau = v.ma_cau
          union all
          select to_jsonb(c.lua_chon), to_jsonb(c.menh_de), exists (select 1 from hoahoc_cau_form_tn f where f.ma_cau = c.ma_cau and f.da_duyet and f.xoa_at is null)
            from hoahoc_cau_hoi c where c.ma_cau = v.ma_cau
        ) c on true
       where v.dang_bai_id = b.db
         and case when b.form = 'trac_nghiem'
                  then jsonb_array_length(coalesce(c.lc, '[]'::jsonb)) > 0 or jsonb_array_length(coalesce(c.md, '[]'::jsonb)) > 0 or c.tn
                  else jsonb_array_length(coalesce(c.md, '[]'::jsonb)) = 0 end
       order by (v.ma_cau = b.ma), (v.goc is distinct from v_goc), v.hang, (v.loai_cau is distinct from v_loai), (not v.la_goc), v.ma_cau);
    v_picks := '{}';
    for i in 1..2 loop
      select x into v_fresh from unnest(v_cands) x where not (x = any (v_used)) limit 1;
      if v_fresh is not null then
        v_used := v_used || v_fresh; v_picks := v_picks || v_fresh;
        v_form := v_form || jsonb_build_object(v_fresh, b.form);
      else
        -- dạng bài hết câu chưa dùng (cùng form) ⇒ cho trùng TRONG dạng bài (khác đề 2 nếu được), rồi câu gốc — không nhảy dạng bài, không để trống
        v_dup := coalesce((select x from unnest(v_cands) x where not (x = any (v_picks)) limit 1), v_cands[1], b.ma);
        v_picks := v_picks || v_dup;
        v_form := v_form || jsonb_build_object(v_dup, b.form);
      end if;
    end loop;
    v_made := v_made || jsonb_build_object(b.ma, to_jsonb(v_picks));
  end loop;
  return jsonb_build_object('etMaDe', v_made, 'etFormByCau', v_form);
end $function$;

-- ── 5. MT khuôn THPT — câu Đúng/Sai theo chủ đề: Kho Test trước, rồi như cũ (ít dùng, ngẫu nhiên) ─────────────────────
create or replace function public.fn_mt_goi_y_ds(p_chu_de text[], p_n integer default 4, p_tru text[] default '{}'::text[])
 returns table(ma_cau text, chu_de_id text, kho text)
 language sql set search_path to 'public'
as $function$
  with c as (
    select x.*, array_position(p_chu_de, x.chu_de_id) as vt
      from _mt_ds_kho() x
     where x.chu_de_id = any(p_chu_de) and not (x.ma_cau = any(coalesce(p_tru, '{}')))
  ),
  h as materialized (select * from fn_kho_test_hang(array(select c.ma_cau from c))),
  d as (select c.*, coalesce(h.hang, 2) as hang, (select count(*) from tai_lieu_cau tc where tc.ma_cau = c.ma_cau) as dung, random() as ng
          from c left join h on h.ma_cau = c.ma_cau),
  r as (select d.*, row_number() over (partition by d.chu_de_id order by d.hang, d.dung, d.ng) as rn from d)
  select r.ma_cau, r.chu_de_id, r.kho from r order by r.rn, r.vt limit greatest(coalesce(p_n, 0), 0)
$function$;

-- ── Quyền: 3 cửa mới cho người đăng nhập (màn ET / MT); hàm nội bộ chỉ chạy dưới hàm quyền chủ ──────────────────────
revoke execute on function public.fn_kho_test_hang(text[]), public.fn_tl_bdm_goi_y_uu(text, text[], jsonb, text[], boolean, uuid),
  public.fn_tl_hh_goi_y_bai_uu(text, integer, text[], boolean, uuid) from public, anon;
grant execute on function public.fn_kho_test_hang(text[]), public.fn_tl_bdm_goi_y_uu(text, text[], jsonb, text[], boolean, uuid),
  public.fn_tl_hh_goi_y_bai_uu(text, integer, text[], boolean, uuid) to authenticated;
revoke execute on function public._tl_hh_goi_y_uu(text, integer, text[], boolean, uuid) from public, anon, authenticated;
