-- ============================================================================
-- Ôn thi trên app HS: MỞ ĐỀ CƯƠNG CHO HS tách khỏi DUYỆT VÀO KHO (Thùy 09/12 "Đề cương cuối kì 1 thôi").
--
-- Trước: HS chỉ thấy đề cương đã bấm "Duyệt đề" (fn_de_thi_duyet) VÀ thuộc kì đang mở (_hs_on_thi_ky_mo = gk1).
--   Duyệt đề = đưa MỌI câu của đề vào kho chính thức, ghi tên người duyệt — theo luật 08/12 chỉ trưởng khối bấm tay
--   (spec-giai-bai.md §C6, spec-kho-cau-hoi.md §18). Muốn HS xem đề cương mà không đụng kho thì phải có dấu riêng.
-- Sau: tai_lieu.hs_mo_at — "đề cương này đã mở cho HS xem + luyện". KHÔNG duyệt câu, KHÔNG đổi kho, câu vẫn chờ duyệt.
--   HS thấy đề khi: (đã duyệt + đúng kì đang mở) — như cũ, HOẶC (là đề cương + hs_mo_at có giá trị) — mới.
--   NULL = chưa mở cho HS (không phải "chưa đo"); đề thi các trường (thi thử, xếp hạng) KHÔNG dùng dấu này.
-- Luyện tập: bỏ qua câu thiếu khoá đáp án (trắc nghiệm không A–D / < 2 phương án, Đúng–Sai thiếu đáp án mệnh đề,
--   trả lời ngắn không đáp án) — máy chấm sai nếu đưa vào. "Xem đề" vẫn hiện đủ câu + lời giải.
-- Dữ liệu: mở 15 đề cương cuối kì I năm học 2026–2027 (Toán K6–K11, 2.323 câu) — danh sách cuối file.
-- ============================================================================

alter table public.tai_lieu add column if not exists hs_mo_at timestamptz;
comment on column public.tai_lieu.hs_mo_at is
  'Đề cương đã mở cho HS xem + luyện trên app (ô Ôn thi) mà không cần Duyệt đề vào kho. NULL = chưa mở. Chỉ áp cho de_thi kieu de_cuong.';

-- Một chỗ duy nhất quyết "HS có thấy đề này không" (ds · xem · luyện dùng chung).
create or replace function public._hs_on_thi_hien(p_duyet_at timestamptz, p_hs_mo_at timestamptz, p_cau_hinh jsonb, p_ten text)
returns boolean
language sql
immutable
set search_path to 'public'
as $$
  select (p_duyet_at is not null and public._de_thi_ky(p_cau_hinh, p_ten) = any (public._hs_on_thi_ky_mo()))
      or (p_hs_mo_at is not null and coalesce(p_cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong')
$$;

create or replace function public.fn_hs_on_thi_ds(p_mon text)
 returns jsonb
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  with k as (select public._hs_on_thi_khoi(p_mon) khoi)
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', t.id, 'ten', t.ten,
      'tab', case when coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong' then 'de_cuong' else 'de_thi' end,
      'ky', public._de_thi_ky(t.cau_hinh, t.ten),
      'nguon', nullif(t.cau_hinh -> 'deThi' ->> 'nguon', ''),
      'nam', nullif(t.cau_hinh -> 'deThi' ->> 'nam', '')::int,
      'so_cau', (select count(*) from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = t.id and p.loai_phan = 'custom'),
      'thoi_gian_phut', coalesce(nullif(t.cau_hinh -> 'deThi' ->> 'thoiGianPhut', '')::int, 90),
      'bai_thi_id', bt.id,
      'da_nop', coalesce(bl.trang_thai = 'da_nop', false)
    ) order by t.updated_at desc), '[]'::jsonb)
  from tai_lieu t
  cross join k
  left join bai_test bt on bt.nguon_tai_lieu_id = t.id and bt.hoc_sinh_id = public.my_hoc_sinh_id() and bt.loai = 'thi_thu'
  left join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = public.my_hoc_sinh_id()
  where k.khoi is not null and t.loai = 'de_thi' and t.mon = p_mon and t.khoi = k.khoi
    and public._hs_on_thi_hien(t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten)
