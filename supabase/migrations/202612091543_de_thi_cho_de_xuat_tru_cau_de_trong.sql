-- ============================================================================
-- 202612091543 — de_thi_cho_de_xuat_tru_cau_de_trong  (spec-kho-cau-hoi.md §19)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Mig 202612091536 đếm "câu chờ Claude đề xuất dạng" = chưa có dạng và chưa có dòng đề xuất. Thiếu ca thứ ba của spec-giai-bai §A3:
--   máy đã xem câu mà ĐỂ TRỐNG (không dạng nào khớp) — dây chuyền ghi câu đó ở <kho>_bdm_cau_thieu_dang, không có dòng đề xuất
--   ⇒ câu bị đếm là "chờ Claude" mãi mãi và lượt sau lại xuất ra làm lại. Sửa: câu đã nằm ở bảng thiếu dạng thì không còn "chờ Claude"
--   (nó chờ NGƯỜI chọn dạng trên màn đề). Chỉ đổi cột cho_dx của fn_de_thi_thieu; mọi khoá khác giữ nguyên từng chữ.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì. create or replace một hàm đọc.
-- ============================================================================

do $chot$ begin
  if (select md5(prosrc) from pg_proc where oid = 'public.fn_de_thi_thieu(uuid)'::regprocedure) <> 'f0d2f1c8f2b8331730a84b9a28431306' then
    raise exception 'Thân fn_de_thi_thieu đã đổi so với lúc viết migration — đọc lại thân mới rồi sinh lại.';
  end if;
end $chot$;

create or replace function public.fn_de_thi_thieu(p_de uuid)
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  with c as (
    select c.*, m.he, m.id moi_id
      from public.fn_de_thi_cau(p_de) c cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
  ),
  l as (
    select c.stt, c.ma_cau, c.kho, c.loai_cau, c.phan_tieu_de,
      array_remove(array[
        case when c.xoa then 'cau_da_xoa' end,
        case when not c.xoa and c.he = 'cu' and (c.dang_chinh is null or public._kho_la_dang_cho(c.dang_chinh)) then 'dang_cho'
             when not c.xoa and c.he = 'moi' and c.loai_cau is distinct from 'dung_sai' and c.moi_id is null then 'dang_cho' end,
        case when not c.xoa and c.he = 'moi' and c.loai_cau = 'dung_sai' and c.moi_id is null then 'chua_chu_de' end,
        case when not c.xoa and c.loai_cau = 'trac_nghiem'
                  and (upper(trim(coalesce(c.dap_an, ''))) not in ('A', 'B', 'C', 'D')) then 'thieu_dap_an' end,
        case when not c.xoa and c.loai_cau = 'trac_nghiem'
                  and coalesce(jsonb_array_length(case when jsonb_typeof(c.lua_chon) = 'array' then c.lua_chon end), 0) < 2 then 'thieu_phuong_an' end,
        case when not c.xoa and c.loai_cau = 'tra_loi_ngan' and trim(coalesce(c.dap_an, '')) = '' then 'thieu_dap_an' end,
        case when not c.xoa and c.loai_cau = 'dung_sai'
                  and coalesce(jsonb_array_length(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de end), 0) < 2 then 'thieu_menh_de' end,
        case when not c.xoa and c.loai_cau = 'dung_sai' and exists (
                  select 1 from jsonb_array_elements(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de else '[]'::jsonb end) m
                  where upper(left(trim(coalesce(m ->> 'dap_an', '')), 1)) not in ('D', 'S')) then 'md_thieu_dap_an' end,
        case when not c.xoa and c.he = 'cu' and c.loai_cau = 'dung_sai' and exists (
                  select 1 from jsonb_array_elements(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de else '[]'::jsonb end) m
                  where m ->> 'ma_dang' is null or public._kho_la_dang_cho(m ->> 'ma_dang')) then 'md_dang_cho' end,
        case when not c.xoa and c.loai_cau not in ('trac_nghiem', 'dung_sai', 'tra_loi_ngan') then 'tu_luan_chi_in' end
      ], null) loi,
      -- chờ Claude đề xuất: kho đã có bản đồ mới (Đại, Hình giải tích), chưa có dạng / chủ đề, chưa có dòng đề xuất nào,
      -- và chưa nằm ở bảng "thiếu dạng" (máy / người đã xem mà để trống — ca thứ ba của spec-giai-bai §A3)
      (not c.xoa and c.he = 'moi' and c.moi_id is null and case
         when c.loai_cau = 'dung_sai' then not exists (select 1 from bdm_ds_de_xuat x where x.kho = c.kho and x.ma_cau = c.ma_cau)
         when c.kho = 'dai' then not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = c.ma_cau)
                             and not exists (select 1 from dai_bdm_cau_thieu_dang x where x.ma_cau = c.ma_cau)
         else not exists (select 1 from hgt_bdm_de_xuat x where x.ma_cau = c.ma_cau)
          and not exists (select 1 from hgt_bdm_cau_thieu_dang x where x.ma_cau = c.ma_cau) end) cho_dx
    from c
  ),
  -- CẢNH BÁO (không chặn): chưa có dạng · chưa có chủ đề · tự luận chỉ in. Mọi lỗi khác = CHẶN.
  l2 as (select l.*, cardinality(array_remove(array_remove(array_remove(array_remove(l.loi, 'tu_luan_chi_in'), 'dang_cho'), 'md_dang_cho'), 'chua_chu_de')) > 0 chan from l)
  select jsonb_build_object(
    'tong', (select count(*) from c),
    'so_chan', count(*) filter (where l2.chan),
    'so_canh', count(*) filter (where 'tu_luan_chi_in' = any (l2.loi)),
    'so_chua_dang', count(*) filter (where 'dang_cho' = any (l2.loi) or 'md_dang_cho' = any (l2.loi) or 'chua_chu_de' = any (l2.loi)),
    'so_cho_de_xuat', count(*) filter (where l2.cho_dx),
    'cau', coalesce(jsonb_agg(jsonb_build_object(
             'stt', l2.stt, 'ma_cau', l2.ma_cau, 'kho', l2.kho, 'loai_cau', l2.loai_cau, 'phan', l2.phan_tieu_de,
             'loi', to_jsonb(l2.loi), 'chan', l2.chan
           ) order by l2.stt) filter (where cardinality(l2.loi) > 0), '[]'::jsonb))
  from l2
$function$;
