-- ============================================================================
-- 202612071609 — hs_lich_ranh_2_ham
-- ----------------------------------------------------------------------------
-- VÌ SAO: Lịch rảnh của học sinh + xếp bổ trợ theo lịch của em (spec-van-hanh-trung-tam.md §3.8, Thùy 07/12 "build đi").
--   File 2/2 — hàm. Không DDL trên bảng app đang đọc.
--   • _hs_ranh_ls_nguon / _hs_ranh_lich_su_lam_moi / _hs_ranh_ls: nguồn ② (lịch sử có mặt ca khối 8 tuần) — bảng tính sẵn + đường tính trực tiếp (K21).
--   • _hs_ranh_nhan: GỘP 4 nguồn thành MỘT nhãn cho (em × ngày × khung giờ): ban · chac · hay · chua. Nguồn công thức duy nhất.
--   • fn_hs_lich_cua_em: đề xuất ca khối 14 ngày tới cho MỘT em (C2) — ca thật + ca dự kiến từ Lịch khối (ngày chưa sinh ca).
--   • fn_hs_lich_xep: xếp theo đề xuất = sinh ca của ngày (nếu chưa) rồi gọi ĐÚNG fn_ca_bo_tro_xep — không đường ghi mới.
--   • fn_hs_lich_ranh / _ghi / _dong: đọc lưới tuần của một em · ghi · đóng dòng sổ.
--   • fn_ca_bo_tro_ung_vien: GIỮ chữ ký + toàn bộ thân cũ, chỉ thêm bước cuối gắn `ranh` / `ranh_ly_do` cho từng ứng viên và sắp nhãn trước.
--   • Đăng ký MỘT dòng tinh_san_dang_ky (02h) — không cron riêng (K4).
-- Lớp chi phí: mọi hàm fn_* ở đây là C2 (một em / một ca). Số đo ghi ở DEVLOG 07/12.
-- MẤT GÌ: không xoá gì. fn_ca_bo_tro_ung_vien trả THÊM 2 khoá mỗi ứng viên và đổi THỨ TỰ trong từng danh sách (nhãn trước).
-- ============================================================================

create or replace function public._thu_ten(p_thu smallint) returns text language sql immutable
as $function$ select case when p_thu = 8 then 'CN' else 'T' || p_thu end $function$;

-- ── NGUỒN ② — lịch sử có mặt ở ca khối ──
-- Đường tính TRỰC TIẾP từ buổi (dùng cho lượt làm mới và khi bảng tính sẵn chưa chạy). p_hs null = mọi em.
create or replace function public._hs_ranh_ls_nguon(p_tu date, p_den date, p_hs uuid[] default null)
returns table (hoc_sinh_id uuid, thu smallint, gio_tu time, gio_den time, so_co_mat integer, so_vang integer, lan_cuoi date)
language sql stable set search_path to 'public'
as $function$
  select hh.hoc_sinh_id, public._thu_cua_ngay(b.ngay), b.gio_bat_dau, b.gio_ket_thuc,
         count(*) filter (where hh.diem_danh = 'co_mat')::int,
         count(*) filter (where hh.diem_danh in ('vang', 'vang_phep'))::int,
         max(b.ngay) filter (where hh.diem_danh = 'co_mat')
    from buoi_hoc b join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id
   where b.loai in ('bu', 'bo_tro_yeu', 'bo_tro_duoi') and b.trang_thai <> 'huy'
     and b.ngay between p_tu and p_den
     and b.gio_bat_dau is not null and b.gio_ket_thuc is not null and b.gio_ket_thuc > b.gio_bat_dau
     and hh.diem_danh is not null
     and (p_hs is null or hh.hoc_sinh_id = any(p_hs))
   group by 1, 2, 3, 4
$function$;

-- Làm mới bảng tính sẵn: ghi phần KHÁC BIỆT (không xoá hết chèn lại — K21). Cửa sổ trượt 8 tuần.
create or replace function public._hs_ranh_lich_su_lam_moi()
returns text language plpgsql security definer set search_path to 'public'
as $function$
declare v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; n_ghi int; n_xoa int;
begin
  if not public._la_tac_vu_nen() then raise exception 'Chỉ tác vụ nền được làm mới bảng tính sẵn.'; end if;
  with moi as (select * from public._hs_ranh_ls_nguon(v_hn - 56, v_hn)),
  ghi as (
    insert into hs_ranh_lich_su as t (hoc_sinh_id, thu, gio_tu, gio_den, so_co_mat, so_vang, lan_cuoi, tinh_at)
    select m.hoc_sinh_id, m.thu, m.gio_tu, m.gio_den, m.so_co_mat, m.so_vang, m.lan_cuoi, now() from moi m
    on conflict (hoc_sinh_id, thu, gio_tu, gio_den) do update
      set so_co_mat = excluded.so_co_mat, so_vang = excluded.so_vang, lan_cuoi = excluded.lan_cuoi, tinh_at = excluded.tinh_at
      where (t.so_co_mat, t.so_vang, t.lan_cuoi) is distinct from (excluded.so_co_mat, excluded.so_vang, excluded.lan_cuoi)
    returning 1),
  xoa as (
    delete from hs_ranh_lich_su t
     where not exists (select 1 from moi m where m.hoc_sinh_id = t.hoc_sinh_id and m.thu = t.thu and m.gio_tu = t.gio_tu and m.gio_den = t.gio_den)
    returning 1)
  select (select count(*) from ghi), (select count(*) from xoa) into n_ghi, n_xoa;
  return 'ghi ' || n_ghi || ' · xoá ' || n_xoa || ' · tổng ' || (select count(*) from hs_ranh_lich_su);
end $function$;

