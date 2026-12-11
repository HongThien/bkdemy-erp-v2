-- ============================================================================
-- 202612111601_de_thi_duyet_hinh_mot_duong
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 11/12: "Cương duyệt nhầm 1 câu thành hình học - sau đó duyệt lại hình luyện nhưng hệ thống lưu cả 2 luôn".
--   Mig 202612081808 coi Hình học và Hình luyện là HAI ĐƯỜNG ĐỘC LẬP (một câu ở được cả hai) ⇒ "✎ Duyệt lại" sang đường kia chỉ THÊM,
--   đường cũ vẫn còn (HHC002957: Hình học 08:31 → Hình luyện 08:44, cả hai đang duyệt). Luật mới: MỘT câu MỘT đường — duyệt đường nào
--   thì đường kia được gỡ trong CÙNG lượt ghi:
--     · chọn Hình luyện ⇒ câu Hình–Học bỏ dấu duyệt (giữ bài học đang xếp) + bỏ dấu Kho Test; câu đã chép lên Kho trên lớp ⇒ chặn, gỡ bản chép trước.
--     · chọn Hình học ⇒ bản luyện bỏ duyệt + gỡ khỏi mô hình (về "chưa phân" như lúc mới chép) + bỏ dấu Kho Test;
--       bản luyện đã có ý xếp vào cây mô hình ⇒ chặn, gỡ ở Hình–Luyện trước.
--   Chỉ thay thân MỘT hàm (cùng chữ ký, quyền gọi giữ nguyên).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration không đụng dữ liệu. Khi hàm được gọi: bỏ dấu duyệt (da_duyet = false) của đường còn lại, gỡ mô hình của bản luyện;
--   dấu Kho Test của đường còn lại bị bỏ qua fn_kho_test_gan(…, false) — hàm sẵn có, xoá đúng dòng đánh dấu kho_test_cau (một dấu, không phải dữ liệu câu).
-- ============================================================================

