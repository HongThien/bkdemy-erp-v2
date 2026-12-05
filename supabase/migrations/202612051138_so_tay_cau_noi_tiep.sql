-- ============================================================================
-- 202612051138 — so_tay_cau_noi_tiep
-- ----------------------------------------------------------------------------
-- VÌ SAO: Thùy 05/12 — trong sổ tay, khung ##VD gọi là "Câu" (không dùng "Ví dụ") và số câu ĐẾM NỐI TIẾP cả tài liệu,
-- không đếm lại ở mỗi mục ("lúc nói sẽ rất khó"). App HS mở từng mục riêng nên cần biết mục đó bắt đầu từ câu số mấy:
-- hs_sotay_tl_muc trả thêm `cau_truoc` = tổng số khung ##VD của mọi mục đứng trước (cùng thứ tự Phần → mục như danh sách).
-- Số chỉ để HIỂN THỊ thứ tự, không lưu. Khung ##VD = đoạn văn bản mở bằng thẻ ##VD (đầu văn bản hoặc sau một dòng trống),
-- đúng cách bộ đọc thẻ của app (`parseLyThuyetBlocks`) tách khối.
--
-- MẤT GÌ: không xoá gì; chỉ thay thân hàm đọc (giữ chữ ký, quyền, cổng như mig 202612021605).
-- ============================================================================

create or replace function public._sotay_dem_cau(p_noi_dung text)
 returns integer
 language sql
 immutable
 set search_path to 'public'
as $function$
  select count(*)::int from regexp_matches(coalesce(p_noi_dung, ''), '(^|\n[ \t]*\n)[ \t]*##VD', 'gi')
$function$;
revoke execute on function public._sotay_dem_cau(text) from public, authenticated;

create or replace function public.hs_sotay_tl_muc(p_muc uuid)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  r record;
  v_ds uuid[]; v_i integer; v_truoc integer;
begin
  if not (v_hs is not null or public.la_thanh_vien()) then raise exception 'Không có quyền đọc sổ tay.' using errcode = '42501'; end if;
  select p.id, p.tieu_de, p.noi_dung, p.tai_lieu_id, b.tieu_de as phan, t.ten, t.khoi, t.mon, t.updated_at
    into r
    from tai_lieu_phan p
    join tai_lieu_phan b on b.id = p.cha_id and b.loai_phan = 'buoi'
    join tai_lieu t on t.id = p.tai_lieu_id
   where p.id = p_muc and p.loai_phan = 'van_ban'
     and t.loai = 'chuyen_de' and (t.cau_hinh ->> 'hienHS') = 'true' and t.luu_tru_tu is null;
  if r.id is null then return null; end if;
  if v_hs is not null and public._khoi_so(r.khoi) > public._khoi_so(public._sotay_khoi_hs(r.mon)) then return null; end if;
  v_ds := array(select p.id from tai_lieu_phan p join tai_lieu_phan b on b.id = p.cha_id and b.loai_phan = 'buoi'
                 where p.tai_lieu_id = r.tai_lieu_id and p.loai_phan = 'van_ban' order by b.thu_tu, b.id, p.thu_tu, p.id);
  v_i := array_position(v_ds, r.id);
  select coalesce(sum(public._sotay_dem_cau(p.noi_dung)), 0)::int into v_truoc
    from tai_lieu_phan p where p.id = any (v_ds[1:v_i - 1]);
  return jsonb_strip_nulls(jsonb_build_object(
    'id', r.id, 'tieu_de', r.tieu_de, 'noi_dung', r.noi_dung, 'phan', r.phan,
    'tai_lieu', r.ten, 'khoi', r.khoi, 'mon', r.mon, 'cap_nhat_at', r.updated_at,
    'cau_truoc', v_truoc,
    'truoc', case when v_i > 1 then v_ds[v_i - 1] end,
    'sau', case when v_i < cardinality(v_ds) then v_ds[v_i + 1] end));
end $function$;
