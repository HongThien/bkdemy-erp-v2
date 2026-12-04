-- ============================================================================
-- 202612041930 — luyen_de_giao_tren_lop  (spec-luyen-de.md §1, §2, §4 — đợt 1)
-- ----------------------------------------------------------------------------
-- VÌ SAO: lớp ở giai đoạn luyện đề thì "bài trên lớp" của buổi là MỘT ĐỀ THI làm cả đề trên điện thoại: có đồng hồ, máy chủ chấm,
--   nộp xong thấy đáp án ngay, tính đo như bài test (kênh `de_thi` đang có). Trước migration này phải bấm hai nơi (gán đề thành
--   Giáo trình buổi để in + mở lượt Kiểm tra) và lượt Kiểm tra mặc định KHOÁ đáp án, hiện ở ô "Làm đề thi thử" (ô đang đóng).
--
-- LÀM GÌ:
--   1. Trigger + `fn_lop_giai_doan_dat`: đổi `lop.giai_doan`. Người được đổi = người được chốt bổ trợ của (môn, khối) đó
--      (`_bt_duoc_chot`: trưởng khối đúng môn × khối · trưởng bộ môn · QLCL toàn hệ). Trigger chặn cả đường sửa thẳng bảng `lop`
--      (policy `lop_member_all` cho mọi nhân sự ghi) và tự ghi vết.
--   2. `fn_luyen_de_kiem_de(đề)`: đề có giao luyện đề được không — đã duyệt · không thiếu dữ liệu · đúng khuôn Bộ 12 – 4 – 6
--      (4 câu Đúng/Sai mỗi câu 4 ý, không có loại câu khác) · mọi đáp số Phần III tô được trên 4 ô. Trả lý do + câu vướng.
--   3. `fn_luyen_de_giao(đề, lớp, ngày, 'tren_lop')`: MỘT lượt gọi = bản gán Giáo trình buổi (in được, qua `fn_de_thi_gan`) +
--      lượt làm đề có đồng hồ, KHÔNG khoá đáp án (qua `fn_de_thi_mo`), gắn nhãn `bai_test.luyen_de = 'tren_lop'`.
--      Dùng lại hai hàm đang chạy — không chép vòng chụp câu. Đường 'btvn' (đề về nhà làm kiểu cả đề rồi nộp) làm ở bước sau:
--      hàm đã nhận tham số, hiện từ chối rõ ràng.
--
-- KHÔNG ĐỤNG hàm việc buổi: buổi không có tài liệu ET thì việc ET vốn TỰ ĐÓNG sau giờ tan 1 tiếng
--   (`_buoi_tu_dong_khong_et_btvn`, Thùy 28/10) ⇒ buổi luyện đề (không soạn ET) không để lại việc ET tồn, mọi nơi đọc mốc
--   `et_dong_at` (việc của tôi, hiệu suất, gậy, tiến độ) nhất quán mà không phải sửa từng hàm.
--
-- QUYỀN: hàm mới của claude_build mặc định đóng với người chưa đăng nhập; vẫn revoke / grant tường minh bên dưới.
-- MẤT GÌ: không xoá / thu hẹp gì.
-- ============================================================================

-- ── 1) Đổi giai đoạn lớp: cổng quyền + vết ───────────────────────────────────────────────────────────────────
create or replace function public._lop_giai_doan_tg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- Người gọi qua API (có JWT) phải đúng quyền; script quản trị (không JWT) đi thẳng.
  if public.jwt_uid() is not null and not public._bt_duoc_chot(new.mon, new.khoi) then
    raise exception 'Chỉ trưởng khối (đúng môn, đúng khối) hoặc trưởng bộ môn được đổi giai đoạn của lớp %', new.ten_lop using errcode = '42501';
  end if;
  insert into lop_giai_doan_log (lop_id, cu, moi, nguoi) values (new.id, old.giai_doan, new.giai_doan, public.jwt_uid());
  return new;
end $$;
revoke all on function public._lop_giai_doan_tg() from public, anon, authenticated;
drop trigger if exists lop_giai_doan_vet on public.lop;
create trigger lop_giai_doan_vet before update of giai_doan on public.lop
  for each row when (old.giai_doan is distinct from new.giai_doan) execute function public._lop_giai_doan_tg();

