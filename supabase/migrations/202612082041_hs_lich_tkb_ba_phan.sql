-- Lịch của em dạng THỜI KHOÁ BIỂU — mỗi ca một thẻ 3 phần Em · Khối · Phòng
-- (Thùy 08/12, duyệt mockup mockups/xep-bo-tro-thoi-khoa-bieu.html: "đúng ý rồi đấy. làm đi"; luật: spec-van-hanh-trung-tam.md §3.8.11).
--
-- fn_hs_lich_cua_em GIỮ chữ ký, một lượt gọi cho cả popup, chỉ tốn theo MỘT em. Đổi:
--   • Cửa sổ: hôm nay → Chủ nhật TUẦN SAU (trước: hôm nay + 14 ngày) — khớp hai trang "Tuần này · Tuần sau" của lịch.
--   • Khoá MỚI:
--       ngay[]    — 14 ngày từ thứ Hai tuần này (ngày đã qua có cờ `qua`), để màn không tự tính ngày.
--       the[]     — MỌI ca khối đúng môn + khối của em trong cửa sổ (kể cả ca em bận, ca đầy, ca chưa có phòng)
--                   + mỗi khung em ghi RẢNH mà không có ca khối nào vừa em nằm trong (loai = 'rieng').
--                   Mỗi thẻ có ba phần: Em (nhan · ly_do) · Khối (khoi_ok · khoi_ly_do) · Phòng (phong_ok · phong_trong[]),
--                   cùng de_xuat (cả 3 xanh) · nen_goi (Khối + Phòng xanh, Em chưa biết) · hang (thứ tự đề xuất).
--       co_dinh[] — lịch cố định của em chiếu lên từng ngày: lớp đang học (mọi môn) · buổi đã xếp · khung BẬN đã ghi.
--   • Phòng của khung riêng: phòng đang dùng còn TRỐNG HẲN ≥ 60 phút liền trong khung (khung ngắn hơn thì trống trọn khung),
--     đọc từ nguồn duy nhất fn_phong_lich. Phòng đang có một ca bổ trợ (luật cho ghép 2 ca) KHÔNG tính là trống — nói thiếu còn hơn nói thừa.
--   • Khoá CŨ (ca · bi_loai · het_cho · khung_ranh) GIỮ, suy từ cùng một tập thẻ — bản app đang chạy (chưa deploy) đọc tiếp được.
--     Gỡ khoá cũ = migration riêng, sau khi app mới đã lên (Luật xoá).
-- Phần xét ca (đơn vị · suất · trần tuần · nhãn lịch rảnh) chép NGUYÊN từ hàm đang chạy (mig 202612071657) — không đổi luật.