-- Đọc cho một tập em: bảng tính sẵn khi sổ còn tươi (chạy trong 36 giờ), không thì tính trực tiếp cho đúng các em đó.
create or replace function public._hs_ranh_ls(p_hs uuid[])
returns table (hoc_sinh_id uuid, thu smallint, gio_tu time, gio_den time, so_co_mat integer, so_vang integer, lan_cuoi date)
language sql stable set search_path to 'public'
as $function$
  with tt as materialized (
    select coalesce((select d.bat and d.chay_gan_nhat > now() - interval '36 hours' from tinh_san_dang_ky d where d.ma = 'hs_ranh_lich_su'), false) as tuoi,
           (now() at time zone 'Asia/Ho_Chi_Minh')::date as hn)
  select l.hoc_sinh_id, l.thu, l.gio_tu, l.gio_den, l.so_co_mat, l.so_vang, l.lan_cuoi
    from hs_ranh_lich_su l, tt where tt.tuoi and l.hoc_sinh_id = any(p_hs)
  union all
  select n.hoc_sinh_id, n.thu, n.gio_tu, n.gio_den, n.so_co_mat, n.so_vang, n.lan_cuoi
    from tt cross join lateral public._hs_ranh_ls_nguon(tt.hn - 56, tt.hn, p_hs) n where not tt.tuoi
$function$;

-- ── GỘP 4 NGUỒN → MỘT NHÃN cho (em × ngày × khung giờ) — spec §3.8.3 ──
--   ban  : buổi khác của em đã xếp giao khung · TKB lớp em đang học giao khung · dòng sổ `ban` giao khung
--   chac : dòng sổ `ranh` PHỦ TRỌN khung          hay : có mặt ≥ 2 lần / 8 tuần ở buổi cùng thứ giao khung ≥ 30 phút
--   chua : còn lại (đi 1 lần ⇒ ghi "đi 1 lần")
-- Thứ tự thắng: bận thắng rảnh · người nhập thắng lịch sử · dòng MỘT NGÀY thắng dòng hằng tuần.
-- p_tru_ca: buổi nằm trong chính ca đang xét không tính là "buổi khác" (em bù 2 lần nghỉ trong cùng một ca).
create or replace function public._hs_ranh_nhan(p_hs uuid[], p_ngay date, p_tu time, p_den time, p_tru_ca uuid default null)
returns table (hoc_sinh_id uuid, nhan text, ly_do text)
language sql stable set search_path to 'public'
as $function$
  with e as (select distinct u as hs from unnest(p_hs) u),
  th as (select public._thu_cua_ngay(p_ngay) as t),
  ban_buoi as (
    select distinct on (hh.hoc_sinh_id) hh.hoc_sinh_id as hs,
           'đã có ' || case b.loai when 'thuong' then 'buổi học' when 'mt' then 'buổi MT' when 'bu' then 'buổi bù' when 'bo_tro_yeu' then 'ca yếu'
                                   when 'bo_tro_duoi' then 'ca đuổi' when 'bo_tro_nhe' then 'ca sau giờ' when 'bo_tro_on_thi' then 'buổi ôn thi' else 'buổi khác' end
             || ' ' || to_char(b.gio_bat_dau, 'HH24:MI') || '–' || to_char(coalesce(b.gio_ket_thuc, b.gio_bat_dau + interval '60 minutes'), 'HH24:MI') as ly_do
      from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
     where hh.hoc_sinh_id = any(p_hs) and b.ngay = p_ngay and b.trang_thai <> 'huy' and b.gio_bat_dau is not null
       and coalesce(hh.diem_danh, '') not in ('vang', 'vang_phep')
       and b.gio_bat_dau < p_den and coalesce(b.gio_ket_thuc, b.gio_bat_dau + interval '60 minutes') > p_tu
       and (p_tru_ca is null or b.ca_bo_tro_id is distinct from p_tru_ca)
     order by hh.hoc_sinh_id, b.gio_bat_dau),
  ban_tkb as (
    select distinct on (hl.hoc_sinh_id) hl.hoc_sinh_id as hs,
           'học ' || l.ten_lop || ' ' || to_char(k.gio_bat_dau, 'HH24:MI') || '–' || to_char(k.gio_ket_thuc, 'HH24:MI') as ly_do
      from hoc_sinh_lop hl
      join lop l on l.id = hl.lop_id and l.trang_thai = 'dang_hoc'
      join thoi_khoa_bieu k on k.lop_id = l.id
     where hl.hoc_sinh_id = any(p_hs) and hl.trang_thai = 'dang_hoc'
       and (l.ngay_khai_giang is null or l.ngay_khai_giang <= p_ngay)
       and k.thu = (select t from th) and k.hieu_luc_tu <= p_ngay and (k.hieu_luc_den is null or k.hieu_luc_den >= p_ngay)
       and k.gio_bat_dau < p_den and k.gio_ket_thuc > p_tu
       -- buổi của lớp ngày đó đã HUỶ (nghỉ lễ…) ⇒ em không bận vì lớp
       and not exists (select 1 from buoi_hoc bx where bx.lop_id = l.id and bx.ngay = p_ngay and bx.loai = 'thuong' and bx.trang_thai = 'huy')
     order by hl.hoc_sinh_id, k.gio_bat_dau),
  so as (   -- dòng sổ áp dụng cho đúng ngày này
    select r.hoc_sinh_id as hs, r.lap, r.kieu, r.nguon, r.thu, r.ngay, r.gio_tu, r.gio_den, r.ghi_chu, r.tao_at,
           (r.gio_tu < p_den and r.gio_den > p_tu) as giao, (r.gio_tu <= p_tu and r.gio_den >= p_den) as phu
      from hs_lich_ranh r
     where r.hoc_sinh_id = any(p_hs)
       and ((r.lap = 'mot_ngay' and r.ngay = p_ngay and r.dong_at is null)
         or (r.lap = 'hang_tuan' and r.thu = (select t from th) and r.hieu_luc_tu <= p_ngay and (r.hieu_luc_den is null or r.hieu_luc_den >= p_ngay)))),
  so_chu as (
    select s.*, case s.nguon when 'hoc_sinh' then 'HS báo ' when 'nhan_su' then 'ghi ' else 'PH báo ' end
                || case s.kieu when 'ban' then 'bận ' else 'rảnh ' end
                || case s.lap when 'mot_ngay' then 'ngày ' || to_char(s.ngay, 'DD/MM') else public._thu_ten(s.thu) end
                || ' ' || to_char(s.gio_tu, 'HH24:MI') || '–' || to_char(s.gio_den, 'HH24:MI')
                || case when btrim(s.ghi_chu) <> '' then ' — ' || left(btrim(s.ghi_chu), 60) else '' end as chu
      from so s),
  so_gop as (
    select s.hs,
           (array_agg(s.chu order by s.tao_at desc) filter (where s.lap = 'mot_ngay'  and s.kieu = 'ban'  and s.giao))[1] as ngay_ban,
           (array_agg(s.chu order by s.tao_at desc) filter (where s.lap = 'mot_ngay'  and s.kieu = 'ranh' and s.phu))[1]  as ngay_ranh,
           (array_agg(s.chu order by s.tao_at desc) filter (where s.lap = 'hang_tuan' and s.kieu = 'ban'  and s.giao))[1] as tuan_ban,
           (array_agg(s.chu order by s.tao_at desc) filter (where s.lap = 'hang_tuan' and s.kieu = 'ranh' and s.phu))[1]  as tuan_ranh
      from so_chu s group by s.hs),
  ls as (
    select l.hoc_sinh_id as hs, sum(l.so_co_mat)::int as n, max(l.lan_cuoi) as lc
      from public._hs_ranh_ls(p_hs) l
     where l.thu = (select t from th) and l.so_co_mat > 0
       and least(l.gio_den, p_den) - greatest(l.gio_tu, p_tu) >= interval '30 minutes'
     group by 1)
  select e.hs,
         case when bb.hs is not null or bt.hs is not null then 'ban'
              when g.ngay_ban is not null then 'ban'
              when g.tuan_ban is not null and g.ngay_ranh is null then 'ban'
              when coalesce(g.ngay_ranh, g.tuan_ranh) is not null then 'chac'
              when coalesce(ls.n, 0) >= 2 then 'hay'
              else 'chua' end,
         case when bb.hs is not null then bb.ly_do
              when bt.hs is not null then bt.ly_do
              when g.ngay_ban is not null then g.ngay_ban
              when g.tuan_ban is not null and g.ngay_ranh is null then g.tuan_ban
              when coalesce(g.ngay_ranh, g.tuan_ranh) is not null then coalesce(g.ngay_ranh, g.tuan_ranh)
              when coalesce(ls.n, 0) >= 2 then 'đi ' || ls.n || ' lần · gần nhất ' || to_char(ls.lc, 'DD/MM')
              when coalesce(ls.n, 0) = 1 then 'đi 1 lần · ' || to_char(ls.lc, 'DD/MM')
              else '' end
    from e
    left join ban_buoi bb on bb.hs = e.hs
    left join ban_tkb  bt on bt.hs = e.hs
    left join so_gop   g  on g.hs  = e.hs
    left join ls          on ls.hs = e.hs
