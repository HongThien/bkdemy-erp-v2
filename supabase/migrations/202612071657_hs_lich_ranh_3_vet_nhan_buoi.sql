-- ============================================================================
-- 202612071657 — hs_lich_ranh_3_vet_nhan_buoi
-- ----------------------------------------------------------------------------
-- VÌ SAO: làm nốt nợ của spec-van-hanh-trung-tam.md §3.8.9 (Thùy 07/12 "làm nốt đi"):
--   1. Tab "Chọn buổi có sẵn" (Bù · Đuổi) chưa có nhãn lịch rảnh ⇒ fn_hs_ranh_nhan_buoi(em, buổi[]) — cùng MỘT công thức _hs_ranh_nhan.
--   2. Chưa có số theo dõi sau khi bật ⇒ bảng vết hs_lich_xep_vet (mỗi lượt xếp TỪ ĐỀ XUẤT ghi nhãn của em LÚC XẾP)
--      + fn_hs_lich_ranh_theo_doi() (xếp từ đề xuất / Lịch phòng / gõ tay · sổ theo nguồn · vắng theo nhãn). Gọi khi người bấm xem.
--   3. Lịch sử bổ trợ mới đi 1 lần không đủ ngưỡng "hay đi" nhưng vẫn là bằng chứng ⇒ trong đề xuất cho MỘT em, ca "em đã đi 1 lần"
--      sắp TRÊN ca hoàn toàn chưa biết (231 em có lịch sử, chỉ 46 em đạt ngưỡng 2 lần). Lịch phòng KHÔNG đổi thứ tự (giữ ưu tiên của loại).
-- Phiếu ngắn (spec-kien-truc §9): bảng vết thuộc miền Vận hành › xếp bổ trợ · mã gốc = id (uuid lúc INSERT) · không `mon` (vết thao tác xếp,
--   môn đọc qua ca) · ghi CHỈ trong fn_hs_lich_xep (cùng transaction với lượt xếp) · RLS đọc = nhân sự · index mọi khoá ngoại · lớn theo số lượt xếp
--   từ đề xuất (vài chục dòng / tuần), giữ vĩnh viễn.
-- MẤT GÌ: không xoá / thu hẹp gì. fn_hs_lich_cua_em + fn_hs_lich_xep giữ chữ ký, giữ mọi khoá trả về.
-- ============================================================================
set local lock_timeout = '5s';

create table if not exists public.hs_lich_xep_vet (
  id           uuid primary key default gen_random_uuid(),
  bhh_id       uuid references public.buoi_hoc_hs(id) on delete set null,   -- NULL = KHÔNG còn áp dụng: dòng xếp đã bị gỡ khỏi ca
  hoc_sinh_id  uuid not null references public.hoc_sinh(id),
  loai         text not null check (loai in ('yeu', 'bu', 'duoi')),
  ca_id        uuid references public.ca_bo_tro(id) on delete set null,     -- NULL = KHÔNG còn áp dụng: ca đã bị xoá
  ngay         date not null,
  gio_bat_dau  time not null,
  gio_ket_thuc time not null,
  nhan         text not null check (nhan in ('chac', 'hay', 'chua', 'ban')),
  ly_do        text not null default '',
  nguoi        uuid references public.nhan_su(id),                          -- NULL = KHÔNG áp dụng: tài khoản xếp không gắn nhân sự
  tao_at       timestamptz not null default now()
);
comment on table public.hs_lich_xep_vet is 'Vết mỗi lượt xếp bổ trợ TỪ ĐỀ XUẤT "Lịch của em" (spec-van-hanh-trung-tam §3.8): nhãn lịch rảnh của em với ca đó LÚC XẾP. Ghi chỉ trong fn_hs_lich_xep. Dùng để đo: tỉ lệ xếp từ đề xuất, em được xếp rồi vắng theo nhãn.';
create index if not exists hs_lich_xep_vet_bhh_idx   on public.hs_lich_xep_vet (bhh_id);
create index if not exists hs_lich_xep_vet_hs_idx    on public.hs_lich_xep_vet (hoc_sinh_id);
create index if not exists hs_lich_xep_vet_ca_idx    on public.hs_lich_xep_vet (ca_id);
create index if not exists hs_lich_xep_vet_nguoi_idx on public.hs_lich_xep_vet (nguoi);
create index if not exists hs_lich_xep_vet_tao_idx   on public.hs_lich_xep_vet (tao_at);
alter table public.hs_lich_xep_vet enable row level security;
create policy hs_lich_xep_vet_doc on public.hs_lich_xep_vet for select to authenticated using ((select public.la_thanh_vien()));
grant select on public.hs_lich_xep_vet to authenticated;

