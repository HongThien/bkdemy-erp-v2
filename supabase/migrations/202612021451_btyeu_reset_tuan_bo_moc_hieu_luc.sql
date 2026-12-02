-- Thùy 02/12 "reset luôn bây giờ đi": bỏ mốc "hiệu lực từ 07/12" khỏi _btyeu_reset_tuan (mig 202612021446) — reset tuần chạy ngay từ hôm nay.
-- Thân hàm lấy nguyên từ bản đang chạy, chỉ bỏ đúng 1 dòng mốc. Lượt chạy tay đầu tiên: xem DEVLOG 02/12.

CREATE OR REPLACE FUNCTION public._btyeu_reset_tuan(p_ngan_giay integer DEFAULT 30)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_bd timestamptz := clock_timestamp(); v_dau date := public._btnhe_dau_tuan();
  v_moc timestamptz := (v_dau::timestamp at time zone 'Asia/Ho_Chi_Minh');
  v_ly text := 'Hết tuần — chưa xếp được (reset thứ Hai ' || to_char(v_dau, 'DD/MM') || ', tự động)';
  v_buoi int := 0; v_case int := 0; r record;
begin
  if not public._la_tac_vu_nen() then raise exception 'Chỉ tác vụ nền.'; end if;
  if not pg_try_advisory_xact_lock(hashtext('btyeu_reset_tuan')) then return jsonb_build_object('tuan', v_dau, 'dang_chay', true); end if;

  -- (a) buổi đã xếp của tuần cũ mà không diễn ra ⇒ huỷ (trigger đóng case, ghi chú "Ca huỷ —")
  for r in
    select distinct b.id, b.ngay from buoi_hoc b join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id and hh.bo_tro_yeu_id is not null
     where b.loai = 'bo_tro_yeu' and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and b.ngay < v_dau
       and not exists (select 1 from buoi_hoc_hs h2 where h2.buoi_hoc_id = b.id and h2.diem_danh = 'co_mat')
     order by b.ngay
  loop
    exit when clock_timestamp() - v_bd > make_interval(secs => p_ngan_giay);
    update buoi_hoc set trang_thai = 'huy', ly_do_huy = coalesce(ly_do_huy, 'Không diễn ra — hết tuần (reset thứ Hai ' || to_char(v_dau, 'DD/MM') || ', tự động)'), updated_at = now() where id = r.id;
    v_buoi := v_buoi + 1;
  end loop;

  -- (b) case của tuần cũ CHƯA XẾP (không còn buổi sống nào) ⇒ đóng, về Danh sách bổ trợ của trưởng khối với tag
  for r in
    select y.id from bo_tro_yeu y
     where y.trang_thai = 'dang_xu'
       and coalesce((select max(d.duyet_at) from bo_tro_de_xuat d where d.case_id = y.id and d.trang_thai = 'da_duyet'), y.created_at) < v_moc
       and not exists (select 1 from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
                        where hh.bo_tro_yeu_id = y.id and b.loai = 'bo_tro_yeu' and b.trang_thai = 'mo' and b.danh_gia_xong_at is null)
     order by y.created_at
  loop
    exit when clock_timestamp() - v_bd > make_interval(secs => p_ngan_giay);
    update bo_tro_yeu_dang set dong_at = now() where bo_tro_yeu_id = r.id and dong_at is null;
    update bo_tro_yeu set trang_thai = 'hoan_thanh', hoan_thanh_at = now(), ket_qua = 'het_han', ghi_chu_dong = v_ly
     where id = r.id and trang_thai = 'dang_xu';
    v_case := v_case + 1;
  end loop;
  return jsonb_build_object('tuan', v_dau, 'buoi_huy', v_buoi, 'case_dong', v_case);
end $function$
;

update tinh_san_dang_ky set ghi_chu = 'Thùy 02/12 · idempotent · mỗi vòng = 1 tuần · chạy sau reset sau giờ (uu_tien 15) và trước _bt_muc_het_tuan (01h)' where ma = 'btyeu_reset_tuan';
