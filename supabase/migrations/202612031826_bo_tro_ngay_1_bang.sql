-- ============================================================================
-- 202612031826 — bo_tro_ngay_1_bang
-- ----------------------------------------------------------------------------
-- VÌ SAO: Bổ trợ theo NGÀY (spec-bo-tro.md §0b, Thùy chốt 03/12). File 1/3 — chỉ DDL, giao dịch ngắn (K26).
--   • HOẠT ĐỘNG bổ trợ = chính dòng lượt chốt đã duyệt (bo_tro_de_xuat, trang_thai = 'da_duyet'): em × môn × MỘT lần chốt → MỘT ca.
--     Không dựng bảng mới để 26 hàm đang đọc bo_tro_de_xuat (Mục tiêu tuần, Báo cáo tuần, xếp lịch…) chạy tiếp.
--     Thêm dấu ĐÓNG: dong_at / dong_kieu (xong · huy · luat_cu) / dong_boi / dong_ly_do. NULL = chưa đóng (đang mở).
--   • bo_tro_yeu.de_xuat_id: case (ca khối hoặc lần xếp sau giờ) thuộc hoạt động nào — một hoạt động sau giờ có thể có
--     nhiều lần xếp (em vắng ⇒ chờ xếp lại), trước đây không có đường nối.
--   • bo_tro_ket_luan: KẾT LUẬN review mỗi ngày của trưởng khối (invariant R-RV §0b.1) — dòng thật, chỉ thêm.
--   • ho_so_ghi_chu: ghi chú hồ sơ (PH báo, trao đổi với GV…) — em × môn, chỉ thêm.
-- Phiếu 10 câu (spec-kien-truc §9): miền Bổ trợ · mã gốc = id (uuid, cấp lúc INSERT, không đường ghi đè) · có `mon` ·
--   đọc: nhân sự (RLS), ghi: CHỈ qua hàm fn_bt_* / fn_ho_so_ghi_chu_them (không policy ghi) · index cho mọi cột lọc / khoá ngoại ·
--   lớn theo: ≤ 1 kết luận / em × môn × ngày (~350 dòng / ngày tối đa), ghi chú gõ tay — GIỮ VĨNH VIỄN (hồ sơ học tập).
-- MẤT GÌ: không xoá / thu hẹp gì. Chỉ thêm cột (nullable), bảng, index.
-- ============================================================================
set local lock_timeout = '5s';

alter table public.bo_tro_de_xuat
  add column if not exists dong_at    timestamptz,
  add column if not exists dong_kieu  text,
  add column if not exists dong_boi   uuid,
  add column if not exists dong_ly_do text;
alter table public.bo_tro_de_xuat add constraint bo_tro_de_xuat_dong_ck
  check ((dong_at is null) = (dong_kieu is null) and (dong_kieu is null or dong_kieu in ('xong', 'huy', 'luat_cu')));
comment on column public.bo_tro_de_xuat.dong_kieu is 'Hoạt động bổ trợ đóng kiểu gì: xong (ca diễn ra, có kết quả) · huy (người huỷ, có lý do) · luat_cu (hết hiệu lực theo luật tuần trước 03/12). NULL = đang mở.';

alter table public.bo_tro_yeu add column if not exists de_xuat_id uuid;
alter table public.bo_tro_yeu add constraint bo_tro_yeu_de_xuat_fk foreign key (de_xuat_id) references public.bo_tro_de_xuat(id);
create index if not exists bo_tro_yeu_de_xuat_idx on public.bo_tro_yeu (de_xuat_id) where de_xuat_id is not null;
create index if not exists bo_tro_de_xuat_hs_idx on public.bo_tro_de_xuat (hoc_sinh_id, mon, tao_at desc);

-- ── KẾT LUẬN review hằng ngày ──
create table if not exists public.bo_tro_ket_luan (
  id          uuid primary key default gen_random_uuid(),
  hoc_sinh_id uuid not null references public.hoc_sinh(id),
  mon         text not null,
  khoi        text not null,
  kieu        text not null check (kieu in ('khong_can', 'chot', 'giu', 'sua', 'huy')),
  de_xuat_id  uuid references public.bo_tro_de_xuat(id),   -- NULL = KHÔNG ÁP DỤNG (kết luận "không cần bổ trợ" không gắn hoạt động nào)
  ghi_chu     text not null default '',
  nguoi       uuid not null references public.nhan_su(id),
  tao_at      timestamptz not null default now(),
  constraint bo_tro_ket_luan_dx_ck check ((kieu = 'khong_can') = (de_xuat_id is null))
);
comment on table public.bo_tro_ket_luan is 'Kết luận review hằng ngày của trưởng khối cho em × môn (spec-bo-tro §0b.1). Chỉ thêm, giữ vĩnh viễn. Ghi qua fn_bt_chot / fn_bt_ket_luan / fn_bt_huy.';
create index if not exists bo_tro_ket_luan_hs_idx    on public.bo_tro_ket_luan (hoc_sinh_id, mon, tao_at desc);
create index if not exists bo_tro_ket_luan_khoi_idx  on public.bo_tro_ket_luan (mon, khoi, tao_at desc);
create index if not exists bo_tro_ket_luan_dx_idx    on public.bo_tro_ket_luan (de_xuat_id) where de_xuat_id is not null;
create index if not exists bo_tro_ket_luan_nguoi_idx on public.bo_tro_ket_luan (nguoi);
alter table public.bo_tro_ket_luan enable row level security;
create policy bo_tro_ket_luan_doc on public.bo_tro_ket_luan for select to authenticated using ((select public.la_thanh_vien()));
grant select on public.bo_tro_ket_luan to authenticated;

-- ── GHI CHÚ HỒ SƠ ──
create table if not exists public.ho_so_ghi_chu (
  id          uuid primary key default gen_random_uuid(),
  hoc_sinh_id uuid not null references public.hoc_sinh(id),
  mon         text not null,
  nguon       text not null check (nguon in ('phu_huynh', 'gv_ta', 'khac')),
  noi_dung    text not null check (btrim(noi_dung) <> ''),
  nguoi       uuid not null references public.nhan_su(id),
  tao_at      timestamptz not null default now()
);
comment on table public.ho_so_ghi_chu is 'Ghi chú hồ sơ học tập theo em × môn (spec-bo-tro §0b.6). Chỉ thêm, giữ vĩnh viễn. Ghi qua fn_ho_so_ghi_chu_them.';
create index if not exists ho_so_ghi_chu_hs_idx    on public.ho_so_ghi_chu (hoc_sinh_id, mon, tao_at desc);
create index if not exists ho_so_ghi_chu_nguoi_idx on public.ho_so_ghi_chu (nguoi);
alter table public.ho_so_ghi_chu enable row level security;
create policy ho_so_ghi_chu_doc on public.ho_so_ghi_chu for select to authenticated using ((select public.la_thanh_vien()));
grant select on public.ho_so_ghi_chu to authenticated;
