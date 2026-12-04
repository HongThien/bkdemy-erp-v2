-- ============================================================================
-- 202612041951 — luyen_de_bai_lam_nhap_thay_cot  (spec-luyen-de.md §3, §11 đợt 1 việc 6)
-- ----------------------------------------------------------------------------
-- VÌ SAO: buổi luyện đề em trả lời trên điện thoại. Em không có máy hôm đó ⇒ trợ giảng nhập thay theo bài giấy của em,
--   và "bài ghi rõ người nhập thay" (spec §3). Vết nằm NGAY trên bài làm: ai nhập · lúc nào.
--   NULL = KHÔNG ÁP DỤNG (em tự làm) — không phải "chưa biết" (§1.5). Hai cột đi cùng nhau (CHECK).
--
-- File này CHỈ có DDL trên bảng app đang đọc/ghi (`bai_lam`) — tách riêng, giao dịch ngắn, lock_timeout (K26a).
--   Thêm cột nullable không default = chỉ đổi catalog. CHECK thêm NOT VALID rồi VALIDATE.
--
-- MẤT GÌ: không xoá / thu hẹp gì.
-- ============================================================================
set local lock_timeout = '2s';

alter table public.bai_lam add column if not exists nhap_thay_boi uuid;
alter table public.bai_lam add column if not exists nhap_thay_at timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'bai_lam_nhap_thay_chk') then
    alter table public.bai_lam add constraint bai_lam_nhap_thay_chk check ((nhap_thay_boi is null) = (nhap_thay_at is null)) not valid;
  end if;
end $$;
alter table public.bai_lam validate constraint bai_lam_nhap_thay_chk;
comment on column public.bai_lam.nhap_thay_boi is
  'Tài khoản nhân sự đã NHẬP THAY bài này theo bài giấy của em (fn_luyen_de_nhap_thay, spec-luyen-de.md §3). NULL = em tự làm.';
comment on column public.bai_lam.nhap_thay_at is 'Lúc nhập thay. NULL = em tự làm.';
