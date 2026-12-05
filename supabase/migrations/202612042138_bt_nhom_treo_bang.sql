-- ============================================================================
-- 202612042138 — bt_nhom_treo_bang  (spec-luyen-de.md §6, §11 đợt 2 việc 1–2)
-- ----------------------------------------------------------------------------
-- VÌ SAO: lớp ở giai đoạn luyện đề có hình thức bổ trợ mới — BÀI TẬP BỔ TRỢ TỰ LÀM. Đơn vị treo = (em × môn × NHÓM):
--   giao nhiều lần ⇒ cộng dồn; nhóm đang treo được giao lại ⇒ "nhắc lại · lần n" (không thẻ thứ hai);
--   nhóm CHỈ rời khi em NỘP bài test của nhóm (trigger, mig sau) hoặc trưởng khối huỷ tay (bắt buộc lý do).
--
-- CHỐT THIẾT KẾ (lệch hướng §11 đợt 2 việc 1 — spec cho phép chốt lúc viết migration):
--   KHÔNG nhét hình thức tự làm vào `bo_tro_de_xuat`. 37 hàm + view `bt_hoat_dong_v` đọc bảng đó với giả định
--   "một hoạt động mở / em × môn, có mức L, đi đường xếp ca của Lộc" — dòng tự làm lọt vào là sai âm thầm ở
--   hàng Cần xếp, hs_level, báo cáo tuần, mục tiêu tuần. Hai hình thức là hai sổ riêng; cái CHUNG là
--   kết luận ở Hồ sơ (`bo_tro_ket_luan`, cột hinh_thuc — mig 202612042139).
--
--   bt_nhom_treo       — một dòng = một nhóm treo (mã gốc `id`, cấp lúc giao lần đầu, không cấp lại).
--                         Trạng thái hiện tại = dong_at / dong_kieu ngay trên dòng; vết = cặp cột dong_* + bảng giao.
--   bt_nhom_treo_giao  — APPEND: mỗi lần chốt nêu nhóm này một dòng (lần 1 = giao, lần ≥2 = nhắc lại),
--                         trỏ dòng kết luận ở Hồ sơ ⇒ "lần chốt gốc" = lần 1.
--   bt_nhom_treo_bai   — nối bài em làm (bai_test loại bo_tro = lô luyện · bo_tro_test = test) ↔ nhóm treo.
--                         Bảng nối riêng thay vì thêm cột vào `bai_test` (19,6 nghìn dòng, app đọc thẳng — K26a):
--                         không DDL trên bảng nóng, trigger đóng nhóm tra theo khoá chính.
--
-- Chỉ ghi qua hàm security definer (mig 202612042140); app không có quyền ghi. Nhân sự đọc (RLS).
-- MẤT GÌ: không xoá / thu hẹp gì — chỉ tạo bảng mới.
-- ============================================================================

create table if not exists public.bt_nhom_treo (
  id            uuid primary key default gen_random_uuid(),
  hoc_sinh_id   uuid not null references public.hoc_sinh(id),
  mon           text not null,
  khoi          text not null,
  lop_id        uuid not null references public.lop(id),
  ma_nhom       text not null,
  nhom          jsonb not null,                       -- chụp lúc giao: {ma, ten, cha, p, n, muc}
  dang          text[] not null default '{}',         -- dạng của nhóm hệ gợi ý lúc giao (nhóm quyết, dạng thực thi)
  giao_at       timestamptz not null default now(),
  giao_boi      uuid references public.nhan_su(id),
  dong_at       timestamptz,
  dong_kieu     text,
  dong_boi      uuid references public.nhan_su(id),
  dong_ly_do    text,
  dong_bai_test_id uuid references public.bai_test(id),
  constraint bt_nhom_treo_dong_kieu_ck check (dong_kieu is null or dong_kieu in ('test', 'huy')),
  constraint bt_nhom_treo_dong_ck check ((dong_at is null) = (dong_kieu is null)),
  constraint bt_nhom_treo_huy_ck check (dong_kieu is distinct from 'huy' or nullif(btrim(coalesce(dong_ly_do, '')), '') is not null),
  constraint bt_nhom_treo_test_ck check (dong_kieu is distinct from 'test' or dong_bai_test_id is not null),
  constraint bt_nhom_treo_nhom_ck check (jsonb_typeof(nhom) = 'object')
);
comment on table public.bt_nhom_treo is
  'Bài tập bổ trợ TỰ LÀM (lớp giai đoạn luyện đề) — một dòng = một nhóm đang/đã treo của em × môn. Rời chỉ khi nộp test (dong_kieu=test, trigger) hoặc huỷ tay có lý do. spec-luyen-de.md §6.';
