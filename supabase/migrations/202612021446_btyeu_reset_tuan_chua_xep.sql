-- Bổ trợ yếu CA KHỐI: mỗi vòng = 1 TUẦN, 00:00 thứ Hai RESET (Thùy 02/12).
--   "Mỗi vòng bổ trợ yếu là 1 tuần. Lúc 00:00 ngày thứ 2 toàn bộ reset. Những ca chưa được hành động xếp cũng sẽ biến mất
--    và đi vào phần Danh sách bổ trợ của trưởng khối với tag: tuần trước chưa xếp được."
-- THAY luật "case ca khối giữ hạn 14 ngày, KHÔNG reset thứ Hai" (Thùy 16–17/11). Sau giờ (L1) đã reset thứ Hai từ 16/11.
--
-- (1) _btyeu_reset_tuan: chạy 0h mỗi ngày qua bộ điều phối (idempotent, bắt bù nếu lỡ lượt thứ Hai). Với case ca khối `dang_xu`
--     thuộc TUẦN CŨ (tuần của case = lượt duyệt gần nhất gộp vào nó; không có thì ngày mở):
--       · buổi đã xếp của tuần cũ, qua ngày, em không có mặt ⇒ huỷ buổi (trigger sẵn có đóng case "Ca huỷ —").
--       · case CHƯA XẾP (không còn buổi sống) ⇒ đóng `het_han`, ghi chú "Hết tuần — chưa xếp được (reset thứ Hai dd/mm, tự động)".
--     GIỮ: case có em ĐÃ CÓ MẶT chờ TA hoàn tất (nợ, như sau giờ 21/11) · case đã xếp buổi từ thứ Hai này trở đi.
--     Mức của em: không đụng — `_bt_muc_het_tuan` (01h) đưa về L0 khi không còn case mở / lượt duyệt trong tuần.
--     ⚠ HIỆU LỰC TỪ THỨ HAI 07/12/2026: hôm áp (thứ Tư 02/12) có 35 case chưa xếp, đều duyệt tuần 16/11 và 23/11, tuần này chưa có
--       lượt duyệt nào — chạy ngay đêm nay là xoá sạch hàng Cần xếp giữa tuần. Trước mốc đó hàm không làm gì.
-- (2) fn_btk_ds: thêm khoá `chua_xep` cho dòng đã duyệt mà case đóng vì chưa xếp được (reset tự động HOẶC người bấm
--     "Huỷ — không xếp được", mig 202612021434) và em chưa có đề xuất mới / case mới ⇒ màn Danh sách bổ trợ hiện tag
--     "Tuần trước chưa xếp được" + nút Đề xuất lại; các dòng này xếp lên đầu. KHÔNG tạo dòng đề xuất mới (máy không tự đề xuất).
-- Không đổi bảng. Hạn 14 ngày (`btyeu_het_han`) để nguyên — sau reset tuần nó không còn gì để đóng.

create or replace function public._btyeu_reset_tuan(p_ngan_giay integer default 30) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare v_bd timestamptz := clock_timestamp(); v_dau date := public._btnhe_dau_tuan();
  v_moc timestamptz := (v_dau::timestamp at time zone 'Asia/Ho_Chi_Minh');
  v_ly text := 'Hết tuần — chưa xếp được (reset thứ Hai ' || to_char(v_dau, 'DD/MM') || ', tự động)';
  v_buoi int := 0; v_case int := 0; r record;
begin
  if not public._la_tac_vu_nen() then raise exception 'Chỉ tác vụ nền.'; end if;
  if v_dau < date '2026-12-07' then return jsonb_build_object('tuan', v_dau, 'chua_hieu_luc', true); end if;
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
end $$;

revoke execute on function public._btyeu_reset_tuan(integer) from public;
revoke execute on function public._btyeu_reset_tuan(integer) from anon, authenticated;

insert into tinh_san_dang_ky (ma, ten, lenh, chu_ky_phut, gio_chay, uu_tien, ngan_sach_giay, bat, ghi_chu)
values ('btyeu_reset_tuan', 'Bổ trợ yếu ca khối: reset thứ Hai — đóng case tuần cũ chưa xếp được', 'public._btyeu_reset_tuan(30)', 1200, array[0], 16, 30, true,
        'Thùy 02/12 · idempotent · mỗi vòng = 1 tuần · hiệu lực từ thứ Hai 07/12 · chạy sau reset sau giờ (uu_tien 15) và trước _bt_muc_het_tuan (01h)')
on conflict (ma) do update set ten = excluded.ten, lenh = excluded.lenh, chu_ky_phut = excluded.chu_ky_phut, gio_chay = excluded.gio_chay,
  uu_tien = excluded.uu_tien, ngan_sach_giay = excluded.ngan_sach_giay, bat = excluded.bat, ghi_chu = excluded.ghi_chu;

