-- ============================================================================
-- 202612142058 — on_thi_de_sao_da_duyet_tu_luan_chi_xem
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 14/12: "đưa tất cả các đề thi standard đã duyệt trong kho lên app học sinh 4 - 11 luôn."
--   Đo 14/12: ô Ôn thi của app học sinh chỉ hiện đề (đã Duyệt đề + kỳ giữa kì I) hoặc đề cương bấm tay "Mở cho HS"; dấu ⭐ không nằm trong
--   điều kiện ⇒ 63 / 71 đề ⭐ đã duyệt khối 5–11 (đều cuối kì I) không lên. Thêm nhánh thứ ba: đề có ⭐ + đã Duyệt đề ⇒ hiện, KHÔNG buộc kỳ.
--   Hai nhánh cũ giữ nguyên (không đề nào đang hiện bị mất). Là luật sống: đề ⭐ duyệt sau tự lên, bỏ ⭐ / bỏ duyệt thì tự xuống.
--   Thùy 14/12 (câu tự luận): "Câu tự luận cứ để đấy thôi. Ko cần hiện chỗ làm bài. Coi như có đề cho học sinh luyện chỉ là ko có chỗ nhập
--   đáp án thôi. Cách xử lý câu tự luận nói chung là thế." ⇒ trong ô Ôn thi, câu tự luận chỉ HIỆN ĐỀ (+ lời giải để tự đối chiếu):
--     · Luyện tập: câu tự luận nằm trong lượt làm, đúng thứ tự đề, không ô nhập, không chấm (trước: bị bỏ khỏi lượt).
--       Tham số mới p_tu_luan (mặc định false = y như cũ): bản app đang chạy chưa biết vẽ câu tự luận không ô nhập, nó gọi một tham số nên
--       vẫn nhận lượt làm như trước; bản app mới gọi p_tu_luan = true.
--     · Thi thử: điểm chỉ tính trên câu máy chấm (trắc nghiệm · đúng–sai · trả lời ngắn), không còn chờ ai chấm tự luận.
--       Đo 14/12: 30 / 30 bài thi thử có tự luận đã nộp đang kẹt "đang chấm" (không có màn nhân sự chấm, bảng thi_thu_anh 0 dòng) ⇒ sau
--       migration các bài đó có điểm phần máy chấm.
--   Thi thử còn từ chối đề có câu ĐÃ XOÁ vào kho rác (fn_de_thi_thieu đếm cau_da_xoa là lỗi chặn — đúng cho việc duyệt đề, nhưng lượt thi
--   vốn bỏ qua câu đã xoá): 5 đề thi khối 4 đã duyệt có 50 dòng như vậy ⇒ em thấy đề mà không vào thi được. Chỉ còn chặn khi câu CÒN SỐNG
--   thiếu đáp án / phương án.
--   Lớp 8T: _hs_on_thi_khoi chưa quy về khối 8 (4T, 5T đã quy từ mig 202611031700) ⇒ 6 em không thấy đề nào.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá / sửa dữ liệu nào. MỘT hàm bị DROP rồi TẠO LẠI CÙNG TÊN trong cùng giao dịch để thêm tham số có mặc định (để hai bản trùng tên
--   thì PostgREST không chọn được bản nào): fn_hs_on_thi_luyen_sinh(uuid) → fn_hs_on_thi_luyen_sinh(uuid, boolean default false).
--   Bản app đang chạy (gọi một tham số có tên p_de) vẫn gọi được, kết quả như cũ.
--   Các hàm khác: create or replace, cùng chữ ký. fn_hs_thi_thu_diem: khoá 'dang_cham' từ nay luôn false, 'so_cho_cham' luôn 0,
--   'toi_da' / 'diem' / 'diem_10' / 'phan' chỉ tính câu máy chấm; thêm khoá 'so_tu_luan'.
--   Ảnh tự luận (bảng thi_thu_anh, bucket thi-thu-anh): không đụng; app thôi hiện chỗ nộp ảnh.
-- ============================================================================

do $chot$ begin
  if (select md5(prosrc) from pg_proc where oid = 'public.fn_hs_on_thi_ds(text)'::regprocedure) <> '486b07921b84b409365fb894d181128f'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_hs_on_thi_xem(uuid)'::regprocedure) <> 'fe19905fab5c089f3aa55c48df653191'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_hs_on_thi_luyen_sinh(uuid)'::regprocedure) <> '122362f6d695b292451aa175126f8fcd'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_hs_thi_thu_bat_dau(uuid)'::regprocedure) <> 'c2dc3ce79705ae3c1440a4b89921ed13'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_hs_thi_thu_diem(uuid)'::regprocedure) <> '6dd2fd1115368572a2381a0bbce5c05e'
     or (select md5(prosrc) from pg_proc where oid = 'public._hs_on_thi_khoi(text)'::regprocedure) <> '40c269b3f7a1985c4446f633d13701ce' then
    raise exception 'Thân một hàm Ôn thi đã đổi so với lúc viết migration — đọc lại thân mới rồi sinh lại.';
  end if;
