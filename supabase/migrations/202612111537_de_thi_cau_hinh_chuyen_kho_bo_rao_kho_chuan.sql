-- ============================================================================
-- 202612111537_de_thi_cau_hinh_chuyen_kho_bo_rao_kho_chuan
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Mig 202612111535 (chuyển câu Hình của đề sang kho Đại / Hình giải tích) chép rào "câu kho chuẩn" của lệnh chuyển Đại ↔ HGT.
--   Ở kho Hình, kho_chuan là cột SUY "câu còn được chọn" (mig 202611130919: không bị rút + (đã duyệt hoặc không bị nghi)) —
--   9.145 / 10.240 câu sống đều true, kể cả câu chưa duyệt ⇒ rào chặn gần như mọi câu (thử 11/12: cả 3 câu lượng giác K9/K11 bị chặn).
--   Bỏ rào này.
--   Rào "đã có bản luyện ở Hình–Luyện" cũng chặn quá tay: 584 câu đề thi có bản luyện CHÉP TỰ ĐỘNG (hinh_bai trạng thái tạm, chưa gán
--   mô hình, chưa duyệt — học sinh không thấy). Nay: bản luyện đã gán mô hình / đã duyệt ⇒ vẫn chặn; bản chép chưa gán ⇒ cho chuyển và
--   đặt bản đó "bỏ qua" bằng fn_hl_bo_qua_bai (bo_qua_at + lý do, không xoá) để câu lượng giác không còn treo ở Hình–Luyện chưa phân.
--   Các rào còn lại giữ nguyên. Chỉ thay thân MỘT hàm.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không — chỉ create or replace một hàm nội bộ; quyền gọi giữ như cũ (đã thu ở mig trước, create or replace không đổi ACL).
--   Khi hàm được gọi: bản luyện chép tự động của câu nhận bo_qua_at + lý do (còn nguyên dòng + ý); không có lệnh delete.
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
  v_cho_d text; v_co boolean; v_vuong text; v_seq integer; v_moi text; v_md jsonb; tl record; v_ch jsonb;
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

  -- Câu đang vướng ở đâu — một lượt cho cả câu (mỗi bảng tra một lần theo mã câu).
  select string_agg(distinct x.o, ' · ') into v_vuong from (
    select 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = p_ma
    union all select 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = p_ma
    union all select 'đã có điểm bài tập (bt_grades)' from bt_grades b where b.ma_cau = p_ma
    union all select 'đã nằm trong ca test (ca_test_cau)' from ca_test_cau b where b.ma_cau = p_ma
    union all select 'đã được dùng (dtv_de)' from dtv_de b where b.ma_cau @> array[p_ma]
    union all select 'đã được dùng (dtv_cau_log)' from dtv_cau_log b where b.ma_cau = p_ma
    union all select 'đã được dùng (nt_tang_toc_de)' from nt_tang_toc_de b where b.ma_cau @> array[p_ma]
    union all select 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = p_ma
    union all select 'đã có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = p_ma
    union all select 'đã có lượt máy chấm (tln_ai_cham_log)' from tln_ai_cham_log b where b.ma_cau = p_ma
    union all select 'đang có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = p_ma
    union all select 'đang nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = p_ma
    union all select 'đang nằm trong tài liệu không phải đề thi («' || left(d.ten, 60) || '») — gỡ câu khỏi tài liệu đó trước'
                from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
               where t.ma_cau = p_ma and (d.loai <> 'de_thi' or d.nhanh is not null)
    union all select 'có bản sao' from hinh_hoc_cau_hoi b where b.parent_ma_cau = p_ma and b.xoa_at is null
    union all select 'đã chép lên Kho trên lớp (' || b.ma_cau || ')' from hinh_hoc_cau_lop b where b.nguon_ma_cau = p_ma and b.xoa_at is null
    union all select 'đã có bản luyện ' || b.ma_bai || ' trong mô hình ở kho Hình–Luyện' from hinh_bai b
               where b.nguon_ma_cau = p_ma and b.bo_qua_at is null and (b.mo_hinh_id is not null or b.da_duyet)
    union all select 'đang nằm trong bài nhiều ý ' || b.ma_bai_y from hinh_hoc_bai_y b where b.ma_cau_goc = p_ma and b.xoa_at is null
    union all select 'đang ở Kho Test — duyệt lại về Kho bài tập trước' from kho_test_cau b where b.kho = 'hinh_hoc' and b.ma = p_ma
    union all select 'đã có form trắc nghiệm' from hinh_hoc_cau_form_tn b where b.ma_cau = p_ma and b.xoa_at is null
    union all select 'đang có yêu cầu giải' from hinh_hoc_cau_hoi_yeu_cau_giai b where b.ma_cau = p_ma
    union all select 'câu Đúng/Sai đã xếp chủ đề' from hinh_hoc_kho_ds b where b.ma_cau = p_ma
  ) x;
  if v_vuong is not null then raise exception 'Câu % %.', p_ma, v_vuong; end if;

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
              from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id where t.ma_cau = p_ma loop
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
  update tai_lieu_cau t set ma_cau = v_moi where t.ma_cau = p_ma;

  -- 3) thứ đi theo câu: ⭐ Standard · nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa"
  update kho_cau_tag g set kho = p_kho_dich, ma = v_moi where g.kho = 'hinh_hoc' and g.ma = p_ma;
  update kho_hinh_nguon x set kho = p_kho_dich, ma_cau = v_moi where x.kho = 'hinh_hoc' and x.ma_cau = p_ma;
  update kho_hinh_lenh_ve x set kho = p_kho_dich, ma_cau = v_moi where x.kho = 'hinh_hoc' and x.ma_cau = p_ma;
  update kho_nhan_xet x set mon = v_nx_d, ma = v_moi where x.doi_tuong = 'cau' and x.mon = 'hinh_hoc' and x.ma = p_ma;

  -- 3b) bản luyện chép tự động (chưa gán mô hình, chưa duyệt — rào ở trên) ⇒ "bỏ qua", không xoá
  for tl in select b.id from hinh_bai b where b.nguon_ma_cau = p_ma and b.bo_qua_at is null loop
    perform public.fn_hl_bo_qua_bai(tl.id, format('Câu gốc %s đã chuyển sang kho %s (mã mới %s)', p_ma, v_ten_dich, v_moi));
  end loop;

  -- 4) câu cũ vào kho rác (không xoá cứng — mã cũ không cấp lại); ghi rõ để không ai khôi phục thành câu trùng.
  update hinh_hoc_cau_hoi c set xoa_at = now(),
         kiem_may_ghi = concat_ws(' · ', format('chuyển kho: câu này đã sang kho %s với mã mới %s — KHÔNG khôi phục', v_ten_dich, v_moi), c.kiem_may_ghi)
   where c.ma_cau = p_ma and c.xoa_at is null;

  -- 5) sổ mã cũ → mới
  insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi, phien_id)
  values ('Toán', p_khoi, 'hinh_hoc', p_ma, p_kho_dich, v_moi, public.current_nhan_su_id(), p_phien);

  return v_moi;
end $function$;
