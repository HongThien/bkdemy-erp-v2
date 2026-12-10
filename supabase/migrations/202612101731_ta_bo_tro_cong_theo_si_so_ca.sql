-- Công ca bổ trợ theo SĨ SỐ CA — TBM Toán ban hành, hiệu lực 01/11/2026; Thùy chốt các trường hợp 10/12.
-- Áp cho mọi việc tinh_vao = 'bo_tro' (định kì · bù · yếu · đuổi · sau giờ · chữa bài); bổ trợ đặc biệt KHÔNG áp. Hệ số × thời lượng phiếu việc:
--   • mọi em đã xếp đều vắng (0/N, điểm danh đủ) ⇒ 0,5 ("nửa thời lượng khi vắng toàn bộ")
--   • ca không xếp em nào: trước 15/11/2026 tính đủ, từ 15/11 ⇒ 0
--   • không em nào có mặt mà còn em chưa điểm danh ⇒ 0 (không điểm danh = coi như không dạy)
--   • ca huỷ trước giờ bắt đầu, buổi bù/yếu/đuổi bị huỷ ⇒ 0
--   • ca huỷ SAU giờ bắt đầu (reset lịch 25/11 đè ca 23–24/11 đã diễn ra) ⇒ ca bình thường, xét điểm danh thật
--   • có ≥ 1 em có mặt ⇒ đủ · phiếu không nối được ca/buổi (sau giờ, ghi tay) ⇒ đủ (không có điểm danh để xét)
-- Hệ số 0,5 nằm ở ta_don_gia ('he_so_bo_tro_vang_het', hiệu lực 01/11/2026) ⇒ kỳ 10/2026 trở về trước KHÔNG đổi.
-- Sĩ số đọc CÙNG nguồn với cột 👥 ở màn Duyệt công: thân fn_ta_cong_si_so tách ra _ta_bo_tro_si_so.

-- ① Sĩ số ca của từng việc bổ trợ — MỘT nguồn cho màn Duyệt công (fn_ta_cong_si_so) và lương (_ta_luong_tinh).
--    Logic giữ như fn_ta_cong_si_so (mig 202611161615), thêm: ca huỷ sau giờ bắt đầu ⇒ đếm cả buổi đã bị huỷ theo ca; cờ huy.
create or replace function public._ta_bo_tro_si_so(p_tu date, p_den date)
returns table (viec_id uuid, hen integer, co_mat integer, vang integer, chua_dd integer, ten_vang text, huy boolean)
language sql stable security definer set search_path = public as $$
  with v0 as (
    select cv.id, cv.ngay, cv.nhan_su_id, cv.loai_viec, cv.buoi_hoc_id,
           coalesce(cv.ca_bo_tro_id,
                    (select b.ca_bo_tro_id from buoi_hoc b where b.id = cv.buoi_hoc_id),
                    case when cv.loai_viec = 'bo_tro_dinh_ki' and cv.buoi_hoc_id is null then
                      (select min(c.id::text)::uuid from ca_bo_tro c
                        where c.ngay = cv.ngay and c.trang_thai = 'mo' and cv.nhan_su_id in (c.nhan_su_id, c.nhan_su_2_id)
                       having count(*) = 1) end) as ca_id
      from ta_cong_viec cv join ta_loai_viec lv on lv.ma = cv.loai_viec
     where cv.ngay between p_tu and p_den and lv.tinh_vao in ('bo_tro', 'bo_tro_dac_biet')
  ), v as (
    select v0.*,
           coalesce(c.trang_thai = 'huy' and c.huy_at <  ((c.ngay + c.gio_bat_dau) at time zone 'Asia/Ho_Chi_Minh'), false) as ca_huy_truoc,
           coalesce(c.trang_thai = 'huy' and c.huy_at >= ((c.ngay + c.gio_bat_dau) at time zone 'Asia/Ho_Chi_Minh'), false) as ca_huy_sau,
           (v0.ca_id is null and exists (select 1 from buoi_hoc b where b.id = v0.buoi_hoc_id and b.trang_thai = 'huy')) as buoi_huy
      from v0 left join ca_bo_tro c on c.id = v0.ca_id
  ), hs as (   -- mỗi (việc × em): điểm danh của em trong ca / buổi đó
    select v.id as viec_id, hh.hoc_sinh_id,
           coalesce(bool_or(hh.diem_danh = 'co_mat'), false) as co, coalesce(bool_and(hh.diem_danh in ('vang', 'vang_phep')), false) as vg
      from v
      join buoi_hoc b on (v.ca_id is not null and b.ca_bo_tro_id = v.ca_id) or (v.ca_id is null and b.id = v.buoi_hoc_id)
      join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id
     where (b.trang_thai <> 'huy' or v.ca_huy_sau) and (v.ca_id is null or hh.don_vi is not null)
     group by v.id, hh.hoc_sinh_id
  )
  select v.id, coalesce(g.hen, 0), coalesce(g.co_mat, 0), coalesce(g.vang, 0), coalesce(g.chua, 0), g.ten_vang,
         (v.ca_huy_truoc or v.buoi_huy)
    from v
    left join (select hs.viec_id, count(*)::int as hen, (count(*) filter (where hs.co))::int as co_mat,
                      (count(*) filter (where hs.vg and not hs.co))::int as vang,
                      (count(*) filter (where not hs.co and not coalesce(hs.vg, false)))::int as chua,
                      string_agg(h.ho_ten, ', ' order by h.ho_ten) filter (where hs.vg and not hs.co) as ten_vang
                 from hs join hoc_sinh h on h.id = hs.hoc_sinh_id group by hs.viec_id) g on g.viec_id = v.id
   where v.ca_id is not null or v.buoi_hoc_id is not null;   -- nối được ca/buổi: ca 0 em hẹn cũng hiện 0
