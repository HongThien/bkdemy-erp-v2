-- ============================================================================
-- 202612041929 — luyen_de_cot_giai_doan_lop  (spec-luyen-de.md §1, §2 — đợt 1)
-- ----------------------------------------------------------------------------
-- VÌ SAO: Thùy 04/12 — lớp 12 đã học xong chương trình, vào giai đoạn LUYỆN ĐỀ. "Ở giai đoạn luyện đề" là thuộc tính của
--   LỚP (lớp đã mang `mon`), không phải của khối: lớp khác / môn khác bật được y như vậy (CLAUDE.md §1.6, không so khối = 12).
--   Cần hai nhãn:
--   (a) `lop.giai_doan` — trạng thái hiện tại của lớp ('hoc' | 'luyen_de'), đọc nhanh; mỗi lần đổi TRIGGER tự đẻ dòng vết
--       `lop_giai_doan_log` (ai · lúc nào · cũ → mới) — app không tự nhớ ghi log (§4).
--   (b) `bai_test.luyen_de` — bài này thuộc đường luyện đề nào: 'tren_lop' (đề làm trên lớp, tính như test) · 'btvn'.
--       NULL = KHÔNG ÁP DỤNG (mọi bài khác) — không phải "chưa biết" (§1.5). App HS dùng nhãn này để xếp bài đề trên lớp
--       vào ô "Bài tập trên lớp" thay vì ô "Làm đề thi thử".
--
-- File này CHỈ có DDL trên bảng app đang đọc (`lop`, `bai_test`) — tách riêng, giao dịch ngắn, có lock_timeout (K26a).
--   Thêm cột có default hằng = chỉ đổi catalog, không viết lại bảng. CHECK thêm NOT VALID rồi VALIDATE (không giữ khoá chặn đọc).
--   Hàm dùng hai cột này ở migration kế (202612041930).
--
-- HẠN GIỮ `lop_giai_doan_log` (K17): giữ vĩnh viễn — mỗi lớp đổi giai đoạn vài lần một năm.
-- MẤT GÌ: không xoá / thu hẹp gì.
-- ============================================================================
set local lock_timeout = '2s';

alter table public.lop add column if not exists giai_doan text not null default 'hoc';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'lop_giai_doan_chk') then
    alter table public.lop add constraint lop_giai_doan_chk check (giai_doan in ('hoc', 'luyen_de')) not valid;
  end if;
end $$;
alter table public.lop validate constraint lop_giai_doan_chk;
comment on column public.lop.giai_doan is
  'Giai đoạn của lớp: hoc = đang học chương trình · luyen_de = đã học xong, luyện đề (spec-luyen-de.md §1). Đổi qua fn_lop_giai_doan_dat; vết ở lop_giai_doan_log.';

alter table public.bai_test add column if not exists luyen_de text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'bai_test_luyen_de_chk') then
    alter table public.bai_test add constraint bai_test_luyen_de_chk check (luyen_de is null or luyen_de in ('tren_lop', 'btvn')) not valid;
  end if;
end $$;
alter table public.bai_test validate constraint bai_test_luyen_de_chk;
comment on column public.bai_test.luyen_de is
  'Bài thuộc đường luyện đề nào (spec-luyen-de.md §2): tren_lop = đề làm trên lớp, tính như bài test · btvn = đề giao về nhà. NULL = không áp dụng.';
create index if not exists bai_test_luyen_de_idx on public.bai_test (lop_id, ngay) where luyen_de is not null;

-- Sổ vết đổi giai đoạn (chỉ trigger ghi; người đọc = nhân sự)
create table if not exists public.lop_giai_doan_log (
  id     bigint generated always as identity primary key,
  lop_id uuid not null references public.lop(id) on delete cascade,
  cu     text not null,
  moi    text not null,
  nguoi  uuid,                                  -- tài khoản đăng nhập lúc đổi; NULL = đổi bằng script quản trị (không JWT)
  luc    timestamptz not null default now()
);
create index if not exists lop_giai_doan_log_lop_idx on public.lop_giai_doan_log (lop_id, luc desc);
alter table public.lop_giai_doan_log enable row level security;
drop policy if exists lop_giai_doan_log_doc on public.lop_giai_doan_log;
create policy lop_giai_doan_log_doc on public.lop_giai_doan_log for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.lop_giai_doan_log from anon;