create or replace function public.fn_hs_lich_cua_em(p_hs uuid, p_mon text, p_loai text, p_ref uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn  date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_gio time := (now() at time zone 'Asia/Ho_Chi_Minh')::time;
  v_t2  date;   -- thứ Hai tuần này
  v_den date;   -- Chủ nhật tuần sau
  v_khoi text; v_lop uuid; v_bai uuid; v_w numeric; v_dv int; v_out jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Môn % ngoài quyền môn của bạn.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  if p_loai is null or p_loai not in ('yeu', 'bu', 'duoi') then raise exception 'Loại phải là yeu | bu | duoi.'; end if;
  select hs.khoi into v_khoi from hoc_sinh hs where hs.id = p_hs;
  if not found then raise exception 'Không thấy học sinh.'; end if;
  if p_loai = 'bu' then
    select b.id, b.lop_id, l.khoi into v_bai, v_lop, v_khoi
      from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id join lop l on l.id = b.lop_id
     where hh.id = p_ref and hh.hoc_sinh_id = p_hs and l.mon = p_mon;
    if not found then raise exception 'Lần nghỉ không hợp lệ (không thuộc em này / môn này).'; end if;
  elsif p_loai = 'duoi' then
    select d.lop_id into v_lop from bo_tro_duoi d join lop l on l.id = d.lop_id and l.mon = p_mon
     where d.id = p_ref and d.hoc_sinh_id = p_hs and d.trang_thai = 'can_duoi';
    if not found then raise exception 'Đợt đuổi không hợp lệ (không thuộc em này / môn này).'; end if;
  else
    if not exists (select 1 from bo_tro_yeu y where y.id = p_ref and y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu') then
      raise exception 'Case yếu không hợp lệ.';
    end if;
    select l.id into v_lop from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = p_hs and l.mon = p_mon limit 1;
  end if;
  v_w  := public._bt_trong_so_lop(v_lop);
  v_dv := public._ca_bo_tro_don_vi(p_loai, p_hs, p_mon);
  v_t2  := v_hn - (extract(isodow from v_hn)::int - 1);
  v_den := v_t2 + 13;

  with ngay_ds as materialized (
    select d::date as ngay from generate_series(v_hn::timestamp, v_den::timestamp, interval '1 day') d
  ),
  ca as (
    -- ca THẬT đã sinh
    select c.id as ca_id, c.lich_truc_id, c.ngay, c.gio_bat_dau, c.gio_ket_thuc, c.phong, c.nhan_su_id, c.don_vi::int as don_vi,
           (c.don_vi - t.don_vi_dung)::int as con,
           (3 * c.so_ta - public._ca_bo_tro_suc_nguoi(c.id))::numeric as cho_hs,
           (case when p_loai = 'bu' then public._ca_bo_tro_dv_them_bu(c.id, v_bai, p_hs) else v_dv end)::int as can
      from ca_bo_tro c cross join lateral public._ca_bo_tro_tinh(c.id) t
     where c.trang_thai = 'mo' and c.mon = p_mon and (c.khoi is null or c.khoi = v_khoi)
       and c.ngay between v_hn and v_den and (c.ngay > v_hn or c.gio_bat_dau > v_gio)
    union all
    -- ca DỰ KIẾN: Lịch khối chiếu lên ngày chưa sinh ca (cùng luật bỏ dòng giống hệt của fn_ca_bo_tro_sinh_ngay)
    select null::uuid, k.id, g.ngay, k.gio_bat_dau, k.gio_ket_thuc, k.phong, k.nhan_su_id, k.don_vi::int,
           k.don_vi::int, (3 * k.so_ta)::numeric,
           (case when p_loai = 'bu' then public._ca_bo_tro_dv_bu_nhom(1) else v_dv end)::int
      from ngay_ds g
      join lich_truc_bo_tro k on k.thu = public._thu_cua_ngay(g.ngay) and k.hieu_luc_tu <= g.ngay and (k.hieu_luc_den is null or k.hieu_luc_den >= g.ngay)
     where k.mon = p_mon and (k.khoi is null or k.khoi = v_khoi) and (g.ngay > v_hn or k.gio_bat_dau > v_gio)
       and not exists (select 1 from ca_bo_tro c where c.lich_truc_id = k.id and c.ngay = g.ngay)
       and not exists (select 1 from lich_truc_bo_tro u where u.id < k.id and u.mon = k.mon and u.khoi = k.khoi and u.thu = k.thu
                         and u.gio_bat_dau = k.gio_bat_dau and u.gio_ket_thuc = k.gio_ket_thuc
                         and u.nhan_su_id is not distinct from k.nhan_su_id and u.nhan_su_2_id is not distinct from k.nhan_su_2_id and u.phong is not distinct from k.phong
                         and u.hieu_luc_tu <= g.ngay and (u.hieu_luc_den is null or u.hieu_luc_den >= g.ngay))
  ),
  xet as materialized (
    select ca.*, (extract(epoch from (ca.gio_ket_thuc - ca.gio_bat_dau)) / 60)::int as phut, n.nhan, n.ly_do,
           case
             when p_loai = 'duoi' and (extract(epoch from (ca.gio_ket_thuc - ca.gio_bat_dau)) / 60) < 60 then 'Đuổi cần ca ≥ 60 phút'
             when ca.con < ca.can then 'cần ' || ca.can || ' · còn ' || ca.con
             when ca.cho_hs < v_w then 'hết suất'
             when p_loai = 'yeu' and public._btyeu_dv_tuan(p_hs, p_mon, ca.ngay) > 0 then 'tuần đó em đã có ca yếu'
             when p_loai = 'duoi' and exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id
                                               where x.bo_tro_duoi_id = p_ref and bb.trang_thai = 'mo' and bb.ngay = ca.ngay) then 'đã có buổi đuổi ngày này'
           end as khong_vua
      from ca cross join lateral public._hs_ranh_nhan(array[p_hs], ca.ngay, ca.gio_bat_dau, ca.gio_ket_thuc, ca.ca_id) n
  ),
  -- khung em ghi RẢNH chiếu lên TỪNG ngày của cửa sổ; bỏ khung đang vướng lớp học / buổi khác / dòng bận, và khung đã có ca khối vừa em nằm trọn trong
  kr as materialized (
    select r.id, r.lap, g.ngay, r.gio_tu, r.gio_den, r.nguon, r.ghi_chu, r.tao_at, r.nguoi, n.nhan, n.ly_do,
           least(interval '60 minutes', r.gio_den - r.gio_tu) as can_trong
      from hs_lich_ranh r
      join ngay_ds g on (r.lap = 'mot_ngay' and r.ngay = g.ngay)
                     or (r.lap = 'hang_tuan' and r.thu = public._thu_cua_ngay(g.ngay) and r.hieu_luc_tu <= g.ngay and (r.hieu_luc_den is null or r.hieu_luc_den >= g.ngay))
      cross join lateral public._hs_ranh_nhan(array[p_hs], g.ngay, r.gio_tu, r.gio_den) n
     where r.hoc_sinh_id = p_hs and r.dong_at is null and r.kieu = 'ranh'
       and (g.ngay > v_hn or r.gio_tu > v_gio)
       and n.nhan <> 'ban'
       and not exists (select 1 from xet x where x.ngay = g.ngay and x.nhan <> 'ban' and x.khong_vua is null
                          and x.gio_bat_dau >= r.gio_tu and x.gio_ket_thuc <= r.gio_den)
  ),
  -- lịch phòng (nguồn duy nhất) — chỉ đọc khi có khung riêng cần xét phòng
  pl as materialized (
    select l.ngay, l.phong_ma, l.gio_bat_dau, coalesce(l.gio_ket_thuc, (l.gio_bat_dau + interval '90 minutes')::time) as gio_ket_thuc
      from public.fn_phong_lich(v_hn, v_den) l
     where exists (select 1 from kr) and l.phong_ma is not null and l.gio_bat_dau is not null
  ),
  krp as materialized (
    select k.*,
           coalesce((select jsonb_agg(jsonb_build_object('phong', f.ma_phong, 'tu', to_char(f.tu, 'HH24:MI'), 'den', to_char(f.tu + k.can_trong, 'HH24:MI')) order by f.tu, f.thu_tu, f.ma_phong)
                       from (select p.ma_phong, p.thu_tu, min(s.tu) as tu
                               from phong p
                               cross join lateral (
                                 select k.gio_tu as tu
                                 union
                                 select o.gio_ket_thuc from pl o
                                  where o.ngay = k.ngay and o.phong_ma = p.ma_phong and o.gio_ket_thuc > k.gio_tu and o.gio_ket_thuc < k.gio_den) s
                              where p.dang_hoat_dong
                                and k.gio_den - s.tu >= k.can_trong
                                and not exists (select 1 from pl o where o.ngay = k.ngay and o.phong_ma = p.ma_phong
                                                   and o.gio_bat_dau < s.tu + k.can_trong and o.gio_ket_thuc > s.tu)
                              group by p.ma_phong, p.thu_tu) f), '[]'::jsonb) as phong_trong
      from kr k
  ),
  the0 as (
    select 'ca'::text as loai, x.ca_id, x.lich_truc_id, null::uuid as ranh_id, x.ngay, x.gio_bat_dau, x.gio_ket_thuc, x.phut, x.phong,
           (select ns.ho_ten from nhan_su ns where ns.id = x.nhan_su_id) as nguoi, x.don_vi, x.con, x.can, x.nhan, x.ly_do,
           case when x.nhan = 'chac' then 0 when x.nhan = 'hay' then 1 when x.ly_do like 'đi 1 lần%' then 2 else 3 end as bac,
           (x.khong_vua is null) as khoi_ok, x.khong_vua as khoi_ly_do,
           (coalesce(btrim(x.phong), '') <> '') as phong_ok, '[]'::jsonb as phong_trong
      from xet x
    union all
    select 'rieng', null, null, k.id, k.ngay, k.gio_tu, k.gio_den, (extract(epoch from (k.gio_den - k.gio_tu)) / 60)::int, null,
           null, null::int, null::int, null::int, k.nhan, k.ly_do, 0,
           false, 'Lịch khối không có ca nào vừa em trong khung này',
           jsonb_array_length(k.phong_trong) > 0, k.phong_trong
      from krp k
  ),
  the as materialized (
    select t.*,
           (t.loai = 'ca' and t.nhan in ('chac', 'hay') and t.khoi_ok and t.phong_ok) as de_xuat,
           (t.loai = 'ca' and t.nhan = 'chua' and t.khoi_ok and t.phong_ok) as nen_goi,
           row_number() over (order by t.bac, t.ngay, t.gio_bat_dau, t.loai) as hang
      from the0 t
  ),
  -- lịch cố định của em, chiếu lên từng ngày của cửa sổ
  co_dinh as (
    select g.ngay, k.gio_bat_dau as tu, k.gio_ket_thuc as den, 'hoc'::text as loai, coalesce(l.mon || ' ', '') || l.ten_lop as chu
      from ngay_ds g
      join hoc_sinh_lop hl on hl.hoc_sinh_id = p_hs and hl.trang_thai = 'dang_hoc'
      join lop l on l.id = hl.lop_id and l.trang_thai = 'dang_hoc' and (l.ngay_khai_giang is null or l.ngay_khai_giang <= g.ngay)
      join thoi_khoa_bieu k on k.lop_id = l.id and k.thu = public._thu_cua_ngay(g.ngay) and k.hieu_luc_tu <= g.ngay and (k.hieu_luc_den is null or k.hieu_luc_den >= g.ngay)
     where not exists (select 1 from buoi_hoc bx where bx.lop_id = l.id and bx.ngay = g.ngay and bx.loai = 'thuong' and bx.trang_thai = 'huy')
    union all
    -- buổi của em đã xếp; buổi thường trùng giờ TKB của lớp thì dải "học" ở trên đã nói rồi
    select b.ngay, b.gio_bat_dau, coalesce(b.gio_ket_thuc, (b.gio_bat_dau + interval '60 minutes')::time), 'da_xep',
           case b.loai when 'thuong' then 'buổi học' when 'mt' then 'buổi MT' when 'bu' then 'buổi bù' when 'bo_tro_yeu' then 'ca yếu'
                       when 'bo_tro_duoi' then 'ca đuổi' when 'bo_tro_nhe' then 'ca sau giờ' when 'bo_tro_on_thi' then 'buổi ôn thi' else 'buổi khác' end
             || coalesce(' · ' || nullif(btrim(b.phong), ''), '')
      from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
     where hh.hoc_sinh_id = p_hs and b.ngay between v_hn and v_den and b.trang_thai <> 'huy' and b.gio_bat_dau is not null
       and coalesce(hh.diem_danh, '') not in ('vang', 'vang_phep')
       and not (b.loai = 'thuong' and exists (
             select 1 from thoi_khoa_bieu k
              where k.lop_id = b.lop_id and k.thu = public._thu_cua_ngay(b.ngay) and k.hieu_luc_tu <= b.ngay and (k.hieu_luc_den is null or k.hieu_luc_den >= b.ngay)
                and k.gio_bat_dau < coalesce(b.gio_ket_thuc, (b.gio_bat_dau + interval '60 minutes')::time) and k.gio_ket_thuc > b.gio_bat_dau))
    union all
    select g.ngay, r.gio_tu, r.gio_den, 'ban',
           case r.nguon when 'hoc_sinh' then 'HS báo' when 'nhan_su' then 'nhân sự ghi' else 'PH báo' end
             || case when r.lap = 'mot_ngay' then ' riêng ngày này' else '' end
             || case when btrim(r.ghi_chu) <> '' then ' — ' || left(btrim(r.ghi_chu), 60) else '' end
      from ngay_ds g
      join hs_lich_ranh r on r.hoc_sinh_id = p_hs and r.kieu = 'ban' and r.dong_at is null
                         and ((r.lap = 'mot_ngay' and r.ngay = g.ngay)
                           or (r.lap = 'hang_tuan' and r.thu = public._thu_cua_ngay(g.ngay) and r.hieu_luc_tu <= g.ngay and (r.hieu_luc_den is null or r.hieu_luc_den >= g.ngay)))
  )
  select jsonb_build_object(
    'can', jsonb_build_object('don_vi', v_dv, 'trong_so', v_w, 'khoi', v_khoi),
    'tu', v_hn, 'den', v_den, 'hom_nay', v_hn,
    'ngay', (select jsonb_agg(jsonb_build_object('ngay', d::date, 'thu', public._thu_cua_ngay(d::date), 'qua', d::date < v_hn, 'hom_nay', d::date = v_hn) order by d)
               from generate_series(v_t2::timestamp, v_den::timestamp, interval '1 day') d),
    'the', coalesce((select jsonb_agg(jsonb_build_object(
              'loai', t.loai, 'ca_id', t.ca_id, 'lich_truc_id', t.lich_truc_id, 'ranh_id', t.ranh_id,
              'ngay', t.ngay, 'thu', public._thu_cua_ngay(t.ngay),
              'gio_bat_dau', to_char(t.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(t.gio_ket_thuc, 'HH24:MI'), 'phut', t.phut,
              'phong', nullif(btrim(t.phong), ''), 'nguoi', t.nguoi, 'don_vi', t.don_vi, 'con', t.con, 'can', t.can,
              'nhan', t.nhan, 'ly_do', t.ly_do, 'di_1_lan', t.bac = 2,
              'khoi_ok', t.khoi_ok, 'khoi_ly_do', t.khoi_ly_do, 'phong_ok', t.phong_ok, 'phong_trong', t.phong_trong,
              'de_xuat', t.de_xuat, 'nen_goi', t.nen_goi, 'hang', t.hang)
              order by t.ngay, t.gio_bat_dau, t.loai) from the t), '[]'::jsonb),
    'co_dinh', coalesce((select jsonb_agg(jsonb_build_object(
              'ngay', c.ngay, 'gio_tu', to_char(c.tu, 'HH24:MI'), 'gio_den', to_char(c.den, 'HH24:MI'), 'loai', c.loai, 'chu', c.chu)
              order by c.ngay, c.tu) from co_dinh c), '[]'::jsonb),
    -- ── khoá cũ (bản app trước 08/12) — suy từ cùng tập thẻ ──
    'ca', coalesce((select jsonb_agg(jsonb_build_object(
              'ca_id', x.ca_id, 'lich_truc_id', x.lich_truc_id, 'ngay', x.ngay, 'thu', public._thu_cua_ngay(x.ngay),
              'gio_bat_dau', to_char(x.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(x.gio_ket_thuc, 'HH24:MI'), 'phut', x.phut,
              'phong', x.phong, 'nguoi', x.nguoi, 'don_vi', x.don_vi, 'con', x.con, 'can', x.can, 'nhan', x.nhan, 'ly_do', x.ly_do)
              order by x.hang)
            from (select * from the where loai = 'ca' and nhan <> 'ban' and khoi_ok order by hang limit 12) x), '[]'::jsonb),
    'bi_loai', coalesce((select jsonb_agg(jsonb_build_object(
              'ngay', x.ngay, 'thu', public._thu_cua_ngay(x.ngay), 'gio_bat_dau', to_char(x.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(x.gio_ket_thuc, 'HH24:MI'), 'ly_do', x.ly_do)
              order by x.ngay, x.gio_bat_dau)
            from (select * from the where loai = 'ca' and nhan = 'ban' and khoi_ok order by ngay, gio_bat_dau limit 8) x), '[]'::jsonb),
    'het_cho', (select count(*) from the where loai = 'ca' and not khoi_ok and nhan <> 'ban'),
    'khung_ranh', coalesce((select jsonb_agg(jsonb_build_object(
              'id', k.id, 'lap', k.lap, 'thu', public._thu_cua_ngay(k.ngay), 'ngay', k.ngay,
              'gio_tu', to_char(k.gio_tu, 'HH24:MI'), 'gio_den', to_char(k.gio_den, 'HH24:MI'),
              'nguon', k.nguon, 'ghi_chu', k.ghi_chu, 'nguoi', (select ns.ho_ten from nhan_su ns where ns.id = k.nguoi), 'tao_at', k.tao_at)
              order by k.ngay, k.gio_tu)
            from (select distinct on (id) * from kr order by id, ngay) k), '[]'::jsonb)
  ) into v_out;
  return v_out;
end $function$;