-- ── fn_btk_ds: giữ nguyên thân đang chạy, thêm `chua_xep` + xếp các dòng đó lên đầu ──
create or replace function public.fn_btk_ds(p_mon text, p_khoi text default null, p_so_ngay integer default 14) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare v jsonb; v_moc timestamptz := (public._btnhe_dau_tuan()::timestamp at time zone 'Asia/Ho_Chi_Minh');
begin
  if p_khoi is not null and not (public._btk_la_tk(p_mon, p_khoi) or public._btk_la_tbm(p_mon, p_khoi)) then
    raise exception 'Không có quyền với khối % môn %', p_khoi, p_mon using errcode = '42501';
  end if;
  if p_khoi is null and public.fn_phong_che_do() <> 'tbm' then raise exception 'Chỉ trưởng bộ môn xem mọi khối.' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', dx.id, 'hoc_sinh_id', dx.hoc_sinh_id, 'ho_ten', hs.ho_ten, 'ma_hs', hs.ma_hs, 'lop', l.ten_lop, 'khoi', dx.khoi,
           'nhom', dx.nhom, 'muc', dx.muc, 'uu_tien', dx.uu_tien, 'ghi_chu', dx.ghi_chu, 'trang_thai', dx.trang_thai,
           'ly_do_tra', dx.ly_do_tra, 'so_dang', dx.so_dang, 'case_id', dx.case_id,
           'case_tt', y.trang_thai, 'case_ket_qua', y.ket_qua,
           'chua_xep', cx.j,   /* 02/12: case đóng vì chưa xếp được (reset thứ Hai / người huỷ) và em chưa có lượt mới */
           'tao_at', dx.tao_at, 'tao_ten', nt.ho_ten, 'gui_at', dx.gui_at, 'gui_ten', ng.ho_ten, 'duyet_at', dx.duyet_at, 'duyet_ten', nd.ho_ten,
           'dang_yeu', dy.so_dang_yeu,
           'dy_chon', public._btk_dang_yeu_chon(dx.hoc_sinh_id, dx.mon, dx.nhom),   /* 23/11: dạng yếu TRONG các nhóm đã chọn · dạng yếu lẻ tách riêng */
           'bao_dong', public._btk_bao_dong_tuan(dx.hoc_sinh_id, dx.mon, dx.tao_at),   /* 18/11: chuông trong tuần của đề xuất */
           'lich_su', public._btk_lich_su_hs(dx.hoc_sinh_id, dx.mon),
           'nhom_ls', public._btk_nhom_lich_su(dx.hoc_sinh_id, dx.mon, dx.nhom, dx.id))   /* 23/11: từng nhóm đã được bổ trợ chưa */
         order by dx.khoi, case when cx.j is not null then 0 when dx.trang_thai = 'tra_lai' then 1 when dx.trang_thai = 'nhap' then 2 when dx.trang_thai = 'cho_duyet' then 3 else 4 end, dx.uu_tien desc, hs.ho_ten), '[]'::jsonb)
    into v
    from bo_tro_de_xuat dx
    join hoc_sinh hs on hs.id = dx.hoc_sinh_id
    left join lop l on l.id = dx.lop_id
    left join bo_tro_yeu y on y.id = dx.case_id
    left join nhan_su nt on nt.id = dx.tao_boi left join nhan_su ng on ng.id = dx.gui_boi left join nhan_su nd on nd.id = dx.duyet_boi
    left join dang_yeu_hien_tai dy on dy.hoc_sinh_id = dx.hoc_sinh_id and dy.mon = dx.mon
    left join lateral (
      select jsonb_build_object(
               'nhan', case when dx.duyet_at < v_moc then 'Tuần trước chưa xếp được' else 'Không xếp được' end,
               'ly_do', case when y.ghi_chu_dong like 'Không xếp được — %' then substr(y.ghi_chu_dong, length('Không xếp được — ') + 1) end,
               'tu_dong', y.ghi_chu_dong like 'Hết tuần — chưa xếp được%') as j
       where dx.trang_thai = 'da_duyet' and y.trang_thai = 'hoan_thanh'
         and (y.ghi_chu_dong like 'Hết tuần — chưa xếp được%' or y.ghi_chu_dong like 'Không xếp được — %')
         and not exists (select 1 from bo_tro_de_xuat d2 where d2.hoc_sinh_id = dx.hoc_sinh_id and d2.mon = dx.mon and d2.tao_at > dx.tao_at and d2.trang_thai <> 'huy')
         and not exists (select 1 from bo_tro_yeu y2 where y2.hoc_sinh_id = dx.hoc_sinh_id and y2.mon = dx.mon and y2.trang_thai = 'dang_xu')
    ) cx on true
   where dx.mon = p_mon and (p_khoi is null or dx.khoi = p_khoi)
     and (p_khoi is not null or public._btk_la_tbm(dx.mon, dx.khoi))
     and (dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai')
          or (dx.trang_thai = 'da_duyet' and dx.duyet_at >= now() - make_interval(days => greatest(1, least(coalesce(p_so_ngay, 14), 90)))));
  return v;
end $$;
