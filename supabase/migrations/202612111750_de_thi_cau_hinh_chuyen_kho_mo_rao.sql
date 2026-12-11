-- ============================================================================
-- 202612111750_de_thi_cau_hinh_chuyen_kho_mo_rao
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 11/12: "Các câu hình học hiện tại vẫn chưa chuyển sang Giải tích được. Có UI để chuyển kho nhưng click vào ko làm được gì.
--   Rõ ràng t bảo Claude chỉ đề xuất thôi. thì sao lại tự gán luôn câu đấy là Hình để t ko sửa được."
--   Đo 11/12 (451 câu Hình K9 cuối kì, chạy thử rồi huỷ): 256 câu bị _kho_cau_hinh_sang CHẶN — phần lớn vì thứ MÁY tự sinh lúc nhập
--   (bài nhiều ý HHB tách từ câu: 96+; bản luyện máy chép + gán mô hình: 93+), số còn lại vì câu đã dùng ở BTVN / ET / ô chấm / app.
--   Kho của câu lúc nhập chỉ là phán đoán của máy ⇒ người phải đổi được. Luật mới:
--     · thứ máy sinh ra: bản luyện chưa xếp ý vào cây ⇒ gỡ mô hình + bỏ qua; bài nhiều ý chưa dùng / chưa duyệt ⇒ kho rác (mềm); dấu Kho Test người chọn ⇒ bỏ.
--     · câu đã được dùng (tài liệu khác, ô chấm, app, bản sao, Kho trên lớp…) ⇒ KHÔNG chặn: đề thi / đề cương sang mã mới, câu cũ GIỮ (bỏ duyệt) cho lịch sử.
--     · rào cấu trúc giữ nguyên: câu là MỘT Ý của bài nhiều ý · bản sao · thuộc cụm · khối chưa có kho đích.
--   Chỉ thay thân _kho_cau_hinh_sang (cùng chữ ký).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration không đụng dữ liệu. Khi hàm chạy: bài nhiều ý máy tách (chưa dùng, chưa duyệt) + các ý của nó đặt xoa_at (kho rác, khôi phục được);
--   dấu Kho Test nguồn 'chon' của câu bị bỏ qua fn_kho_test_gan(…, false) (xoá một dòng đánh dấu). Không xoá cứng câu nào.
-- ============================================================================

create or replace function public._kho_cau_hinh_sang(p_ma text, p_kho_dich text, p_khoi text, p_phien uuid)
returns text
language plpgsql
set search_path to 'public'
as $function$
declare
  h hinh_hoc_cau_hoi;
  v_ten_dich text := case p_kho_dich when 'hgt' then 'Hình giải tích' when 'dai' then 'Đại số' end;
  v_nx_d text := case p_kho_dich when 'dai' then 'toan' else 'hgt' end;   -- khoá môn của kho_nhan_xet: kho dai = 'toan', kho hgt = 'hgt'
  v_cho_d text; v_co boolean; v_giu text; v_seq integer; v_moi text; v_md jsonb; tl record; v_ch jsonb; bx record; v_bx_dung boolean;