create or replace function public.fn_de_thi_duyet_hinh_vao_kho(p_de uuid, p_ma_cau text, p_loai text, p_dich_id text, p_dich text, p_vai text default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  tl record; h record; mh record; lb record;
  nsu uuid := public.current_nhan_su_id();
  v_khoi text; v_lop text; v_mh uuid; v_bai uuid; v_ma_bai text; r jsonb; v jsonb;
begin
  -- cổng: nhân sự đang đăng nhập + trưởng khối đúng (môn × khối) của đề trở lên; bên dưới kiểm thêm theo khối của bài học / mô hình đích
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if nsu is null then raise exception 'Không xác định được nhân sự duyệt'; end if;
  if p_loai is null or p_loai not in ('hoc', 'luyen') then raise exception 'Chọn Hình học hay Hình luyện trước'; end if;
  if p_dich is null or p_dich not in ('bai_tap', 'test', 'lop') then raise exception 'Kho đích không hợp lệ: %', coalesce(p_dich, '∅'); end if;
  if nullif(btrim(coalesce(p_dich_id, '')), '') is null then
    raise exception '%', case p_loai when 'hoc' then 'Chưa chọn bài học' else 'Chưa chọn mô hình' end;
  end if;
  select t.cau_hinh, t.nhanh, t.mon, t.khoi, t.ten into tl from tai_lieu t where t.id = p_de and t.loai = 'de_thi';
  if not found then raise exception 'Không phải đề thi: %', p_de; end if;
  if not public._truong_khoi_tro_len(tl.mon, tl.khoi) then
    raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt câu vào kho', tl.mon, tl.khoi;
  end if;
  if not exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_de and c.ma_cau = p_ma_cau) then
    raise exception 'Câu % không nằm trong đề này', p_ma_cau;
  end if;
  if public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, p_ma_cau) is distinct from 'hinh_hoc' then
    raise exception 'Câu % không phải câu Hình — duyệt bằng bảng duyệt của câu Đại số / Hình giải tích', p_ma_cau;
  end if;
  select c.* into h from hinh_hoc_cau_hoi c where c.ma_cau = p_ma_cau and c.xoa_at is null;
  if not found then raise exception 'Câu % không còn trong kho', p_ma_cau; end if;

  -- ⇄ MỘT câu MỘT đường (Thùy 11/12): duyệt đường này thì gỡ đường kia — kiểm chỗ vướng TRƯỚC khi ghi gì.
  if p_loai = 'luyen' then
    select string_agg(l.ma_cau, ', ' order by l.created_at) into v_lop from hinh_hoc_cau_lop l where l.nguon_ma_cau = p_ma_cau and l.xoa_at is null;
    if v_lop is not null then
      raise exception 'Câu % đã được chép lên Kho trên lớp (%) ở đường Hình học — gỡ bản chép ở Kho trên lớp trước rồi mới chuyển sang Hình luyện', p_ma_cau, v_lop;
    end if;
    v_lop := null;
  else
    select b.ma_bai into v_ma_bai from hinh_bai b join hinh_y y on y.bai_id = b.id
     where b.nguon_ma_cau = p_ma_cau and b.bo_qua_at is null and y.baitoan_id is not null limit 1;
    if v_ma_bai is not null then
      raise exception 'Bản luyện % của câu này đã được xếp vào cây mô hình ở kho Hình–Luyện — gỡ các ý khỏi cây trước rồi mới chuyển sang Hình học', v_ma_bai;
    end if;
  end if;

  if p_loai = 'hoc' then
    -- ═══ HÌNH HỌC: đích = BÀI HỌC ═══
    if h.bai_y is not null then
      raise exception 'Câu % là một ý của bài nhiều ý % — duyệt cả bài ở kho Hình–Học', p_ma_cau, h.bai_y;
    end if;
    if public._kho_la_dang_cho(p_dich_id) then raise exception 'Bài "chưa phân dạng" không phải bài học — chọn một bài học thật'; end if;
    select b.khoi into v_khoi from hinh_hoc_bai b where b.ma_bai = p_dich_id;
    if not found then raise exception 'Không có bài học %', p_dich_id; end if;
    if not public._truong_khoi_tro_len(tl.mon, v_khoi) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt câu vào bài học này', tl.mon, v_khoi;
    end if;

    if p_dich = 'lop' then
      -- 🏫 Trên lớp: CHÉP lên Kho trên lớp của bài học đã chọn; câu gốc ở lại đề, không đổi gì ở kho bài tập.
      if h.loai_cau = 'dung_sai' then raise exception 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được'; end if;
      if p_vai is null or p_vai not in ('giang', 'luyen') then raise exception 'Chọn vai: bài Giảng hoặc bài Luyện trên lớp'; end if;
      if exists (select 1 from public.fn_kho_tag_cua_ma('hinh_hoc', array[p_ma_cau]) g
                  where jsonb_array_length(coalesce(g.giai_lai -> 'cho', '[]'::jsonb)) > 0
                     or jsonb_array_length(coalesce(g.ve_lai -> 'cho', '[]'::jsonb)) > 0) then
        raise exception 'Câu đang chờ Claude giải lại / vẽ lại hình — xử lý xong mới chép lên Kho trên lớp';
      end if;
      select l.ma_cau into v_lop from hinh_hoc_cau_lop l
       where l.nguon_ma_cau = p_ma_cau and l.dang_bai_id = p_dich_id and l.xoa_at is null order by l.created_at limit 1;
      if v_lop is null then
        select x.ma_cau into v_lop from public.fn_hh_lop_chep_tu_kho(p_dich_id, p_vai, array[p_ma_cau]) x limit 1;
      end if;
      update hinh_hoc_cau_lop set da_duyet = true, duyet_boi = nsu, duyet_at = now() where ma_cau = v_lop and not da_duyet;

    else
      -- 📚 Bài tập / 🎯 Test: câu (cả bản sao) về bài học đã chọn + ký duyệt bằng lõi duyệt kho (kiểm quyền theo khối, ghi nhân chứng đáp số).
      if h.dang_chinh is distinct from p_dich_id then
        perform public.fn_hh_cau_chuyen_dang(p_ma_cau, p_dich_id, true);
      end if;
      perform public.fn_kho_duyet_cau('hinh_hoc', p_ma_cau, nsu, jsonb_build_object('dang_chinh', p_dich_id));
      r := public.fn_kho_test_gan('hinh_hoc', array[p_ma_cau], p_dich = 'test');
      if p_dich = 'test' and jsonb_array_length(coalesce(r -> 'loi', '[]'::jsonb)) > 0 then
        raise exception 'Chưa cho vào Kho Test được: %', r -> 'loi' -> 0 ->> 'loi';
      end if;
    end if;

  else
    -- ═══ HÌNH LUYỆN: đích = MÔ HÌNH luyện ═══
    if p_dich = 'lop' then raise exception 'Hình–Luyện chưa có Kho trên lớp — chọn Kho bài tập hoặc Kho Test'; end if;
    if h.loai_cau is null or h.loai_cau not in ('tu_luan', 'tra_loi_ngan') then
      raise exception 'Kho Hình–Luyện chỉ nhận bài tự luận / trả lời ngắn — câu này duyệt theo Hình học';
    end if;
    begin v_mh := p_dich_id::uuid; exception when others then raise exception 'Mô hình không hợp lệ: %', p_dich_id; end;
    select m.id, m.khoi, m.ma, m.ten into mh from hinh_mo_hinh m
     where m.id = v_mh and m.phan = 'luyen' and m.neo_baitoan_id is null and m.la_mo_hinh;
    if not found then raise exception 'Chỉ duyệt được vào mô hình LUYỆN (mô hình gốc, không phải nhánh)'; end if;
    if mh.khoi is not null and not public._truong_khoi_tro_len(tl.mon, mh.khoi) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt bài vào mô hình này', tl.mon, mh.khoi;
    end if;

    select b.id, b.ma_bai, b.bo_qua_at, b.bo_qua_ly_do into lb from hinh_bai b where b.nguon_ma_cau = p_ma_cau;
    if found then
      if lb.bo_qua_at is not null then
        raise exception 'Bài luyện % của câu này đang ở trạng thái "bỏ qua" (%) — khôi phục ở kho Hình–Luyện rồi duyệt lại',
          lb.ma_bai, coalesce(nullif(btrim(lb.bo_qua_ly_do), ''), 'không ghi lý do');
      end if;
      v_bai := lb.id; v_ma_bai := lb.ma_bai;
    else
      -- chưa có bản luyện ⇒ CHÉP: một bài, MỘT ý chứa trọn đề + trọn lời giải. Đề có mốc a) b) ⇒ cờ cần tách tay (không tách chữ ở DB).
      insert into hinh_bai (de_bai, anh_de, nguon, khoi, trang_thai, nguon_ma_cau, can_tach_tay, loai_cau)
      values (btrim(h.noi_dung), h.anh_de, tl.ten, tl.khoi, 'tam', p_ma_cau,
              h.noi_dung ~ '(^|\s)\*{0,2}a\)\*{0,2}\s' and h.noi_dung ~ '(^|\s)\*{0,2}b\)\*{0,2}\s', h.loai_cau)
      returning id, ma_bai into v_bai, v_ma_bai;
      insert into hinh_y (bai_id, thu_tu, nhan_hien_thi, noi_dung, dap_an, loi_giai, anh_loi_giai)
      values (v_bai, 1, null, btrim(h.noi_dung), h.dap_an, h.loi_giai, h.anh_dap_an);
    end if;
    perform public.fn_hl_gan_bai_mo_hinh(v_bai, v_mh);   -- từ chối nếu ý của bài đã gán vào cây của mô hình khác
    perform public.fn_hl_duyet_bai(v_bai, true);
    r := public.fn_kho_test_gan('hinh_luyen', array[v_ma_bai], p_dich = 'test');
    if p_dich = 'test' and jsonb_array_length(coalesce(r -> 'loi', '[]'::jsonb)) > 0 then
      raise exception 'Chưa cho vào Kho Test được: %', r -> 'loi' -> 0 ->> 'loi';
    end if;
  end if;

  -- ⇄ gỡ đường còn lại (không xoá gì: bỏ dấu duyệt + dấu Kho Test; bản luyện về "chưa phân" như lúc mới chép)
  if p_loai = 'luyen' then
    if h.da_duyet and not public._kho_la_dang_cho(h.dang_chinh) then
      update hinh_hoc_cau_hoi set da_duyet = false, duyet_boi = null, duyet_at = null where ma_cau = p_ma_cau;
    end if;
    if exists (select 1 from kho_test_cau t where t.kho = 'hinh_hoc' and t.ma = p_ma_cau) then
      r := public.fn_kho_test_gan('hinh_hoc', array[p_ma_cau], false);
    end if;
  else
    for lb in select b.id, b.ma_bai from hinh_bai b where b.nguon_ma_cau = p_ma_cau and b.bo_qua_at is null and (b.da_duyet or b.mo_hinh_id is not null) loop
      if exists (select 1 from kho_test_cau t where t.kho = 'hinh_luyen' and t.ma = lb.ma_bai) then
        r := public.fn_kho_test_gan('hinh_luyen', array[lb.ma_bai], false);
      end if;
      perform public.fn_hl_duyet_bai(lb.id, false);
      perform public.fn_hl_gan_bai_mo_hinh(lb.id, null);
    end loop;
  end if;

  select to_jsonb(x) into v from public.fn_de_thi_duyet_hinh(p_de, p_ma_cau) x;
  return v;
end $function$;
