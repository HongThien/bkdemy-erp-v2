-- Lá menu mới "Hồ sơ học tập" (ho_so_hoc_tap) — Thùy 02/12: tách khỏi Phòng làm việc trưởng khối,
-- người làm học thuật xem hồ sơ từng em mà không cần ghế trưởng khối.
-- Ai đang có "Kết quả học tập" hoặc "Dashboard học tập" thì có luôn lá này, và vai Học thuật được cấp thẳng (chỉ xem).
-- Số liệu hồ sơ vẫn do hàm DB cũ trả (fn_ho_so_hoc_tap…); lá này chỉ là cửa vào, không đổi quyền đọc dữ liệu.
insert into vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select vai_tro_id, 'ho_so_hoc_tap', bool_and(chi_xem)
from vai_tro_chuc_nang
where chuc_nang in ('ketqua', 'db_hoctap')
group by vai_tro_id
on conflict do nothing;

insert into vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select id, 'ho_so_hoc_tap', true from vai_tro where ten = 'Học thuật'
on conflict do nothing;
