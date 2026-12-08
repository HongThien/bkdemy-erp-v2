-- ============================================================================
-- 202612081631 — tong_ket_tuan_kem_to_khi_chua_cong_bo
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Tổng kết tuần tự động (spec-van-hanh-tuan.md §4.0, mig 202612081628). Lớp CHƯA công bố tuần mới ⇒ màn Mục tiêu tuần của app HS
--   hiện luôn TỜ tổng kết tuần trước thay cho "Thầy cô đang soạn". Phần đang hiện phải về trong MỘT lượt gọi (spec-kien-truc K11)
--   ⇒ fn_mtt_cua_toi kèm sẵn tờ đó (tk_to) khi kết quả là chua_chot. Lớp đã công bố chỉ kèm tóm tắt (tk_truoc), tờ đầy đủ gọi lúc bấm.
--   Chi phí thêm: một dòng mtt_chot đọc theo khoá chính.
--
-- MẤT GÌ: không xoá / drop gì. create or replace cùng chữ ký.
-- ============================================================================

create or replace function public.fn_mtt_cua_toi(p_mon text, p_tuan date default null::date)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  v_w  date := public._mtt_tuan(public._mtt_hom_nay());
  v    jsonb;
begin
  if v_hs is null then raise exception 'Chỉ tài khoản học sinh.'; end if;
  v := public._mtt_kem_kiem_tra(public._mtt_doc(v_hs, p_mon, p_tuan, true), v_hs, p_mon, p_tuan);
  /* 08/12: tuần đang chạy ⇒ kèm TÓM TẮT tổng kết tuần trước (tk_truoc). Lớp chưa công bố (chua_chot) ⇒ kèm luôn TỜ tổng kết (tk_to)
     vì đó là thứ màn hiện; tờ tổng kết của lớp đã công bố gọi riêng lúc bấm (p_tuan = tuần trước). */
  if v is not null and public._mtt_tuan(coalesce(p_tuan, public._mtt_hom_nay())) = v_w then
    v := v || jsonb_build_object('tk_truoc', public._mtt_tk_tom(v_hs, p_mon, v_w - 7));
    if coalesce((v->>'chua_chot')::boolean, false)
       and exists (select 1 from mtt_chot c where c.tuan = v_w - 7 and c.mon = p_mon and c.hoc_sinh_id = v_hs) then
      v := v || jsonb_build_object('tk_to', public._mtt_doc(v_hs, p_mon, v_w - 7, true));
    end if;
  end if;
  return v;
end $function$;
