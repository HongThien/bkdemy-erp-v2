-- BƯỚC 4b (Thùy 14/12 "Gật, xoá đi") — XOÁ phần còn lại của "giai đoạn của lớp".
-- spec-luyen-de.md §0a: Thùy bỏ giai đoạn ("Ko cần chế độ luyện đề" · "bỏ giai đoạn thôi đỡ rối vì kịch bản nó khó ổn định").
-- Phần mở đã áp ở mig 202612141941 (không hàm nghiệp vụ nào còn đọc lop.giai_doan). Migration này CHỈ XOÁ đúng 5 thứ Thùy đã gật (Luật xoá):
--   1. trigger lop_giai_doan_vet (trên lop) + hàm _lop_giai_doan_tg()      — chỉ để ghi vết đổi giai đoạn
--   2. hàm fn_lop_giai_doan_dat(uuid, text)                                — đổi giai đoạn + tự đóng đề xuất xếp ca khi bật luyện đề (luật 05/12, đã bỏ)
--   3. hàm _bt_lop_luyen_de(uuid, text)                                    — không còn ai gọi
--   4. bảng lop_giai_doan_log                                              — 0 dòng
--   5. cột lop.giai_doan + ràng buộc lop_giai_doan_chk                     — 77 / 77 lớp = 'hoc', chưa lớp nào từng bật
-- KHÔNG dùng CASCADE: còn thứ gì phụ thuộc thì lệnh tự dừng, cả migration lùi lại, không mất gì.

-- Cổng an toàn: dữ liệu phải ĐÚNG như lúc Thùy gật (không lớp nào khác 'hoc', sổ vết rỗng). Khác ⇒ dừng, không xoá.
do $$
declare v_khac int; v_vet int;
begin
  select count(*) into v_khac from public.lop where giai_doan is distinct from 'hoc';
  select count(*) into v_vet from public.lop_giai_doan_log;
  if v_khac > 0 or v_vet > 0 then
    raise exception 'Dừng xoá giai đoạn: có % lớp khác ''hoc'' và % dòng vết — khác lúc Thùy gật (0 và 0), phải hỏi lại', v_khac, v_vet;
  end if;
end $$;

drop trigger lop_giai_doan_vet on public.lop;
drop function public._lop_giai_doan_tg();
drop function public.fn_lop_giai_doan_dat(uuid, text);
drop function public._bt_lop_luyen_de(uuid, text);
drop table public.lop_giai_doan_log;
alter table public.lop drop constraint lop_giai_doan_chk;
alter table public.lop drop column giai_doan;
