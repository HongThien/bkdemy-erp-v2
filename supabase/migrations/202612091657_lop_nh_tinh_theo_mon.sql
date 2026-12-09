-- ============================================================================
-- 202612091657 — lop_nh_tinh_theo_mon
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Ngọc (Hóa) báo 09/12 "dữ liệu lẫn giữa Toán và Hóa". Dò ra: `_lop_nh_tinh(uuid[])`
--   — nguồn của cache "dạng lớp đã học" (`lop_dang_da_hoc_luu`) và `_hs_dang_da_hoc` —
--   chỉ nhận danh sách HS, KHÔNG nhận môn ⇒ gom lần đo của MỌI môn các em học.
--   Lớp Hóa 10H1 (3 em, cũng học Toán 10A1) có 451 mục, 448 là dạng Toán; lớp Toán
--   chứa dạng KHTN/Hóa; KHTN/Anh/Văn/Vật lý chứa dạng Toán… Vi phạm CLAUDE.md §1.6.
--   Hệ quả nguy hiểm nhất: lớp mới của một môn chưa có lần đo nào lẽ ra có danh sách
--   RỖNG (= không lọc), nay không rỗng vì dạng môn khác ⇒ app HS môn đó ẩn sạch dạng.
--
--   Sửa: hàm mới `_lop_nh_tinh(uuid[], text)` chỉ lấy lần đo của đúng môn —
--     · gami (ET/MT/BTVN theo buổi): môn của buổi = lop.mon; buổi khảo sát (lop_id null) ⇒ môn
--       của đề (`de_id` → tai_lieu.mon); buổi bù/bổ trợ ⇒ `_bo_tro_mon(...)` qua dòng buoi_hoc_hs
--       của em — CÙNG luật `fn_dong_phase` dùng ghi EXP.
--     So cũ–mới cả 57 lớp đang học (trong transaction rollback, 09/12): không lớp nào THÊM mục;
--     phần bị bỏ chỉ là mã dạng của môn khác.
--     · bai_lam_cau: bai_test.mon.   · bt_grades: tai_lieu.mon.
--   Hai hàm gọi đổi sang truyền môn; cache cũ đánh dấu cũ (tinh_at = -infinity) để
--   `_hs_dang_da_hoc` không đọc nó nữa và bộ điều phối (`lop_dang_da_hoc`, 5 phút) tính lại.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá gì. Hàm cũ `_lop_nh_tinh(uuid[])` GIỮ NGUYÊN (hết người gọi) — gỡ khi Thùy gật.
--   Cache: chỉ UPDATE tinh_at, không xoá dòng; dòng được ghi đè ở lượt làm mới kế tiếp.
-- ============================================================================

create or replace function public._lop_nh_tinh(v_hs uuid[], p_mon text)
 returns table(hoc_sinh_id uuid, goc text, nhom text)
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  with ev as materialized (
    select g.hoc_sinh_id, coalesce(sp.ma_cau, '') as k, sp.ma_dang
      from gami_grades g join gami_session_problems sp on sp.id = g.problem_id
      join buoi_hoc b on b.id = sp.buoi_hoc_id
      left join lop l on l.id = b.lop_id
     where g.hoc_sinh_id = any(v_hs) and sp.ma_dang is not null and sp.phase in ('et', 'mt', 'btvn')
       and coalesce(l.mon,
             (select d.mon from tai_lieu d where d.id = b.de_id),   -- buổi khảo sát: môn của đề
             (select public._bo_tro_mon(hh.bo_tro_yeu_id, hh.bo_tro_hinh_id, hh.bo_tro_duoi_id, hh.bu_cho_buoi_id,
                                        b.ca_bo_tro_nhe_id, b.ca_bo_tro_id)
                from buoi_hoc_hs hh where hh.buoi_hoc_id = b.id and hh.hoc_sinh_id = g.hoc_sinh_id limit 1)) = p_mon
    union all
    select bl.hoc_sinh_id, coalesce(btc.ma_cau, ''), btc.ma_dang
      from bai_lam_cau blc join bai_lam bl on bl.id = blc.bai_lam_id join bai_test bt on bt.id = bl.bai_test_id
      join bai_test_cau btc on btc.id = blc.bai_test_cau_id
     where bl.hoc_sinh_id = any(v_hs) and bt.mon = p_mon and blc.verdict is not null and btc.ma_dang is not null
       and bt.loai in ('et', 'btvn', 'giao_trinh', 'de_thi', 'bo_tro', 'bo_tro_test', 'retest')
       and (bt.loai not in ('et', 'de_thi') or bl.trang_thai = 'da_nop')
    union all
    select tl.hoc_sinh_id, coalesce(btg.ma_cau, ''), btg.ma_dang
      from bt_grades btg join tai_lieu tl on tl.id = btg.tai_lieu_id
     where tl.hoc_sinh_id = any(v_hs) and tl.mon = p_mon and btg.ma_dang is not null
  ), cap as materialized (
    select p.k, p.ma_dang, coalesce(public._do_o(nullif(p.k, ''), nullif(p.ma_dang, '')), p.ma_dang) as nhom
      from (select distinct e.k, e.ma_dang from ev e) p
  )
  select distinct e.hoc_sinh_id, e.ma_dang, c.nhom
    from ev e join cap c on c.k = e.k and c.ma_dang = e.ma_dang
$function$;

revoke all on function public._lop_nh_tinh(uuid[], text) from public, anon, authenticated;

