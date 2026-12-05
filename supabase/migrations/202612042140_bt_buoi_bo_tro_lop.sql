-- BUỔI BỔ TRỢ CỦA LỚP — lớp ở giai đoạn luyện đề (spec-luyen-de.md §7; đợt 2 việc 6).
-- Thùy 04/12: mỗi lớp luyện đề một buổi bổ trợ mỗi tuần, RIÊNG từng lớp, TỰ NGUYỆN
--   (em không đến: không vắng, không bù, không báo PH; không ET / BTVN / đánh giá; không mở ca, không khoá bài).
--   Người đứng buổi chỉ nhìn + tick em nào có đến (biết ai đã được hỗ trợ, để tính công).
--
-- VÌ SAO KHÔNG THÊM LOẠI VÀO thoi_khoa_bieu / buoi_hoc (lệch câu chữ §11 đợt 2 việc 6, ghi lại ở spec):
--   thoi_khoa_bieu không có cột loại và ~20 hàm DB + 12 chỗ ở app đọc MỌI dòng của nó như buổi chính
--   (sinh buổi, việc ET, han_nop_bai_test, buoi_ke_tiep, việc OPS, test đầu vào…). Thêm loại = phải lọc đủ ~30 chỗ,
--   sót một chỗ là buổi tự nguyện sinh việc ET / vắng / bù — đúng thứ §7 cấm. buoi_hoc_hs.co_mat cũng được đếm
--   ở chuyên cần / báo cáo. Nên dựng theo tiền lệ lich_truc_bo_tro (lịch bổ trợ khối hằng tuần):
--     lop_bo_tro_lich  — khung hằng tuần của lớp (thứ, giờ, phòng, người đứng, hiệu lực) · mỗi lớp tối đa một khung đang chạy
--     lop_bo_tro_den   — tick CÓ ĐẾN, ghi nối (mỗi lần tick / bỏ tick là một dòng), trạng thái = dòng mới nhất
--   Lịch phòng (fn_phong_lich) chiếu khung này lên từng ngày ⇒ phòng bị chiếm thật, fn_tkb_kiem_trung cảnh báo trùng.
--   Không có dòng buoi_hoc ⇒ không đụng R-ET / R-BU / điểm danh / chuyên cần.
set local lock_timeout = '2s';

-- ── 1. Bảng ──────────────────────────────────────────────────────────────────
create table public.lop_bo_tro_lich (
  id            uuid primary key default gen_random_uuid(),
  lop_id        uuid not null references public.lop(id),
  mon           text not null,                      -- §1.6: nhãn môn (chép từ lớp lúc tạo)
  thu           smallint not null check (thu between 2 and 8),
  gio_bat_dau   time not null,
  gio_ket_thuc  time not null,
  phong         text,                               -- text theo đúng kiểu thoi_khoa_bieu.phong (danh mục phòng kiểm ở hàm ghi)
  nguoi_dung    uuid references public.nhan_su(id), -- người đứng buổi (null = chưa phân)
  hieu_luc_tu   date not null,
  hieu_luc_den  date,
  ghi_chu       text,
  tao_boi       uuid references public.nhan_su(id),
  tao_at        timestamptz not null default now(),
  constraint lop_bo_tro_lich_gio_ck check (gio_ket_thuc > gio_bat_dau),
  constraint lop_bo_tro_lich_hl_ck check (hieu_luc_den is null or hieu_luc_den >= hieu_luc_tu)
);
create unique index lop_bo_tro_lich_mo_uq on public.lop_bo_tro_lich (lop_id) where hieu_luc_den is null;
create index lop_bo_tro_lich_nguoi_ix on public.lop_bo_tro_lich (nguoi_dung);
create index lop_bo_tro_lich_tao_ix on public.lop_bo_tro_lich (tao_boi);

create table public.lop_bo_tro_den (
  id           uuid primary key default gen_random_uuid(),
  lich_id      uuid not null references public.lop_bo_tro_lich(id),
  ngay         date not null,
  hoc_sinh_id  uuid not null references public.hoc_sinh(id),
  mon          text not null,
  co_den       boolean not null,                    -- true = tick có đến · false = bỏ tick (sửa nhầm)
  boi          uuid references public.nhan_su(id),
  at           timestamptz not null default clock_timestamp()   -- clock_timestamp: tick/bỏ tick liền nhau vẫn có thứ tự
);
create index lop_bo_tro_den_buoi_ix on public.lop_bo_tro_den (lich_id, ngay, hoc_sinh_id, at desc);
create index lop_bo_tro_den_hs_ix on public.lop_bo_tro_den (hoc_sinh_id);
create index lop_bo_tro_den_boi_ix on public.lop_bo_tro_den (boi);

