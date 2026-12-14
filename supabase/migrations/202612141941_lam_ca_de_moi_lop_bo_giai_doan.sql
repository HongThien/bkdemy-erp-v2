-- BƯỚC 4a (Thùy 14/12 "Làm bước 4") — LÀM CẢ ĐỀ TRÊN ĐIỆN THOẠI CHO MỌI LỚP · các hàm thôi đọc "giai đoạn của lớp".
-- spec-luyen-de.md §0a: Thùy bỏ "lớp ở giai đoạn luyện đề" ("Ko cần chế độ luyện đề" · "bỏ giai đoạn thôi đỡ rối vì kịch bản nó khó ổn định").
-- Migration này KHÔNG XOÁ GÌ: chỉ thay thân 3 hàm (lấy từ định nghĩa đang chạy, bỏ đúng đoạn điều kiện). Chữ ký, quyền gọi giữ nguyên (create or replace).
-- Sau migration này KHÔNG còn hàm nghiệp vụ nào đọc lop.giai_doan; phần còn lại của giai đoạn (cột lop.giai_doan + CHECK, trigger lop_giai_doan_vet,
-- bảng lop_giai_doan_log, hàm fn_lop_giai_doan_dat · _lop_giai_doan_tg · _bt_lop_luyen_de) gỡ ở migration RIÊNG sau khi Thùy gật (Luật xoá).