create unique index if not exists bt_nhom_treo_mo_uq on public.bt_nhom_treo (hoc_sinh_id, mon, ma_nhom) where dong_at is null;
create index if not exists bt_nhom_treo_lop_mo_idx on public.bt_nhom_treo (lop_id) where dong_at is null;
create index if not exists bt_nhom_treo_hs_idx on public.bt_nhom_treo (hoc_sinh_id, mon);
create index if not exists bt_nhom_treo_giao_boi_idx on public.bt_nhom_treo (giao_boi);
create index if not exists bt_nhom_treo_dong_boi_idx on public.bt_nhom_treo (dong_boi);
create index if not exists bt_nhom_treo_dong_bt_idx on public.bt_nhom_treo (dong_bai_test_id);
create index if not exists bt_nhom_treo_mon_dong_idx on public.bt_nhom_treo (mon, dong_at);

create table if not exists public.bt_nhom_treo_giao (
  id            uuid primary key default gen_random_uuid(),
  nhom_treo_id  uuid not null references public.bt_nhom_treo(id),
  ket_luan_id   uuid not null references public.bo_tro_ket_luan(id),
  lan           smallint not null check (lan >= 1),
  tao_at        timestamptz not null default now(),
  nguoi         uuid references public.nhan_su(id),
  constraint bt_nhom_treo_giao_lan_uq unique (nhom_treo_id, lan)
);
comment on table public.bt_nhom_treo_giao is 'Mỗi lần chốt nêu nhóm treo một dòng (lần 1 = giao, ≥2 = nhắc lại). Append-only.';
create index if not exists bt_nhom_treo_giao_kl_idx on public.bt_nhom_treo_giao (ket_luan_id);
create index if not exists bt_nhom_treo_giao_nguoi_idx on public.bt_nhom_treo_giao (nguoi);

create table if not exists public.bt_nhom_treo_bai (
  bai_test_id   uuid primary key references public.bai_test(id),
  nhom_treo_id  uuid not null references public.bt_nhom_treo(id),
  loai          text not null check (loai in ('luyen', 'test')),
  ma_dang       text,                                 -- lô luyện: dạng của lô · test: NULL (không áp dụng — test trộn mọi dạng)
  tao_at        timestamptz not null default now(),
  constraint bt_nhom_treo_bai_dang_ck check ((loai = 'luyen') = (ma_dang is not null))
);
comment on table public.bt_nhom_treo_bai is 'Bài em làm cho một nhóm treo: lô luyện (bai_test loai bo_tro, theo dạng) · test (bo_tro_test). Không gắn buổi.';
create index if not exists bt_nhom_treo_bai_nhom_idx on public.bt_nhom_treo_bai (nhom_treo_id, loai);

-- ── Quyền: nhân sự đọc; ghi chỉ qua hàm security definer ─────────────────────
alter table public.bt_nhom_treo enable row level security;
alter table public.bt_nhom_treo_giao enable row level security;
alter table public.bt_nhom_treo_bai enable row level security;
drop policy if exists bt_nhom_treo_staff_read on public.bt_nhom_treo;
create policy bt_nhom_treo_staff_read on public.bt_nhom_treo for select to authenticated using ((select public.la_thanh_vien()));
drop policy if exists bt_nhom_treo_giao_staff_read on public.bt_nhom_treo_giao;
create policy bt_nhom_treo_giao_staff_read on public.bt_nhom_treo_giao for select to authenticated using ((select public.la_thanh_vien()));
drop policy if exists bt_nhom_treo_bai_staff_read on public.bt_nhom_treo_bai;
create policy bt_nhom_treo_bai_staff_read on public.bt_nhom_treo_bai for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.bt_nhom_treo, public.bt_nhom_treo_giao, public.bt_nhom_treo_bai from anon;
revoke insert, update, delete on public.bt_nhom_treo, public.bt_nhom_treo_giao, public.bt_nhom_treo_bai from authenticated;