begin
  if v_ten_dich is null then raise exception 'Kho đích phải là dai (Đại số) hoặc hgt (Hình giải tích).'; end if;
  select c.* into h from hinh_hoc_cau_hoi c where c.ma_cau = p_ma for update;
  if not found then raise exception 'Câu % không có ở kho Hình.', p_ma; end if;
  if h.xoa_at is not null then raise exception 'Câu % đang ở kho rác.', p_ma; end if;
  if h.bai_y is not null then raise exception 'Câu % là một ý của bài nhiều ý % — không chuyển riêng một ý.', p_ma, h.bai_y; end if;
  if h.parent_ma_cau is not null then raise exception 'Câu % là bản sao của % — không chuyển riêng bản sao.', p_ma, h.parent_ma_cau; end if;
  if h.ma_cum is not null then raise exception 'Câu % đang thuộc cụm %.', p_ma, h.ma_cum; end if;

  v_cho_d := public._kho_dang_cho(p_kho_dich, p_khoi);
  execute format('select exists (select 1 from %I where ma_dang = $1)', p_kho_dich || '_ban_do') into v_co using v_cho_d;
  if not v_co then raise exception 'Khối % chưa có kho % — không chuyển sang được.', p_khoi, v_ten_dich; end if;

  -- Câu cũ ĐÃ ĐƯỢC DÙNG / có thứ suy ra từ nó ⇒ KHÔNG chặn nữa (Thùy 11/12: "Claude chỉ đề xuất … sao lại tự gán câu đấy là Hình để t ko sửa được"):
  -- đề chuyển sang mã mới, câu cũ GIỮ NGUYÊN (bỏ duyệt) để lịch sử / tài liệu khác vẫn trỏ đúng. Không dùng ở đâu ⇒ câu cũ vào kho rác như trước.
  select string_agg(distinct x.o, ' · ') into v_giu from (
    select 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = p_ma
    union all select 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = p_ma
    union all select 'đã có điểm bài tập' from bt_grades b where b.ma_cau = p_ma
    union all select 'đã nằm trong ca test' from ca_test_cau b where b.ma_cau = p_ma
    union all select 'đã được dùng ở Đấu trường' from dtv_de b where b.ma_cau @> array[p_ma]
    union all select 'đã được dùng ở Đấu trường' from dtv_cau_log b where b.ma_cau = p_ma
    union all select 'đã được dùng ở game' from nt_tang_toc_de b where b.ma_cau @> array[p_ma]
    union all select 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = p_ma
    union all select 'có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = p_ma
    union all select 'có lượt máy chấm' from tln_ai_cham_log b where b.ma_cau = p_ma
    union all select 'có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = p_ma
    union all select 'nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = p_ma
    union all select 'nằm trong «' || left(d.ten, 60) || '»' from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
               where t.ma_cau = p_ma and (d.loai <> 'de_thi' or d.nhanh is not null)
    union all select 'có bản sao' from hinh_hoc_cau_hoi b where b.parent_ma_cau = p_ma and b.xoa_at is null
    union all select 'đã chép lên Kho trên lớp' from hinh_hoc_cau_lop b where b.nguon_ma_cau = p_ma and b.xoa_at is null
    union all select 'đã có form trắc nghiệm' from hinh_hoc_cau_form_tn b where b.ma_cau = p_ma and b.xoa_at is null
    union all select 'có yêu cầu giải' from hinh_hoc_cau_hoi_yeu_cau_giai b where b.ma_cau = p_ma
    union all select 'câu Đúng/Sai đã xếp chủ đề Hình' from hinh_hoc_kho_ds b where b.ma_cau = p_ma
  ) x;

  -- Đúng/Sai: ý mang mã dạng của kho Hình ⇒ dạng chờ kho đích (ý chưa phân dạng ở kho mới).
  if h.loai_cau = 'dung_sai' and jsonb_typeof(h.menh_de) = 'array' then
    select jsonb_agg(case when e ? 'ma_dang' then jsonb_set(e, '{ma_dang}', to_jsonb(v_cho_d)) else e end order by o) into v_md
      from jsonb_array_elements(h.menh_de) with ordinality t(e, o);
  end if;

  -- Mã mới: cùng hai khoá + cùng cách đếm với _kho_cau_chuyen_kho / fn_bdm_nhap_cau (mã không cấp lại, tính cả kho rác).
  perform pg_advisory_xact_lock(hashtextextended('macau:' || p_kho_dich || ':' || v_cho_d, 0));
  perform pg_advisory_xact_lock(hashtext(p_kho_dich || '_cau_hoi:' || v_cho_d));
  execute format($q$select coalesce(max(substr(ma_cau, length($1) + 1)::int), 0) from %I
                    where ma_cau like $1 || '%%' and substr(ma_cau, length($1) + 1) ~ '^[0-9]+$'$q$, p_kho_dich || '_cau_hoi')
    into v_seq using v_cho_d;
  v_moi := v_cho_d || lpad((v_seq + 1)::text, greatest(3, length((v_seq + 1)::text)), '0');

  -- 1) câu mới ở kho đích: chép nguyên nội dung; dạng = dạng chờ kho đích; chưa duyệt.
  execute format($q$
    insert into %I (ma_cau, dang_chinh, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, created_at, nguon, nguon_giai,
                    clone_method, da_duyet, giai_method, kiem_may, kiem_may_at, kiem_may_boi, kiem_may_ghi, dang_ai_de_xuat)
    values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, false, $15, $16, $17, $18, $19, $2)$q$, p_kho_dich || '_cau_hoi')
    using v_moi, v_cho_d, h.loai_cau, h.noi_dung, h.lua_chon, coalesce(v_md, h.menh_de), h.dap_an, h.loi_giai, h.anh_de, h.anh_dap_an,
          h.created_at, h.nguon, h.nguon_giai, h.clone_method, h.giai_method, h.kiem_may, h.kiem_may_at,
          case when h.kiem_may_boi in ('mcq-auto', 'claude_code', 'nguoi') then h.kiem_may_boi end, h.kiem_may_ghi;

  -- 2) đề thi chứa câu: cấu hình đề khoá theo mã câu đổi sang mã mới + khai kho của câu (nhanhByCau) + bump updated_at.
  for tl in select distinct d.id, d.nhanh, d.mon
              from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
             where t.ma_cau = p_ma and d.loai = 'de_thi' and d.nhanh is null loop
    select replace(coalesce(d.cau_hinh, '{}'::jsonb)::text, '"' || p_ma || '"', '"' || v_moi || '"')::jsonb into v_ch from tai_lieu d where d.id = tl.id for update;
    if p_kho_dich = 'hgt' then
      v_ch := jsonb_set(v_ch, '{nhanhByCau}', coalesce(v_ch->'nhanhByCau', '{}'::jsonb) || jsonb_build_object(v_moi, 'hinh_gt'));
    else
      v_ch := v_ch #- array['nhanhByCau', v_moi];   -- đề không khoá nhánh (rào ở trên) ⇒ mặc định là kho Đại
    end if;
    if v_ch::text ~ (p_ma || '([^0-9]|$)') then raise exception 'Câu %: cấu hình đề % còn nhắc mã cũ ở chỗ không tự đổi được.', p_ma, tl.id; end if;
    if public._de_thi_kho(v_ch, tl.nhanh, tl.mon, v_moi) is distinct from p_kho_dich then
      raise exception 'Câu %: đề % không nhận câu ở kho %.', p_ma, tl.id, p_kho_dich;
    end if;
    update tai_lieu d set cau_hinh = v_ch, updated_at = now() where d.id = tl.id;
  end loop;
  update tai_lieu_cau t set ma_cau = v_moi
    from tai_lieu_phan p join tai_lieu d on d.id = p.tai_lieu_id
   where t.phan_id = p.id and t.ma_cau = p_ma and d.loai = 'de_thi' and d.nhanh is null;

  -- 3) thứ đi theo câu: ⭐ Standard · nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa"
  update kho_cau_tag g set kho = p_kho_dich, ma = v_moi where g.kho = 'hinh_hoc' and g.ma = p_ma;
  update kho_hinh_nguon x set kho = p_kho_dich, ma_cau = v_moi where x.kho = 'hinh_hoc' and x.ma_cau = p_ma;
  update kho_hinh_lenh_ve x set kho = p_kho_dich, ma_cau = v_moi where x.kho = 'hinh_hoc' and x.ma_cau = p_ma;
  update kho_nhan_xet x set mon = v_nx_d, ma = v_moi where x.doi_tuong = 'cau' and x.mon = 'hinh_hoc' and x.ma = p_ma;

  -- 3b) bản luyện ở Hình–Luyện (máy chép từ đề): chưa có ý nào xếp vào cây mô hình ⇒ gỡ mô hình + "bỏ qua" (không xoá, khôi phục được);
  --     đã có ý xếp vào cây ⇒ để nguyên (việc thật ở Hình–Luyện, bản luyện là bản chép độc lập).
  for bx in select b.id from hinh_bai b where b.nguon_ma_cau = p_ma and b.bo_qua_at is null
              and not exists (select 1 from hinh_y y where y.bai_id = b.id and y.baitoan_id is not null) loop
    if exists (select 1 from hinh_bai b where b.id = bx.id and b.mo_hinh_id is not null) then perform public.fn_hl_gan_bai_mo_hinh(bx.id, null); end if;
    perform public.fn_hl_bo_qua_bai(bx.id, format('Câu gốc %s đã chuyển sang kho %s (mã mới %s)', p_ma, v_ten_dich, v_moi));
  end loop;
  -- 3c) bài nhiều ý HHB máy tách từ câu này: không ý nào được dùng / duyệt ⇒ cả bài + các ý vào kho rác; có ⇒ để nguyên.
  for bx in select b.ma_bai_y from hinh_hoc_bai_y b where b.ma_cau_goc = p_ma and b.xoa_at is null loop
    select exists (
      select 1 from hinh_hoc_cau_hoi y where y.bai_y = bx.ma_bai_y and y.xoa_at is null and (y.da_duyet
         or exists (select 1 from bai_test_cau u where u.ma_cau = y.ma_cau) or exists (select 1 from gami_session_problems u where u.ma_cau = y.ma_cau)
         or exists (select 1 from bt_grades u where u.ma_cau = y.ma_cau) or exists (select 1 from tu_luyen_dang_lan u where u.ma_cau = y.ma_cau)
         or exists (select 1 from tai_lieu_cau u where u.ma_cau = y.ma_cau) or exists (select 1 from hinh_hoc_cau_lop u where u.nguon_ma_cau = y.ma_cau and u.xoa_at is null)))
      or exists (select 1 from kho_test_cau t where t.kho = 'hinh_hoc' and t.ma = bx.ma_bai_y)
      into v_bx_dung;
    if not v_bx_dung then
      update hinh_hoc_cau_hoi y set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', format('bài %s tách từ câu %s — câu đã chuyển sang kho %s (mã %s)', bx.ma_bai_y, p_ma, v_ten_dich, v_moi), y.kiem_may_ghi)
       where y.bai_y = bx.ma_bai_y and y.xoa_at is null;
      update hinh_hoc_bai_y b set xoa_at = now() where b.ma_bai_y = bx.ma_bai_y;
    end if;
  end loop;
  -- 3d) dấu Kho Test người chọn của câu (dấu "đã thi" bai_test là lịch sử — giữ)
  if exists (select 1 from kho_test_cau t where t.kho = 'hinh_hoc' and t.ma = p_ma and t.nguon = 'chon') then
    perform public.fn_kho_test_gan('hinh_hoc', array[p_ma], false);
  end if;

  -- 4) câu cũ: đã được dùng ⇒ GIỮ (bỏ duyệt, ghi chú mã mới); không ⇒ kho rác (không xoá cứng — mã cũ không cấp lại).
  if v_giu is not null then
    update hinh_hoc_cau_hoi c set da_duyet = false, duyet_boi = null, duyet_at = null,
           kiem_may_ghi = concat_ws(' · ', format('chuyển kho: đề thi / đề cương đã dùng mã mới %s ở kho %s; câu này giữ lại vì %s', v_moi, v_ten_dich, v_giu), c.kiem_may_ghi)
     where c.ma_cau = p_ma;
  end if;
  update hinh_hoc_cau_hoi c set xoa_at = now(),
         kiem_may_ghi = concat_ws(' · ', format('chuyển kho: câu này đã sang kho %s với mã mới %s — KHÔNG khôi phục', v_ten_dich, v_moi), c.kiem_may_ghi)
   where c.ma_cau = p_ma and c.xoa_at is null and v_giu is null;

  -- 5) sổ mã cũ → mới
  insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi, phien_id)
  values ('Toán', p_khoi, 'hinh_hoc', p_ma, p_kho_dich, v_moi, public.current_nhan_su_id(), p_phien);

  return v_moi;
end $function$;