-- 1. fn_luyen_de_giao — lớp nào cũng giao được làm cả đề (bỏ kiểm lop.giai_doan); điều kiện về ĐỀ (đã duyệt, đủ đáp án, khuôn 12 – 4 – 6, tô được 4 ô) giữ nguyên
CREATE OR REPLACE FUNCTION public.fn_luyen_de_giao(p_de uuid, p_lop uuid, p_ngay date, p_duong text DEFAULT 'tren_lop'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare lp record; k jsonb; v_so jsonb; v_ly_do text[] := '{}'; v_phut int; v_tl uuid; v_bt uuid; v_han timestamptz;
begin
  if not public.la_thanh_vien() then raise exception 'not a member' using errcode = '42501'; end if;
  if p_duong is null or p_duong not in ('tren_lop', 'btvn') then
    raise exception 'Đường giao luyện đề không hợp lệ: %', p_duong using errcode = 'check_violation';
  end if;
  if p_lop is null or p_ngay is null then raise exception 'Thiếu lớp hoặc ngày'; end if;
  -- 14/12 (bước 4): BỎ điều kiện "lớp ở giai đoạn luyện đề" — lớp nào cũng giao được làm cả đề, quyết theo TỪNG LƯỢT giao (Thùy bỏ giai đoạn).
  select id, ten_lop into lp from lop where id = p_lop;
  if lp.id is null then raise exception 'Không thấy lớp'; end if;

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
    raise exception 'Đề chưa giao làm cả đề trên điện thoại được: %', array_to_string(v_ly_do, '; ') using errcode = 'check_violation';
  end if;

  if p_duong = 'tren_lop' then
    -- Cùng một đề không vừa là BTVN vừa là bài trên lớp của CHÍNH buổi đó.
    if exists (select 1 from bai_test b join tai_lieu t on t.id = b.nguon_tai_lieu_id
                where b.lop_id = p_lop and b.ngay = p_ngay and b.luyen_de = 'btvn' and t.nguon_id = p_de) then
      raise exception 'Đề này đang là BTVN của chính buổi % — bài trên lớp của buổi phải là đề khác', to_char(p_ngay, 'DD/MM') using errcode = 'unique_violation';
    end if;
    select coalesce(nullif(t.cau_hinh -> 'deThi' ->> 'thoiGianPhut', '')::int, 90) into v_phut from tai_lieu t where t.id = p_de;
    v_tl := public.fn_de_thi_gan(p_de, p_lop, p_ngay, 'giao_trinh_buoi');       -- tài liệu của buổi (in đề)
    v_bt := public.fn_de_thi_mo(p_de, p_lop, p_ngay, v_phut, false);            -- lượt làm đề: có đồng hồ, không khoá đáp án
    update bai_test set luyen_de = 'tren_lop' where id = v_bt;
    return jsonb_build_object('tai_lieu_id', v_tl, 'bai_test_id', v_bt, 'thoi_gian_phut', v_phut);
  end if;

  -- BTVN: cùng một đề không vừa là bài trên lớp vừa là BTVN của CHÍNH buổi đó.
  if exists (select 1 from bai_test b where b.nguon_tai_lieu_id = p_de and b.lop_id = p_lop and b.ngay = p_ngay and b.loai = 'de_thi') then
    raise exception 'Đề này đang là bài trên lớp của chính buổi % — BTVN của buổi phải là đề khác', to_char(p_ngay, 'DD/MM') using errcode = 'unique_violation';
  end if;
  v_han := public.han_nop_bai_test(p_lop, p_ngay, 'btvn');                      -- luật hạn BTVN đang chạy (trước buổi kế); NULL = không tìm ra buổi kế
  v_tl := public.fn_de_thi_gan(p_de, p_lop, p_ngay, 'btvn');                    -- tài liệu BTVN của buổi (in đề); đã có BTVN thì hàm này chặn
  v_bt := public.fn_de_thi_mo(p_de, p_lop, p_ngay, null, false);                -- chụp câu như lượt thi: không khoá giờ, không khoá đáp án
  -- Loại bài là BTVN (đo, hạn, đóng việc đi đường BTVN); nối với bản gán BTVN như mọi bài BTVN; nhãn luyen_de = cách làm kiểu thi.
  update bai_test set loai = 'btvn', luyen_de = 'btvn', nguon_tai_lieu_id = v_tl, deadline = v_han where id = v_bt;
  return jsonb_build_object('tai_lieu_id', v_tl, 'bai_test_id', v_bt, 'thoi_gian_phut', null, 'han_nop', v_han);
end $function$;

-- 2. fn_lop_bo_tro_lich_luu — không còn đọc lop.giai_doan (nút đặt khung trên màn vẫn ẩn tới bước 5)
CREATE OR REPLACE FUNCTION public.fn_lop_bo_tro_lich_luu(p_id uuid, p_lop uuid, p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_nguoi uuid, p_hieu_luc_tu date DEFAULT NULL::date, p_ghi_chu text DEFAULT NULL::text, p_chap_nhan boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_cu lop_bo_tro_lich%rowtype; v_lop lop%rowtype; v_phong text := nullif(trim(p_phong), ''); v_tu date; v_trung jsonb; v_id uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_id is not null then
    select * into v_cu from lop_bo_tro_lich where id = p_id;
    if not found then raise exception 'Không thấy khung buổi bổ trợ này.'; end if;
    if v_cu.hieu_luc_den is not null then raise exception 'Khung này đã kết thúc.'; end if;
    p_lop := v_cu.lop_id; p_thu := v_cu.thu; p_gio_bd := v_cu.gio_bat_dau; p_gio_kt := v_cu.gio_ket_thuc; v_tu := v_cu.hieu_luc_tu;
  else
    if p_lop is null then raise exception 'Chọn lớp.'; end if;
    if p_thu is null or p_thu not between 2 and 8 then raise exception 'Thứ không hợp lệ.'; end if;
    if p_gio_bd is null or p_gio_kt is null or p_gio_kt <= p_gio_bd then raise exception 'Giờ kết thúc phải sau giờ bắt đầu.'; end if;
    v_tu := greatest(coalesce(p_hieu_luc_tu, v_hn), v_hn,
                     (select max(hieu_luc_den) + 1 from lop_bo_tro_lich where lop_id = p_lop));   -- khung mới bắt đầu sau ngày khung cũ kết thúc
  end if;
  select * into v_lop from lop where id = p_lop;
  if not found then raise exception 'Không thấy lớp.'; end if;
  -- 14/12 (bước 4): bỏ điều kiện "lớp ở giai đoạn luyện đề" (giai đoạn đã bỏ). Ai đặt khung, lớp nào có ca cố định: luật của bước 5 (spec-luyen-de.md §0a).
  if p_id is null and exists (select 1 from lop_bo_tro_lich where lop_id = p_lop and hieu_luc_den is null) then
    raise exception 'Lớp % đã có buổi bổ trợ hằng tuần — sửa khung đó, hoặc Kết thúc rồi tạo khung mới.', v_lop.ten_lop;
  end if;
  if v_phong is not null and not exists (select 1 from phong where ma_phong = v_phong) then raise exception 'Phòng % không có trong danh mục phòng.', v_phong; end if;
  if p_nguoi is not null and not exists (select 1 from nhan_su where id = p_nguoi) then raise exception 'Không thấy người đứng buổi.'; end if;

  if v_phong is not null then
    select coalesce(jsonb_agg(jsonb_build_object('muc', g.muc, 'nguon', g.nguon, 'tieu_de', g.tieu_de, 'phong', g.phong_ma, 'phu_trach', g.phu_trach,
             'gio_bat_dau', to_char(g.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(g.gio_ket_thuc, 'HH24:MI'), 'ngay', g.ngays) order by g.muc desc, g.gio_bat_dau), '[]'::jsonb)
      into v_trung
      from (select case when x.nguon in ('bo_tro', 'bo_tro_khoi') then 'canh_bao' else 'chan' end as muc, x.nguon,
                   regexp_replace(x.tieu_de, ' \(TKB\)$', '') as tieu_de, x.phong_ma, x.phu_trach, x.gio_bat_dau, x.gio_ket_thuc,
                   array_agg(distinct x.ngay order by x.ngay) as ngays
              from public.fn_phong_lich(greatest(v_tu, v_hn), greatest(v_tu, v_hn) + 27) x
             where public._thu_cua_ngay(x.ngay) = p_thu and x.phong_ma = v_phong
               and x.gio_bat_dau < p_gio_kt and x.gio_ket_thuc > p_gio_bd
               and (p_id is null or x.ref_id not like 'btl-' || p_id::text || '-%')
             group by 1, 2, 3, 4, 5, 6, 7) g;
    if exists (select 1 from jsonb_array_elements(v_trung) e where e->>'muc' = 'chan')
       or (jsonb_array_length(v_trung) > 0 and not coalesce(p_chap_nhan, false)) then
      return jsonb_build_object('ok', false, 'id', p_id, 'trung', v_trung);
    end if;
  end if;

  if p_id is null then
    insert into lop_bo_tro_lich (lop_id, mon, thu, gio_bat_dau, gio_ket_thuc, phong, nguoi_dung, hieu_luc_tu, ghi_chu, tao_boi)
    values (p_lop, v_lop.mon, p_thu, p_gio_bd, p_gio_kt, v_phong, p_nguoi, v_tu, nullif(trim(p_ghi_chu), ''), public.current_nhan_su_id())
    returning id into v_id;
  else
    update lop_bo_tro_lich set phong = v_phong, nguoi_dung = p_nguoi, ghi_chu = nullif(trim(p_ghi_chu), '') where id = p_id;
    v_id := p_id;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id, 'trung', coalesce(v_trung, '[]'::jsonb), 'lich', public._lop_bo_tro_lich_json(p_lop));
end $function$;

-- 3. fn_hs_bai_tap_bo_tro — phần lịch buổi bổ trợ của lớp: lớp nào có khung đang hiệu lực thì trả, không lọc theo giai đoạn
CREATE OR REPLACE FUNCTION public.fn_hs_bai_tap_bo_tro()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_hs uuid := public.my_hoc_sinh_id(); v_ds jsonb;
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  -- + buổi bổ trợ của lớp (tự nguyện, spec §7): khung hằng tuần của lớp em đang học (lớp nào có khung) — chỉ để em biết lịch
  -- 14/12 (bước 3): nhóm chỉ phát PHIẾU GIẤY (dong_kieu = 'giay' — trưởng khối tắt "hiện trên app học sinh") KHÔNG trả về cho em
  v_ds := public._bt_nhom_treo_ds(v_hs, null);
  v_ds := jsonb_set(v_ds, '{xong}', coalesce((select jsonb_agg(x.e order by x.o) from jsonb_array_elements(v_ds->'xong') with ordinality x(e, o)
                                               where x.e->>'dong_kieu' <> 'giay'), '[]'::jsonb));
  return v_ds || jsonb_build_object('buoi', coalesce((
    select jsonb_agg(public._lop_bo_tro_lich_json(l.id) || jsonb_build_object('ten_lop', l.ten_lop, 'mon', l.mon) order by l.mon)
      from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
     where hl.hoc_sinh_id = v_hs and hl.trang_thai = 'dang_hoc'   -- 14/12 (bước 4): không lọc theo giai đoạn của lớp nữa — lớp có khung thì em thấy lịch
       and exists (select 1 from lop_bo_tro_lich k where k.lop_id = l.id and k.hieu_luc_den is null)), '[]'::jsonb));
end $function$;