alter table public.lop_bo_tro_lich enable row level security;
alter table public.lop_bo_tro_den enable row level security;
create policy lop_bo_tro_lich_doc on public.lop_bo_tro_lich for select to authenticated using ((select public.la_thanh_vien()));
create policy lop_bo_tro_den_doc on public.lop_bo_tro_den for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.lop_bo_tro_lich, public.lop_bo_tro_den from anon;
revoke insert, update, delete on public.lop_bo_tro_lich, public.lop_bo_tro_den from authenticated;

-- ── 2. Khung của một lớp: ngày gần nhất đã qua (≤ hôm nay) + ngày kế tiếp (≥ hôm nay) + số em có đến buổi gần nhất ──
create or replace function public._lop_bo_tro_lich_json(p_lop uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  with h as (select (now() at time zone 'Asia/Ho_Chi_Minh')::date as hn),
  k as (
    select l.*, n.ho_ten as nguoi_ten,
           h.hn - ((public._thu_cua_ngay(h.hn) - l.thu + 7) % 7) as gan,
           h.hn + ((l.thu - public._thu_cua_ngay(h.hn) + 7) % 7) as ke
      from lop_bo_tro_lich l cross join h left join nhan_su n on n.id = l.nguoi_dung
     where l.lop_id = p_lop and l.hieu_luc_den is null
  )
  select jsonb_build_object(
    'id', k.id, 'thu', k.thu, 'gio_bat_dau', to_char(k.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(k.gio_ket_thuc, 'HH24:MI'),
    'phong', k.phong, 'nguoi_dung', k.nguoi_dung, 'nguoi_ten', k.nguoi_ten, 'hieu_luc_tu', k.hieu_luc_tu, 'ghi_chu', k.ghi_chu,
    'ngay_gan', case when k.gan >= k.hieu_luc_tu then k.gan end,
    'ngay_ke', greatest(k.ke, k.hieu_luc_tu + ((k.thu - public._thu_cua_ngay(k.hieu_luc_tu) + 7) % 7)),
    'so_den_gan', case when k.gan >= k.hieu_luc_tu then (
        select count(*) from (select distinct on (d.hoc_sinh_id) d.co_den from lop_bo_tro_den d
                               where d.lich_id = k.id and d.ngay = k.gan order by d.hoc_sinh_id, d.at desc) x where x.co_den) end)
  from k
$$;
revoke execute on function public._lop_bo_tro_lich_json(uuid) from public, anon, authenticated;

-- ── 3. Ghi khung: tạo mới (lớp phải đang luyện đề, chưa có khung đang chạy) hoặc sửa phòng / người đứng / ghi chú ──
--   Đổi thứ / giờ = Kết thúc khung cũ rồi tạo khung mới (giữ vết, như thoi_khoa_bieu).
--   Trùng phòng: đọc Lịch phòng 4 tuần tới (cùng cách fn_tkb_kiem_trung) — trùng buổi chính / test / hoạt động ⇒ chặn; trùng bổ trợ ⇒ cảnh báo, bấm lại để chấp nhận.
create or replace function public.fn_lop_bo_tro_lich_luu(
  p_id uuid, p_lop uuid, p_thu integer, p_gio_bd time, p_gio_kt time, p_phong text, p_nguoi uuid,
  p_hieu_luc_tu date default null, p_ghi_chu text default null, p_chap_nhan boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_cu lop_bo_tro_lich%rowtype; v_lop lop%rowtype; v_phong text := nullif(trim(p_phong), ''); v_tu date; v_trung jsonb; v_id uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_id is not null then
    select * into v_cu from lop_bo_tro_lich where id = p_id;
    if not found then raise exception 'Không thấy khung buổi bổ trợ này.'; end if;
    if v_cu.hieu_luc_den is not null then raise exception 'Khung này đã kết thúc.'; end if;
    p_lop := v_cu.lop_id; p_thu := v_cu.thu; p_gio_bd := v_cu.gio_bat_dau; p_gio_kt := v_cu.gio_ket_thuc; v_tu := v_cu.hieu_luc_tu;
  else
    if p_lop is null then raise exception 'Chọn lớp.'; end if;
    if p_thu is null or p_thu not between 2 and 8 then raise exception 'Thứ không hợp lệ.'; end if;
    if p_gio_bd is null or p_gio_kt is null or p_gio_kt <= p_gio_bd then raise exception 'Giờ kết thúc phải sau giờ bắt đầu.'; end if;
    v_tu := greatest(coalesce(p_hieu_luc_tu, v_hn), v_hn,
                     (select max(hieu_luc_den) + 1 from lop_bo_tro_lich where lop_id = p_lop));   -- khung mới bắt đầu sau ngày khung cũ kết thúc
  end if;
  select * into v_lop from lop where id = p_lop;
  if not found then raise exception 'Không thấy lớp.'; end if;
  if p_id is null and v_lop.giai_doan is distinct from 'luyen_de' then raise exception 'Lớp % chưa ở giai đoạn luyện đề.', v_lop.ten_lop; end if;
  if p_id is null and exists (select 1 from lop_bo_tro_lich where lop_id = p_lop and hieu_luc_den is null) then
    raise exception 'Lớp % đã có buổi bổ trợ hằng tuần — sửa khung đó, hoặc Kết thúc rồi tạo khung mới.', v_lop.ten_lop;
  end if;
  if v_phong is not null and not exists (select 1 from phong where ma_phong = v_phong) then raise exception 'Phòng % không có trong danh mục phòng.', v_phong; end if;
  if p_nguoi is not null and not exists (select 1 from nhan_su where id = p_nguoi) then raise exception 'Không thấy người đứng buổi.'; end if;

  if v_phong is not null then
    select coalesce(jsonb_agg(jsonb_build_object('muc', g.muc, 'nguon', g.nguon, 'tieu_de', g.tieu_de, 'phong', g.phong_ma, 'phu_trach', g.phu_trach,
             'gio_bat_dau', to_char(g.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(g.gio_ket_thuc, 'HH24:MI'), 'ngay', g.ngays) order by g.muc desc, g.gio_bat_dau), '[]'::jsonb)
      into v_trung
      from (select case when x.nguon in ('bo_tro', 'bo_tro_khoi') then 'canh_bao' else 'chan' end as muc, x.nguon,
                   regexp_replace(x.tieu_de, ' \(TKB\)$', '') as tieu_de, x.phong_ma, x.phu_trach, x.gio_bat_dau, x.gio_ket_thuc,
                   array_agg(distinct x.ngay order by x.ngay) as ngays
              from public.fn_phong_lich(greatest(v_tu, v_hn), greatest(v_tu, v_hn) + 27) x
             where public._thu_cua_ngay(x.ngay) = p_thu and x.phong_ma = v_phong
               and x.gio_bat_dau < p_gio_kt and x.gio_ket_thuc > p_gio_bd
               and (p_id is null or x.ref_id not like 'btl-' || p_id::text || '-%')
             group by 1, 2, 3, 4, 5, 6, 7) g;
    if exists (select 1 from jsonb_array_elements(v_trung) e where e->>'muc' = 'chan')
       or (jsonb_array_length(v_trung) > 0 and not coalesce(p_chap_nhan, false)) then
      return jsonb_build_object('ok', false, 'id', p_id, 'trung', v_trung);
    end if;
  end if;

  if p_id is null then
    insert into lop_bo_tro_lich (lop_id, mon, thu, gio_bat_dau, gio_ket_thuc, phong, nguoi_dung, hieu_luc_tu, ghi_chu, tao_boi)
    values (p_lop, v_lop.mon, p_thu, p_gio_bd, p_gio_kt, v_phong, p_nguoi, v_tu, nullif(trim(p_ghi_chu), ''), public.current_nhan_su_id())
    returning id into v_id;
  else
    update lop_bo_tro_lich set phong = v_phong, nguoi_dung = p_nguoi, ghi_chu = nullif(trim(p_ghi_chu), '') where id = p_id;
    v_id := p_id;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id, 'trung', coalesce(v_trung, '[]'::jsonb), 'lich', public._lop_bo_tro_lich_json(p_lop));
end $$;
revoke execute on function public.fn_lop_bo_tro_lich_luu(uuid, uuid, integer, time, time, text, uuid, date, text, boolean) from public, anon;

-- Kết thúc khung (hiệu lực tới hết HÔM NAY — buổi hôm nay vẫn tick được; khung mới tạo sau đó bắt đầu từ ngày mai) — không xoá: tick cũ vẫn bám khung này.
create or replace function public.fn_lop_bo_tro_lich_dong(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; v lop_bo_tro_lich%rowtype;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v from lop_bo_tro_lich where id = p_id for update;
  if not found then raise exception 'Không thấy khung buổi bổ trợ này.'; end if;
  if v.hieu_luc_den is not null then raise exception 'Khung này đã kết thúc.'; end if;
  update lop_bo_tro_lich set hieu_luc_den = greatest(v_hn, hieu_luc_tu) where id = p_id;
  return jsonb_build_object('id', p_id, 'hieu_luc_den', greatest(v_hn, v.hieu_luc_tu));
end $$;
revoke execute on function public.fn_lop_bo_tro_lich_dong(uuid) from public, anon;

-- ── 4. Một buổi (khung × ngày): danh sách em của lớp + có đến + nhóm đang treo (người đứng nhìn để hỗ trợ) — một lượt gọi ──
create or replace function public.fn_lop_bo_tro_buoi(p_lich uuid, p_ngay date)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; k lop_bo_tro_lich%rowtype; v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into k from lop_bo_tro_lich where id = p_lich;
  if not found then raise exception 'Không thấy khung buổi bổ trợ này.'; end if;
  if public._thu_cua_ngay(p_ngay) <> k.thu or p_ngay < k.hieu_luc_tu or (k.hieu_luc_den is not null and p_ngay > k.hieu_luc_den) then
    raise exception 'Ngày % không có buổi bổ trợ của lớp này.', to_char(p_ngay, 'DD/MM');
  end if;
  with den as (select distinct on (d.hoc_sinh_id) d.hoc_sinh_id, d.co_den, d.at, d.boi from lop_bo_tro_den d
                where d.lich_id = p_lich and d.ngay = p_ngay order by d.hoc_sinh_id, d.at desc),
  hs as (select s.id, s.ho_ten, s.ma_hs from hoc_sinh_lop hl join hoc_sinh s on s.id = hl.hoc_sinh_id
          where hl.lop_id = k.lop_id and hl.trang_thai = 'dang_hoc'
         union
         select s.id, s.ho_ten, s.ma_hs from den join hoc_sinh s on s.id = den.hoc_sinh_id),   -- em đã rời lớp mà từng được tick vẫn hiện
  tr as (select t.hoc_sinh_id, count(*) as n, max(v_hn - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) as lau,
                jsonb_agg(jsonb_build_object('ten', t.nhom->>'ten', 'ngay', v_hn - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) order by t.giao_at) as nhom
           from bt_nhom_treo t where t.hoc_sinh_id in (select id from hs) and t.mon = k.mon and t.dong_at is null group by 1)
  select jsonb_build_object(
    'lich', public._lop_bo_tro_lich_json(k.lop_id), 'lich_id', k.id, 'ngay', p_ngay, 'sua_duoc', p_ngay <= v_hn,
    'so_den', (select count(*) from den where co_den),
    'hs', coalesce(jsonb_agg(jsonb_build_object(
        'hoc_sinh_id', hs.id, 'ho_ten', hs.ho_ten, 'ma_hs', hs.ma_hs, 'co_den', coalesce(den.co_den, false),
        'tick_at', case when den.co_den then den.at end, 'tick_ten', case when den.co_den then n.ho_ten end,
        'so_treo', coalesce(tr.n, 0), 'lau_nhat', tr.lau, 'nhom', coalesce(tr.nhom, '[]'::jsonb))
      order by coalesce(tr.n, 0) desc, tr.lau desc nulls last, hs.ho_ten), '[]'::jsonb))
    into v
    from hs left join den on den.hoc_sinh_id = hs.id left join tr on tr.hoc_sinh_id = hs.id left join nhan_su n on n.id = den.boi;
  return v;
end $$;
revoke execute on function public.fn_lop_bo_tro_buoi(uuid, date) from public, anon;

-- Tick / bỏ tick có đến — ghi nối, chỉ ghi khi đổi trạng thái; ngày tương lai không tick được.
create or replace function public.fn_lop_bo_tro_tick(p_lich uuid, p_ngay date, p_hs uuid, p_co_den boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; k lop_bo_tro_lich%rowtype; v_cu boolean;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_co_den is null then raise exception 'Thiếu trạng thái có đến.'; end if;
  select * into k from lop_bo_tro_lich where id = p_lich;
  if not found then raise exception 'Không thấy khung buổi bổ trợ này.'; end if;
  if public._thu_cua_ngay(p_ngay) <> k.thu or p_ngay < k.hieu_luc_tu or (k.hieu_luc_den is not null and p_ngay > k.hieu_luc_den) then
    raise exception 'Ngày % không có buổi bổ trợ của lớp này.', to_char(p_ngay, 'DD/MM');
  end if;
  if p_ngay > v_hn then raise exception 'Buổi chưa diễn ra — chưa tick được.'; end if;
  if not exists (select 1 from hoc_sinh_lop where lop_id = k.lop_id and hoc_sinh_id = p_hs)
     and not exists (select 1 from lop_bo_tro_den where lich_id = p_lich and hoc_sinh_id = p_hs) then
    raise exception 'Em không thuộc lớp này.';
  end if;
  select d.co_den into v_cu from lop_bo_tro_den d where d.lich_id = p_lich and d.ngay = p_ngay and d.hoc_sinh_id = p_hs order by d.at desc limit 1;
  if coalesce(v_cu, false) is distinct from p_co_den then
    insert into lop_bo_tro_den (lich_id, ngay, hoc_sinh_id, mon, co_den, boi) values (p_lich, p_ngay, p_hs, k.mon, p_co_den, public.current_nhan_su_id());
  end if;
  return jsonb_build_object('hoc_sinh_id', p_hs, 'co_den', p_co_den, 'tick_at', case when p_co_den then clock_timestamp() end,
    'so_den', (select count(*) from (select distinct on (d.hoc_sinh_id) d.co_den from lop_bo_tro_den d
                                      where d.lich_id = p_lich and d.ngay = p_ngay order by d.hoc_sinh_id, d.at desc) x where x.co_den));
end $$;
revoke execute on function public.fn_lop_bo_tro_tick(uuid, date, uuid, boolean) from public, anon;

-- ── 5. Lịch phòng: chiếu khung buổi bổ trợ của lớp lên từng ngày (nguồn 'bo_tro', ref 'btl-<khung>-<ngày>') ──
--   Sinh từ thân fn_phong_lich đang chạy, chỉ chèn thêm một nhánh union trước "7) hoạt động phát sinh".
CREATE OR REPLACE FUNCTION public.fn_phong_lich(p_tu date, p_den date)
 RETURNS TABLE(ngay date, nguon text, phong_ma text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, tieu_de text, phu_trach text, nhan_su_ids uuid[], ref_id text, loai_phat_sinh text, mon text, khoi text, phong_khong_khop_danh_muc boolean)
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'public'
AS $function$
#variable_conflict use_column
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if p_den < p_tu then raise exception 'Khoảng ngày sai.'; end if;
  if p_den - p_tu > 62 then raise exception 'Tối đa 63 ngày/lần.'; end if;

  return query
  with d as (select g::date as ngay, public._thu_cua_ngay(g::date) as thu from generate_series(p_tu, p_den, interval '1 day') g),
  khoi_all as (
    -- 1) buổi thường đã mở
    select b.ngay, 'chinh_khoa'::text as nguon, nullif(trim(b.phong), '') as phong_ma, b.gio_bat_dau, b.gio_ket_thuc,
           coalesce(l.ten_lop, '?') || coalesce(' · ' || l.mon, '') as tieu_de,
           coalesce(tg.ho_ten, gv.ho_ten) as phu_trach,
           array_remove(array[b.nguoi_day, b.nguoi_day_tg], null) as nhan_su_ids,
           b.id::text as ref_id, null::text as loai_phat_sinh, l.mon, l.khoi
    from buoi_hoc b left join lop l on l.id = b.lop_id
    left join nhan_su gv on gv.id = b.nguoi_day left join nhan_su tg on tg.id = b.nguoi_day_tg
    where b.ngay between p_tu and p_den and b.loai = 'thuong' and b.trang_thai <> 'huy'
      and b.gio_bat_dau is not null and b.gio_ket_thuc is not null

    union all
    -- 2) TKB cho lớp chưa mở buổi thường ngày đó
    select d.ngay, 'chinh_khoa', nullif(trim(t.phong), ''), t.gio_bat_dau, t.gio_ket_thuc,
           coalesce(l.ten_lop, '?') || coalesce(' · ' || l.mon, '') || ' (TKB)', null, '{}'::uuid[],
           'tkb-' || t.id::text || '-' || d.ngay::text, null, l.mon, l.khoi
    from d join thoi_khoa_bieu t on t.thu = d.thu and t.hieu_luc_tu <= d.ngay and (t.hieu_luc_den is null or t.hieu_luc_den >= d.ngay)
    left join lop l on l.id = t.lop_id
    where not exists (select 1 from buoi_hoc b where b.lop_id = t.lop_id and b.ngay = d.ngay and b.loai = 'thuong' and b.trang_thai <> 'huy')

    union all
    -- 3) buổi bổ trợ lẻ (không nằm trong ca ĐÃ CÓ PHÒNG — ca có phòng thì ca đại diện, khỏi đếm đôi)
    select b.ngay, 'bo_tro', nullif(trim(b.phong), ''), b.gio_bat_dau, b.gio_ket_thuc,
           (case b.loai when 'bu' then 'Bù' when 'bo_tro_yeu' then 'Bổ trợ yếu' when 'bo_tro_duoi' then 'Bổ trợ đuổi'
              when 'bo_tro_hinh' then 'Bổ trợ Hình' when 'bo_tro_on_thi' then 'Ôn thi' when 'bo_tro_nhe' then 'Bổ trợ nhẹ'
              when 'khao_sat' then 'Khảo sát' else b.loai end) || coalesce(' · ' || l.ten_lop, ''),
           coalesce(tg.ho_ten, gv.ho_ten), array_remove(array[b.nguoi_day, b.nguoi_day_tg], null),
           b.id::text, null, l.mon, l.khoi
    from buoi_hoc b left join lop l on l.id = b.lop_id
    left join nhan_su gv on gv.id = b.nguoi_day left join nhan_su tg on tg.id = b.nguoi_day_tg
    left join ca_bo_tro c on c.id = b.ca_bo_tro_id
    left join ca_bo_tro_nhe cn on cn.id = b.ca_bo_tro_nhe_id
    where b.ngay between p_tu and p_den and b.loai <> 'thuong' and b.trang_thai <> 'huy'
      and b.gio_bat_dau is not null and b.gio_ket_thuc is not null
      and not (c.id is not null and c.trang_thai = 'mo' and nullif(trim(c.phong), '') is not null)
      and not (cn.id is not null and cn.trang_thai = 'mo' and nullif(trim(cn.phong), '') is not null)

    union all
    -- 4) ca bổ trợ (đã mở ngày / tạo tay)
    select c.ngay, case when c.lich_truc_id is not null then 'bo_tro_khoi' else 'bo_tro' end, nullif(trim(c.phong), ''), c.gio_bat_dau, c.gio_ket_thuc,
           (case when c.lich_truc_id is not null then 'Bổ trợ khối ' else 'Ca bổ trợ ' end) || coalesce(c.khoi, '') || ' · ' || c.mon,
           concat_ws(' + ', n1.ho_ten, n2.ho_ten), array_remove(array[c.nhan_su_id, c.nhan_su_2_id], null),
           'ca-' || c.id::text, null, c.mon, c.khoi
    from ca_bo_tro c left join nhan_su n1 on n1.id = c.nhan_su_id left join nhan_su n2 on n2.id = c.nhan_su_2_id
    where c.ngay between p_tu and p_den and c.trang_thai = 'mo'

    union all
    -- 5) ca bổ trợ nhẹ
    select c.ngay, 'bo_tro', nullif(trim(c.phong), ''), c.gio_bat_dau, c.gio_ket_thuc,
           'Bổ trợ nhẹ · ' || coalesce(l.ten_lop, c.khoi), n.ho_ten, array_remove(array[c.truong_khoi_id, c.ta_id], null),
           'nhe-' || c.id::text, null, c.mon, c.khoi
    from ca_bo_tro_nhe c left join lop l on l.id = c.lop_id left join nhan_su n on n.id = coalesce(c.ta_id, c.truong_khoi_id)
    where c.ngay between p_tu and p_den and c.trang_thai = 'mo'

    union all
    -- 6) lịch bổ trợ khối hằng tuần, chiếu lên ngày CHƯA sinh ca (đã sinh/huỷ ca ngày đó ⇒ ca là sự thật, bỏ dòng chiếu)
    select d.ngay, 'bo_tro_khoi', nullif(trim(t.phong), ''), t.gio_bat_dau, t.gio_ket_thuc,
           'Bổ trợ khối ' || t.khoi || ' · ' || t.mon, concat_ws(' + ', n1.ho_ten, n2.ho_ten),
           array_remove(array[t.nhan_su_id, t.nhan_su_2_id], null),
           'lt-' || t.id::text || '-' || d.ngay::text, null, t.mon, t.khoi
    from d join lich_truc_bo_tro t on t.thu = d.thu and t.hieu_luc_tu <= d.ngay and (t.hieu_luc_den is null or t.hieu_luc_den >= d.ngay)
    left join nhan_su n1 on n1.id = t.nhan_su_id left join nhan_su n2 on n2.id = t.nhan_su_2_id
    where not exists (select 1 from ca_bo_tro c where c.lich_truc_id = t.id and c.ngay = d.ngay)
      -- cùng luật fn_ca_bo_tro_sinh_ngay: 1 TA 1 ca/khung giờ — dòng tách bậc cũ (7S/7A cùng TA cùng giờ) chỉ hiện 1
      and not exists (select 1 from lich_truc_bo_tro u where u.id < t.id and u.thu = t.thu and u.nhan_su_id = t.nhan_su_id
                        and u.hieu_luc_tu <= d.ngay and (u.hieu_luc_den is null or u.hieu_luc_den >= d.ngay)
                        and u.gio_bat_dau < t.gio_ket_thuc and u.gio_ket_thuc > t.gio_bat_dau)

    union all
    -- 6b) buổi bổ trợ của lớp luyện đề (lop_bo_tro_lich, mig 202612042140) — tự nguyện, không có dòng buoi_hoc
    select d.ngay, 'bo_tro', nullif(trim(t.phong), ''), t.gio_bat_dau, t.gio_ket_thuc,
           'Bổ trợ lớp · ' || coalesce(l.ten_lop, '?'), n.ho_ten, array_remove(array[t.nguoi_dung], null),
           'btl-' || t.id::text || '-' || d.ngay::text, null, t.mon, l.khoi
    from d join lop_bo_tro_lich t on t.thu = d.thu and t.hieu_luc_tu <= d.ngay and (t.hieu_luc_den is null or t.hieu_luc_den >= d.ngay)
    left join lop l on l.id = t.lop_id left join nhan_su n on n.id = t.nguoi_dung

    union all
    -- 7) hoạt động phát sinh
    select h.ngay, 'phat_sinh', p.ma_phong, h.gio_bat_dau, h.gio_ket_thuc, h.tieu_de, n.ho_ten, '{}'::uuid[],
           h.id::text, h.loai, h.mon, null
    from hoat_dong_phong h left join phong p on p.id = h.phong_id left join nhan_su n on n.id = h.nguoi_tao_id
    where h.ngay between p_tu and p_den and h.trang_thai = 'xac_nhan'

    union all
    -- 8) khung test đầu vào (cùng luật fn_phong_lich_test_ngay)
    select d.ngay, 'test', p.ma_phong, k.gio_bat_dau, k.gio_ket_thuc,
           'Test đầu vào' || coalesce(' · ' || nullif((select count(*) from dang_ky_test h where h.khung_id = k.id and h.ngay = d.ngay and h.trang_thai = 'hen'), 0)::text || ' hẹn', ''),
           null, '{}'::uuid[], 'test-' || k.id::text || '-' || d.ngay::text, null, null, null
    from d join lich_test_khung k on k.thu = extract(isodow from d.ngay)::int and k.xoa_at is null
    join phong p on p.id = k.phong_id
    where not exists (select 1 from lich_test_dong x where x.khung_id = k.id and x.ngay = d.ngay)
  )
  select a.ngay, a.nguon, a.phong_ma, a.gio_bat_dau, a.gio_ket_thuc, a.tieu_de, a.phu_trach, a.nhan_su_ids, a.ref_id, a.loai_phat_sinh, a.mon, a.khoi,
         (a.phong_ma is not null and not exists (select 1 from phong p where p.ma_phong = a.phong_ma))
  from khoi_all a
  order by a.ngay, a.phong_ma nulls last, a.gio_bat_dau;
end
$function$;