end $chot$;

-- ── 1. Khối của em: 8T cùng khối 8 (như 4T, 5T) ───────────────────────────────────────────────────────────────
create or replace function public._hs_on_thi_khoi(p_mon text)
 returns text
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select case when l.khoi in ('4T', '5T', '8T') then left(l.khoi, 1) else l.khoi end
    from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
   where hl.hoc_sinh_id = public.my_hoc_sinh_id() and hl.trang_thai = 'dang_hoc' and l.mon = p_mon
   order by hl.ngay_vao desc nulls last limit 1
$function$;

-- ── 2. MỘT chỗ quyết "em có thấy đề này không": hai nhánh cũ (_hs_on_thi_hien) + nhánh mới ⭐ đã Duyệt đề ──────────
create or replace function public._hs_on_thi_thay(p_id uuid, p_duyet_at timestamptz, p_hs_mo_at timestamptz, p_cau_hinh jsonb, p_ten text)
 returns boolean
 language sql
 stable
 set search_path to 'public'
as $function$
  select public._hs_on_thi_hien(p_duyet_at, p_hs_mo_at, p_cau_hinh, p_ten)
      or (p_duyet_at is not null
          and exists (select 1 from tai_lieu_tag g where g.tai_lieu_id = p_id and g.tag = 'standard'))
$function$;
comment on function public._hs_on_thi_thay(uuid, timestamptz, timestamptz, jsonb, text) is
  'Em có thấy đề này ở ô Ôn thi không: (đã duyệt + kỳ đang mở) · (đề cương mở tay hs_mo_at) · (⭐ Standard + đã Duyệt đề, mọi kỳ — Thùy 14/12). Hàm nội bộ: chỉ các hàm fn_hs_on_thi_* / fn_hs_thi_thu_bat_dau gọi.';
-- hàm nội bộ, client không gọi thẳng (K1) — các hàm gọi nó đều security definer, owner claude_build
revoke execute on function public._hs_on_thi_thay(uuid, timestamptz, timestamptz, jsonb, text) from public, anon, authenticated;

-- ── 3. Danh sách đề của em ────────────────────────────────────────────────────────────────────────────────────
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
    and (t.duyet_at is not null or t.hs_mo_at is not null)   -- mọi nhánh đều cần một trong hai dấu: lọc rẻ trước
    and public._hs_on_thi_thay(t.id, t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten)
$function$;

-- ── 4. Đọc một đề (Xem đề) ────────────────────────────────────────────────────────────────────────────────────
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
     and public._hs_on_thi_thay(t.id, t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten);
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

-- ── 5. Luyện tập đề cương: thêm p_tu_luan — true ⇒ câu tự luận nằm trong lượt làm (chỉ hiện đề, không chấm) ──────
drop function public.fn_hs_on_thi_luyen_sinh(uuid);
create function public.fn_hs_on_thi_luyen_sinh(p_de uuid, p_tu_luan boolean default false)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  tl record; v_lop uuid; v_bt uuid; r record; n int := 0; v_tl int := 0; v_xem int := 0;
begin
  if v_hs is null then raise exception 'Không xác định được học sinh.'; end if;
  select t.id, t.mon, t.khoi into tl from tai_lieu t
   where t.id = p_de and t.loai = 'de_thi'
     and coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong'
     and public._hs_on_thi_thay(t.id, t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten);
  if tl.id is null then raise exception 'Đề cương này chưa mở cho em.'; end if;
  if public._hs_on_thi_khoi(tl.mon) is distinct from tl.khoi then raise exception 'Đề cương này không thuộc khối của em.'; end if;
  v_lop := public._hs_lop_tu_luyen(v_hs, tl.mon);
  if v_lop is null then raise exception 'Học sinh chưa ghi danh lớp môn %.', tl.mon; end if;
  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai)
  values (p_de, v_lop, v_hs, (now() at time zone 'Asia/Ho_Chi_Minh')::date, 'on_thi_luyen', tl.mon, 0, 'mo')
  returning id into v_bt;
  for r in select * from public.fn_de_thi_cau(p_de) where not xoa order by stt loop
    -- Câu máy chấm được VÀ có đủ khoá đáp án (cùng điều kiện chặn của fn_de_thi_thieu).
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
    elsif r.loai_cau = 'tu_luan' and coalesce(p_tu_luan, false) then
      -- Tự luận (Thùy 14/12): nằm trong lượt, đúng thứ tự đề; app chỉ hiện đề + lời giải, không ô nhập, không chấm.
      -- (Câu tự luận đã có form trắc nghiệm được duyệt thì _kho_snapshot_cau chụp thành trắc nghiệm — khi đó là câu máy chấm.)
      n := n + 1;
      perform public._kho_snapshot_cau(v_bt, r.kho || '_cau_hoi', public._kho_lt_dang_tbl(r.kho), r.ma_cau, n, null);
      update bai_test_cau set phan = r.phan_tieu_de where bai_test_id = v_bt and thu_tu = n and bien_the = 1;
      if exists (select 1 from bai_test_cau where bai_test_id = v_bt and thu_tu = n and bien_the = 1 and loai_cau = 'tu_luan') then
        v_xem := v_xem + 1;
      end if;
    else
      v_tl := v_tl + 1;   -- thiếu khoá đáp án / loại máy chưa chấm / tự luận khi bản app cũ gọi: không đưa vào lượt (chỉ đếm để báo)
    end if;
  end loop;
  if n = 0 then raise exception 'Đề cương này chưa có câu nào luyện được trên app.'; end if;
  update bai_test set so_cau = n where id = v_bt;
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', n, 'so_bo_qua', v_tl, 'so_tu_luan', v_xem);
end $function$;
comment on function public.fn_hs_on_thi_luyen_sinh(uuid, boolean) is
  'Sinh một lượt Luyện tập đề cương (bai_test loai on_thi_luyen, không tính mastery). p_tu_luan = true ⇒ câu tự luận nằm trong lượt, app chỉ hiện đề (Thùy 14/12). Trả {bai_test_id, so_cau, so_bo_qua, so_tu_luan}.';
