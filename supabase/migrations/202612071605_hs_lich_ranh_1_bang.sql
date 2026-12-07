-- ============================================================================
-- 202612071605 — hs_lich_ranh_1_bang
-- ----------------------------------------------------------------------------
-- VÌ SAO: Lịch rảnh của học sinh + xếp bổ trợ theo lịch của em (spec-van-hanh-trung-tam.md §3.8, Thùy 07/12 "build đi").
--   File 1/2 — chỉ DDL bảng MỚI, giao dịch ngắn (K26). Không đụng bảng app đang đọc.
--   • hs_lich_ranh: SỔ GỐC do người ghi (nguồn ① nhân sự nhập + ④ phụ huynh báo bận lúc xếp). Rảnh HOẶC bận,
--     hằng tuần (thu) hoặc một ngày (ngay). "Chưa biết" = KHÔNG có dòng (CLAUDE §1.5). Đổi = đóng dòng cũ + mở dòng mới.
--   • hs_ranh_lich_su: BẢNG TÍNH SẴN (nguồn ②) — em × thứ × khung giờ đã có mặt / vắng ở ca khối trong 8 tuần.
--     Là bản chiếu (K21): xoá đi dựng lại được từ buoi_hoc × buoi_hoc_hs bằng _hs_ranh_lich_su_lam_moi().
-- Phiếu 10 câu (spec-kien-truc §9):
--   1. Miền Vận hành › xếp bổ trợ; sở hữu 2 bảng này.  2. Mã gốc = hs_lich_ranh.id (uuid, cấp lúc INSERT, không đường ghi đè).
--   3. KHÔNG có `mon` — lịch đời sống của em là dữ liệu cá nhân dùng chung (CLAUDE §1.6), không phải dữ liệu học tập.
--   4. Đọc: nhân sự (RLS). Ghi: CHỈ qua fn_hs_lich_ranh_ghi / _dong (không policy ghi).
--   5–6. Màn gọi 1 RPC cho phần đang hiện (file 2); hàm đọc lớp C2 (một em / một ca).
--   7. Tính sẵn: hs_ranh_lich_su, đơn vị = em, làm mới đêm qua tinh_san_dang_ky (không trigger trên đường ghi điểm danh — K28).
--   8. Index: mọi khoá ngoại + cột lọc (em). Dòng hẹp, không cần đường đọc riêng.  9. Không polling.
--   10. Lớn theo: sổ ~ vài dòng / em (gõ tay) — GIỮ VĨNH VIỄN (có vết đóng–mở); bảng tính sẵn ≤ (số em × khung đã đi), tự co theo cửa sổ 8 tuần.
-- MẤT GÌ: không xoá / thu hẹp gì. Chỉ thêm 2 bảng + index.
-- ============================================================================
set local lock_timeout = '5s';

create table if not exists public.hs_lich_ranh (
  id          uuid primary key default gen_random_uuid(),
  hoc_sinh_id uuid not null references public.hoc_sinh(id),
  lap         text not null check (lap in ('hang_tuan', 'mot_ngay')),
  thu         smallint check (thu between 2 and 8),            -- NULL = KHÔNG ÁP DỤNG (dòng một ngày). Quy ước TKB: 2…7, Chủ nhật = 8
  ngay        date,                                            -- NULL = KHÔNG ÁP DỤNG (dòng hằng tuần)
  gio_tu      time not null,
  gio_den     time not null,
  kieu        text not null check (kieu in ('ranh', 'ban')),
  nguon       text not null check (nguon in ('phu_huynh', 'hoc_sinh', 'nhan_su', 'ph_khi_xep')),
  ghi_chu     text not null default '',
  hieu_luc_tu date not null default ((now() at time zone 'Asia/Ho_Chi_Minh')::date),
  hieu_luc_den date,                                           -- NULL = còn hiệu lực (chưa đóng)
  nguoi       uuid not null references public.nhan_su(id),
  tao_at      timestamptz not null default now(),
  dong_boi    uuid references public.nhan_su(id),              -- NULL = chưa đóng
  dong_at     timestamptz,
  constraint hs_lich_ranh_lap_ck  check ((lap = 'hang_tuan') = (thu is not null) and (lap = 'mot_ngay') = (ngay is not null)),
  constraint hs_lich_ranh_gio_ck  check (gio_den > gio_tu),
  constraint hs_lich_ranh_dong_ck check ((dong_at is null) = (dong_boi is null) and (dong_at is null) = (hieu_luc_den is null))
);
comment on table public.hs_lich_ranh is 'Lịch rảnh / bận của học sinh do người ghi (spec-van-hanh-trung-tam §3.8.4). Không có mon. Đổi = đóng dòng cũ + mở dòng mới, không sửa đè, không xoá. Ghi qua fn_hs_lich_ranh_ghi / fn_hs_lich_ranh_dong.';
comment on column public.hs_lich_ranh.nguon is 'phu_huynh · hoc_sinh · nhan_su = nhập ở Hồ sơ · ph_khi_xep = phụ huynh báo bận lúc người xếp gọi (nút "PH báo bận" trên màn xếp).';
create index if not exists hs_lich_ranh_hs_idx    on public.hs_lich_ranh (hoc_sinh_id) where dong_at is null;
create index if not exists hs_lich_ranh_hs_all_idx on public.hs_lich_ranh (hoc_sinh_id, tao_at desc);
create index if not exists hs_lich_ranh_nguoi_idx on public.hs_lich_ranh (nguoi);
create index if not exists hs_lich_ranh_dong_boi_idx on public.hs_lich_ranh (dong_boi) where dong_boi is not null;
alter table public.hs_lich_ranh enable row level security;
create policy hs_lich_ranh_doc on public.hs_lich_ranh for select to authenticated using ((select public.la_thanh_vien()));
grant select on public.hs_lich_ranh to authenticated;

create table if not exists public.hs_ranh_lich_su (
  hoc_sinh_id uuid not null references public.hoc_sinh(id) on delete cascade,
  thu         smallint not null check (thu between 2 and 8),
  gio_tu      time not null,
  gio_den     time not null,
  so_co_mat   integer not null,
  so_vang     integer not null,
  lan_cuoi    date,                                            -- NULL = KHÔNG ÁP DỤNG (khung này em chỉ có lượt vắng)
  tinh_at     timestamptz not null default now(),
  primary key (hoc_sinh_id, thu, gio_tu, gio_den)
);
comment on table public.hs_ranh_lich_su is 'BẢNG TÍNH SẴN (bản chiếu, không phải nguồn chân lý): em × thứ × khung giờ đã có mặt / vắng ở ca khối Yếu · Bù · Đuổi trong 8 tuần (spec-van-hanh-trung-tam §3.8.5). Làm mới: _hs_ranh_lich_su_lam_moi() qua tinh_san_dang_ky. Cấm ghi tay.';
alter table public.hs_ranh_lich_su enable row level security;
create policy hs_ranh_lich_su_doc on public.hs_ranh_lich_su for select to authenticated using ((select public.la_thanh_vien()));
grant select on public.hs_ranh_lich_su to authenticated;
