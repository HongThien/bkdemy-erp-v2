-- Bổ trợ yếu ca khối: HUỶ lượt của em khi KHÔNG XẾP ĐƯỢC (Thùy 02/12 — "cần có nút huỷ, khi HS bận không đi học được").
-- Trước đó nút huỷ chỉ có cho em ĐÃ xếp vào ca (fn_ca_bo_tro_go · huỷ buổi). Em còn ở "Cần xếp" mà PH báo bận cả tuần thì
-- chỉ có cách hạ L0 "hết yếu" (sai nghĩa) hoặc nằm đủ 14 ngày rồi hết hạn.
-- Luật (khớp spec-bo-tro §5, Thùy 23/11 "mọi huỷ đều mất lượt"): case đóng ket_qua='bo', ghi chú "Không xếp được — <lý do>",
-- rời Cần xếp, không xếp lại trong tuần; tuần sau trưởng khối chốt lại nếu em còn yếu. KHÔNG đụng mức (không phải "hết yếu";
-- mức tự về L0 cuối tuần theo _bt_muc_het_tuan). Em đã có buổi chờ học ⇒ từ chối, huỷ ở chính buổi đó (đường cũ).
-- Chỉ thêm 1 hàm; không đổi bảng, không sửa dòng cũ.

create or replace function public.fn_btyeu_huy_khong_xep(p_case uuid, p_ly_do text) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare y record; v_ly text := nullif(trim(coalesce(p_ly_do, '')), ''); v_ghi text;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if v_ly is null then raise exception 'Phải ghi lý do không xếp được.'; end if;
  select * into y from bo_tro_yeu where id = p_case for update;
  if y.id is null then raise exception 'Không thấy case.'; end if;
  if not public._mon_duoc_xem(y.mon) then raise exception 'Môn % ngoài quyền môn của bạn.', y.mon; end if;
  if y.trang_thai <> 'dang_xu' then raise exception 'Case đã đóng — không huỷ được.'; end if;
  if exists (select 1 from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
             where hh.bo_tro_yeu_id = p_case and b.loai = 'bo_tro_yeu' and b.trang_thai = 'mo' and b.danh_gia_xong_at is null) then
    raise exception 'Em đã có buổi xếp — gỡ em khỏi ca ở Lịch phòng (hoặc huỷ buổi) thay vì huỷ ở đây.';
  end if;
  v_ghi := 'Không xếp được — ' || v_ly;
  update bo_tro_yeu set trang_thai = 'hoan_thanh', hoan_thanh_at = now(), ket_qua = 'bo',
    dong_boi = public.current_nhan_su_id(), ghi_chu_dong = v_ghi where id = p_case;
  return jsonb_build_object('case_id', p_case, 'ghi_chu_dong', v_ghi);
end $$;

revoke execute on function public.fn_btyeu_huy_khong_xep(uuid, text) from public;
revoke execute on function public.fn_btyeu_huy_khong_xep(uuid, text) from anon;
grant execute on function public.fn_btyeu_huy_khong_xep(uuid, text) to authenticated;