$function$;

create or replace function public.fn_hs_on_thi_xem(p_de uuid)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare
  tl record; v_phans jsonb := '[]'::jsonb; r record; v jsonb; kho text; n int := 0; cau jsonb;
  v_cur uuid; v_cs jsonb := '[]'::jsonb; v_tt text;
begin
  select t.id, t.ten, t.mon, t.khoi, t.cau_hinh, t.nhanh into tl from tai_lieu t
   where t.id = p_de and t.loai = 'de_thi'
     and public._hs_on_thi_hien(t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten);
  if tl.id is null or public._hs_on_thi_khoi(tl.mon) is distinct from tl.khoi then return null; end if;
  for r in
    select p.id pid, p.tieu_de ptd, c.ma_cau cma
      from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id
     where p.tai_lieu_id = p_de and p.loai_phan = 'custom' order by p.thu_tu, c.thu_tu
  loop
    if v_cur is distinct from r.pid then
      if v_cur is not null then v_phans := v_phans || jsonb_build_object('tieu_de', v_tt, 'cau', v_cs); end if;
      v_cur := r.pid; v_tt := r.ptd; v_cs := '[]'::jsonb;
    end if;
    kho := public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, r.cma);
    v := null;
    if to_regclass('public.' || kho || '_cau_hoi') is not null then
      execute format('select to_jsonb(q) from %I q where q.ma_cau = $1 and q.xoa_at is null', kho || '_cau_hoi') into v using r.cma;
    end if;
    if v is null then continue; end if;
    n := n + 1;
    cau := jsonb_build_object('stt', n, 'ma_cau', r.cma, 'loai_cau', v -> 'loai_cau', 'noi_dung', v -> 'noi_dung',
      'lua_chon', v -> 'lua_chon', 'menh_de', v -> 'menh_de', 'dap_an', v -> 'dap_an', 'loi_giai', v -> 'loi_giai',
      'anh_de', v -> 'anh_de', 'anh_dap_an', v -> 'anh_dap_an');
    v_cs := v_cs || cau;
  end loop;
  if v_cur is not null then v_phans := v_phans || jsonb_build_object('tieu_de', v_tt, 'cau', v_cs); end if;
  return jsonb_build_object('id', tl.id, 'ten', tl.ten, 'phans', v_phans);
end $function$;