$function$;

-- ── SỔ: đọc lưới tuần của MỘT em (Hồ sơ) ──
create or replace function public.fn_hs_lich_ranh(p_hs uuid)
returns jsonb language sql stable security definer set search_path to 'public'
as $function$
  select case when not public.la_thanh_vien() then '{}'::jsonb else jsonb_build_object(
    'so', (select coalesce(jsonb_agg(jsonb_build_object(
              'id', r.id, 'lap', r.lap, 'thu', r.thu, 'ngay', r.ngay, 'gio_tu', to_char(r.gio_tu, 'HH24:MI'), 'gio_den', to_char(r.gio_den, 'HH24:MI'),
              'kieu', r.kieu, 'nguon', r.nguon, 'ghi_chu', r.ghi_chu, 'nguoi', ns.ho_ten, 'tao_at', r.tao_at)
              order by r.lap, r.thu, r.ngay, r.gio_tu), '[]'::jsonb)
             from hs_lich_ranh r left join nhan_su ns on ns.id = r.nguoi
            where r.hoc_sinh_id = p_hs and r.dong_at is null
              and (r.lap = 'hang_tuan' or r.ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date)),
    'tkb', (select coalesce(jsonb_agg(jsonb_build_object(
              'thu', k.thu, 'gio_tu', to_char(k.gio_bat_dau, 'HH24:MI'), 'gio_den', to_char(k.gio_ket_thuc, 'HH24:MI'), 'lop', l.ten_lop, 'mon', l.mon)
              order by k.thu, k.gio_bat_dau), '[]'::jsonb)
             from hoc_sinh_lop hl join lop l on l.id = hl.lop_id and l.trang_thai = 'dang_hoc' join thoi_khoa_bieu k on k.lop_id = l.id
            where hl.hoc_sinh_id = p_hs and hl.trang_thai = 'dang_hoc'
              and k.hieu_luc_tu <= (now() at time zone 'Asia/Ho_Chi_Minh')::date
              and (k.hieu_luc_den is null or k.hieu_luc_den >= (now() at time zone 'Asia/Ho_Chi_Minh')::date)),
    'lich_su', (select coalesce(jsonb_agg(jsonb_build_object(
              'thu', l.thu, 'gio_tu', to_char(l.gio_tu, 'HH24:MI'), 'gio_den', to_char(l.gio_den, 'HH24:MI'),
              'so_co_mat', l.so_co_mat, 'so_vang', l.so_vang, 'lan_cuoi', l.lan_cuoi, 'nhan', case when l.so_co_mat >= 2 then 'hay' else 'mot_lan' end)
              order by l.thu, l.gio_tu), '[]'::jsonb)
             from public._hs_ranh_ls(array[p_hs]) l where l.so_co_mat > 0),
    'tinh_luc', (select d.chay_gan_nhat from tinh_san_dang_ky d where d.ma = 'hs_ranh_lich_su')
  ) end
$function$;