create or replace function public._lop_dang_da_hoc_lam_moi(p_giay integer default 20)
 returns integer
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v_t0 timestamptz := clock_timestamp(); v_n int := 0; r record;
begin
  if not pg_try_advisory_xact_lock(hashtext('_lop_dang_da_hoc_lam_moi')) then return -1; end if;
  for r in
    select l.id as lop_id, l.mon, array(select hl.hoc_sinh_id from hoc_sinh_lop hl where hl.lop_id = l.id and hl.trang_thai = 'dang_hoc'
                                        group by hl.hoc_sinh_id order by hl.hoc_sinh_id) as hs, c.tinh_at
      from lop l left join lop_dang_da_hoc_luu c on c.lop_id = l.id and c.mon = l.mon
     where l.trang_thai = 'dang_hoc' and l.mon is not null
     order by c.tinh_at nulls first
  loop
    exit when clock_timestamp() - v_t0 > make_interval(secs => p_giay);
    continue when cardinality(r.hs) = 0;
    continue when r.tinh_at is not null
      and r.hs = (select c.hs from lop_dang_da_hoc_luu c where c.lop_id = r.lop_id and c.mon = r.mon)
      and r.tinh_at >= coalesce((select max(t.tinh_at) from mastery_luu_san_tinh t where t.hoc_sinh_id = any(r.hs)), '-infinity');
    insert into lop_dang_da_hoc_luu (lop_id, mon, hs, nh, tinh_at)
    select r.lop_id, r.mon, r.hs,
           coalesce((select jsonb_agg(jsonb_build_object('h', x.hoc_sinh_id, 'g', x.goc, 'n', x.nhom)) from public._lop_nh_tinh(r.hs, r.mon) x), '[]'::jsonb),
           clock_timestamp()
    on conflict (lop_id, mon) do update set hs = excluded.hs, nh = excluded.nh, tinh_at = excluded.tinh_at;
    v_n := v_n + 1;
  end loop;
  return v_n;
end $function$;

create or replace function public._hs_dang_da_hoc(p_hs uuid, p_mon text)
 returns text[]
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare v_lop uuid; v_hs uuid[]; v_n integer; v_res text[]; v_nh jsonb;
begin
  v_lop := public._hs_lop_tu_luyen(p_hs, p_mon);
  if v_lop is null then return '{}'::text[]; end if;
  select coalesce(array_agg(distinct hl.hoc_sinh_id), '{}'::uuid[]) into v_hs from hoc_sinh_lop hl where hl.lop_id = v_lop and hl.trang_thai = 'dang_hoc';
  if not (p_hs = any(v_hs)) then v_hs := v_hs || p_hs; end if;
  v_n := cardinality(v_hs);

  -- cache lớp: cùng sĩ số và (mới hơn mọi lần làm mới mastery của lớp, hoặc chụp ≤ 20 phút)
  select c.nh into v_nh from lop_dang_da_hoc_luu c
   where c.lop_id = v_lop and c.mon = p_mon
     and c.hs = array(select x from unnest(v_hs) x order by x)
     and (c.tinh_at > now() - interval '20 minutes'
          or c.tinh_at >= coalesce((select max(t.tinh_at) from mastery_luu_san_tinh t where t.hoc_sinh_id = any(v_hs)), '-infinity'));
  if v_nh is null then
    select coalesce(jsonb_agg(jsonb_build_object('h', x.hoc_sinh_id, 'g', x.goc, 'n', x.nhom)), '[]'::jsonb) into v_nh
      from public._lop_nh_tinh(v_hs, p_mon) x;
  end if;

  with nh as (
    select (e->>'h')::uuid as hoc_sinh_id, e->>'g' as goc, e->>'n' as nhom from jsonb_array_elements(v_nh) e
  ), qua as (
    select n.nhom from nh n where n.nhom is not null group by n.nhom
     having count(distinct n.hoc_sinh_id) >= least(2, v_n) or bool_or(n.hoc_sinh_id = p_hs)
  ), giao as (   -- dạng LỚP ĐÃ GIAO (ET/BTVN/đề thi/giáo trình của lớp), kể cả chưa chấm xong — đọc trực tiếp như cũ
    select distinct btc.ma_dang, btc.ma_cau from bai_test bt join bai_test_cau btc on btc.bai_test_id = bt.id
     where bt.lop_id = v_lop and bt.loai in ('giao_trinh', 'et', 'btvn', 'de_thi') and btc.ma_dang is not null
  )
  select coalesce(array_agg(distinct x.d), '{}'::text[]) into v_res from (
    select nhom as d from qua
    union select n.goc from nh n where n.nhom in (select nhom from qua) and n.goc is not null
    union select ma_dang from giao
    union select public._do_o_bdm(g.ma_cau, g.ma_dang) from giao g where public._mastery_bdm_bat()
  ) x;
  -- MỞ RIÊNG cho em (Thùy 23/10): chỉ cộng khi đang có lọc (rỗng = không lọc, cộng vào sẽ thành lọc)
  if cardinality(v_res) > 0 then
    select array(select distinct d from unnest(v_res || coalesce((select array_agg(m.ma_dang) from hs_mo_dang m
                                                                   where m.hoc_sinh_id = p_hs and m.mon = p_mon), '{}'::text[])) d)
      into v_res;
  end if;
  return v_res;
end $function$;

-- Cache cũ lẫn môn ⇒ coi như cũ: `_hs_dang_da_hoc` tính trực tiếp tới khi bộ điều phối ghi lại (cũ nhất trước).
update public.lop_dang_da_hoc_luu set tinh_at = '-infinity';