create or replace function public.fn_hs_on_thi_luyen_sinh(p_de uuid)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  tl record; v_lop uuid; v_bt uuid; r record; n int := 0; v_tl int := 0;
begin
  if v_hs is null then raise exception 'Không xác định được học sinh.'; end if;
  select t.id, t.mon, t.khoi into tl from tai_lieu t
   where t.id = p_de and t.loai = 'de_thi'
     and coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong'
     and public._hs_on_thi_hien(t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten);
  if tl.id is null then raise exception 'Đề cương này chưa mở cho em.'; end if;
  if public._hs_on_thi_khoi(tl.mon) is distinct from tl.khoi then raise exception 'Đề cương này không thuộc khối của em.'; end if;
  v_lop := public._hs_lop_tu_luyen(v_hs, tl.mon);
  if v_lop is null then raise exception 'Học sinh chưa ghi danh lớp môn %.', tl.mon; end if;
  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai)
  values (p_de, v_lop, v_hs, (now() at time zone 'Asia/Ho_Chi_Minh')::date, 'on_thi_luyen', tl.mon, 0, 'mo')
  returning id into v_bt;
  for r in select * from public.fn_de_thi_cau(p_de) where not xoa order by stt loop
    -- Chỉ câu máy chấm được VÀ có đủ khoá đáp án (cùng điều kiện chặn của fn_de_thi_thieu); còn lại chỉ đếm để báo.
    if (r.loai_cau = 'trac_nghiem'
          and upper(trim(coalesce(r.dap_an, ''))) in ('A', 'B', 'C', 'D')
          and coalesce(jsonb_array_length(case when jsonb_typeof(r.lua_chon) = 'array' then r.lua_chon end), 0) >= 2)
       or (r.loai_cau = 'tra_loi_ngan' and trim(coalesce(r.dap_an, '')) <> '')
       or (r.loai_cau = 'dung_sai'
          and coalesce(jsonb_array_length(case when jsonb_typeof(r.menh_de) = 'array' then r.menh_de end), 0) >= 2
          and not exists (select 1 from jsonb_array_elements(r.menh_de) m
                           where upper(left(trim(coalesce(m ->> 'dap_an', '')), 1)) not in ('D', 'S'))) then
      n := n + 1;
      perform public._kho_snapshot_cau(v_bt, r.kho || '_cau_hoi', public._kho_lt_dang_tbl(r.kho), r.ma_cau, n, null);
      update bai_test_cau set phan = r.phan_tieu_de where bai_test_id = v_bt and thu_tu = n and bien_the = 1;
    else
      v_tl := v_tl + 1;   -- tự luận / thiếu khoá đáp án: không đưa vào lượt luyện (chỉ đếm để báo)
    end if;
  end loop;
  if n = 0 then raise exception 'Đề cương này chưa có câu nào luyện được trên app.'; end if;
  update bai_test set so_cau = n where id = v_bt;
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', n, 'so_bo_qua', v_tl);
end $function$;

-- Mở 15 đề cương cuối kì I năm học 2026–2027 (Thùy 09/12). Chỉ đặt dấu, không đụng duyet_at / câu / kho.
update public.tai_lieu t set hs_mo_at = now()
  from (values
    ('e7f1ae73-a3e0-4796-bbd5-bcc4a6fe0f5e'::uuid), -- K6 THCS Tây Mỗ
    ('5a01a6c4-29b6-4551-9a7b-4fb3ed15e598'::uuid), -- K6 Ngôi Sao Hoàng Mai
    ('57fafc9d-6e0d-48b9-83ae-a88e8d5d6e05'::uuid), -- K6 Trường Tiểu học, THCS & THPT …
    ('ce2cf77f-62ca-4422-83a5-91e375a108f0'::uuid), -- K7 Archimedes
    ('f24a6370-2b63-45e3-a39f-7decf7fecaa8'::uuid), -- K7 THCS Nguyễn Trường Tộ
    ('02abc2cc-6c12-46f2-99f6-51ac5a40e8ee'::uuid), -- K8 THCS Nguyễn Trường Tộ
    ('b7a9c225-bbea-4a08-a898-eed3033d2223'::uuid), -- K8 THCS Tây Mỗ
    ('0ce63d40-3dc0-4abb-9989-04273486bf4a'::uuid), -- K8 THCS Trưng Vương
    ('048aaadd-0779-4e7b-a55e-58b9f467e242'::uuid), -- K8 THCS và THPT M.V. Lômônôxốp
    ('7200489e-5005-486c-9e9e-2d47a0164f8f'::uuid), -- K9 Archimedes
    ('fde3f265-773c-4d5f-b411-397a25972b84'::uuid), -- K9 THCS Tây Mỗ
    ('5b98c065-3a2d-4016-a059-0eda8bbe5488'::uuid), -- K9 THCS Từ Liêm 2
    ('b1113e0a-f72e-45c9-b67c-4662be0508c3'::uuid), -- K10 THPT Yên Hòa (ôn tập học kì I)
    ('87bd44c3-2b7c-4bb0-981a-836dcc6231ae'::uuid), -- K11 THPT Vân Nội (ôn tập học kì I)
    ('e545229e-8a8b-4bb1-ba22-ccb289babe21'::uuid)  -- K11 THPT Yên Hòa (ôn tập học kì I)
  ) v(id)
 where t.id = v.id and t.loai = 'de_thi' and coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong' and t.hs_mo_at is null;