create or replace function public.fn_lop_giai_doan_dat(p_lop uuid, p_giai_doan text)
returns text language plpgsql security definer set search_path = public as $$
declare lp record;
begin
  select id, ten_lop, mon, khoi, giai_doan into lp from lop where id = p_lop;
  if lp.id is null then raise exception 'Không thấy lớp'; end if;
  if not public._bt_duoc_chot(lp.mon, lp.khoi) then
    raise exception 'Chỉ trưởng khối (đúng môn, đúng khối) hoặc trưởng bộ môn được đổi giai đoạn của lớp %', lp.ten_lop using errcode = '42501';
  end if;
  if p_giai_doan is null or p_giai_doan not in ('hoc', 'luyen_de') then
    raise exception 'Giai đoạn không hợp lệ: %', p_giai_doan using errcode = 'check_violation';
  end if;
  update lop set giai_doan = p_giai_doan, updated_at = now() where id = p_lop and giai_doan is distinct from p_giai_doan;
  return p_giai_doan;
end $$;
revoke all on function public.fn_lop_giai_doan_dat(uuid, text) from public, anon;
grant execute on function public.fn_lop_giai_doan_dat(uuid, text) to authenticated;

-- ── 2) Đề có giao luyện đề được không ────────────────────────────────────────────────────────────────────────
create or replace function public.fn_luyen_de_kiem_de(p_de uuid)
returns jsonb language sql stable set search_path = public as $$
  with c as (select * from public.fn_de_thi_cau(p_de) where not xoa),
  dem as (
    select count(*) filter (where loai_cau = 'trac_nghiem') tn,
           count(*) filter (where loai_cau = 'dung_sai') ds,
           count(*) filter (where loai_cau = 'tra_loi_ngan') tln,
           count(*) filter (where loai_cau is null or loai_cau not in ('trac_nghiem', 'dung_sai', 'tra_loi_ngan')) khac,
           count(*) filter (where loai_cau = 'dung_sai'
                              and coalesce(jsonb_array_length(case when jsonb_typeof(menh_de) = 'array' then menh_de end), 0) <> 4) ds_lech
    from c),
  kt as (
    select coalesce(jsonb_agg(jsonb_build_object('stt', stt, 'ma_cau', ma_cau, 'dap_an', dap_an) order by stt), '[]'::jsonb) ds
    from c where loai_cau = 'tra_loi_ngan' and not public._de_thi_hop_le_4o(dap_an)),
  loi as (
    select array_remove(array[
      case when (select t.duyet_at is null from tai_lieu t where t.id = p_de) then 'chua_duyet' end,
      case when (public.fn_de_thi_thieu(p_de) ->> 'so_chan')::int > 0 then 'thieu_du_lieu' end,
      case when (select d.tn <> 12 or d.ds <> 4 or d.tln <> 6 or d.khac > 0 or d.ds_lech > 0 from dem d) then 'sai_khuon' end,
      case when jsonb_array_length((select k.ds from kt k)) > 0 then 'dap_so_khong_to_duoc' end
    ], null) a)
  select jsonb_build_object(
    'hop_le', cardinality(l.a) = 0,
    'loi', to_jsonb(l.a),
    'so', (select jsonb_build_object('trac_nghiem', d.tn, 'dung_sai', d.ds, 'tra_loi_ngan', d.tln, 'khac', d.khac, 'dung_sai_khong_du_4_y', d.ds_lech) from dem d),
    'khong_to_duoc', (select k.ds from kt k))
  from loi l
$$;
comment on function public.fn_luyen_de_kiem_de(uuid) is
  'Đề có giao luyện đề được không (spec-luyen-de.md §2): đã duyệt · không thiếu dữ liệu · khuôn 12–4–6 · đáp số Phần III tô được 4 ô. Trả {hop_le, loi[], so{}, khong_to_duoc[]}.';
revoke all on function public.fn_luyen_de_kiem_de(uuid) from public, anon;
grant execute on function public.fn_luyen_de_kiem_de(uuid) to authenticated;