-- ── XẾP THEO ĐỀ XUẤT: như cũ + ghi vết nhãn của em LÚC XẾP (lấy nhãn TRƯỚC khi xếp — xếp xong em thành "bận" vì chính buổi này) ──
create or replace function public.fn_hs_lich_xep(p_hs uuid, p_loai text, p_ref uuid, p_ca uuid, p_lich_truc uuid default null, p_ngay date default null)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v_ca uuid := p_ca; v_kq jsonb; c ca_bo_tro; v_nhan text; v_ly text;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_ca is null then
    if p_lich_truc is null or p_ngay is null then raise exception 'Thiếu ca (hoặc dòng Lịch khối + ngày).'; end if;
    if p_ngay < (now() at time zone 'Asia/Ho_Chi_Minh')::date then raise exception 'Ngày % đã qua.', to_char(p_ngay, 'DD/MM'); end if;
    perform public.fn_ca_bo_tro_sinh_ngay(p_ngay);
    select c2.id into v_ca from ca_bo_tro c2 where c2.lich_truc_id = p_lich_truc and c2.ngay = p_ngay and c2.trang_thai = 'mo';
    if v_ca is null then raise exception 'Ca ngày % chưa sinh được từ Lịch khối (dòng lịch đã đổi hoặc ca đã huỷ) — tải lại đề xuất.', to_char(p_ngay, 'DD/MM'); end if;
  end if;
  select * into c from ca_bo_tro where id = v_ca;
  if c.id is not null then
    select n.nhan, n.ly_do into v_nhan, v_ly from public._hs_ranh_nhan(array[p_hs], c.ngay, c.gio_bat_dau, c.gio_ket_thuc, v_ca) n;
  end if;
  v_kq := public.fn_ca_bo_tro_xep(v_ca, p_loai, p_hs, p_ref);   -- mọi luật chặn nằm ở đây; lỗi ⇒ cả giao dịch lùi, không có vết
  if p_loai in ('yeu', 'bu', 'duoi') then
    insert into hs_lich_xep_vet (bhh_id, hoc_sinh_id, loai, ca_id, ngay, gio_bat_dau, gio_ket_thuc, nhan, ly_do, nguoi)
    values ((v_kq ->> 'bhh_id')::uuid, p_hs, p_loai, v_ca, c.ngay, c.gio_bat_dau, c.gio_ket_thuc, coalesce(v_nhan, 'chua'), coalesce(v_ly, ''), public.current_nhan_su_id());
  end if;
  return v_kq || jsonb_build_object('ca_id', v_ca);
end $function$;

-- ── NHÃN LỊCH RẢNH của MỘT em với các BUỔI CÓ SẴN (tab "Chọn buổi có sẵn" của Bù · Đuổi). Buổi chưa có đủ giờ ⇒ không có dòng (chưa xét được) ──
create or replace function public.fn_hs_ranh_nhan_buoi(p_hs uuid, p_buoi uuid[])
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare v_out jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if coalesce(array_length(p_buoi, 1), 0) > 80 then raise exception 'Tối đa 80 buổi một lượt.'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('buoi_id', b.id, 'nhan', n.nhan, 'ly_do', n.ly_do)), '[]'::jsonb) into v_out
    from buoi_hoc b
   cross join lateral public._hs_ranh_nhan(array[p_hs], b.ngay, b.gio_bat_dau, b.gio_ket_thuc, b.ca_bo_tro_id) n
   where b.id = any(p_buoi) and b.loai in ('bu', 'bo_tro_duoi', 'bo_tro_yeu')
     and b.gio_bat_dau is not null and b.gio_ket_thuc is not null and b.gio_ket_thuc > b.gio_bat_dau;
  return v_out;
end $function$;

