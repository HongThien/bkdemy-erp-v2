-- Nối mig 202612161521 (bài nhiều ý kho Đại). Áp SAU khi đã chạy, NGOÀI migrate (không nằm trong giao dịch được):
--   create index concurrently if not exists dai_cau_hoi_bai_y_idx on public.dai_cau_hoi (bai_y, nhan_y) where bai_y is not null;
-- File này chỉ ghi sổ index (no-op nếu đã có) và VALIDATE hai ràng buộc thêm NOT VALID — VALIDATE giữ khoá SHARE UPDATE EXCLUSIVE
-- (không chặn đọc / ghi), quét 96 nghìn dòng một lần.
set local lock_timeout = '5s';
create index if not exists dai_cau_hoi_bai_y_idx on public.dai_cau_hoi (bai_y, nhan_y) where bai_y is not null;
alter table public.dai_cau_hoi validate constraint dai_cau_hoi_bai_y_fkey;
alter table public.dai_cau_hoi validate constraint dai_cau_hoi_y_du_bo;