-- ── SỔ: ghi một dòng (rảnh / bận · hằng tuần / một ngày) ──
create or replace function public.fn_hs_lich_ranh_ghi(p_hs uuid, p_lap text, p_thu smallint, p_ngay date, p_tu time, p_den time, p_kieu text, p_nguon text, p_ghi_chu text default '')
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare
  v_me uuid := public.current_nhan_su_id();
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_gc text := btrim(coalesce(p_ghi_chu, ''));
  v_thu smallint := case when p_lap = 'hang_tuan' then p_thu end;
  v_ngay date := case when p_lap = 'mot_ngay' then p_ngay end;
  v_cu text; r hs_lich_ranh; v_trung boolean := false;
begin
  if not public.la_thanh_vien() or v_me is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not exists (select 1 from hoc_sinh where id = p_hs) then raise exception 'Không thấy học sinh.'; end if;
  if p_lap is null or p_lap not in ('hang_tuan', 'mot_ngay') then raise exception 'Kiểu lặp phải là hang_tuan | mot_ngay.'; end if;
  if p_kieu is null or p_kieu not in ('ranh', 'ban') then raise exception 'Kiểu phải là ranh | ban.'; end if;
  if p_nguon is null or p_nguon not in ('phu_huynh', 'hoc_sinh', 'nhan_su', 'ph_khi_xep') then raise exception 'Nguồn không hợp lệ.'; end if;
  if p_lap = 'hang_tuan' and (v_thu is null or v_thu not between 2 and 8) then raise exception 'Chưa chọn thứ (2…7, Chủ nhật = 8).'; end if;
  if p_lap = 'mot_ngay' and v_ngay is null then raise exception 'Chưa chọn ngày.'; end if;
  if p_lap = 'mot_ngay' and v_ngay < v_hn then raise exception 'Ngày % đã qua — không ghi lịch cho ngày đã qua.', to_char(v_ngay, 'DD/MM'); end if;
  if p_tu is null or p_den is null or p_den <= p_tu then raise exception 'Giờ kết thúc phải sau giờ bắt đầu.'; end if;
  if p_den - p_tu < interval '30 minutes' then raise exception 'Khung tối thiểu 30 phút.'; end if;
  if length(v_gc) > 300 then raise exception 'Ghi chú tối đa 300 ký tự.'; end if;

  -- dòng giống hệt đang hiệu lực ⇒ trả lại dòng đó (bấm hai lần không đẻ hai dòng)
  select * into r from hs_lich_ranh x
   where x.hoc_sinh_id = p_hs and x.dong_at is null and x.lap = p_lap and x.kieu = p_kieu
     and x.thu is not distinct from v_thu and x.ngay is not distinct from v_ngay and x.gio_tu = p_tu and x.gio_den = p_den
   limit 1;
  if r.id is not null then v_trung := true;
  else
    -- ghi RẢNH đè lên khung đang ghi BẬN (cùng kiểu lặp): không đoán dòng nào đúng — người ghi phải đóng dòng bận trước
    if p_kieu = 'ranh' then
      select coalesce(public._thu_ten(x.thu), 'ngày ' || to_char(x.ngay, 'DD/MM')) || ' ' || to_char(x.gio_tu, 'HH24:MI') || '–' || to_char(x.gio_den, 'HH24:MI') into v_cu
        from hs_lich_ranh x
       where x.hoc_sinh_id = p_hs and x.dong_at is null and x.lap = p_lap and x.kieu = 'ban'
         and x.thu is not distinct from v_thu and x.ngay is not distinct from v_ngay and x.gio_tu < p_den and x.gio_den > p_tu
       order by x.tao_at desc limit 1;
      if v_cu is not null then raise exception 'Khung này đang có dòng BẬN (%). Lịch của em đã đổi thì đóng dòng bận đó trước rồi ghi rảnh.', btrim(v_cu); end if;
    end if;
    insert into hs_lich_ranh (hoc_sinh_id, lap, thu, ngay, gio_tu, gio_den, kieu, nguon, ghi_chu, nguoi)
    values (p_hs, p_lap, v_thu, v_ngay, p_tu, p_den, p_kieu, p_nguon, v_gc, v_me) returning * into r;
  end if;
  return jsonb_build_object('id', r.id, 'lap', r.lap, 'thu', r.thu, 'ngay', r.ngay, 'gio_tu', to_char(r.gio_tu, 'HH24:MI'), 'gio_den', to_char(r.gio_den, 'HH24:MI'),
    'kieu', r.kieu, 'nguon', r.nguon, 'ghi_chu', r.ghi_chu, 'nguoi', (select ho_ten from nhan_su where id = r.nguoi), 'tao_at', r.tao_at, 'trung', v_trung);
end $function$;

-- ── SỔ: đóng một dòng (hết hiệu lực từ hôm nay; không xoá) ──
create or replace function public.fn_hs_lich_ranh_dong(p_id uuid)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v_me uuid := public.current_nhan_su_id(); v_at timestamptz;
begin
  if not public.la_thanh_vien() or v_me is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  update hs_lich_ranh set dong_at = now(), dong_boi = v_me, hieu_luc_den = (now() at time zone 'Asia/Ho_Chi_Minh')::date - 1
   where id = p_id and dong_at is null returning dong_at into v_at;
  if v_at is null then
    if not exists (select 1 from hs_lich_ranh where id = p_id) then raise exception 'Không thấy dòng lịch.'; end if;
    select dong_at into v_at from hs_lich_ranh where id = p_id;   -- đã đóng từ trước: trả lại như cũ
  end if;
  return jsonb_build_object('id', p_id, 'dong_at', v_at);
end $function$;