$$;
-- hàm nội bộ (trả tên HS): chỉ gọi từ hàm security definer khác
revoke execute on function public._ta_bo_tro_si_so(date, date) from public, anon, authenticated;

-- ② Màn Duyệt công đọc qua hàm chung — chữ ký + cổng quyền giữ nguyên
create or replace function public.fn_ta_cong_si_so(p_tu date, p_den date DEFAULT NULL::date)
returns table (viec_id uuid, hen integer, co_mat integer, vang integer, chua_dd integer, ten_vang text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.co_chuc_nang('ta_cong_duyet') or cardinality(public._ta_cong_pham_vi()) > 0) then raise exception 'Không có quyền xem sĩ số ca bổ trợ'; end if;
  return query select s.viec_id, s.hen, s.co_mat, s.vang, s.chua_dd, s.ten_vang from public._ta_bo_tro_si_so(p_tu, coalesce(p_den, p_tu)) s;
end $$;

-- ③ Thông số: hệ số ca vắng toàn bộ = 0,5 từ kỳ 11/2026 (sửa / thêm dòng trên bảng đơn giá như các hệ số khác)
insert into public.ta_don_gia (ma, ten, gia_tri, don_vi, hieu_luc_tu, ghi_chu)
select 'he_so_bo_tro_vang_het', 'Hệ số giờ ca bổ trợ vắng toàn bộ (0/N em)', 0.5, 'hệ số', date '2026-11-01',
       'TBM Toán: ca đã xếp ≥1 em, không em nào đến, TA có công ⇒ tính nửa thời lượng ca. Trừ bổ trợ đặc biệt.'
 where not exists (select 1 from public.ta_don_gia where ma = 'he_so_bo_tro_vang_het' and xoa_at is null);

