-- ============================================================================
-- 202612141954 — de_thi_khoi_4_gan_standard
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 14/12: "Khối 4 toàn bộ là standard. ghi đi" — trả lời bảng đo đề ⭐ theo khối (khối 4: 15 đề trong Kho đề thi, 0 đề có ⭐),
--   trong việc đưa đề ⭐ đã duyệt lên app học sinh khối 4–11. Gắn ⭐ Standard (spec-kho-cau-hoi.md §19) cho MỌI đề Toán khối 4
--   đang có trong Kho đề thi lúc áp: 10 đề cương + 5 đề thi.
--   Danh sách ghi cứng theo mã đề (đo 14/12) chứ không viết "where khoi = '4'": dấu là quyết định trên từng đề đã nhìn thấy;
--   đề khối 4 nhập sau KHÔNG tự có ⭐ (muốn vậy là luật mới, chờ Thùy nói).
--   boi = Đào Xuân Thùy (người ra lệnh) — cột boi bắt buộc có người; migration không có phiên đăng nhập nên ghi thẳng mã nhân sự,
--   có cổng kiểm tên ở đầu để không ghi nhầm người. Ghi thẳng bảng vì fn_tai_lieu_tag_gan cần phiên đăng nhập của trưởng khối.
--   Chỉ gắn dấu: không đụng duyet_at, hs_mo_at, câu, kho. Đề nào đã có ⭐ thì giữ nguyên dòng cũ (on conflict do nothing).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá, không sửa gì. Chỉ THÊM tối đa 15 dòng vào tai_lieu_tag. Gỡ lại = bỏ ⭐ từng đề trên màn Kho đề thi.
-- ============================================================================

do $chot$
declare v_ten text; v_n int;
begin
  select n.ho_ten into v_ten from nhan_su n where n.id = '626427c3-d82d-468d-9f47-eb29d1981ee5';
  if v_ten is distinct from 'Đào Xuân Thùy' then
    raise exception 'Mã nhân sự ghi ở cột boi không còn là Đào Xuân Thùy (đang là %) — dừng, không gắn nhầm người.', coalesce(v_ten, 'không có dòng');
  end if;

  with ds(id) as (values
    ('e37de716-6b63-4dba-9456-6f58582384ce'::uuid), -- đề cương · Đề ôn tập cuối học kì I số 1 — Toán 4 (TH Tây Mỗ)
    ('c3cb778a-cb53-4297-a41b-297d5f5327a6'::uuid), -- đề cương · … số 10
    ('437ce56c-6f5d-4812-816e-5fabe1804c42'::uuid), -- đề cương · … số 2
    ('734d5257-2575-4428-9760-425070c7d71e'::uuid), -- đề cương · … số 3
    ('2f2377f2-65a3-49aa-ac93-96ee860ad414'::uuid), -- đề cương · … số 4
    ('2b9bbdf3-f632-4129-a7c7-b635cf3f0b92'::uuid), -- đề cương · … số 5
    ('24103c5c-4f79-4d0c-9ada-e81e2a26904d'::uuid), -- đề cương · … số 6
    ('66b3acfe-1538-45cb-a63b-3bd979b6996c'::uuid), -- đề cương · … số 7
    ('acb6aa54-2bde-4a34-9fcc-feb9702d2034'::uuid), -- đề cương · … số 8
    ('e36ccb61-646d-426c-a0b2-a82cecc51acf'::uuid), -- đề cương · Ôn tập giữa học kì I Toán 4 — Đề 8
    ('8e445443-af2e-4dc9-99fd-fcaf9b663c87'::uuid), -- đề thi · Đề kiểm tra giữa kì số 1 — Toán 4 học kì 1 (Qbooks)
    ('245d67b5-18a4-4309-89a6-856531b2af84'::uuid), -- đề thi · … số 2
    ('15102db2-7a69-45e6-bdb5-f26896539c35'::uuid), -- đề thi · … số 3
    ('aa524204-1cc1-442e-af69-abbfa3486dbc'::uuid), -- đề thi · … số 4
    ('a1123263-eba6-4294-a4b5-5e6e713448b9'::uuid)  -- đề thi · … số 5
  )
  select count(*) into v_n from ds join tai_lieu t on t.id = ds.id where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = '4';
  if v_n <> 15 then
    raise exception 'Chỉ còn % / 15 đề đúng là đề Toán khối 4 trong Kho đề thi — danh sách đã lệch, đo lại rồi sinh lại.', v_n;
  end if;

  insert into tai_lieu_tag (tai_lieu_id, tag, mon, boi)
  select t.id, 'standard', t.mon, '626427c3-d82d-468d-9f47-eb29d1981ee5'::uuid
    from tai_lieu t
   where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = '4'
     and t.id in (
       'e37de716-6b63-4dba-9456-6f58582384ce', 'c3cb778a-cb53-4297-a41b-297d5f5327a6', '437ce56c-6f5d-4812-816e-5fabe1804c42',
       '734d5257-2575-4428-9760-425070c7d71e', '2f2377f2-65a3-49aa-ac93-96ee860ad414', '2b9bbdf3-f632-4129-a7c7-b635cf3f0b92',
       '24103c5c-4f79-4d0c-9ada-e81e2a26904d', '66b3acfe-1538-45cb-a63b-3bd979b6996c', 'acb6aa54-2bde-4a34-9fcc-feb9702d2034',
       'e36ccb61-646d-426c-a0b2-a82cecc51acf', '8e445443-af2e-4dc9-99fd-fcaf9b663c87', '245d67b5-18a4-4309-89a6-856531b2af84',
       '15102db2-7a69-45e6-bdb5-f26896539c35', 'aa524204-1cc1-442e-af69-abbfa3486dbc', 'a1123263-eba6-4294-a4b5-5e6e713448b9')
  on conflict (tai_lieu_id, tag) do nothing;
end $chot$;
