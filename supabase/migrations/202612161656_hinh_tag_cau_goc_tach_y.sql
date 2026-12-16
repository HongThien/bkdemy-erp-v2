-- ⭐ Standard cho câu Hình của ĐỀ THI / ĐỀ CƯƠNG là CÂU GỐC ĐÃ TÁCH Ý (Thùy báo 16/12: "các hình trong đề thi / đề cương không tích được
-- standard, ấn xong thoát ra vào lại không thấy lưu").
--
-- Gốc lỗi: đề trỏ câu gốc (HHC…), còn kho dùng THẺ Ý (hinh_hoc_bai_y.ma_cau_goc = câu gốc → các ý HHC… có bai_y = HHB…). Câu gốc luôn
-- `rut_khoi_kho = true` (spec-ban-do-toan § Hình–Học "câu GỐC đã tách ý"), nên _kho_test_don_vi('hinh_hoc', câu gốc) xét kho chuẩn
-- trên CHÍNH câu gốc ⇒ loi = 'bài còn ý chưa vào kho chuẩn' ⇒ fn_kho_tag_gan từ chối, màn đề chỉ nhớ lựa chọn tạm (mất khi ra vào lại).
-- Đo 16/12: 702 câu Hình của đề là câu gốc đã tách ý (314 đang hiện "✓ Đã vào kho"); quy về thẻ ý thì 688 gắn được ngay.
--
-- Sửa: đơn vị tag của câu gốc đã tách ý = THẺ Ý của nó (đúng đơn vị ⭐ của bài nhiều ý — spec-kho-cau-hoi §17.2 / §18.2 "Hình–Học bài
-- nhiều ý = CẢ BÀI"), nên ⭐ gắn ở màn đề và ⭐ ở popup kho là MỘT dấu. Chỉ đổi phần danh tính (goc / khoi / loi); 🔁 / 🖼 (nx_*) giữ
-- nguyên theo mã người bấm. _kho_test_don_vi (Kho Test, ⇄ chuyển kho) KHÔNG đổi.
create or replace function public._kho_tag_don_vi(p_kho text, p_ma text, OUT goc text, OUT khoi text, OUT loi text, OUT song boolean,
  OUT nx_doi_tuong text, OUT nx_mon text, OUT nx_ma text[])
 returns record
 language plpgsql
 stable
 set search_path to 'public'
as $function$
declare d record; v_bai_y text; v_don text := p_ma;
begin
  song := false;
  if p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen') then
    -- câu gốc Hình đã tách ý (không phải ý, đã có thẻ ý còn sống) ⇒ đơn vị tag = thẻ ý
    if p_kho = 'hinh_hoc' then
      select y.ma_bai_y into v_don
        from hinh_hoc_cau_hoi c join hinh_hoc_bai_y y on y.ma_cau_goc = c.ma_cau and y.xoa_at is null
       where c.ma_cau = p_ma and c.bai_y is null;
      v_don := coalesce(v_don, p_ma);
    end if;
    select * into d from public._kho_test_don_vi(p_kho, v_don);
    goc := d.goc; khoi := d.khoi; loi := d.loi;
    if goc is null then return; end if;
    if p_kho in ('dai', 'hgt') then
      execute format('select exists (select 1 from %I c where c.ma_cau = $1 and c.xoa_at is null)', p_kho || '_cau_hoi') into song using p_ma;
      nx_doi_tuong := 'cau'; nx_mon := case p_kho when 'dai' then 'toan' else 'hgt' end; nx_ma := array[p_ma];
    elsif p_kho = 'hinh_hoc' then
      -- bài nhiều ý: 🔁 / 🖼 cho MỌI ý còn sống của bài (thẻ là cả bài); câu đơn: đúng câu đó
      select c.bai_y into v_bai_y from hinh_hoc_cau_hoi c where c.ma_cau = p_ma;
      if v_bai_y is null and exists (select 1 from hinh_hoc_bai_y y where y.ma_bai_y = p_ma) then v_bai_y := p_ma; end if;
      if v_bai_y is not null then
        select array_agg(c.ma_cau order by c.nhan_y, c.ma_cau) into nx_ma from hinh_hoc_cau_hoi c where c.bai_y = v_bai_y and c.xoa_at is null;
      else
        select array_agg(c.ma_cau) into nx_ma from hinh_hoc_cau_hoi c where c.ma_cau = p_ma and c.xoa_at is null;
      end if;
      song := coalesce(cardinality(nx_ma), 0) > 0;
      nx_doi_tuong := 'cau'; nx_mon := 'hinh_hoc';
    else
      select b.bo_qua_at is null, array[b.id::text] into song, nx_ma from hinh_bai b where b.ma_bai = p_ma;
      nx_doi_tuong := 'hinh_bai'; nx_mon := 'toan';
    end if;

  elsif p_kho = 'dai_lop' then
    select l.ma_cau, cd.khoi, l.xoa_at is null into goc, khoi, song
      from dai_cau_lop l
      left join dai_bdm_dang_bai db on db.id = l.dang_bai_id left join dai_bdm_nhom n on n.id = db.nhom_id left join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where l.ma_cau = p_ma;
    if goc is null then loi := format('không thấy câu %s trong Kho trên lớp', p_ma); return; end if;
    loi := case when not song then 'câu đã vào kho rác' end;

  elsif p_kho = 'hinh_hoc_lop' then
    select l.ma_cau, b.khoi, l.xoa_at is null into goc, khoi, song
      from hinh_hoc_cau_lop l left join hinh_hoc_bai b on b.ma_bai = l.dang_bai_id where l.ma_cau = p_ma;
    if goc is null then loi := format('không thấy câu %s trong Kho trên lớp', p_ma); return; end if;
    loi := case when not song then 'câu đã vào kho rác' end;

  else
    loi := format('Tag chưa mở cho kho %s', p_kho);
  end if;
end $function$;