-- ── LỊCH CỦA EM: đề xuất ca khối 14 ngày tới cho MỘT em × môn × loại đang xếp (spec §3.8.6) ──
-- p_ref: yếu = bo_tro_yeu.id · bù = buoi_hoc_hs.id của lần nghỉ · đuổi = bo_tro_duoi.id (đúng như ref_id của fn_ca_bo_tro_ung_vien).
-- Điều kiện "vừa" CHÉP đúng luật của fn_ca_bo_tro_xep / fn_ca_bo_tro_ung_vien để dòng nào hiện là xếp được.
create or replace function public.fn_hs_lich_cua_em(p_hs uuid, p_mon text, p_loai text, p_ref uuid)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare
  v_hn  date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_gio time := (now() at time zone 'Asia/Ho_Chi_Minh')::time;
  v_den date := (now() at time zone 'Asia/Ho_Chi_Minh')::date + 14;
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

  with ca as (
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
      from (select d::date as ngay from generate_series(v_hn::timestamp, v_den::timestamp, interval '1 day') d) g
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
  de as materialized (
    select * from xet where nhan <> 'ban' and khong_vua is null
     order by case nhan when 'chac' then 0 when 'hay' then 1 else 2 end, ngay, gio_bat_dau limit 12
  ),
  kr as (   -- khung em ghi RẢNH: lần tới gần nhất trong cửa sổ
    select r.id, r.lap, r.thu, r.gio_tu, r.gio_den, r.nguon, r.ghi_chu, r.tao_at, r.nguoi,
           case when r.lap = 'mot_ngay' then r.ngay
                else (select min(g.d::date) from generate_series(v_hn::timestamp, v_den::timestamp, interval '1 day') g(d)
                       where public._thu_cua_ngay(g.d::date) = r.thu and (g.d::date > v_hn or r.gio_tu > v_gio)) end as ngay
      from hs_lich_ranh r
     where r.hoc_sinh_id = p_hs and r.dong_at is null and r.kieu = 'ranh'
  )
  select jsonb_build_object(
    'can', jsonb_build_object('don_vi', v_dv, 'trong_so', v_w, 'khoi', v_khoi),
    'tu', v_hn, 'den', v_den,
    'ca', coalesce((select jsonb_agg(jsonb_build_object(
              'ca_id', x.ca_id, 'lich_truc_id', x.lich_truc_id, 'ngay', x.ngay, 'thu', public._thu_cua_ngay(x.ngay),
              'gio_bat_dau', to_char(x.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(x.gio_ket_thuc, 'HH24:MI'), 'phut', x.phut,
              'phong', x.phong, 'nguoi', (select ns.ho_ten from nhan_su ns where ns.id = x.nhan_su_id),
              'don_vi', x.don_vi, 'con', x.con, 'can', x.can, 'nhan', x.nhan, 'ly_do', x.ly_do)
              order by case x.nhan when 'chac' then 0 when 'hay' then 1 else 2 end, x.ngay, x.gio_bat_dau) from de x), '[]'::jsonb),
    'bi_loai', coalesce((select jsonb_agg(jsonb_build_object(
              'ngay', x.ngay, 'thu', public._thu_cua_ngay(x.ngay), 'gio_bat_dau', to_char(x.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(x.gio_ket_thuc, 'HH24:MI'), 'ly_do', x.ly_do)
              order by x.ngay, x.gio_bat_dau)
            from (select * from xet where nhan = 'ban' and khong_vua is null order by ngay, gio_bat_dau limit 8) x), '[]'::jsonb),
    'het_cho', (select count(*) from xet where khong_vua is not null and nhan <> 'ban'),
    'khung_ranh', coalesce((select jsonb_agg(jsonb_build_object(
              'id', k.id, 'lap', k.lap, 'thu', public._thu_cua_ngay(k.ngay), 'ngay', k.ngay,
              'gio_tu', to_char(k.gio_tu, 'HH24:MI'), 'gio_den', to_char(k.gio_den, 'HH24:MI'),
              'nguon', k.nguon, 'ghi_chu', k.ghi_chu, 'nguoi', (select ns.ho_ten from nhan_su ns where ns.id = k.nguoi), 'tao_at', k.tao_at)
              order by k.ngay, k.gio_tu)
            from kr k
           where k.ngay between v_hn and v_den
             -- đã có ca đề xuất nằm trọn trong khung này thì không cần lịch riêng
             and not exists (select 1 from de x where public._thu_cua_ngay(x.ngay) = public._thu_cua_ngay(k.ngay) and x.gio_bat_dau >= k.gio_tu and x.gio_ket_thuc <= k.gio_den)
             -- khung đang vướng lớp học / buổi khác của em thì không đề xuất
             and (select n.nhan from public._hs_ranh_nhan(array[p_hs], k.ngay, k.gio_tu, k.gio_den) n) <> 'ban'), '[]'::jsonb)
  ) into v_out;
  return v_out;
end $function$;

-- ── XẾP THEO ĐỀ XUẤT: sinh ca của ngày (nếu là ca dự kiến) rồi gọi ĐÚNG hàm xếp đang có — mọi luật chặn giữ nguyên ──
create or replace function public.fn_hs_lich_xep(p_hs uuid, p_loai text, p_ref uuid, p_ca uuid, p_lich_truc uuid default null, p_ngay date default null)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v_ca uuid := p_ca; v_kq jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_ca is null then
    if p_lich_truc is null or p_ngay is null then raise exception 'Thiếu ca (hoặc dòng Lịch khối + ngày).'; end if;
    if p_ngay < (now() at time zone 'Asia/Ho_Chi_Minh')::date then raise exception 'Ngày % đã qua.', to_char(p_ngay, 'DD/MM'); end if;
    perform public.fn_ca_bo_tro_sinh_ngay(p_ngay);
    select c.id into v_ca from ca_bo_tro c where c.lich_truc_id = p_lich_truc and c.ngay = p_ngay and c.trang_thai = 'mo';
    if v_ca is null then raise exception 'Ca ngày % chưa sinh được từ Lịch khối (dòng lịch đã đổi hoặc ca đã huỷ) — tải lại đề xuất.', to_char(p_ngay, 'DD/MM'); end if;
  end if;
  v_kq := public.fn_ca_bo_tro_xep(v_ca, p_loai, p_hs, p_ref);
  return v_kq || jsonb_build_object('ca_id', v_ca);
end $function$;

-- ── ỨNG VIÊN CỦA MỘT CA: thân cũ GIỮ NGUYÊN (chép từ DB 07/12), chỉ thêm bước gắn nhãn lịch rảnh ở cuối ──
CREATE OR REPLACE FUNCTION public.fn_ca_bo_tro_ung_vien(p_ca uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare c record; t record; v_con int; v_cho_hs numeric; v_phut int; v_out jsonb;
begin
  if not public.la_thanh_vien() then return '{}'::jsonb; end if;
  select * into c from ca_bo_tro where id = p_ca;
  if c.id is null then raise exception 'Không thấy ca.'; end if;
  if not public._mon_duoc_xem(c.mon) then raise exception 'Ca môn % ngoài quyền môn của bạn.', c.mon; end if;   -- 16/11
  select * into t from public._ca_bo_tro_tinh(p_ca);
  v_con := c.don_vi - t.don_vi_dung;
  v_cho_hs := 3 * c.so_ta - public._ca_bo_tro_suc_nguoi(p_ca); -- Thùy 09/10: suất còn lại theo trọng số lớp
  v_phut := (extract(epoch from (c.gio_ket_thuc - c.gio_bat_dau)) / 60)::int;

  with
  duoi as (
    select d.id as ref_id, d.hoc_sinh_id, hs.ho_ten, hs.ma_hs, hs.khoi, l.ten_lop as lop, l.id as lop_id, d.created_at,
           (select count(*) from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id where x.bo_tro_duoi_id = d.id and bb.trang_thai <> 'huy' and bb.danh_gia_xong_at is not null and x.diem_danh = 'co_mat') as da_hoc,
           (select count(*) from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id where x.bo_tro_duoi_id = d.id and bb.trang_thai = 'mo' and bb.danh_gia_xong_at is null) as dang_cho,
           d.so_buoi_du_kien
    from bo_tro_duoi d join hoc_sinh hs on hs.id = d.hoc_sinh_id left join lop l on l.id = d.lop_id
    where d.trang_thai = 'can_duoi' and d.dang_duyet_at is not null and l.mon = c.mon and (c.khoi is null or hs.khoi = c.khoi)
      and not exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id where x.bo_tro_duoi_id = d.id and bb.trang_thai = 'mo' and bb.ngay = c.ngay)
  ),
  bu as (
    select hh.id as ref_id, hh.hoc_sinh_id, hs.ho_ten, hs.ma_hs, hs.khoi, l.ten_lop as lop, l.id as lop_id, b.ngay as ngay_nghi, hh.buoi_hoc_id as bai
    from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id join lop l on l.id = b.lop_id join hoc_sinh hs on hs.id = hh.hoc_sinh_id
    where hh.diem_danh in ('vang', 'vang_phep') and b.loai = 'thuong' and b.trang_thai <> 'huy' and l.mon = c.mon and (c.khoi is null or l.khoi = c.khoi)
      and not exists (select 1 from bang_khong_bu k where k.buoi_hoc_hs_id = hh.id)
      and not exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id
                      where x.hoc_sinh_id = hh.hoc_sinh_id and x.bu_cho_buoi_id = hh.buoi_hoc_id and bb.trang_thai <> 'huy' and coalesce(x.diem_danh, '') not in ('vang', 'vang_phep'))
  ),
  yeu as (
    select y.id as ref_id, y.hoc_sinh_id, hs.ho_ten, hs.ma_hs, hs.khoi, y.uu_tien, y.created_at,
           (select l.ten_lop from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon limit 1) as lop,
           (select l.id from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon limit 1) as lop_id,
           coalesce((select l.level from hs_level l where l.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon and l.loai = 'kien_thuc'), 1) as level,
           (select count(*) from bo_tro_yeu_dang d where d.bo_tro_yeu_id = y.id and d.dong_at is null and (d.day_at is null or d.dat = false)) as so_dang
    from bo_tro_yeu y join hoc_sinh hs on hs.id = y.hoc_sinh_id
    where y.trang_thai = 'dang_xu' and y.mon = c.mon and (c.khoi is null or hs.khoi = c.khoi)
      and exists (select 1 from hs_level lv where lv.hoc_sinh_id = y.hoc_sinh_id and lv.mon = y.mon and lv.loai = 'kien_thuc' and lv.level >= 2) -- Thùy 17/11: L2 · L3 · L4 cùng một đường ca khối (chỉ khác người dạy); L1 sau giờ; L0 = không bổ trợ
      and exists (select 1 from bo_tro_yeu_dang d where d.bo_tro_yeu_id = y.id and d.dong_at is null and (d.day_at is null or d.dat = false))
      and not exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id where x.bo_tro_yeu_id = y.id and bb.loai = 'bo_tro_yeu' and bb.trang_thai = 'mo' and bb.danh_gia_xong_at is null)
      -- Thùy 12/11: trần TUẦN = đơn vị của mức (L2 = 2 · L3 = 4); đủ thì không hiện ứng viên
      and public._btyeu_dv_tuan(y.hoc_sinh_id, y.mon, c.ngay) + public._ca_bo_tro_don_vi('yeu', y.hoc_sinh_id, y.mon) <= public._ca_bo_tro_don_vi('yeu', y.hoc_sinh_id, y.mon)
  ),
  hinh as (
    select y.id as ref_id, y.hoc_sinh_id, hs.ho_ten, hs.ma_hs, hs.khoi, y.uu_tien, y.created_at, y.muc, y.ly_do,
           (select l.ten_lop from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon limit 1) as lop,
           (select l.id from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon limit 1) as lop_id
    from bo_tro_hinh y join hoc_sinh hs on hs.id = y.hoc_sinh_id
    where y.trang_thai = 'dang_xu' and y.mon = c.mon and (c.khoi is null or hs.khoi = c.khoi)
      and not exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id where x.bo_tro_hinh_id = y.id and bb.loai = 'bo_tro_hinh' and bb.trang_thai = 'mo' and bb.danh_gia_xong_at is null)
  )
  select jsonb_build_object(
    'ca', jsonb_build_object('id', c.id, 'don_vi', c.don_vi, 'don_vi_dung', t.don_vi_dung, 'don_vi_cho', t.don_vi_cho, 'con', v_con, 'so_hs_xn', t.so_hs_xn, 'cho_hs', v_cho_hs, 'toi_da_hs', 3 * c.so_ta, 'phut', v_phut),
    'duoi', (select coalesce(jsonb_agg(jsonb_build_object(
        'loai', 'duoi', 'ref_id', ref_id, 'hoc_sinh_id', hoc_sinh_id, 'ho_ten', ho_ten, 'ma_hs', ma_hs, 'khoi', khoi, 'lop', lop, 'don_vi', 4,
        'chi_tiet', case when da_hoc = 0 then 'CHƯA đuổi buổi nào' else 'đã đuổi ' || da_hoc || coalesce('/' || so_buoi_du_kien, '') end || ' · vào ' || to_char(created_at, 'DD/MM') || ' (' || ((now() at time zone 'Asia/Ho_Chi_Minh')::date - created_at::date) || ' ngày)',
        'ta_lop_id', public._ta_cua_lop(lop_id), 'ta_lop_ten', (select ho_ten from nhan_su where id = public._ta_cua_lop(lop_id)),
        'ta_dang_truc', public._ta_cua_lop(lop_id) in (c.nhan_su_id, c.nhan_su_2_id),
        'da_tung_bo_tro', public._ca_bo_tro_da_tung(hoc_sinh_id, c.lich_truc_id, c.ngay),
        'da_xep_ngay_khac', dang_cho > 0,
        'trong_so', public._bt_trong_so_lop(lop_id),
        'vua', v_con >= 4 and v_cho_hs >= public._bt_trong_so_lop(lop_id) and v_phut >= 60, 'ly_do_khong_vua', case when v_phut < 60 then 'Đuổi cần ca ≥60''' when v_con < 4 then 'cần 4 · còn ' || v_con when v_cho_hs < public._bt_trong_so_lop(lop_id) then 'hết suất (còn ' || trim(to_char(v_cho_hs, 'FM990.99')) || ', em cần ' || trim(to_char(public._bt_trong_so_lop(lop_id), 'FM0.99')) || ')' end
      ) order by (da_hoc = 0) desc, created_at), '[]'::jsonb) from duoi where so_buoi_du_kien is null or da_hoc + dang_cho < so_buoi_du_kien),
    'bu', (select coalesce(jsonb_agg(jsonb_build_object(
        'loai', 'bu', 'ref_id', ref_id, 'hoc_sinh_id', hoc_sinh_id, 'ho_ten', ho_ten, 'ma_hs', ma_hs, 'khoi', khoi, 'lop', lop,
        'don_vi', public._ca_bo_tro_dv_bu_moi_em(public._ca_bo_tro_n_bu(p_ca, bai, hoc_sinh_id) + 1), 'them_dv', public._ca_bo_tro_dv_them_bu(p_ca, bai, hoc_sinh_id),
        'chi_tiet', 'nghỉ ' || to_char(ngay_nghi, 'DD/MM') || ' · ' || ((now() at time zone 'Asia/Ho_Chi_Minh')::date - ngay_nghi) || ' ngày chưa bù',
        'ta_lop_id', public._ta_cua_lop(lop_id), 'ta_lop_ten', (select ho_ten from nhan_su where id = public._ta_cua_lop(lop_id)),
        'ta_dang_truc', public._ta_cua_lop(lop_id) in (c.nhan_su_id, c.nhan_su_2_id),
        'da_tung_bo_tro', public._ca_bo_tro_da_tung(hoc_sinh_id, c.lich_truc_id, c.ngay),
        'trong_so', public._bt_trong_so_lop(lop_id),
        'vua', v_con >= public._ca_bo_tro_dv_them_bu(p_ca, bai, hoc_sinh_id) and v_cho_hs >= public._bt_trong_so_lop(lop_id), 'ly_do_khong_vua', case when v_con < public._ca_bo_tro_dv_them_bu(p_ca, bai, hoc_sinh_id) then 'cần ' || public._ca_bo_tro_dv_them_bu(p_ca, bai, hoc_sinh_id) || ' · còn ' || v_con when v_cho_hs < public._bt_trong_so_lop(lop_id) then 'hết suất (còn ' || trim(to_char(v_cho_hs, 'FM990.99')) || ', em cần ' || trim(to_char(public._bt_trong_so_lop(lop_id), 'FM0.99')) || ')' end
      ) order by ngay_nghi, ho_ten), '[]'::jsonb) from bu),
    'yeu', (select coalesce(jsonb_agg(jsonb_build_object(
        'loai', 'yeu', 'ref_id', ref_id, 'hoc_sinh_id', hoc_sinh_id, 'ho_ten', ho_ten, 'ma_hs', ma_hs, 'khoi', khoi, 'lop', lop, 'don_vi', public._ca_bo_tro_don_vi('yeu', hoc_sinh_id, c.mon),
        'chi_tiet', 'L' || level || ' · ưu tiên ' || case uu_tien when 3 then 'Cao' when 1 then 'Thấp' else 'Thường' end || ' · ' || so_dang || ' dạng cần dạy · mở ' || to_char(created_at, 'DD/MM'),
        'uu_tien', uu_tien, 'level', level,
        'ta_lop_id', public._ta_cua_lop(lop_id), 'ta_lop_ten', (select ho_ten from nhan_su where id = public._ta_cua_lop(lop_id)),
        'ta_dang_truc', public._ta_cua_lop(lop_id) in (c.nhan_su_id, c.nhan_su_2_id),
        'da_tung_bo_tro', public._ca_bo_tro_da_tung(hoc_sinh_id, c.lich_truc_id, c.ngay),
        'trong_so', public._bt_trong_so_lop(lop_id),
        'vua', v_con >= (public._ca_bo_tro_don_vi('yeu', hoc_sinh_id, c.mon)) and v_cho_hs >= public._bt_trong_so_lop(lop_id),
        'ly_do_khong_vua', case when v_cho_hs < public._bt_trong_so_lop(lop_id) then 'hết suất (còn ' || trim(to_char(v_cho_hs, 'FM990.99')) || ', em cần ' || trim(to_char(public._bt_trong_so_lop(lop_id), 'FM0.99')) || ')' when v_con < (public._ca_bo_tro_don_vi('yeu', hoc_sinh_id, c.mon)) then 'cần ' || (public._ca_bo_tro_don_vi('yeu', hoc_sinh_id, c.mon)) || ' · còn ' || v_con end
      ) order by uu_tien desc, created_at), '[]'::jsonb) from yeu),
    'hinh', (select coalesce(jsonb_agg(jsonb_build_object(
        'loai', 'hinh', 'ref_id', ref_id, 'hoc_sinh_id', hoc_sinh_id, 'ho_ten', ho_ten, 'ma_hs', ma_hs, 'khoi', khoi, 'lop', lop, 'don_vi', case when muc <= 1 then 1 else 4 end,
        'chi_tiet', 'Hình L' || muc || ' · ưu tiên ' || case uu_tien when 3 then 'Cao' when 1 then 'Thấp' else 'Thường' end || ' · mở ' || to_char(created_at, 'DD/MM') || coalesce(' · ' || left(ly_do, 60), ''),
        'uu_tien', uu_tien, 'level', muc,
        'ta_lop_id', public._ta_cua_lop(lop_id), 'ta_lop_ten', (select ho_ten from nhan_su where id = public._ta_cua_lop(lop_id)),
        'ta_dang_truc', public._ta_cua_lop(lop_id) in (c.nhan_su_id, c.nhan_su_2_id),
        'da_tung_bo_tro', public._ca_bo_tro_da_tung(hoc_sinh_id, c.lich_truc_id, c.ngay),
        'trong_so', public._bt_trong_so_lop(lop_id),
        'vua', v_con >= (case when muc <= 1 then 1 else 4 end) and v_cho_hs >= public._bt_trong_so_lop(lop_id),
        'ly_do_khong_vua', case when v_cho_hs < public._bt_trong_so_lop(lop_id) then 'hết suất (còn ' || trim(to_char(v_cho_hs, 'FM990.99')) || ', em cần ' || trim(to_char(public._bt_trong_so_lop(lop_id), 'FM0.99')) || ')' when v_con < (case when muc <= 1 then 1 else 4 end) then 'cần ' || (case when muc <= 1 then 1 else 4 end) || ' · còn ' || v_con end
      ) order by uu_tien desc, created_at), '[]'::jsonb) from hinh)
  ) into v_out;
  -- 07/12 (spec-van-hanh-trung-tam §3.8): gắn NHÃN LỊCH RẢNH cho từng ứng viên (ranh: chac · hay · chua · ban + ranh_ly_do)
  -- và sắp NHÃN trước (chắc rảnh → hay đi → chưa biết → bận), trong cùng nhãn giữ nguyên thứ tự ưu tiên cũ của loại. Một lượt gọi _hs_ranh_nhan cho cả ca.
  with ids as (
    select array_agg(distinct (e.j ->> 'hoc_sinh_id')::uuid) as a
      from unnest(array['duoi', 'bu', 'yeu', 'hinh']) kk(khoa) cross join lateral jsonb_array_elements(v_out -> kk.khoa) e(j)),
  nh as materialized (
    select n.hoc_sinh_id, n.nhan, n.ly_do from ids cross join lateral public._hs_ranh_nhan(ids.a, c.ngay, c.gio_bat_dau, c.gio_ket_thuc, p_ca) n)
  select jsonb_build_object('ca', v_out -> 'ca') || coalesce(jsonb_object_agg(k.khoa, k.ds), '{}'::jsonb)
    into v_out
    from (
      select kk.khoa,
             coalesce((select jsonb_agg(e.j || jsonb_build_object('ranh', coalesce(n.nhan, 'chua'), 'ranh_ly_do', coalesce(n.ly_do, ''))
                                order by case coalesce(n.nhan, 'chua') when 'chac' then 0 when 'hay' then 1 when 'chua' then 2 else 3 end, e.stt)
                         from jsonb_array_elements(v_out -> kk.khoa) with ordinality e(j, stt)
                         left join nh n on n.hoc_sinh_id = (e.j ->> 'hoc_sinh_id')::uuid), '[]'::jsonb) as ds
        from unnest(array['duoi', 'bu', 'yeu', 'hinh']) kk(khoa)
    ) k;
  return v_out;
