-- ============================================================================
-- 202612071641 — mt_cua_so_rank_lop_sql_editor
-- ----------------------------------------------------------------------------
-- CHẠY Ở SUPABASE SQL EDITOR (owner hàm này là `postgres`, `claude_build` không thay được). Cần 202612071638 + 202612071640 áp trước (hàm `fn_mt_cua_so`).
-- VÌ SAO: như 202612071638 — xếp hạng MT theo lớp/khối (trao giải tháng, XS khối, hồ sơ, vinh danh, báo cáo) dùng cửa sổ [25/M, 11/(M+1))
--   ⇒ 3A1 (23/11), 5A1 (24/11) thi sớm bị loại. Đổi sang `fn_mt_cua_so` = [20/M, 11/(M+1)). Chỉ thay dòng cửa sổ, còn lại chép nguyên.
-- KHÔNG đổi quyền/owner hàm. MẤT GÌ: không.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.fn_rank_diem_mt_lop(p_lop uuid, p_mon text, p_ym text)
 RETURNS TABLE(hoc_sinh_id uuid, tb numeric, rank_now integer, rank_total integer)
 LANGUAGE sql
 STABLE
AS $function$
  with lop_hs as (
    select hl.hoc_sinh_id, hs.khoi
    from hoc_sinh_lop hl join hoc_sinh hs on hs.id = hl.hoc_sinh_id
    where hl.lop_id = p_lop and hl.trang_thai = 'dang_hoc'
  ),
  roster as (  -- per khối có mặt trong lớp: mọi HS đang học ở lớp cùng (mon, khối)
    select distinct l.khoi, hl.hoc_sinh_id
    from lop l
    join (select distinct khoi from lop_hs) k on k.khoi = l.khoi
    join hoc_sinh_lop hl on hl.lop_id = l.id and hl.trang_thai = 'dang_hoc'
    where l.mon = p_mon
  ),
  win as (
    select lower(w) as tu, upper(w) as den from public.fn_mt_cua_so(p_ym) w   -- cửa sổ tháng MT: một nguồn ở fn_mt_cua_so
  ),
  diem as (
    select dt.hoc_sinh_id, avg(dt.diem) as tb
    from diem_thi dt
    join ky_thi kt on kt.id = dt.ky_thi_id and kt.loai = 'mt_sat_hach' and kt.mon = p_mon
    join buoi_hoc b on b.id = kt.buoi_hoc_id
    cross join win
    where dt.hoc_sinh_id in (select hoc_sinh_id from roster)
      and dt.diem is not null and b.ngay >= win.tu and b.ngay < win.den
    group by dt.hoc_sinh_id
  ),
  ranked as (
    select r.khoi, r.hoc_sinh_id, d.tb as tb_that,
           rank() over (partition by r.khoi order by coalesce(d.tb, 0) desc) as rk,
           count(*) over (partition by r.khoi) as tot
    from roster r left join diem d on d.hoc_sinh_id = r.hoc_sinh_id
  )
  select lh.hoc_sinh_id, round(rk.tb_that, 2), rk.rk::int, rk.tot::int
  from lop_hs lh join ranked rk on rk.hoc_sinh_id = lh.hoc_sinh_id and rk.khoi = lh.khoi
$function$;
