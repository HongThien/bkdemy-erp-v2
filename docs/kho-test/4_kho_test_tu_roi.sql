-- ============================================================================
-- BẢN NHÁP đợt 4 Kho Test — CHƯA ÁP. Để ở docs/ (không ở supabase/migrations/): checkout dùng chung, phiên khác chạy
-- `npm run migrate` sẽ áp nhầm. Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_tu_roi.sql, chạy thử trong
-- giao dịch (lưu thử ET · gán thử MT · đo lệnh GHI trước–sau) rồi ROLLBACK, áp bằng `node scripts/migrate.mjs --only <file>`.
-- Migration này KHÔNG đánh dấu bài test cũ — lượt đó là file riêng `4b_danh_dau_bai_test_cu.sql`, xin phép riêng.
-- ----------------------------------------------------------------------------
-- kho_test_tu_roi  (đợt 4 của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12: "câu nào đã từng ở trong bài test thì rơi luôn vào kho test — giáo viên chọn 1 câu ở kho bài tập làm test thì câu đấy
--   biến thành câu test luôn". Chốt phương án B: chỉ ĐÚNG câu đã nằm trong đề (cả ba mã đề), bản sao chưa thi ở lại kho bài tập;
--   Hình–Học bài nhiều ý ⇒ cả bài. Lúc rơi: ET khi Lưu · MT khi gán buổi cho lớp · đề test đầu vào khi tạo — MT MẪU (loai 'mt') tự lưu
--   liên tục lúc soạn nên KHÔNG tính. Câu bị thay ra sau khi đã lưu vẫn ở lại (không có trigger xoá dấu).
--   Ghi bằng TRIGGER ở DB (CLAUDE.md §4: vết bắt buộc do DB tự ghi, app không phải nhớ) — mọi đường ghi đề (ET · MT · đề test · script)
--   đều đi qua tai_lieu_cau / tai_lieu.cau_hinh. Trigger cấp CÂU LỆNH (bảng chuyển tiếp) — một lượt lưu ET chạy hàm một lần, không theo dòng.
--   Hàm trigger chạy quyền chủ: kho_test_cau không có policy ghi (đợt 1) — chạy quyền người lưu ET thì bị RLS chặn và lượt lưu ET hỏng.
--   Kho: Đại · Hình giải tích · Hình–Học. Hình–Luyện (hàng Hình của MT là khoá HINH:<uuid>, bài Hình–Luyện của ET nằm ở bảng hinh_gt_*)
--   chưa rơi — để sau. Mã không thuộc kho nào trong ba kho trên (KHTN, LOP…, HHL…, HINH:…) bỏ qua.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì — thêm 2 hàm trigger + 3 trigger, chỉ CHÈN dấu vào kho_test_cau (on conflict do nothing: dấu đã có giữ nguyên,
--   tai_lieu_id giữ bài test ĐẦU TIÊN làm câu rơi vào).
-- ============================================================================

-- ── 1. Lõi: đánh dấu 'bai_test' cho một loạt (mã câu, tài liệu) — một nguồn quy mã → đơn vị (spec §16.2) ──────────────────
create function public._kho_test_roi(p_cap jsonb) returns integer
language plpgsql security definer set search_path to 'public' as $$
-- p_cap = [{"ma": "<mã câu>", "tl": "<uuid tài liệu>"}, …]
declare v_n integer;
begin
  with s as (
    select e->>'ma' as ma, (array_agg((e->>'tl')::uuid))[1] as tl
      from jsonb_array_elements(coalesce(p_cap, '[]'::jsonb)) e
     where coalesce(e->>'ma', '') <> '' and e->>'tl' is not null
     group by 1
  ),
  k as (
    select 'dai'::text as kho, q.ma_cau as dv, s.tl from s join dai_cau_hoi q on q.ma_cau = s.ma
    union all
    select 'hgt', q.ma_cau, s.tl from s join hgt_cau_hoi q on q.ma_cau = s.ma
    union all
    select 'hinh_hoc', coalesce(q.bai_y, q.ma_cau), s.tl from s join hinh_hoc_cau_hoi q on q.ma_cau = s.ma
  )
  insert into kho_test_cau (kho, ma, nguon, mon, tai_lieu_id)
  select distinct on (k.kho, k.dv) k.kho, k.dv, 'bai_test', public._kho_test_mon(k.kho), k.tl from k
  on conflict do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

-- ── 2. Câu đề 1: chèn / đổi câu trong tài liệu ET · MT gán buổi · đề test đầu vào ─────────────────────────────────────
create function public._trg_kho_test_roi_cau() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  perform public._kho_test_roi((
    select jsonb_agg(jsonb_build_object('ma', m.ma_cau, 'tl', d.id))
      from moi m join tai_lieu_phan p on p.id = m.phan_id join tai_lieu d on d.id = p.tai_lieu_id
     where d.loai in ('et', 'mt_buoi', 'de_test_dau_vao')));
  return null;
end $$;
create trigger trg_kho_test_roi_cau_ins after insert on public.tai_lieu_cau
  referencing new table as moi for each statement execute function public._trg_kho_test_roi_cau();
create trigger trg_kho_test_roi_cau_upd after update on public.tai_lieu_cau
  referencing new table as moi for each statement execute function public._trg_kho_test_roi_cau();

-- ── 3. Mã đề 2 / 3: nằm ở cau_hinh.etMaDe (jsonb, không có dòng tai_lieu_cau) ─────────────────────────────────────────
create function public._trg_kho_test_roi_ma_de() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if tg_op = 'UPDATE' and (old.cau_hinh -> 'etMaDe') is not distinct from (new.cau_hinh -> 'etMaDe') and old.loai = new.loai then return null; end if;
  perform public._kho_test_roi((
    select jsonb_agg(jsonb_build_object('ma', v.ma, 'tl', new.id))
      from jsonb_each(case when jsonb_typeof(new.cau_hinh -> 'etMaDe') = 'object' then new.cau_hinh -> 'etMaDe' else '{}'::jsonb end) e
      cross join lateral jsonb_array_elements_text(case when jsonb_typeof(e.value) = 'array' then e.value else '[]'::jsonb end) v(ma)
     where v.ma is not null));
  return null;
end $$;
create trigger trg_kho_test_roi_ma_de after insert or update of cau_hinh, loai on public.tai_lieu
  for each row when (new.loai in ('et', 'mt_buoi', 'de_test_dau_vao') and new.cau_hinh ? 'etMaDe')
  execute function public._trg_kho_test_roi_ma_de();

-- Hàm nội bộ / hàm trigger: không ai đăng nhập gọi thẳng được.
revoke execute on function public._kho_test_roi(jsonb), public._trg_kho_test_roi_cau(), public._trg_kho_test_roi_ma_de() from public, anon, authenticated;