-- ④ Lương TA: nhân hệ số trên vào giờ bổ trợ (phần còn lại giữ nguyên bản đang chạy — mig 202611102304 + các bản sau)
create or replace function public._ta_luong_tinh(p_ky date, p_ns uuid DEFAULT NULL::uuid)
 RETURNS TABLE(nhan_su_id uuid, ho_ten text, package_lop numeric, bo_tro_gio numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, chi_tiet jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
with
k as (
  select date_trunc('month', p_ky)::date as tu,
         (date_trunc('month', p_ky)::date + interval '1 month' - interval '1 day')::date as den
),
cv_ok as (   -- việc được tính lương: đã duyệt VÀ ca có mặt của nó đã duyệt (việc nhập hộ / nạp cũ không gắn ca: chỉ cần việc đã duyệt)
  select cv.* from ta_cong_viec cv, k
   where cv.ky = k.tu and cv.trang_thai = 'da_duyet'
     and (cv.cham_cong_id is null
          or exists (select 1 from ta_cham_cong cc where cc.id = cv.cham_cong_id and cc.duyet = 'da_duyet'))
),
dg as (   -- đơn giá đang hiệu lực tại đầu kỳ (dòng mới nhất có hieu_luc_tu <= đầu kỳ)
  select distinct on (d.ma, coalesce(d.si_tu, -1)) d.ma, d.si_tu, d.si_den, d.gia_tri
    from ta_don_gia d, k where d.hieu_luc_tu <= k.tu and d.xoa_at is null
   order by d.ma, coalesce(d.si_tu, -1), d.hieu_luc_tu desc
),
cfg as (
  select (select gia_tri from dg where ma = 'he_so_tg')            as w_tg,
         (select gia_tri from dg where ma = 'he_so_btvn')          as w_btvn,
         (select gia_tri from dg where ma = 'he_so_bo_tro')        as w_bt,
         (select gia_tri from dg where ma = 'chi_tieu_bo_tro_gio') as chi_tieu,
         (select gia_tri from dg where ma = 'he_so_bo_tro_vang_het') as hs_vh,   -- có từ kỳ 11/2026 ⇒ null = kỳ trước, giữ cách tính cũ
         (select gia_tri from dg where ma = 'btvn_lop_8_buoi')     as btvn_8,
         (select gia_tri from dg where ma = 'btvn_lop_4_buoi')     as btvn_4
),
ta_sel as (
  select x.nhan_su_id from (
    select pk.nhan_su_id from public._ta_pc_khoang() pk, k where pk.tu <= k.den and (pk.den is null or pk.den >= k.tu)
    union
    select cv.nhan_su_id from cv_ok cv
  ) x where p_ns is null or x.nhan_su_id = p_ns
),
lop_cua as (
  -- Lớp thuộc về TA được phân công (la_chu) giữ BTVN + chỉ tiêu bổ trợ + bậc lương, kể cả khi nhờ người dạy hộ.
  -- Lớp TA có công TG mà không được phân công = dạy hộ: tiền TG của buổi đó đi theo người dạy (CEO 12/10).
  select x.nhan_su_id, x.lop_id, bool_or(x.chu) as la_chu, bool_or(x.la_chinh) as la_chinh
    from (
      -- Lớp chủ = được phân công vào BẤT KỲ NGÀY NÀO trong kỳ (theo log): phân công SAU kỳ không tính vào kỳ này
      -- (Tùng 6A3, Vân Anh 7S3 phân 11–12/10); TA bị rút giữa kỳ vẫn giữ lớp cho kỳ đó (Thùy 14/10).
      select pk.nhan_su_id, pk.lop_id, true as chu,
             coalesce((select lg.la_chinh from phan_cong_lop_log lg
                        where lg.nhan_su_id = pk.nhan_su_id and lg.lop_id = pk.lop_id and lg.vai_tro = 'tg'
                          and lg.hanh_dong in ('them', 'doi_chinh') and (lg.ts at time zone 'Asia/Ho_Chi_Minh')::date <= k.den
                        order by lg.ts desc limit 1), false) as la_chinh
        from public._ta_pc_khoang() pk join ta_sel s on s.nhan_su_id = pk.nhan_su_id, k
       where pk.tu <= k.den and (pk.den is null or pk.den >= k.tu)
      union all
      select cv.nhan_su_id, cv.lop_id, false, false
        from cv_ok cv
        join ta_loai_viec lv on lv.ma = cv.loai_viec
        join ta_sel s on s.nhan_su_id = cv.nhan_su_id
       where lv.tinh_vao = 'tg' and cv.lop_id is not null
    ) x
   group by x.nhan_su_id, x.lop_id
),
lop_stat as (
  select lc.nhan_su_id, lc.lop_id, l.ten_lop, lc.la_chu, lc.la_chinh,
    (select count(*) from buoi_hoc b, k where b.lop_id = lc.lop_id and b.loai = 'thuong' and b.trang_thai <> 'huy'
        and b.ngay between k.tu and k.den)::int as so_buoi,
    (select count(*) from buoi_hoc b, k where b.lop_id = lc.lop_id and b.loai = 'thuong'
        and b.ngay between k.tu and k.den)::int as so_buoi_lich,
    -- BTVN thật (CEO 12/10): buổi lớp mình mà CHÍNH TA này đã chấm (gami_grades.graded_by → tai_khoan → nhan_su)
    -- trong hạn duyệt của kỳ. Buổi MT/thi không có câu BTVN ⇒ không có dòng chấm ⇒ không tính;
    -- BTVN online TA chưa chấm (hoặc chấm sau hạn) ⇒ không tính.
    (select count(*) from buoi_hoc b, k
      where b.lop_id = lc.lop_id and b.loai = 'thuong' and b.trang_thai <> 'huy' and b.ngay between k.tu and k.den
        and exists (select 1 from gami_session_problems p
                      join gami_grades g on g.problem_id = p.id and g.buoi_hoc_id = b.id
                      join tai_khoan tk on tk.id = g.graded_by
                     where p.buoi_hoc_id = b.id and p.phase = 'btvn' and not p.hidden and tk.nhan_su_id = lc.nhan_su_id
                       and g.graded_at < ((k.tu + interval '1 month')
                             + make_interval(days => coalesce((select gia_tri::int from dg where ma = 'han_duyet_ngay'), 3)))
                             ::timestamp at time zone 'Asia/Ho_Chi_Minh'))::int as btvn_lam,
    (select avg(x.c) from k, generate_series(k.tu, k.den, interval '1 day') d(d),
        lateral (select count(*)::int as c from hoc_sinh_lop h
                  where h.lop_id = lc.lop_id and h.ngay_vao <= d.d::date
                    and (h.ngay_roi is null or h.ngay_roi > d.d::date)) x) as si_tb,
    -- TG: từ CHẤM CÔNG đã duyệt (K2), theo ngày. Trông thi ở LỚP MÌNH nằm trong công TG: cùng ngày chỉ tính
    -- một lần vào TG (không trả tiền trông thi riêng — xem ngoai_dong), kể cả khi hôm đó chỉ có dòng trông thi.
    (select count(distinct cv.ngay) from cv_ok cv
        join ta_loai_viec lv on lv.ma = cv.loai_viec
      where cv.nhan_su_id = lc.nhan_su_id and cv.lop_id = lc.lop_id
        and lv.tinh_vao in ('tg', 'trong_thi'))::int as tg_lam
    from lop_cua lc join lop l on l.id = lc.lop_id
),
lop_bac0 as (
  -- Thùy 10/11: từ tháng có chấm công ERP (T10), mức lương lớp = bảng ta_luong_lop (đặt tay từng lớp, hiệu lực theo tháng);
  -- lớp chưa có mức ⇒ 0đ + cờ thieu_muc (không đoán theo sĩ số). Tháng trước mốc giữ bậc theo sĩ số (bac_luong).
  select ls.*,
    case when (select tu from k) >= public._ta_moc_cham_cong()
      then (select m.muc from ta_luong_lop m, k where m.lop_id = ls.lop_id and m.xoa_at is null and m.hieu_luc_tu <= k.tu
             order by m.hieu_luc_tu desc limit 1)
      else coalesce(
        (select b.gia_tri from dg b
          where b.ma = 'bac_luong'
            and round(coalesce(ls.si_tb, 0))::int >= b.si_tu
            and (b.si_den is null or round(coalesce(ls.si_tb, 0))::int <= b.si_den)
          order by b.si_tu desc limit 1),
        (select min(gia_tri) from dg where ma = 'bac_luong')) end as luong0
    from lop_stat ls
),
lop_bac as (
  select b.*, coalesce(b.luong0, 0) as luong, b.luong0 is null as thieu_muc from lop_bac0 b
),
chinh as (
  select distinct on (lb.nhan_su_id) lb.nhan_su_id, lb.lop_id as chinh_lop, lb.ten_lop as chinh_ten, lb.luong as chinh_luong
    from lop_bac lb
   -- lớp chính = lớp TA THỰC SỰ có công TG (bằng chứng), rồi mới tới cờ la_chinh trong phân công
   order by lb.nhan_su_id, lb.la_chu desc, (lb.tg_lam > 0) desc, lb.la_chinh desc, lb.luong desc, lb.ten_lop
),
lop_tien as (
  select lb.*, lb.tg_lam as tg_tinh,
         case when lb.so_buoi_lich <= 5 then c.btvn_4 else c.btvn_8 end as btvn_dm,
         c.w_tg, c.w_btvn
    from lop_bac lb, cfg c
),
lop_kq as (
  select lt.*,
         case when lt.so_buoi > 0 then lt.tg_tinh::numeric / lt.so_buoi else 0 end as ti_le_tg,
         case when lt.btvn_dm > 0 then lt.btvn_lam::numeric / lt.btvn_dm else 0 end as ti_le_btvn
    from lop_tien lt
),
lop_tong as (
  select lk.nhan_su_id,
         sum(round(lk.luong * (lk.w_tg * lk.ti_le_tg + lk.w_btvn * lk.ti_le_btvn)))::numeric as tien,
         -- Lớp chủ chỉ vào chỉ tiêu bổ trợ khi TA CÓ HOẠT ĐỘNG ở lớp đó trong kỳ (có công TG hoặc đã chấm BTVN).
         -- Chặn phân công "treo" (phụ, chưa làm gì) làm tăng chỉ tiêu oan; sau này chấm công thay hẳn bước này.
         (count(*) filter (where lk.la_chu and (lk.tg_lam > 0 or lk.btvn_lam > 0)))::int as n_chu,
         coalesce(sum(lk.luong) filter (where lk.la_chu and (lk.tg_lam > 0 or lk.btvn_lam > 0)), 0)::numeric as sum_bac_chu,
         (count(*) filter (where lk.tg_lam > 0))::int as n_lop_tg,
         coalesce(sum(lk.luong) filter (where lk.tg_lam > 0), 0)::numeric as sum_bac_tg,
         coalesce(sum(lk.tg_lam) filter (where not lk.la_chu), 0)::int as tg_ho,
         jsonb_agg(jsonb_build_object(
           'lop', lk.ten_lop, 'la_chu', lk.la_chu, 'co_hoat_dong', (lk.tg_lam > 0 or lk.btvn_lam > 0), 'si_tb', round(lk.si_tb::numeric, 2), 'bac', lk.luong, 'thieu_muc', lk.thieu_muc,
           'tg_lam', lk.tg_tinh, 'so_buoi', lk.so_buoi, 'ti_le_tg', round(lk.ti_le_tg, 4),
           'btvn_lam', lk.btvn_lam, 'btvn_dinh_muc', lk.btvn_dm, 'ti_le_btvn', round(lk.ti_le_btvn, 4),
           'tien', round(lk.luong * (lk.w_tg * lk.ti_le_tg + lk.w_btvn * lk.ti_le_btvn))) order by lk.ten_lop) as ds
    from lop_kq lk group by lk.nhan_su_id
),
vh as (   -- sĩ số ca của từng việc bổ trợ — CÙNG nguồn với cột 👥 ở màn Duyệt công (_ta_bo_tro_si_so)
  select s.* from k, public._ta_bo_tro_si_so(k.tu, k.den) s
),
cv_bt as (
  -- Công ca bổ trợ theo SĨ SỐ CA (TBM Toán, hiệu lực 01/11/2026 — Thùy chốt 10/12). Hệ số nhân vào thời lượng trên phiếu việc:
  --   phiếu không nối được ca / buổi (sau giờ, phiếu ghi tay)  ⇒ 1 (không có điểm danh để xét)
  --   ca huỷ trước giờ bắt đầu · buổi bù/yếu/đuổi bị huỷ        ⇒ 0
  --   ca không xếp em nào: trước 15/11/2026 ⇒ 1 · từ 15/11 ⇒ 0 (không xếp em thì TA không cần đến)
  --   có ≥ 1 em có mặt ⇒ 1 · không em nào có mặt mà còn em chưa điểm danh ⇒ 0 (không điểm danh = coi như không dạy)
  --   mọi em đã xếp đều vắng (0/N) ⇒ hs_vh (0,5)
  -- Ca huỷ SAU giờ bắt đầu (reset lịch 25/11 đè lên ca 23–24/11 đã diễn ra) = ca bình thường, xét điểm danh thật (_ta_bo_tro_si_so).
  -- Bổ trợ đặc biệt không thuộc nhóm này (ngoài package, tính theo buổi).
  select cv.id, cv.nhan_su_id, cv.ngay, cv.loai_viec, cv.gio_bat_dau, cv.gio_ket_thuc,
         extract(epoch from (cv.gio_ket_thuc - cv.gio_bat_dau)) / 3600.0 as gio,
         x.he_so, x.ly_do
    from cv_ok cv join ta_loai_viec lv on lv.ma = cv.loai_viec
    left join vh on vh.viec_id = cv.id
    cross join cfg c
    cross join lateral (
      select case when c.hs_vh is null or vh.viec_id is null then 1::numeric
                  when vh.huy then 0::numeric
                  when vh.hen = 0 then case when cv.ngay >= date '2026-11-15' then 0::numeric else 1::numeric end
                  when vh.co_mat > 0 then 1::numeric
                  when vh.chua_dd > 0 then 0::numeric
                  else c.hs_vh end as he_so,
             case when c.hs_vh is null or vh.viec_id is null then null
                  when vh.huy then 'huy'
                  when vh.hen = 0 then case when cv.ngay >= date '2026-11-15' then 'khong_em' end
                  when vh.co_mat > 0 then null
                  when vh.chua_dd > 0 then 'chua_diem_danh'
                  else 'vang_het' end as ly_do
    ) x
   where lv.tinh_vao = 'bo_tro'
     and cv.gio_bat_dau is not null and cv.gio_ket_thuc is not null
),
bo_ngay as (   -- mỗi (TA × ngày): giờ khai cộng thẳng + tập khoảng giờ hợp lại (chồng nhau chỉ còn 1)
  -- ca tính nửa: chỉ lấy NỬA ĐẦU khoảng giờ ⇒ cùng lúc TA còn kèm em khác (việc chồng giờ) thì giờ có mặt thật vẫn tính đủ một lần
  select cb.nhan_su_id, cb.ngay,
         sum(cb.gio)::numeric as gio_khai,
         sum(cb.gio * cb.he_so)::numeric as gio_khai_tinh,
         range_agg(tsrange(cb.ngay + cb.gio_bat_dau, cb.ngay + cb.gio_bat_dau + (cb.gio_ket_thuc - cb.gio_bat_dau) * cb.he_so::float8))
           filter (where cb.gio_ket_thuc > cb.gio_bat_dau and cb.he_so > 0) as mr
    from cv_bt cb
   group by cb.nhan_su_id, cb.ngay
),
bo as (
  -- Thùy 04/11: các việc bổ trợ CHỒNG GIỜ (kèm em bù/yếu/đuổi ngay trong giờ trực khối, 2 em cùng lúc, 2 buổi xếp trùng)
  -- chỉ tính GIỜ CÓ MẶT THẬT — mỗi khoảng giờ 1 lần. Áp từ tháng có chấm công trên ERP; tháng trước đó giữ cộng thẳng như cũ.
  select bn.nhan_su_id,
         sum(bn.gio_khai)::numeric as gio_khai,
         sum(bn.gio_khai - bn.gio_khai_tinh)::numeric as gio_giam,
         sum(case when (select tu from k) >= public._ta_moc_cham_cong()
                  then coalesce((select sum(extract(epoch from (upper(r) - lower(r))) / 3600.0) from unnest(bn.mr) r), 0)
                  else bn.gio_khai_tinh end)::numeric as gio
    from bo_ngay bn
   group by bn.nhan_su_id
),
bo_giam as (   -- ca tính nửa / 0 giờ kèm lý do — để TA và người duyệt thấy vì sao giờ giảm
  select cb.nhan_su_id,
         jsonb_agg(jsonb_build_object('ngay', cb.ngay, 'loai', cb.loai_viec, 'ly_do', cb.ly_do,
                   'khung', to_char(cb.gio_bat_dau, 'HH24:MI') || '–' || to_char(cb.gio_ket_thuc, 'HH24:MI'),
                   'gio', round(cb.gio::numeric, 2), 'he_so', cb.he_so) order by cb.ngay, cb.gio_bat_dau) as ds
    from cv_bt cb where cb.he_so < 1
   group by cb.nhan_su_id
),
ngoai_dong as (
  select cv.nhan_su_id, lv.ma as loai, cv.ngay, l.ten_lop,
         case lv.don_vi when 'gio' then coalesce(extract(epoch from (cv.gio_ket_thuc - cv.gio_bat_dau)) / 3600.0, 0)
                        else 1 end as so_luong,
         (select gia_tri from dg where dg.ma = 'gia_' || lv.ma) as don_gia
    from cv_ok cv
    join ta_loai_viec lv on lv.ma = cv.loai_viec
    left join lop l on l.id = cv.lop_id
   where lv.nhom = 'ngoai_package'
     -- trông thi lớp mình nằm trong công TG, không tính riêng
     and not (lv.tinh_vao = 'trong_thi' and exists (
            select 1 from lop_cua lc where lc.nhan_su_id = cv.nhan_su_id and lc.lop_id = cv.lop_id))
),
ngoai as (
  select nd.nhan_su_id,
         sum(round(nd.so_luong * coalesce(nd.don_gia, 0)))::numeric as tien,
         jsonb_agg(jsonb_build_object('loai', nd.loai, 'ngay', nd.ngay, 'lop', nd.ten_lop,
                   'so_luong', round(nd.so_luong::numeric, 2), 'don_gia', nd.don_gia,
                   'thieu_don_gia', nd.don_gia is null) order by nd.ngay) as ds
    from ngoai_dong nd group by nd.nhan_su_id
),
ket as (
  select s.nhan_su_id,
         coalesce(lt.tien, 0) as package_lop,
         coalesce(bo.gio, 0) as bo_tro_gio,
         coalesce(bo.gio_khai, 0) as bo_tro_gio_khai,
         coalesce(bo.gio_giam, 0) as bo_tro_gio_giam,
         bg.ds as ds_giam,
         -- Mỗi lớp có phần bổ trợ riêng (8 giờ, 40% bậc lớp ấy): chỉ tiêu = 8 × số lớp được phân công (không có thì
         -- theo lớp có TG); tiền = 0,4 × giờ ÷ chỉ tiêu × Σ bậc các lớp đó. Giờ dùng chung, không gắn lớp.
         case when n_bt.n = 0 then 0
              else round(c.w_bt * coalesce(bo.gio, 0) / nullif(c.chi_tieu * n_bt.n, 0) * n_bt.bac) end as bo_tro_tien,
         n_bt.n as n_lop_bt,
         n_bt.bac as bac_bt,
         coalesce(ng.tien, 0) as ngoai_package,
         coalesce((select g.tien_phat from gay_chot_thang g, k where g.ky = k.tu and g.nhan_su_id = s.nhan_su_id), 0) as tien_phat,
         lt.ds as ds_lop, ng.ds as ds_ngoai, ch.chinh_ten, ch.chinh_luong,
         coalesce(lt.tg_ho, 0) as day_thay, c.chi_tieu
    from ta_sel s
    left join lop_tong lt on lt.nhan_su_id = s.nhan_su_id
    left join chinh ch on ch.nhan_su_id = s.nhan_su_id
    left join bo on bo.nhan_su_id = s.nhan_su_id
    left join bo_giam bg on bg.nhan_su_id = s.nhan_su_id
    left join ngoai ng on ng.nhan_su_id = s.nhan_su_id, cfg c
    cross join lateral (
      select case when coalesce(lt.n_chu, 0) > 0 then lt.n_chu else coalesce(lt.n_lop_tg, 0) end as n,
             case when coalesce(lt.n_chu, 0) > 0 then lt.sum_bac_chu else coalesce(lt.sum_bac_tg, 0) end as bac) n_bt
)
select kt.nhan_su_id, n.ho_ten, kt.package_lop, round(kt.bo_tro_gio, 2), kt.bo_tro_tien, kt.ngoai_package,
       kt.package_lop + kt.bo_tro_tien + kt.ngoai_package,
       kt.tien_phat,
       kt.package_lop + kt.bo_tro_tien + kt.ngoai_package,   -- Thùy 17/11: gậy KHÔNG trừ vào lương (tiền phạt ở sổ phạt riêng); cột tien_phat chỉ để hiện
       jsonb_build_object('lop', coalesce(kt.ds_lop, '[]'::jsonb),
                          'bo_tro', jsonb_build_object('gio', round(kt.bo_tro_gio, 2),
                                    'gio_khai', round(kt.bo_tro_gio_khai, 2),
                                    'gio_trung', round(kt.bo_tro_gio_khai - kt.bo_tro_gio_giam - kt.bo_tro_gio, 2),
                                    'gio_giam', round(kt.bo_tro_gio_giam, 2),
                                    'ca_giam', coalesce(kt.ds_giam, '[]'::jsonb),
                                    'so_lop', kt.n_lop_bt, 'chi_tieu_moi_lop', kt.chi_tieu,
                                    'chi_tieu', kt.chi_tieu * kt.n_lop_bt,
                                    'ti_le', round(kt.bo_tro_gio / nullif(kt.chi_tieu * kt.n_lop_bt, 0), 4),
                                    'tong_bac', kt.bac_bt, 'lop_chinh', kt.chinh_ten, 'tien', kt.bo_tro_tien),
                          'ngoai_package', coalesce(kt.ds_ngoai, '[]'::jsonb),
                          'day_thay', kt.day_thay,
                          'tien_phat', kt.tien_phat)
  from ket kt join nhan_su n on n.id = kt.nhan_su_id
 where (p_ns is not null or kt.package_lop + kt.bo_tro_tien + kt.ngoai_package + kt.tien_phat <> 0)
   -- Thùy 15/10: GV kiêm TA KHÔNG nhận lương TA — từ tháng có chấm công trên ERP (tháng 9 trở về giữ nguyên)
   and not (p_ky >= public._ta_moc_cham_cong() and public._la_gv_kiem_ta(kt.nhan_su_id))
 order by n.ho_ten
$function$;
