-- ============================================================================
-- 202612021628 — btyeu_chua_xep_ha_muc_ngay
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 02/12: case đóng vì CHƯA XẾP ĐƯỢC (nút "Huỷ — không xếp được" hoặc reset 00:00 thứ Hai) mà mức L của em
--   còn nguyên ⇒ Dashboard học tập của trưởng khối vẫn ghi "Chờ xếp ca" và khoá ô (fn_dbht_bang / fn_bt_hien_tai_hs:
--   em có hs_level > 0 mà không có case ⇒ dang_bo_tro). Với nút huỷ giữa tuần, lịch 01h KHÔNG hạ mức (đề xuất đã duyệt
--   trong tuần) ⇒ kẹt tới hết tuần. Sửa: hai đường đóng case này hạ mức NGAY trong cùng giao dịch.
--     · fn_btyeu_huy_khong_xep: hạ mức của đúng em × môn đó (nếu em không còn case mở nào khác), ghi hs_level_log.
--     · _btyeu_reset_tuan: cuối lượt gọi _bt_muc_het_tuan() (đúng hàm của lịch 01h) — không chờ lệch 1 giờ.
--   Không tạo hàm mới. Chữ ký, quyền gọi giữ nguyên.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không drop gì. Lúc CHẠY, hai hàm xoá dòng hs_level (kien_thuc) của em bị đóng case — mỗi dòng xoá đều có dòng
--   hs_level_log (level_cu → 0) ghi trước, cùng giao dịch; đây là cách "về L0" sẵn có của _bt_muc_het_tuan.
-- ============================================================================

create or replace function public.fn_btyeu_huy_khong_xep(p_case uuid, p_ly_do text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare y record; v_ly text := nullif(trim(coalesce(p_ly_do, '')), ''); v_ghi text; v_ha int := 0;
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

  -- 02/12: hạ mức ngay (em không còn case mở nào khác của môn này) — Dashboard không còn "Chờ xếp ca", trưởng khối đề xuất lại được
  if not exists (select 1 from bo_tro_yeu o where o.hoc_sinh_id = y.hoc_sinh_id and o.mon = y.mon and o.trang_thai in ('dang_xu', 'nhe_mo')) then
    with ghi as (
      insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
      select l.hoc_sinh_id, l.mon, 'kien_thuc', l.level, null, jsonb_build_object('nguon', 'khong_xep_duoc', 'case_id', p_case), 0, v_ghi, public.jwt_uid()
        from hs_level l where l.hoc_sinh_id = y.hoc_sinh_id and l.mon = y.mon and l.loai = 'kien_thuc'
      returning hoc_sinh_id, mon
    )
    delete from hs_level l using ghi g where l.hoc_sinh_id = g.hoc_sinh_id and l.mon = g.mon and l.loai = 'kien_thuc';
    get diagnostics v_ha = row_count;
  end if;
  return jsonb_build_object('case_id', p_case, 'ghi_chu_dong', v_ghi, 'ha_muc', v_ha > 0);
end $function$;

create or replace function public._btyeu_reset_tuan(p_ngan_giay integer default 30)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v_bd timestamptz := clock_timestamp(); v_dau date := public._btnhe_dau_tuan();
  v_moc timestamptz := (v_dau::timestamp at time zone 'Asia/Ho_Chi_Minh');
  v_ly text := 'Hết tuần — chưa xếp được (reset thứ Hai ' || to_char(v_dau, 'DD/MM') || ', tự động)';
  v_buoi int := 0; v_case int := 0; v_ha int := 0; r record;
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

  -- (c) 02/12: hạ mức ngay (không chờ lịch 01h) — em hết case mở và không có lượt duyệt trong tuần mới ⇒ về L0
  v_ha := public._bt_muc_het_tuan();
  return jsonb_build_object('tuan', v_dau, 'buoi_huy', v_buoi, 'case_dong', v_case, 'ha_muc', v_ha);
end $function$;

update public.tinh_san_dang_ky
   set ghi_chu = 'Thùy 02/12: 00:00 thứ Hai — huỷ buổi tuần cũ không diễn ra, đóng case chưa xếp (het_han, tag "Tuần trước chưa xếp được"), rồi hạ mức ngay (_bt_muc_het_tuan)'
 where ma = 'btyeu_reset_tuan';
