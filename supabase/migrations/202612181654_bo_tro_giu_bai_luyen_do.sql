-- Bổ trợ yếu / sau giờ trên app: bấm quay lại rồi "Luyện tiếp" phải vào lại ĐÚNG bài đang dở (Thùy 18/12).
-- Trước: fn_btyeu_luyen_sinh lần gọi nào cũng sinh bài mới ⇒ lỡ tay quay lại là mất bài đang làm.
-- Thân hàm lấy từ pg_get_functiondef bản đang chạy 18/12, chỉ chèn thêm một khối. Chữ ký + quyền giữ nguyên.
CREATE OR REPLACE FUNCTION public.fn_btyeu_luyen_sinh(p_buoi uuid, p_ma_dang text, p_ma_cum text DEFAULT NULL::text, p_so_cau integer DEFAULT 3)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  b record; v_lop uuid; v_cautbl text; v_lttbl text;
  v_tru text[]; v_caus text[]; v_bt uuid; i integer := 0; c text; v_n integer := greatest(1, least(coalesce(p_so_cau, 3), 10));
begin
  select * into b from public._btyeu_buoi(p_buoi);
  if b.buoi_id is null or b.hoc_sinh_id <> v_hs then raise exception 'Không phải ca bổ trợ của em.'; end if;
  if b.trang_thai <> 'mo' or b.ngay <> public._btyeu_today() then raise exception 'Ca này không mở hôm nay.'; end if;
  if b.diem_danh is distinct from 'co_mat' then raise exception 'Chưa điểm danh có mặt.'; end if;
  if exists (select 1 from bai_test where buoi_hoc_id = p_buoi and loai = 'bo_tro_test') then raise exception 'Ca đã đóng — làm bài kiểm tra cuối buổi nhé.'; end if;
  if not exists (select 1 from bo_tro_yeu_dang where bo_tro_yeu_id = b.bo_tro_yeu_id and ma_dang = p_ma_dang) then raise exception 'Dạng không thuộc ca bổ trợ này.'; end if;
  if public._kho_nhanh_cua_dang(b.mon, p_ma_dang) = 'hinh_mo_hinh' then raise exception 'Bài Hình theo mô hình học trên GIẤY với thầy cô — em đưa iPad cho trợ giảng, trợ giảng sẽ in đề và chấm cho em nhé.'; end if; -- 14/10

  -- 18/12 (Thùy): em còn bài luyện DỞ của đúng dạng (đúng cụm nếu vào theo cụm) trong ca này ⇒ trả lại ĐÚNG bài đó, câu đã trả lời giữ nguyên;
  -- chỉ khi đã trả lời hết mọi câu mới sinh bài mới. Bài in giấy (in_giay_at) không tính. Vào "Cả dạng" (p_ma_cum null) ⇒ mọi bài dở của dạng.
  select bt.id, bt.so_cau into v_bt, i from bai_test bt
   where bt.buoi_hoc_id = p_buoi and bt.hoc_sinh_id = v_hs and bt.loai = 'bo_tro' and bt.trang_thai = 'mo' and bt.in_giay_at is null
     and not exists (select 1 from bai_lam bl where bl.bai_test_id = bt.id and bl.trang_thai = 'da_nop')
     and not exists (select 1 from bai_test_cau x where x.bai_test_id = bt.id
                       and (x.ma_dang is distinct from p_ma_dang or (p_ma_cum is not null and x.ma_cum is distinct from p_ma_cum)))
     and exists (select 1 from bai_test_cau x where x.bai_test_id = bt.id
                   and not exists (select 1 from bai_lam bl join bai_lam_cau lc on lc.bai_lam_id = bl.id
                                    where bl.bai_test_id = bt.id and lc.bai_test_cau_id = x.id))
   order by bt.created_at desc limit 1;
  if v_bt is not null then
    return jsonb_build_object('bai_test_id', v_bt, 'so_cau', i, 'da_co', true);
  end if;
  i := 0;

  select hl.lop_id into v_lop from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
    where hl.hoc_sinh_id = v_hs and hl.trang_thai = 'dang_hoc' and l.mon = b.mon order by hl.ngay_vao desc limit 1;
  if v_lop is null then raise exception 'Em chưa ghi danh lớp môn %.', b.mon; end if;

  v_cautbl := public._kho_cau_tbl(b.mon, public._kho_nhanh_cua_dang(b.mon, p_ma_dang)); v_lttbl := public._kho_lt_tbl(b.mon, public._kho_nhanh_cua_dang(b.mon, p_ma_dang)); -- 29/09 nhánh theo dạng
  -- Câu đã gặp trong CA (mọi bài của buổi) — né trước, cạn thì lặp (trong _btyeu_chon_cau).
  select coalesce(array_agg(distinct btc.ma_cau), '{}') into v_tru
    from bai_test bt join bai_test_cau btc on btc.bai_test_id = bt.id where bt.buoi_hoc_id = p_buoi and btc.ma_cau is not null;
  -- 17/10 Thùy: luyện ≠ test cuối ca. Chỉ câu CHƯA gặp trong ca và CHỪA 2 câu của dạng cho test; hết thì ôn lại câu em đã luyện trong ca (KHÔNG lấy câu chừa).
  v_caus := public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, p_ma_cum, v_tru, v_n, 2);
  if coalesce(array_length(v_caus, 1), 0) = 0 then
    select coalesce(array_agg(s.ma_cau), '{}') into v_caus from (
      select btc.ma_cau from bai_test bt join bai_test_cau btc on btc.bai_test_id = bt.id
      where bt.buoi_hoc_id = p_buoi and bt.loai = 'bo_tro' and btc.ma_dang = p_ma_dang and btc.ma_cau is not null and (p_ma_cum is null or btc.ma_cum = p_ma_cum)
      group by btc.ma_cau order by random() limit v_n) s;
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 and coalesce(array_length(public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, p_ma_cum, v_tru, 1, 0), 1), 0) > 0 then
    raise exception 'Dạng này còn quá ít câu trắc nghiệm để tách bài luyện và bài kiểm tra cuối ca — em học dạng này với thầy cô trên giấy nhé.';
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 then raise exception 'Dạng này chưa có câu TRẮC NGHIỆM trong kho — em học dạng này với thầy cô trên giấy nhé (bổ trợ trên app chỉ dùng trắc nghiệm).'; end if;

  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai, buoi_hoc_id)
    values (null, v_lop, v_hs, public._btyeu_today(), 'bo_tro', b.mon, 0, 'mo', p_buoi) returning id into v_bt;
  foreach c in array v_caus loop
    i := i + 1;
    perform public._kho_snapshot_cau(v_bt, v_cautbl, v_lttbl, c, i, p_ma_cum);
  end loop;
  update bai_test set so_cau = i where id = v_bt;
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', i);
end $function$;
