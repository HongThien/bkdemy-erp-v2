-- ============================================================================
-- 202612151709 — kho_cau_chuyen_kho_mo_rao_dau_duyet
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   15/12: "Đề thi 10 11 không duyệt được các câu hỏi trong phần vector."
--   Chủ đề Véc tơ K10 thuộc kho Hình giải tích; câu vectơ nhập nhầm vào kho Đại số thì màn đề phải CHUYỂN KHO trước khi duyệt
--   (hộp chọn dạng → chủ đề có nhãn "chuyển kho" → fn_kho_cau_chuyen_kho → _kho_cau_chuyen_kho).
--   Lõi _kho_cau_chuyen_kho (mig 202612011640) từ chối mọi câu `da_duyet = true`. Nhưng trước 12/12 nút "✅ Duyệt đề" đặt
--   `da_duyet = true` cho MỌI câu của đề (mig 202612121530 mới bỏ) — kể cả câu còn ở dạng chờ, chưa gán dạng bài. Những câu đó:
--   màn đề coi là CHƯA vào kho (không có ô xanh, không có nút "↩ Gỡ khỏi kho"), DB lại coi là ĐÃ duyệt ⇒ không chuyển kho được ⇒ kẹt.
--   Đo 15/12 (đóng vai trưởng khối Toán 10, chạy thử rồi huỷ): câu vectơ kho Đại chưa mang dấu duyệt chuyển + duyệt được;
--   câu đã mang dấu duyệt bị chặn 100% ở bước chuyển kho. Đang kẹt: 22 câu vectơ K10 ở 17 đề cuối kì I (8 câu trong đó còn vướng
--   rào "đã dùng ở BTVN / giáo trình buổi / bài trên app"). Cùng kiểu dấu duyệt rỗng ở kho Đại: K10 120 câu · K12 539 · K9 36.
--
--   Luật mới của lõi — theo đúng luật Thùy chốt 11/12 cho câu Hình (mig 202612111750: "kho của câu lúc nhập chỉ là phán đoán của máy,
--   người phải đổi được"):
--     · BỎ rào "đã duyệt" và rào "kho chuẩn". Câu còn ở DẠNG CHỜ + chưa gán dạng bài / chưa xếp chủ đề Đ/S + không có bản chép còn sống
--       ở Kho trên lớp = CHƯA ở kho nào, dù mang dấu duyệt (dấu duyệt nội dung của lượt Duyệt đề cũ; `kho_chuan` còn tự true với mọi
--       câu tạo trước ngày bật kho chuẩn). Bản mới ở kho đích luôn `da_duyet = false` — người duyệt lại ở bảng duyệt.
--     · Câu ĐÃ ĐƯỢC DÙNG (bài trên app, ô chấm buổi học, điểm bài tập, ca test, đấu trường, tự luyện, báo lỗi, mẫu đo lọt, đề kiểu cũ,
--       tài liệu không phải đề thi…) ⇒ KHÔNG chặn nữa: đề thi / đề cương trỏ sang mã mới, câu cũ GIỮ NGUYÊN (không vào kho rác,
--       không đổi dấu duyệt — BTVN / buổi học / bài trên app đang dùng nó không bị ảnh hưởng), chỉ thêm ghi chú mã mới.
--     · Đúng/Sai: ý con mang dấu duyệt nhưng còn dạng chờ không chặn nữa (cùng là dấu rỗng của lượt Duyệt đề); ý đã phân dạng vẫn chặn.
--     · Rào GIỮ NGUYÊN (câu đang thật sự được xếp ở kho nguồn, hoặc có thứ làm dở gắn theo mã): kho rác · bản sao · thuộc cụm ·
--       đã có dạng bản đồ cũ · đã gán dạng bài · đã qua kiểm mẫu · Đ/S đã xếp chủ đề · có form trắc nghiệm / điền ô / bổ đề /
--       yêu cầu giải / yêu cầu clone / bản sao · khối chưa có kho đích.
--     · Rào "đã chép sang Kho trên lớp": trước chỉ xét câu kho Đại và tính cả bản chép ĐÃ vào rác ⇒ gỡ bản chép xong vẫn kẹt;
--       câu Hình giải tích (chép lên lớp được từ 08/12, mig 202612081745) lại không bị xét. Nay: xét cả hai kho, chỉ bản chép còn sống.
--     · Thêm rào: câu đã có dòng trong sổ chuyển kho (câu cũ được giữ) không chuyển lần hai — trước đây sẽ nổ unique khó đọc.
--     · Đi theo câu sang mã mới thêm ⭐ Standard (`kho_cau_tag` — câu mang dấu duyệt gắn ⭐ được); dấu Kho Test người chọn của câu bỏ
--       (câu chưa gán dạng không thể đang ở Kho Test; cùng luật 11/12 của câu Hình).
--   Chỉ thay thân MỘT hàm nội bộ (cùng chữ ký, cùng dạng kết quả + khoá mới `giu_cau_cu`). Hai cửa gọi fn_kho_cau_chuyen_kho (màn)
--   và fn_phien_kho_chuyen (bot của phiên Claude) không đổi — cổng trưởng khối đúng khối vẫn ở hai hàm đó.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration KHÔNG đụng dữ liệu (create or replace một hàm + sửa một comment; ACL của hàm giữ nguyên — đã thu quyền người đăng nhập
--   ở mig 202612011640). Khi hàm ĐƯỢC GỌI: câu cũ không được dùng ở đâu nhận xoa_at (kho rác, còn nguyên dòng — như trước);
--   dấu Kho Test nguồn 'chon' của ĐÚNG câu được chuyển bị xoá (một dòng đánh dấu ở kho_test_cau; đo 15/12: 0 câu đang kẹt có dấu này).
--   Không xoá cứng câu nào.
-- ============================================================================

create or replace function public._kho_cau_chuyen_kho(p_ma text[], p_kho_dich text, p_phien uuid) returns jsonb
language plpgsql set search_path to 'public' as $$
declare
  v_nguon text := case p_kho_dich when 'hgt' then 'dai' when 'dai' then 'hgt' end;
  v_ten_dich text := case p_kho_dich when 'hgt' then 'Hình giải tích' else 'Đại số' end;
  v_nx_n text; v_nx_d text;                        -- khoá môn của kho_nhan_xet: kho dai = 'toan', kho hgt = 'hgt'
  v_ma text[]; m text; v_c jsonb; v_khoi text; v_cho_n text; v_cho_d text; v_moi text; v_seq integer; v_md jsonb; v_co boolean;
  v_chan jsonb; v_giu jsonb; v_sql text; tl record; v_ch jsonb; v_da_sang text;
  v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguon is null then raise exception 'Kho đích phải là dai (Đại số) hoặc hgt (Hình giải tích).'; end if;
  v_nx_n := case v_nguon when 'dai' then 'toan' else 'hgt' end;
  v_nx_d := case p_kho_dich when 'dai' then 'toan' else 'hgt' end;
  select coalesce(array_agg(distinct btrim(x)), '{}'::text[]) into v_ma from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '';
  if cardinality(v_ma) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(v_ma) > 50 then raise exception 'Mỗi lượt chuyển tối đa 50 câu.'; end if;

  -- Câu đang vướng ở đâu — tính MỘT lượt cho cả lô (một lần quét mỗi bảng, không quét lại theo từng câu). Hai loại:
  --   chan = true  ⇒ câu đang thật sự được xếp ở kho nguồn / có thứ làm dở gắn theo mã ⇒ TỪ CHỐI câu đó;
  --   chan = false ⇒ câu ĐÃ ĐƯỢC DÙNG ⇒ vẫn chuyển: đề thi sang mã mới, câu cũ GIỮ NGUYÊN cho lịch sử (luật 11/12 của câu Hình).
  v_sql := $q$
    select coalesce(jsonb_object_agg(y.ma_cau, y.ly_do) filter (where y.chan), '{}'::jsonb),
           coalesce(jsonb_object_agg(y.ma_cau, y.ly_do) filter (where not y.chan), '{}'::jsonb)
      from (
      select x.ma_cau, x.chan, string_agg(distinct x.o, ' · ') as ly_do from (
        select b.ma_cau, false as chan, 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'đã có điểm bài tập' from bt_grades b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'đã nằm trong ca test' from ca_test_cau b where b.ma_cau = any($1)
        union all select u.ma, false, 'đã được dùng ở Đấu trường' from dtv_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)   -- cột mảng mã câu
        union all select b.ma_cau, false, 'đã được dùng ở Đấu trường' from dtv_cau_log b where b.ma_cau = any($1)
        union all select u.ma, false, 'đã được dùng ở game' from nt_tang_toc_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)   -- cột mảng mã câu
        union all select b.ma_cau, false, 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'có lượt máy chấm' from tln_ai_cham_log b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = any($1)
        union all select b.ma_cau, false, 'nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = any($1)
        union all select coalesce(b.ma_cau_dai, b.ma_cau_hgt), false, 'nằm trong đề thi kiểu cũ' from toan_de_thi_cau b
                   where b.ma_cau_dai = any($1) or b.ma_cau_hgt = any($1)
        union all select t.ma_cau, false, 'nằm trong «' || left(d.ten, 60) || '»'
                    from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
                   where t.ma_cau = any($1) and (d.loai <> 'de_thi' or d.nhanh is not null)
        union all select b.ma_cau, true, 'đã được xếp vào dạng bài — gỡ dạng trước' from %1$s_bdm_gan_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'đã qua kiểm mẫu' from %1$s_bdm_kiem_mau b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'câu Đúng/Sai đã xếp chủ đề' from %1$s_bdm_kho_ds b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'đã có form trắc nghiệm' from %1$s_cau_form_tn b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'đang có yêu cầu giải' from %1$s_cau_hoi_yeu_cau_giai b where b.ma_cau = any($1)
        union all select b.parent_ma_cau, true, 'có bản sao' from %1$s_cau_hoi b where b.parent_ma_cau = any($1) and b.xoa_at is null
        -- Kho trên lớp là MỘT bảng cho cả câu Đại lẫn câu Hình giải tích; chỉ bản chép CÒN SỐNG mới chặn
        union all select b.nguon_ma_cau, true, 'đang có bản chép ở Kho trên lớp — bấm ↩ Gỡ khỏi kho trước' from dai_cau_lop b
                   where b.nguon_ma_cau = any($1) and b.xoa_at is null
  $q$;
  if v_nguon = 'dai' then
    v_sql := v_sql || $q$
        union all select b.ma_cau, true, 'đã có form điền ô' from dai_cau_form_dien b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'đã gắn bổ đề' from dai_cau_bo_de b where b.ma_cau = any($1)
        union all select b.ma_cau, true, 'đang nằm trong đề xuất câu (dai_de_xuat_cau)' from dai_de_xuat_cau b where b.ma_cau = any($1)
        union all select b.ma_cau_goc, true, 'đang có yêu cầu sinh bản sao' from dai_cau_hoi_yeu_cau_clone b where b.ma_cau_goc = any($1)
        union all select b.parent_ma_cau, true, 'đang có bản sao chờ duyệt' from dai_cau_hoi_clone_cho_duyet b where b.parent_ma_cau = any($1)
    $q$;
  end if;
  v_sql := v_sql || ' ) x group by 1, 2 ) y';
  execute format(v_sql, v_nguon) into v_chan, v_giu using v_ma;

  foreach m in array v_ma loop
    begin
      v_md := null;
      execute format('select to_jsonb(c) from %I c where c.ma_cau = $1 for update', v_nguon || '_cau_hoi') into v_c using m;
      if v_c is null then
        raise exception 'Câu % không có ở kho % — chỉ chuyển được câu đang ở kho %.', m, v_nguon, v_nguon;
      end if;
      if v_c->>'xoa_at' is not null then raise exception 'Câu % đang ở kho rác.', m; end if;
      -- (đã bỏ rào da_duyet / kho_chuan: dấu duyệt mà câu còn ở dạng chờ + chưa gán dạng = dấu duyệt NỘI DUNG, câu chưa ở kho nào — các rào dưới lo phần "đang ở kho")
      if v_c->>'parent_ma_cau' is not null then raise exception 'Câu % là bản sao của % — không chuyển riêng bản sao.', m, v_c->>'parent_ma_cau'; end if;
      if v_c->>'ma_cum' is not null then raise exception 'Câu % đang thuộc cụm %.', m, v_c->>'ma_cum'; end if;
      execute format('select b.khoi from %I b where b.ma_dang = $1', v_nguon || '_ban_do') into v_khoi using v_c->>'dang_chinh';
      if v_khoi is null then raise exception 'Câu %: không xác định được khối (dạng %).', m, v_c->>'dang_chinh'; end if;
      v_cho_n := public._kho_dang_cho(v_nguon, v_khoi);
      v_cho_d := public._kho_dang_cho(p_kho_dich, v_khoi);
      if v_c->>'dang_chinh' is distinct from v_cho_n then
        raise exception 'Câu % đã có dạng % ở kho hiện tại — chỉ chuyển được câu chưa phân dạng.', m, v_c->>'dang_chinh';
      end if;
      -- câu cũ được GIỮ sau lần chuyển trước (đã dùng ở nơi khác) vẫn còn sống ở kho nguồn ⇒ không chuyển lần hai
      select s.ma_moi into v_da_sang from kho_cau_chuyen_kho s where s.kho_cu = v_nguon and s.ma_cu = m;
      if v_da_sang is not null then
        raise exception 'Câu % đã được chuyển sang kho khác với mã mới % — dùng mã mới.', m, v_da_sang;
      end if;
      if v_chan ? m then raise exception 'Câu % %.', m, v_chan->>m; end if;
      execute format('select exists (select 1 from %I where ma_dang = $1)', p_kho_dich || '_ban_do') into v_co using v_cho_d;
      if not v_co then raise exception 'Khối % chưa có kho % (thiếu dạng chờ %).', v_khoi, v_ten_dich, v_cho_d; end if;

      -- Đúng/Sai: 4 ý mang mã dạng chờ của kho cũ ⇒ đổi sang dạng chờ kho đích; ý nào ĐÃ PHÂN DẠNG thì không chuyển.
      -- Ý mang dấu duyệt mà còn dạng chờ không chặn (dấu rỗng của lượt Duyệt đề cũ) — bản mới ở kho đích sinh ý chưa duyệt.
      if v_c->>'loai_cau' = 'dung_sai' then
        if jsonb_typeof(v_c->'menh_de') = 'array' then
          if exists (select 1 from jsonb_array_elements(v_c->'menh_de') e where coalesce(e->>'ma_dang', v_cho_n) <> v_cho_n) then
            raise exception 'Câu Đúng/Sai % đã có ý được phân dạng.', m;
          end if;
          select jsonb_agg(case when e ? 'ma_dang' then jsonb_set(e, '{ma_dang}', to_jsonb(v_cho_d)) else e end order by o) into v_md
            from jsonb_array_elements(v_c->'menh_de') with ordinality t(e, o);
        end if;
        execute format('select exists (select 1 from %I d where d.ma_cau_cha = $1 and d.xoa_at is null and d.dang_chinh <> $2)', v_nguon || '_cau_menh_de')
          into v_co using m, v_cho_n;
        if v_co then raise exception 'Câu Đúng/Sai % đã có ý được phân dạng.', m; end if;
      end if;

      -- Mã mới: cùng hai khoá + cùng cách đếm với fn_bdm_nhap_cau / scripts/kho/_kho_insert.mjs (mã không cấp lại, tính cả kho rác).
      perform pg_advisory_xact_lock(hashtextextended('macau:' || p_kho_dich || ':' || v_cho_d, 0));
      perform pg_advisory_xact_lock(hashtext(p_kho_dich || '_cau_hoi:' || v_cho_d));
      execute format($q$select coalesce(max(substr(ma_cau, length($1) + 1)::int), 0) from %I
                        where ma_cau like $1 || '%%' and substr(ma_cau, length($1) + 1) ~ '^[0-9]+$'$q$, p_kho_dich || '_cau_hoi')
        into v_seq using v_cho_d;
      v_moi := v_cho_d || lpad((v_seq + 1)::text, greatest(3, length((v_seq + 1)::text)), '0');

      -- 1) câu mới ở kho đích: chép nguyên nội dung; dạng = dạng chờ kho đích; CHƯA duyệt (kể cả khi câu cũ mang dấu duyệt); không cha, không cụm.
      execute format($q$
        insert into %I (ma_cau, dang_chinh, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, created_at, nguon, nguon_giai,
                        clone_method, da_duyet, giai_method, loi_giai_ai, dap_an_ai, ai_model, ai_de_xuat_at, kiem_may, kiem_may_at, kiem_may_boi,
                        kiem_may_ghi, dang_ai_de_xuat, kiem_may_lo, ten_de_goc, nguon_loai, muc_cau)
        select $2, $3, loai_cau, noi_dung, lua_chon, coalesce($4, menh_de), dap_an, loi_giai, anh_de, anh_dap_an, created_at, nguon, nguon_giai,
               clone_method, false, giai_method, loi_giai_ai, dap_an_ai, ai_model, ai_de_xuat_at, kiem_may, kiem_may_at, kiem_may_boi,
               kiem_may_ghi, $3, kiem_may_lo, ten_de_goc, nguon_loai, muc_cau
          from %I where ma_cau = $1$q$, p_kho_dich || '_cau_hoi', v_nguon || '_cau_hoi')
        using m, v_moi, v_cho_d, v_md;
      execute format('insert into %I (ma_cau, khuon, nguon, created_at, updated_at) select $2, khuon, nguon, created_at, updated_at from %I where ma_cau = $1',
                     p_kho_dich || '_cau_khuon', v_nguon || '_cau_khuon') using m, v_moi;

      -- 2) ĐỀ THI chứa câu (đề không khoá nhánh): cấu hình đề khoá theo mã câu đổi sang mã mới + khai kho của câu (nhanhByCau) + bump updated_at.
      --    Tài liệu khác (BTVN, giáo trình buổi, ET, sổ tay, đề khoá nhánh…) KHÔNG đổi — vẫn trỏ câu cũ, câu cũ được giữ ở bước 4.
      for tl in select distinct d.id, d.nhanh, d.mon
                  from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
                 where t.ma_cau = m and d.loai = 'de_thi' and d.nhanh is null loop
        select replace(coalesce(d.cau_hinh, '{}'::jsonb)::text, '"' || m || '"', '"' || v_moi || '"')::jsonb into v_ch from tai_lieu d where d.id = tl.id for update;
        if p_kho_dich = 'hgt' then
          v_ch := jsonb_set(v_ch, '{nhanhByCau}', coalesce(v_ch->'nhanhByCau', '{}'::jsonb) || jsonb_build_object(v_moi, 'hinh_gt'));
        else
          v_ch := v_ch #- array['nhanhByCau', v_moi];
        end if;
        if v_ch::text ~ (m || '([^0-9]|$)') then raise exception 'Câu %: cấu hình đề % còn nhắc mã cũ ở chỗ không tự đổi được.', m, tl.id; end if;
        if public._de_thi_kho(v_ch, tl.nhanh, tl.mon, v_moi) is distinct from p_kho_dich then
          raise exception 'Câu %: đề % không nhận câu ở kho %.', m, tl.id, p_kho_dich;
        end if;
        update tai_lieu d set cau_hinh = v_ch, updated_at = now() where d.id = tl.id;
      end loop;
      update tai_lieu_cau t set ma_cau = v_moi
        from tai_lieu_phan p join tai_lieu d on d.id = p.tai_lieu_id
       where t.phan_id = p.id and t.ma_cau = m and d.loai = 'de_thi' and d.nhanh is null;

      -- 3) thứ đi theo câu: ⭐ Standard · nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa"
      update kho_cau_tag g set kho = p_kho_dich, ma = v_moi where g.kho = v_nguon and g.ma = m;
      update kho_hinh_nguon h set kho = p_kho_dich, ma_cau = v_moi where h.kho = v_nguon and h.ma_cau = m;
      update kho_hinh_lenh_ve h set kho = p_kho_dich, ma_cau = v_moi where h.kho = v_nguon and h.ma_cau = m;
      update kho_nhan_xet x set mon = v_nx_d, ma = v_moi where x.doi_tuong = 'cau' and x.mon = v_nx_n and x.ma = m;
      -- 3b) dấu Kho Test NGƯỜI CHỌN của câu: câu rời kho nguồn khi chưa hề gán dạng ⇒ bỏ (dấu "đã thi" là lịch sử — giữ, câu cũ khi đó cũng được giữ)
      delete from kho_test_cau t where t.kho = v_nguon and t.ma = m and t.nguon = 'chon';

      -- 4) câu cũ: đã được dùng ⇒ GIỮ NGUYÊN (không rác, không đổi dấu duyệt), chỉ ghi chú mã mới; không dùng ở đâu ⇒ kho rác
      --    (không xoá cứng — mã cũ không cấp lại); ghi rõ để không ai khôi phục / phân dạng thành câu trùng.
      if v_giu ? m then
        execute format($q$update %I set kiem_may_ghi = concat_ws(' · ', $2, kiem_may_ghi) where ma_cau = $1$q$, v_nguon || '_cau_hoi')
          using m, format('chuyển kho: đề thi / đề cương đã dùng mã mới %s ở kho %s; câu này giữ lại vì %s — KHÔNG phân dạng / duyệt thêm',
                          v_moi, v_ten_dich, v_giu->>m);
      else
        execute format($q$update %I set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', $2, kiem_may_ghi) where ma_cau = $1 and xoa_at is null$q$, v_nguon || '_cau_hoi')
          using m, format('chuyển kho: câu này đã sang kho %s với mã mới %s — KHÔNG khôi phục', v_ten_dich, v_moi);
      end if;

      -- 5) sổ mã cũ → mới
      insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi, phien_id)
      values ('Toán', v_khoi, v_nguon, m, p_kho_dich, v_moi, public.current_nhan_su_id(), p_phien);

      v_ok := v_ok || jsonb_build_object('ma_cau', m, 'ma_moi', v_moi, 'giu_cau_cu', v_giu->>m);   -- giu_cau_cu: null = câu cũ vào kho rác · có chữ = lý do câu cũ được giữ
    exception when others then
      v_loi := v_loi || jsonb_build_object('ma_cau', m, 'loi', sqlerrm);
    end;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

comment on table public.kho_cau_chuyen_kho is 'Sổ chuyển câu giữa các kho Toán: mã cũ → mã mới. Câu cũ vào kho rác, HOẶC được giữ nguyên nếu đã dùng ở nơi khác (BTVN, buổi học, app…) — câu cũ đã có dòng ở đây thì không chuyển lần hai. Chỉ ghi qua các hàm chuyển kho.';
