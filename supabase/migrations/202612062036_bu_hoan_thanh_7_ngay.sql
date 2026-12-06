-- Bổ trợ Bù: tab Hoàn thành chỉ hiện 1 TUẦN gần nhất (Thùy 06/12, sau mig 202612062012).
--
-- "1 tuần gần nhất" = buổi bù có ngày trong 7 ngày: hôm nay và 6 ngày trước (giờ VN). Chỉ áp cho buổi HOÀN THÀNH;
-- Đã xếp (chưa xong) và khối "đã trả về Cần bù" vẫn hiện đủ — đó là việc còn tồn, không được rụng theo ngày.
-- Lọc ở nguồn chung fn_bu_ca_bo_tro_ds ⇒ danh sách (fn_bu_ca_bo_tro) và số trên tab (fn_bu_dem_tab) cùng một luật.
-- Giữ nguyên chữ ký hàm (create or replace, không drop).

create or replace function public.fn_bu_ca_bo_tro_ds()
returns table (
  id uuid, ngay date, xong boolean, tra_ve boolean, j jsonb
)
language sql stable
set search_path = public
as $$
  with ds as (select (select public._mon_xem_ds()) as m),
  r as (   -- dòng HS của buổi bù (đã lọc môn)
    select hh.buoi_hoc_id, hh.hoc_sinh_id, hh.diem_danh,
           coalesce(hs.ho_ten, '?') as ho_ten, hs.ma_hs,
           l.ten_lop, l.mon, l.khoi, me.ngay as me_ngay, me.id as me_id,
           coalesce(hh.diem_danh in ('vang', 'vang_phep'), false) as vang
    from public.buoi_hoc b
    join public.buoi_hoc_hs hh on hh.buoi_hoc_id = b.id
    left join public.hoc_sinh hs on hs.id = hh.hoc_sinh_id
    left join public.buoi_hoc me on me.id = hh.bu_cho_buoi_id
    left join public.lop l on l.id = me.lop_id
    cross join ds
    where b.loai = 'bu' and b.trang_thai <> 'huy'
      and (ds.m is null or l.mon = any(ds.m))
  ),
  g as (
    select r.buoi_hoc_id,
      coalesce(jsonb_agg(jsonb_build_object(
        'hoc_sinh_id', r.hoc_sinh_id, 'ho_ten', r.ho_ten, 'ma_hs', r.ma_hs, 'diem_danh', r.diem_danh,
        'lop_bu', coalesce(r.ten_lop, ''), 'mon', coalesce(r.mon, ''), 'khoi', r.khoi,
        'bu_cho', case when r.me_id is null then '' else coalesce(r.ten_lop, '') || ' · ' || to_char(r.me_ngay, 'YYYY-MM-DD') end
      ) order by r.ho_ten, r.hoc_sinh_id) filter (where not r.vang), '[]'::jsonb) as hs,
      coalesce(jsonb_agg(jsonb_build_object(
        'hoc_sinh_id', r.hoc_sinh_id, 'ho_ten', r.ho_ten, 'ma_hs', r.ma_hs, 'diem_danh', r.diem_danh,
        'lop_bu', coalesce(r.ten_lop, ''), 'mon', coalesce(r.mon, ''), 'khoi', r.khoi,
        'bu_cho', case when r.me_id is null then '' else coalesce(r.ten_lop, '') || ' · ' || to_char(r.me_ngay, 'YYYY-MM-DD') end
      ) order by r.ho_ten, r.hoc_sinh_id) filter (where r.vang), '[]'::jsonb) as hs_vang,
      count(*) filter (where not r.vang) as n_con,
      count(*) filter (where r.vang) as n_vang
    from r group by r.buoi_hoc_id
  )
  select x.* from (
    select b.id, b.ngay,
      (b.et_dong_at is not null and b.danh_gia_xong_at is not null) as xong,
      (coalesce(g.n_con, 0) = 0 and coalesce(g.n_vang, 0) > 0) as tra_ve,
      jsonb_build_object(
        'id', b.id, 'ngay', to_char(b.ngay, 'YYYY-MM-DD'),
        'gio_bat_dau', b.gio_bat_dau, 'gio_ket_thuc', b.gio_ket_thuc, 'phong', b.phong, 'trang_thai', b.trang_thai,
        'et_dong_at', b.et_dong_at, 'danh_gia_xong_at', b.danh_gia_xong_at,
        'nguoi_day', b.nguoi_day, 'nguoi_day_tg', b.nguoi_day_tg, 'gv_ten', gv.ho_ten, 'ta_ten', ta.ho_ten,
        'hs', coalesce(g.hs, '[]'::jsonb), 'hsVang', coalesce(g.hs_vang, '[]'::jsonb)
      ) as j
    from public.buoi_hoc b
    left join g on g.buoi_hoc_id = b.id
    left join public.nhan_su gv on gv.id = b.nguoi_day
    left join public.nhan_su ta on ta.id = b.nguoi_day_tg
    cross join ds
    where b.loai = 'bu' and b.trang_thai <> 'huy'
      and (ds.m is null or g.buoi_hoc_id is not null)
  ) x
  -- 06/12 (Thùy): tab Hoàn thành chỉ hiện 1 tuần gần nhất = buổi bù trong 7 ngày (hôm nay + 6 ngày trước, giờ VN).
  -- Buổi xong cũ hơn không còn hiện ở đâu trên màn Bù ⇒ bỏ ngay ở nguồn (số đếm tab theo cùng luật).
  where not (x.xong and not x.tra_ve)
     or x.ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date - 6
$$;