-- ── SỐ THEO DÕI (spec §3.8.9 nợ 4) — gọi khi người bấm xem, không polling. Kỳ = p_so_ngay ngày gần nhất theo LÚC XẾP ──
--   xep.de_xuat   = lượt xếp qua "Lịch của em" (có vết) · xep.lich_phong = lượt vào ca khối không qua đề xuất · xep.go_tay = buổi riêng (không thuộc ca khối)
--   theo_nhan     = lượt xếp từ đề xuất theo nhãn lúc xếp: đã điểm danh bao nhiêu, vắng bao nhiêu (đo đề xuất có đáng tin không)
create or replace function public.fn_hs_lich_ranh_theo_doi(p_so_ngay integer default 30)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_n  integer := least(greatest(coalesce(p_so_ngay, 30), 1), 90);
  v_tu timestamptz;
  v_out jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  v_tu := ((v_hn - v_n)::timestamp at time zone 'Asia/Ho_Chi_Minh');
  with x as (
    select h.id, b.ca_bo_tro_id is not null as co_ca, exists (select 1 from hs_lich_xep_vet v where v.bhh_id = h.id) as de_xuat
      from buoi_hoc b join buoi_hoc_hs h on h.buoi_hoc_id = b.id
     where b.loai in ('bu', 'bo_tro_yeu', 'bo_tro_duoi') and b.trang_thai <> 'huy' and b.ngay >= v_hn - v_n and h.created_at >= v_tu),
  nh as (
    select v.nhan, count(*) as xep, count(*) filter (where h.diem_danh is not null) as da_diem_danh,
           count(*) filter (where h.diem_danh in ('vang', 'vang_phep')) as vang
      from hs_lich_xep_vet v left join buoi_hoc_hs h on h.id = v.bhh_id
     where v.tao_at >= v_tu group by v.nhan)
  select jsonb_build_object(
    'so_ngay', v_n, 'tu', v_hn - v_n,
    'so', jsonb_build_object(
      'dong', (select count(*) from hs_lich_ranh where dong_at is null),
      'em', (select count(distinct hoc_sinh_id) from hs_lich_ranh where dong_at is null),
      'theo_nguon', coalesce((select jsonb_agg(jsonb_build_object('nguon', g.nguon, 'kieu', g.kieu, 'n', g.n) order by g.nguon, g.kieu)
                                from (select nguon, kieu, count(*) n from hs_lich_ranh where dong_at is null group by 1, 2) g), '[]'::jsonb)),
    'lich_su', jsonb_build_object(
      'em_co_khung', (select count(distinct hoc_sinh_id) from hs_ranh_lich_su where so_co_mat >= 1),
      'em_hay_di', (select count(distinct hoc_sinh_id) from hs_ranh_lich_su where so_co_mat >= 2),
      'tinh_luc', (select d.chay_gan_nhat from tinh_san_dang_ky d where d.ma = 'hs_ranh_lich_su')),
    'xep', jsonb_build_object(
      'de_xuat', (select count(*) from x where de_xuat),
      'lich_phong', (select count(*) from x where co_ca and not de_xuat),
      'go_tay', (select count(*) from x where not co_ca)),
    'theo_nhan', coalesce((select jsonb_agg(jsonb_build_object('nhan', nh.nhan, 'xep', nh.xep, 'da_diem_danh', nh.da_diem_danh, 'vang', nh.vang)
                              order by case nh.nhan when 'chac' then 0 when 'hay' then 1 when 'chua' then 2 else 3 end) from nh), '[]'::jsonb)
  ) into v_out;
  return v_out;
end $function$;

-- ── LỊCH CỦA EM: thân GIỮ NGUYÊN (chép từ DB 07/12), chỉ đổi 2 dòng sắp thứ tự — ca "em đã đi 1 lần" trên ca hoàn toàn chưa biết ──
create or replace function public.fn_hs_lich_cua_em(p_hs uuid, p_mon text, p_loai text, p_ref uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
     order by case when nhan = 'chac' then 0 when nhan = 'hay' then 1 when ly_do like 'đi 1 lần%' then 2 else 3 end, ngay, gio_bat_dau limit 12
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
              order by case when x.nhan = 'chac' then 0 when x.nhan = 'hay' then 1 when x.ly_do like 'đi 1 lần%' then 2 else 3 end, x.ngay, x.gio_bat_dau) from de x), '[]'::jsonb),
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
