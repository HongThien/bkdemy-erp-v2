-- ============================================================================
-- 202612161538 — dai_cau_hoi_rut_khoi_kho
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   16/12 Thùy chốt bài nhiều ý kho Đại theo KHUÔN HÌNH (mig 202612161521): câu cả bài cũ đã tách ý phải RÚT khỏi kho (giữ cho tài liệu /
--   điểm cũ, không cho chọn mới) — Hình làm bằng cột `rut_khoi_kho` đi vào cột suy `kho_chuan`. Kho Đại `kho_chuan` là cột GENERATED;
--   đổi biểu thức = viết lại cả bảng 153 MB (khoá bảng giữa giờ học). Thùy: "làm luôn đi" ⇒ cách KHÔNG viết lại bảng:
--     · thêm `rut_khoi_kho boolean not null default false` — PG17 chỉ ghi siêu dữ liệu (default hằng), không đụng dòng nào;
--     · `kho_chuan` DROP EXPRESSION — giữ nguyên giá trị đang lưu, thành cột thường (không viết lại bảng);
--     · trigger BEFORE (tên `zzz_…` để chạy SAU mọi trigger BEFORE khác, như vị trí của cột generated) tính đúng công thức cũ
--       `_kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method)` AND NOT rut_khoi_kho ⇒ mọi chỗ đọc `kho_chuan` không đổi.
--   Ghi trực tiếp vào `kho_chuan` bị trigger ghi đè (giữ đúng tính chất "cột suy, không ai tự ghi").
--   Rút một câu = `update dai_cau_hoi set rut_khoi_kho = true where ma_cau = …` (một dòng, giờ nào cũng được).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất dữ liệu: DROP EXPRESSION chỉ bỏ biểu thức sinh của cột `kho_chuan`, giá trị từng dòng giữ nguyên (kiểm khớp 100% chạy riêng sau khi áp).
--   Muốn quay lại cột generated: phải viết lại bảng (ngoài giờ).
-- ============================================================================

set local lock_timeout = '3s';

alter table public.dai_cau_hoi add column rut_khoi_kho boolean not null default false;
comment on column public.dai_cau_hoi.rut_khoi_kho is 'Câu cả bài đã tách thành bài nhiều ý (kho_bai_y) ⇒ rút khỏi kho: giữ cho tài liệu / điểm cũ, không cho chọn mới. Đi vào kho_chuan (trigger zzz_dai_kho_chuan).';

alter table public.dai_cau_hoi alter column kho_chuan drop expression;

create or replace function public._trg_dai_kho_chuan() returns trigger
language plpgsql set search_path to 'public' as $$
begin
  new.kho_chuan := (not new.rut_khoi_kho) and public._kho_cau_chuan(new.da_duyet, new.kiem_may, new.created_at, new.giai_method);
  return new;
end $$;
revoke execute on function public._trg_dai_kho_chuan() from public, anon;

create trigger zzz_dai_kho_chuan before insert or update on public.dai_cau_hoi
  for each row execute function public._trg_dai_kho_chuan();

-- Kiểm khớp công thức cho mọi dòng chạy NGOÀI migration (quét cả bảng trong giao dịch này = giữ khoá độc quyền lâu hơn).
