-- 05/12 — Thùy chốt: "Đóng khi bật luyện đề" (15 đề xuất L2 khối 12 Toán chờ duyệt từ 02/12; spec-luyen-de §11 đợt 2 việc 8).
-- fn_lop_giai_doan_dat (sinh từ thân đang chạy): đổi lớp sang 'luyen_de' ⇒ trong CÙNG giao dịch đóng các đề xuất bổ trợ theo luật cũ còn treo
--   (nhap / cho_duyet / tra_lai, dong_at null) của em đang học lớp đó, đúng môn của lớp.
-- MẤT GÌ: không xoá dòng nào. Dòng bị đóng đổi trang_thai → 'huy', điền dong_at / dong_kieu 'luat_cu' / dong_boi / dong_ly_do (vết ở bo_tro_de_xuat_log).
--   Về lại 'hoc' KHÔNG mở lại đề xuất đã đóng (trưởng khối đề xuất mới nếu cần). Chữ ký + kiểu trả về giữ nguyên ⇒ app không đổi cách gọi.
CREATE OR REPLACE FUNCTION public.fn_lop_giai_doan_dat(p_lop uuid, p_giai_doan text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
  -- 05/12 Thùy "Đóng khi bật luyện đề": lớp sang luyện đề ⇒ bổ trợ chỉ còn hình thức TỰ LÀM (spec-luyen-de §6.1).
  -- Đề xuất xếp ca theo luật cũ còn treo (nháp / chờ duyệt / bị trả lại) của em đang học lớp này, đúng môn của lớp ⇒ ĐÓNG
  -- (không xoá: trang_thai 'huy' + dong_kieu 'luat_cu' + lý do; trigger _btk_ghi_log ghi vết). Đề xuất ĐÃ DUYỆT (đang có ca) không đụng.
  if p_giai_doan = 'luyen_de' and found then
    update bo_tro_de_xuat d
       set trang_thai = 'huy', dong_at = now(), dong_kieu = 'luat_cu', dong_boi = public.current_nhan_su_id(),
           dong_ly_do = 'Lớp ' || lp.ten_lop || ' chuyển sang giai đoạn luyện đề — bổ trợ là bài tập tự làm', updated_at = now()
     where d.mon = lp.mon and d.dong_at is null and d.trang_thai in ('nhap', 'cho_duyet', 'tra_lai')
       and d.hoc_sinh_id in (select hl.hoc_sinh_id from hoc_sinh_lop hl where hl.lop_id = p_lop and hl.trang_thai = 'dang_hoc');
  end if;
  return p_giai_doan;
end $function$;