revoke execute on function public.fn_hs_on_thi_luyen_sinh(uuid, boolean) from public, anon;
grant execute on function public.fn_hs_on_thi_luyen_sinh(uuid, boolean) to authenticated;

-- ── 6. Thi thử: đề ⭐ đã duyệt mọi kỳ · câu đã xoá không còn chặn ─────────────────────────────────────────────────
create or replace function public.fn_hs_thi_thu_bat_dau(p_de uuid)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  tl record; v_lop uuid; v_bt uuid; r record; n int := 0; v_tl int := 0; v_bo int := 0; v_phut int;
begin
  if v_hs is null then raise exception 'Không xác định được học sinh.'; end if;
  select t.id, t.mon, t.khoi, t.cau_hinh into tl from tai_lieu t
   where t.id = p_de and t.loai = 'de_thi' and t.duyet_at is not null
     and coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') <> 'de_cuong'
     and public._hs_on_thi_thay(t.id, t.duyet_at, t.hs_mo_at, t.cau_hinh, t.ten);
  if tl.id is null then raise exception 'Đề thi này chưa mở cho em.'; end if;
  if public._hs_on_thi_khoi(tl.mon) is distinct from tl.khoi then raise exception 'Đề thi này không thuộc khối của em.'; end if;
  select b.id into v_bt from bai_test b where b.nguon_tai_lieu_id = p_de and b.hoc_sinh_id = v_hs and b.loai = 'thi_thu';
  if v_bt is not null then return jsonb_build_object('bai_test_id', v_bt, 'lai', true); end if;
  -- Chỉ chặn khi câu CÒN SỐNG thiếu đáp án / phương án; câu đã xoá vào kho rác thì lượt thi bỏ qua (vòng lặp dưới lọc not xoa).
  if exists (select 1 from jsonb_array_elements(public.fn_de_thi_thieu(p_de) -> 'cau') x
              where (x ->> 'chan')::boolean and not (x -> 'loi') ? 'cau_da_xoa') then
    raise exception 'Đề đang được thầy cô chỉnh sửa — em quay lại sau nhé.';
  end if;
  v_lop := public._hs_lop_tu_luyen(v_hs, tl.mon);
  if v_lop is null then raise exception 'Học sinh chưa ghi danh lớp môn %.', tl.mon; end if;
  v_phut := coalesce(nullif(tl.cau_hinh -> 'deThi' ->> 'thoiGianPhut', '')::int, 90);
  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, deadline, khoa_reveal, thoi_gian_phut, so_cau)
  values (p_de, v_lop, v_hs, (now() at time zone 'Asia/Ho_Chi_Minh')::date, 'thi_thu', tl.mon, null, false, v_phut, 0)
  returning id into v_bt;
  for r in select * from public.fn_de_thi_cau(p_de) where not xoa order by stt loop
    if r.loai_cau in ('trac_nghiem', 'dung_sai', 'tra_loi_ngan', 'tu_luan') then
      n := n + 1;
      if r.loai_cau = 'tu_luan' then v_tl := v_tl + 1; end if;
      perform public._kho_snapshot_cau(v_bt, r.kho || '_cau_hoi', public._kho_lt_dang_tbl(r.kho), r.ma_cau, n, null);
      update bai_test_cau set diem = r.diem, phan = r.phan_tieu_de, ly_thuyet = null
       where bai_test_id = v_bt and thu_tu = n and bien_the = 1;
      if r.loai_cau = 'tra_loi_ngan' then
        update bai_test_cau set loai_cau = 'tra_loi_ngan', lua_chon = null, lua_chon_rule = null,
               form_tn_id = null, form_tn_hgt_id = null, dap_an_key = to_jsonb(btrim(r.dap_an))
         where bai_test_id = v_bt and thu_tu = n and bien_the = 1 and loai_cau <> 'tra_loi_ngan';
      end if;
    else
      v_bo := v_bo + 1;   -- loại máy chưa hỗ trợ (vd kéo thả) — bỏ khỏi lượt thi
    end if;
  end loop;
  if n = 0 then raise exception 'Đề này chưa có câu nào thi được trên app.'; end if;
  update bai_test set so_cau = n where id = v_bt;
  update bai_test_cau set kieu_nhap = 'phieu_4o'
   where bai_test_id = v_bt and loai_cau = 'tra_loi_ngan' and public._de_thi_hop_le_4o(btrim(dap_an_key #>> '{}'));
  update bai_test_cau set ma_dang = null where bai_test_id = v_bt and public._kho_la_dang_cho(ma_dang);
  return jsonb_build_object('bai_test_id', v_bt, 'lai', false, 'so_cau', n, 'so_tu_luan', v_tl, 'so_bo_qua', v_bo);
exception when unique_violation then
  select b.id into v_bt from bai_test b where b.nguon_tai_lieu_id = p_de and b.hoc_sinh_id = v_hs and b.loai = 'thi_thu';
  -- KHÔNG trả null: trước 24/10 trùng khoá của em KHÁC cùng lớp/ngày ⇒ v_bt null ⇒ app rơi về màn chính không báo lỗi.
  if v_bt is null then raise exception 'Không mở được bài thi lúc này — em thử lại, nếu vẫn lỗi báo thầy cô nhé.'; end if;
  return jsonb_build_object('bai_test_id', v_bt, 'lai', true);
end $function$;

-- ── 7. Điểm Thi thử: chỉ câu máy chấm; câu tự luận không tính, không chờ chấm ─────────────────────────────────────
create or replace function public.fn_hs_thi_thu_diem(p_bai_test uuid)
 returns jsonb
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  with bl as (select bl.* from bai_lam bl join bai_test bt on bt.id = bl.bai_test_id
              where bl.bai_test_id = p_bai_test and bl.hoc_sinh_id = public.my_hoc_sinh_id()
                and bl.trang_thai = 'da_nop' and bt.loai = 'thi_thu'),
  cau as (select bc.id, bc.loai_cau, bc.phan, bc.diem, bc.thu_tu from bai_test_cau bc, bl
          where bc.bai_test_id = bl.bai_test_id and bc.bien_the = bl.bien_the),
  dat as (select coalesce(c.phan, '') phan, c.thu_tu, coalesce(c.diem, 0) toi_da, coalesce(blc.diem, 0) diem
          from cau c left join bai_lam_cau blc on blc.bai_test_cau_id = c.id and blc.bai_lam_id = (select id from bl)
          where c.loai_cau is distinct from 'tu_luan'),
  tk as (select coalesce(sum(diem), 0) tn, coalesce(sum(toi_da), 0) tn_max from dat)
  select case when not exists (select 1 from bl) then null else jsonb_build_object(
    'dang_cham', false,
    'so_cho_cham', 0,
    'so_tu_luan', (select count(*) from cau where loai_cau = 'tu_luan'),
    'tn_diem', tk.tn,
    'tn_toi_da', tk.tn_max,
    'toi_da', tk.tn_max,
    'diem', tk.tn,
    'diem_10', case when tk.tn_max > 0 then round(tk.tn / tk.tn_max * 10, 2) end,
    'phan', (select coalesce(jsonb_agg(jsonb_build_object('phan', g.phan, 'toi_da', g.toi_da, 'diem', g.diem) order by g.tt), '[]'::jsonb)
               from (select d.phan, sum(d.toi_da) toi_da, sum(d.diem) diem, min(d.thu_tu) tt from dat d group by 1) g)
  ) end
  from tk
$function$;
comment on function public.fn_hs_thi_thu_diem(uuid) is
  'Điểm Thi thử của em: chỉ tính câu máy chấm (trắc nghiệm · đúng–sai · trả lời ngắn). Câu tự luận chỉ hiện đề, không tính điểm, không chờ chấm (Thùy 14/12) — so_tu_luan cho màn biết để ghi chú.';