end $function$;

-- ── ĐĂNG KÝ bảng tính sẵn vào bộ điều phối (K4) + nạp lần đầu ──
insert into public.tinh_san_dang_ky (ma, ten, lenh, chu_ky_phut, gio_chay, uu_tien, ngan_sach_giay, bat, ghi_chu)
values ('hs_ranh_lich_su', 'Lịch rảnh HS: khung giờ em đã có mặt ở ca khối trong 8 tuần (nguồn "hay đi")',
        'public._hs_ranh_lich_su_lam_moi()', 1200, array[2], 60, 10, true,
        'Thùy 07/12 · spec-van-hanh-trung-tam §3.8.5 · ghi phần khác biệt, chạy lại không trùng · hàm đọc tự tính trực tiếp khi sổ quá 36 giờ')
on conflict (ma) do nothing;
select public._hs_ranh_lich_su_lam_moi();
update public.tinh_san_dang_ky set chay_gan_nhat = now() where ma = 'hs_ranh_lich_su';

-- ── QUYỀN: hàm nội bộ không cấp cho người đăng nhập (K14) ──
revoke execute on function public._thu_ten(smallint)                                   from public, anon, authenticated;
revoke execute on function public._hs_ranh_ls_nguon(date, date, uuid[])                from public, anon, authenticated;
revoke execute on function public._hs_ranh_lich_su_lam_moi()                           from public, anon, authenticated;
revoke execute on function public._hs_ranh_ls(uuid[])                                  from public, anon, authenticated;
revoke execute on function public._hs_ranh_nhan(uuid[], date, time, time, uuid)        from public, anon, authenticated;
