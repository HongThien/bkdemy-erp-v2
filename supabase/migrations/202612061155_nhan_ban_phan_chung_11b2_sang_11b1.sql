-- ============================================================================
-- 202612061155 — nhan_ban_phan_chung_11b2_sang_11b1
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 06/12: "Copy phần giáo trình chung trước khi tách lớp (3/12) của lớp 11B2 sang cho 11B1".
--   Đối chiếu DB: lớp 11B1 tạo 01/12, 5 em rời 11B2 ngày 01/12 vào 11B1 (hoc_sinh_lop) ⇒ ngày tách thật = 01/12.
--   Từ 01/12 hai lớp học riêng (11B2 Buổi 5 Đại 01/12 · 11B1 Buổi 5 Đại 02/12 — 11B1 đã tự lấy buổi đó vào giáo trình của mình).
--   Phần chung = các buổi 11B2 dạy TRƯỚC 01/12:
--     Đại  "Giáo trình Đại số 11B2" (96a5feec…): Buổi 1–4 (03/11 · 10/11 · 17/11 · 24/11)
--          → chép vào "Giáo trình 11B1 · Đại số" (006a15b9…, đang có Buổi 5), đặt TRƯỚC Buổi 5.
--     Hình "Giáo trình 11B1" của lớp 11B2 (46b4152c…): Buổi 1–4 (08/11 · 15/11 · 22/11 · 29/11)
--          → 11B1 chưa có giáo trình Hình ⇒ tạo "Giáo trình 11B1" (nhánh Hình).
--   Chép bằng fn_tl_nhan_ban_giao_trinh kiểu học chung (mig 202612061153): buổi đánh dấu hoc_chung ⇒ "buổi kế tiếp" của 11B1
--   không đề xuất dạy lại. Dòng gán / ET / BTVN cũ của 11B2 (lop_id 11B2) GIỮ NGUYÊN — đó là lịch sử của lớp học chung lúc ấy.
--   Đổi tên giáo trình Hình của 11B2 "Giáo trình 11B1" → "Giáo trình 11B2": tên cũ từ trước khi lớp đổi tên (ET của lớp này
--   cũng còn ghi "ET 11B1 · …"); luật tên "Giáo trình <tên lớp>" (spec-builder §3.1) — không đổi thì 11B1 có 2 giáo trình
--   cùng tên khác lớp trên danh sách.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá gì. Ghi đè 1 ô: tai_lieu.ten của 46b4152c-6df1-4c41-ac58-ea3b7bee994e "Giáo trình 11B1" → "Giáo trình 11B2".
--   thu_tu của các phần trong giáo trình 006a15b9… dịch xuống (chỉ thứ tự hiển thị, mã gốc không đổi).
-- ============================================================================

set local lock_timeout = '3s';

do $$
declare
  v_lop uuid := '4b57a604-b753-48d2-b44f-b04a2315f362';   -- 11B1
  v_r jsonb;
begin
  if not exists (select 1 from lop where id = v_lop and ten_lop = '11B1' and trang_thai = 'dang_hoc') then
    raise exception 'Không thấy lớp 11B1 đang học.';
  end if;
  if exists (select 1 from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id
              where t.lop_id = v_lop and t.loai = 'giao_trinh' and p.loai_phan = 'buoi' and p.hoc_chung) then
    raise exception '11B1 đã có buổi học chung — không chép chồng.';
  end if;

  v_r := public.fn_tl_nhan_ban_giao_trinh('96a5feec-0041-45d1-820a-cfea8ab47161', v_lop,
           array['d319782d-68f9-4ccc-af0b-9e6ab923a79e','59cbafdd-9948-4bdb-bdd5-f8842ffb4a51',
                 '50ffe47f-5c78-423a-9775-b9080a22e4db','14dccbaf-0e7e-4686-a4cb-fddd9685f10e']::uuid[], true);
  if (v_r ->> 'tai_lieu_id') <> '006a15b9-fa3f-4e79-a7d3-07dcdb80eb12' then
    raise exception 'Đại: đích lạ %', v_r;
  end if;
  raise notice 'Đại → %', v_r;

  v_r := public.fn_tl_nhan_ban_giao_trinh('46b4152c-6df1-4c41-ac58-ea3b7bee994e', v_lop,
           array['b60fc47c-fe2b-4d4e-8a00-e779aa1cda69','661a13b2-a66e-4fa1-b889-2b4d023e0e40',
                 '495a18a6-e20b-4525-a6a6-6614c934d2a0','10b7159f-4d48-4cb0-ac69-5852f805c442']::uuid[], true);
  if not (v_r ->> 'tao_moi')::boolean then
    raise exception 'Hình: lẽ ra tạo mới %', v_r;
  end if;
  raise notice 'Hình → %', v_r;

  update tai_lieu set ten = 'Giáo trình 11B2'
   where id = '46b4152c-6df1-4c41-ac58-ea3b7bee994e' and ten = 'Giáo trình 11B1'
     and lop_id = '78872a75-621f-4142-a254-ca8119643a40';
end $$;
