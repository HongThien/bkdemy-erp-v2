-- ============================================================================
-- BẢN NHÁP việc lẻ Kho Test — CHƯA ÁP. Để ở docs/ (không ở supabase/migrations/): checkout dùng chung, phiên khác chạy
-- `npm run migrate` sẽ áp nhầm. Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_viec_le.sql, chạy thử trong
-- giao dịch rồi ROLLBACK, áp bằng `node scripts/migrate.mjs --only <file>`.
-- ----------------------------------------------------------------------------
-- kho_test_viec_le  (sau 5 đợt của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 05/12 "Làm nốt việc lẻ":
--   (1) Bộ đếm fn_kho_test_dem tính cả câu đã vào KHO RÁC (05/12: Đại 85 · HGT 1 · Hình–Học 13 dấu trên câu rác) ⇒ chip 🎯 trên bản đồ có
--       thể lớn hơn số trong popup (popup chỉ hiện câu còn sống). Đếm lại chỉ trên câu / bài còn sống. Dấu trên câu rác GIỮ (không xoá):
--       khôi phục câu là câu về đúng Kho Test.
--   (2) Bài Hình–Luyện của MT tự rơi: hàng Hình của MT / đề test lưu ở cau_hinh.hinhByMa (khoá HINH:<uuid>); loại "bai" trỏ thẳng một bài
--       kho (hinh_bai.id) ⇒ đánh dấu bài đó như câu tự rơi. Loại "ghep" (ghép từ nốt cây mô hình) KHÔNG phải bài kho ⇒ không tính.
--       Bài test cũ: 3 bài (HLB00259 · HLB00458 · HLB00871) từ 15 bài test ⇒ đánh dấu một lần trong file này.
--   KHÔNG làm được ở đây: bài Hình–Luyện của ET — lưu ở hinh_gt_bai / hinh_gt_buoi do role postgres sở hữu (tạo tay ở SQL Editor) ⇒ role
--   migrate không đặt trigger được lên bảng đó (cũng không đọc được dữ liệu — điểm mù trong schema.md). Cần chạy ở SQL Editor, việc riêng.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá gì. Thay thân 2 hàm (giữ chữ ký): fn_kho_test_dem (thêm điều kiện "còn sống") · _kho_test_roi (thêm nhánh Hình–Luyện).
--   Thêm 1 hàm trigger + 1 trigger trên tai_lieu. Chèn dấu 'bai_test' cho 3 bài Hình–Luyện (on conflict do nothing).
-- ============================================================================

-- ── 1. Đếm theo nút bản đồ — chỉ câu / bài CÒN SỐNG (thân đợt 1 + điều kiện xoa_at) ──────────────────────────────────
create or replace function public.fn_kho_test_dem(p_mon text, p_khoi text) returns table (kho text, nut text, so integer, so_chon integer)
language sql stable set search_path to 'public' as $$
  with x as (
    select t.kho, t.ma, t.nguon, k.dang_bai_id as nut
      from kho_test_cau t
      join kho_cau_dang k on k.kho = t.kho and k.ma_cau = t.ma and k.nguon = 'gan_cau'
      join dai_bdm_dang_bai d on d.id = k.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where t.mon = p_mon and t.kho in ('dai', 'hgt') and cd.khoi = p_khoi
       and (exists (select 1 from dai_cau_hoi q where t.kho = 'dai' and q.ma_cau = t.ma and q.xoa_at is null)
            or exists (select 1 from hgt_cau_hoi q where t.kho = 'hgt' and q.ma_cau = t.ma and q.xoa_at is null))
    union all
    select t.kho, t.ma, t.nguon, b.ma_bai
      from kho_test_cau t
      join hinh_hoc_bai b on b.ma_bai = coalesce((select y.dang_chinh from hinh_hoc_bai_y y where y.ma_bai_y = t.ma),
                                                 (select c.dang_chinh from hinh_hoc_cau_hoi c where c.ma_cau = t.ma))
     where t.mon = p_mon and t.kho = 'hinh_hoc' and b.khoi = p_khoi
       and exists (select 1 from hinh_hoc_cau_hoi q where (q.bai_y = t.ma or q.ma_cau = t.ma) and q.xoa_at is null)
    union all
    select t.kho, t.ma, t.nguon, hb.mo_hinh_id::text
      from kho_test_cau t join hinh_bai hb on hb.ma_bai = t.ma
     where t.mon = p_mon and t.kho = 'hinh_luyen' and hb.khoi = p_khoi and hb.mo_hinh_id is not null
  )
  select x.kho, x.nut, count(distinct x.ma)::integer, (count(*) filter (where x.nguon = 'chon'))::integer from x group by 1, 2
$$;

-- ── 2. Lõi tự rơi: thêm nhánh Hình–Luyện (mã bài kho HLB…) — thân đợt 4 + một nhánh ─────────────────────────────────
create or replace function public._kho_test_roi(p_cap jsonb) returns integer
language plpgsql security definer set search_path to 'public' as $$
-- p_cap = [{"ma": "<mã câu / mã bài Hình–Luyện>", "tl": "<uuid tài liệu>"}, …]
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
    union all
    select 'hinh_luyen', b.ma_bai, s.tl from s join hinh_bai b on b.ma_bai = s.ma
  )
  insert into kho_test_cau (kho, ma, nguon, mon, tai_lieu_id)
  select distinct on (k.kho, k.dv) k.kho, k.dv, 'bai_test', public._kho_test_mon(k.kho), k.tl from k
  on conflict do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

-- ── 3. Hàng Hình của MT / đề test: cau_hinh.hinhByMa loại "bai" ⇒ bài kho Hình–Luyện tự rơi ────────────────────────
create function public._trg_kho_test_roi_hinh() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if tg_op = 'UPDATE' and (old.cau_hinh -> 'hinhByMa') is not distinct from (new.cau_hinh -> 'hinhByMa') and old.loai = new.loai then return null; end if;
  perform public._kho_test_roi((
    select jsonb_agg(jsonb_build_object('ma', b.ma_bai, 'tl', new.id))
      from jsonb_each(case when jsonb_typeof(new.cau_hinh -> 'hinhByMa') = 'object' then new.cau_hinh -> 'hinhByMa' else '{}'::jsonb end) e
      join hinh_bai b on b.id::text = e.value ->> 'baiId'
     where e.value ->> 'kind' = 'bai'));
  return null;
end $$;
create trigger trg_kho_test_roi_hinh after insert or update of cau_hinh, loai on public.tai_lieu
  for each row when (new.loai in ('et', 'mt_buoi', 'de_test_dau_vao') and new.cau_hinh ? 'hinhByMa')
  execute function public._trg_kho_test_roi_hinh();

revoke execute on function public._trg_kho_test_roi_hinh() from public, anon, authenticated;

-- ── 4. Một lần: bài Hình–Luyện đã nằm trong bài test cũ (đếm 05/12: 3 bài từ 15 bài test) ───────────────────────────
select public._kho_test_roi((
  select jsonb_agg(jsonb_build_object('ma', b.ma_bai, 'tl', d.id) order by d.ngay nulls last, d.created_at)
    from tai_lieu d
   cross join lateral jsonb_each(case when jsonb_typeof(d.cau_hinh -> 'hinhByMa') = 'object' then d.cau_hinh -> 'hinhByMa' else '{}'::jsonb end) e
    join hinh_bai b on b.id::text = e.value ->> 'baiId'
   where d.loai in ('et', 'mt_buoi', 'de_test_dau_vao') and e.value ->> 'kind' = 'bai'));
