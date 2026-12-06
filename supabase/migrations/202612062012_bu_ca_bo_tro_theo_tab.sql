-- Bổ trợ Bù: tab Đã xếp / Hoàn thành / "đã trả về Cần bù" + số đếm 4 tab đọc qua hàm DB (Thùy 06/12, CLAUDE.md §2.0).
--
-- Trước đây `taiCaBoTro` (src/lib/botro.ts) tải thô buổi bù + toàn bộ dòng HS về trình duyệt rồi ghép, lọc, đếm bằng JS.
-- 06/12 lượt đọc HS gửi MỘT `in.(<682 id>)` ≈ 25 KB URL > trần gateway ⇒ lỗi, không ai kiểm ⇒ hai tab trắng im lặng
-- (vá tạm bằng chia lô ở commit trước). Giờ luật nằm hết ở đây, client gọi một lượt cho đúng tab đang mở.
--
-- Luật giữ NGUYÊN như bản JS (botro.ts, sửa 14/08 + quyền môn 16/11):
--   · buổi bù = buoi_hoc loai='bu', trang_thai <> 'huy'
--   · HS vắng (vang | vang_phep) ⇒ ra khỏi `hs`, giữ ở `hsVang` (lần nghỉ của em đã về Cần bù)
--   · tra_ve = không còn em nào ở buổi mà có em vắng ⇒ chỉ hiện ở khối "đã trả về Cần bù"
--   · xong = đã xác nhận ET (et_dong_at) VÀ đã chốt đánh giá (danh_gia_xong_at)
--   · có lọc môn (_mon_xem_ds() khác null): chỉ dòng HS có buổi mẹ thuộc môn được xem; buổi không còn dòng nào thì ẩn.
--     Không lọc môn: giữ cả buổi 0 HS (như cũ — màn không vẽ card nhưng vẫn đếm).
-- Hàm invoker: RLS của người gọi áp như khi client đọc thẳng bảng.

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
$$;

comment on function public.fn_bu_ca_bo_tro_ds() is
  'Bổ trợ Bù: mỗi buổi bù còn sống (đã lọc quyền môn) + cờ xong / tra_ve + jsonb card. Nguồn chung của fn_bu_ca_bo_tro và fn_bu_dem_tab.';

-- Danh sách card cho MỘT tab: 'cho' = Đã xếp · 'xong' = Hoàn thành · 'tra_ve' = buổi đã trả hết HS về Cần bù.
create or replace function public.fn_bu_ca_bo_tro(p_tab text)
returns jsonb
language plpgsql stable
set search_path = public
as $$
begin
  if p_tab is null or p_tab not in ('cho', 'xong', 'tra_ve') then
    raise exception 'fn_bu_ca_bo_tro: p_tab phải là cho | xong | tra_ve (nhận %)', p_tab;
  end if;
  return (
    select coalesce(jsonb_agg(d.j order by d.ngay desc, d.id), '[]'::jsonb)
    from public.fn_bu_ca_bo_tro_ds() d
    where case p_tab
      when 'cho' then not d.tra_ve and not d.xong
      when 'xong' then not d.tra_ve and d.xong
      else d.tra_ve end
  );
end
$$;

-- Số trên 4 tab của màn Bù, một lượt gọi.
create or replace function public.fn_bu_dem_tab()
returns jsonb
language sql stable
set search_path = public
as $$
  select jsonb_build_object(
    'canbu', jsonb_array_length(public.fn_bu_lan_nghi_can_xep()),
    'daxep', c.daxep,
    'xong',  c.xong,
    'khongbu', (
      select count(*)
      from public.bang_khong_bu kb
      left join public.buoi_hoc_hs hh on hh.id = kb.buoi_hoc_hs_id
      left join public.buoi_hoc b on b.id = hh.buoi_hoc_id
      left join public.lop l on l.id = b.lop_id
      where (select public._mon_xem_ds()) is null or l.mon = any((select public._mon_xem_ds())::text[])
    )
  )
  from (
    select count(*) filter (where not d.tra_ve and not d.xong) as daxep,
           count(*) filter (where not d.tra_ve and d.xong) as xong
    from public.fn_bu_ca_bo_tro_ds() d
  ) c
$$;