-- ── 3) Giao đề cho lớp luyện đề ──────────────────────────────────────────────────────────────────────────────
create or replace function public.fn_luyen_de_giao(p_de uuid, p_lop uuid, p_ngay date, p_duong text default 'tren_lop')
returns jsonb language plpgsql security definer set search_path = public as $$
declare lp record; k jsonb; v_so jsonb; v_ly_do text[] := '{}'; v_phut int; v_tl uuid; v_bt uuid;
begin
  if not public.la_thanh_vien() then raise exception 'not a member' using errcode = '42501'; end if;
  if p_duong is distinct from 'tren_lop' then
    raise exception 'Giao luyện đề hiện mới có đường Trên lớp (đường "%" chưa mở)', p_duong using errcode = 'check_violation';
  end if;
  if p_lop is null or p_ngay is null then raise exception 'Thiếu lớp hoặc ngày'; end if;
  select id, ten_lop, giai_doan into lp from lop where id = p_lop;
  if lp.id is null then raise exception 'Không thấy lớp'; end if;
  if lp.giai_doan <> 'luyen_de' then
    raise exception 'Lớp % chưa ở giai đoạn luyện đề — trưởng khối bật giai đoạn luyện đề cho lớp trước', lp.ten_lop using errcode = 'check_violation';
  end if;

  k := public.fn_luyen_de_kiem_de(p_de);
  if not (k ->> 'hop_le')::boolean then
    v_so := k -> 'so';
    if k -> 'loi' ? 'chua_duyet' then v_ly_do := v_ly_do || 'đề chưa duyệt'; end if;
    if k -> 'loi' ? 'thieu_du_lieu' then v_ly_do := v_ly_do || 'đề đang thiếu đáp án / phương án'; end if;
    if k -> 'loi' ? 'sai_khuon' then
      v_ly_do := v_ly_do || format('không đúng khuôn 12 – 4 – 6 (đề có %s trắc nghiệm · %s đúng/sai · %s trả lời ngắn · %s câu loại khác · %s câu đúng/sai không đủ 4 ý)',
                                   v_so ->> 'trac_nghiem', v_so ->> 'dung_sai', v_so ->> 'tra_loi_ngan', v_so ->> 'khac', v_so ->> 'dung_sai_khong_du_4_y');
    end if;
    if k -> 'loi' ? 'dap_so_khong_to_duoc' then
      v_ly_do := v_ly_do || ('đáp số không tô được trên 4 ô ở câu số '
        || (select string_agg(x ->> 'stt', ', ') from jsonb_array_elements(k -> 'khong_to_duoc') x));
    end if;
    raise exception 'Đề chưa giao luyện đề được: %', array_to_string(v_ly_do, '; ') using errcode = 'check_violation';
  end if;

  select coalesce(nullif(t.cau_hinh -> 'deThi' ->> 'thoiGianPhut', '')::int, 90) into v_phut from tai_lieu t where t.id = p_de;
  v_tl := public.fn_de_thi_gan(p_de, p_lop, p_ngay, 'giao_trinh_buoi');       -- tài liệu của buổi (in đề)
  v_bt := public.fn_de_thi_mo(p_de, p_lop, p_ngay, v_phut, false);            -- lượt làm đề: có đồng hồ, không khoá đáp án
  update bai_test set luyen_de = 'tren_lop' where id = v_bt;
  return jsonb_build_object('tai_lieu_id', v_tl, 'bai_test_id', v_bt, 'thoi_gian_phut', v_phut);
end $$;
comment on function public.fn_luyen_de_giao(uuid, uuid, date, text) is
  'Giao đề cho lớp ở giai đoạn luyện đề. tren_lop: một lượt gọi = bản gán Giáo trình buổi (in) + lượt làm đề có đồng hồ, không khoá đáp án, bai_test.luyen_de = tren_lop.';
revoke all on function public.fn_luyen_de_giao(uuid, uuid, date, text) from public, anon;
grant execute on function public.fn_luyen_de_giao(uuid, uuid, date, text) to authenticated;
