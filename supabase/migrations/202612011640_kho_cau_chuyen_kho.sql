-- ============================================================================
-- 202612011640 — kho_cau_chuyen_kho
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12: "Quyền đổi nhãn hay xử lý câu hỏi trong kho thì trưởng khối phải có rồi" → "Làm lệnh dùng chung".
--   Phiên Claude Toán 10 kẹt 72 câu vectơ nằm ở kho Đại (nhập từ đề thi 01/11, trước khi luật "vectơ K10 ⇒ kho hgt" chốt 15/11):
--   chủ đề Véc tơ thuộc nhánh hgt của bản đồ, DB chặn xếp câu kho Đại vào dạng nhánh hgt, và KHÔNG có thao tác nào (màn lẫn bot)
--   để đổi kho của câu. "Nhãn Đại / Hình giải tích" không phải một cột: là HAI BẢNG (dai_cau_hoi mã T1…, hgt_cau_hoi mã T3…).
--
--   Cách chuyển = đúng cách Thùy đã gật 30/11 cho 9 câu trụ – nón – cầu K9 (kho-rules/dai/lo/k9/chuyen-tru-non-cau-sang-hgt.mjs),
--   nay thành hàm dùng chung: tạo câu MỚI ở kho đích (chép nguyên nội dung, mã mới, dạng chờ của kho đích) → đổi dòng của ĐỀ THI
--   sang mã mới → câu cũ vào KHO RÁC (xoa_at, không xoá cứng, mã cũ không cấp lại) → ghi sổ mã cũ → mới. Đây là NGOẠI LỆ của luật
--   mã gốc bất biến (hai kho hai bảng, mã khác tiền tố), Thùy gật 01/12 cho thành quyền thường trực của trưởng khối đúng khối trở lên.
--
--   Rào (câu nào vướng thì từ chối RIÊNG câu đó, kèm lý do; các câu khác trong lô vẫn chuyển):
--     chỉ câu còn sống · chưa duyệt · câu gốc không có bản sao · không cụm · đang ở DẠNG CHỜ (chưa phân dạng, chưa gán dạng bài,
--     chưa kiểm mẫu, Đ/S chưa xếp chủ đề / chưa ý nào phân dạng) · chưa có form trắc nghiệm / điền ô / bổ đề / yêu cầu giải / clone ·
--     chưa được dùng ở đâu (bài trên app, ô chấm, ca test, tự luyện, báo lỗi…) · nếu nằm trong tài liệu thì chỉ ĐỀ THI (đề thi nhớ kho
--     từng câu ở cau_hinh.nhanhByCau; ET / BTVN / giáo trình có nhiều cấu hình theo mã câu ⇒ không tự chuyển, gỡ câu trước).
--   Dòng phụ của kho cũ (đề xuất dạng, thiếu dạng, từ chối đề xuất, mệnh đề…) Ở LẠI với mã cũ trong kho rác = lịch sử; không xoá gì.
--   Đi theo câu sang mã mới: dòng của đề thi + cấu hình đề theo mã câu · nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa" · khuôn.
--
--   Ba hàm: _kho_cau_chuyen_kho (lõi, nội bộ) · fn_kho_cau_chuyen_kho (người bấm trên màn; cổng trưởng khối đúng khối trở lên) ·
--   fn_phien_kho_chuyen (bot của phiên Claude; service_role, đóng vai người mở phiên, cùng cổng).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration này KHÔNG xoá / sửa dữ liệu nào (chỉ tạo 1 bảng sổ + 3 hàm). Khi hàm ĐƯỢC GỌI: câu cũ nhận xoa_at (kho rác, còn
--   nguyên dòng); không có lệnh delete nào trong thân hàm.
-- ============================================================================

-- ── 1. Sổ mã cũ → mã mới (một bảng dùng chung, có cột kho — không tạo bảng theo nhánh) ─────────────
create table public.kho_cau_chuyen_kho (
  id       bigint generated always as identity primary key,
  mon      text not null check (mon <> ''),
  khoi     text not null,
  kho_cu   text not null check (kho_cu in ('dai', 'hgt')),
  ma_cu    text not null,
  kho_moi  text not null check (kho_moi in ('dai', 'hgt')),
  ma_moi   text not null,
  nguoi    uuid,                                   -- nhan_su.id người ra lệnh (không FK: chỉ để truy vết)
  phien_id uuid,                                   -- phiên Claude nếu bot chạy (không FK: chỉ để truy vết)
  at       timestamptz not null default now(),
  check (kho_cu <> kho_moi),
  unique (kho_cu, ma_cu),
  unique (kho_moi, ma_moi)
);
comment on table public.kho_cau_chuyen_kho is 'Sổ chuyển câu giữa kho Đại ↔ Hình giải tích: mã cũ (đã vào kho rác) → mã mới. Chỉ ghi qua _kho_cau_chuyen_kho (Thùy 01/12).';
alter table public.kho_cau_chuyen_kho enable row level security;
-- Chỉ nhân sự ĐỌC; không có policy ghi ⇒ mọi lệnh ghi đi qua hàm có cổng bên dưới.
create policy kho_cau_chuyen_kho_nhan_su_doc on public.kho_cau_chuyen_kho for select to authenticated using ((select public.la_thanh_vien()));

-- ── 2. Lõi: chuyển một lô câu (≤ 50) sang kho đích. Nội bộ — người gọi đã qua cổng ở 2 hàm bên dưới. ──────────
-- Trả {'ok': [{ma_cau, ma_moi}], 'loi': [{ma_cau, loi}]}. Mỗi câu một khối riêng: câu lỗi không kéo đổ câu khác.
create function public._kho_cau_chuyen_kho(p_ma text[], p_kho_dich text, p_phien uuid) returns jsonb
language plpgsql set search_path to 'public' as $$
declare
  v_nguon text := case p_kho_dich when 'hgt' then 'dai' when 'dai' then 'hgt' end;
  v_ten_dich text := case p_kho_dich when 'hgt' then 'Hình giải tích' else 'Đại số' end;
  v_nx_n text; v_nx_d text;                        -- khoá môn của kho_nhan_xet: kho dai = 'toan', kho hgt = 'hgt'
  v_ma text[]; m text; v_c jsonb; v_khoi text; v_cho_n text; v_cho_d text; v_moi text; v_seq integer; v_md jsonb; v_co boolean;
  v_vuong jsonb; v_sql text; tl record; v_ch jsonb;
  v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguon is null then raise exception 'Kho đích phải là dai (Đại số) hoặc hgt (Hình giải tích).'; end if;
  v_nx_n := case v_nguon when 'dai' then 'toan' else 'hgt' end;
  v_nx_d := case p_kho_dich when 'dai' then 'toan' else 'hgt' end;
  select coalesce(array_agg(distinct btrim(x)), '{}'::text[]) into v_ma from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '';
  if cardinality(v_ma) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(v_ma) > 50 then raise exception 'Mỗi lượt chuyển tối đa 50 câu.'; end if;

  -- Câu đang vướng ở đâu — tính MỘT lượt cho cả lô (một lần quét mỗi bảng, không quét lại theo từng câu).
  v_sql := $q$
    select coalesce(jsonb_object_agg(y.ma_cau, y.ly_do), '{}'::jsonb) from (
      select x.ma_cau, string_agg(distinct x.o, ' · ') as ly_do from (
        select b.ma_cau, 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có điểm bài tập (bt_grades)' from bt_grades b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ca test (ca_test_cau)' from ca_test_cau b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (dtv_de)' from dtv_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)   -- cột mảng mã câu
        union all select b.ma_cau, 'đã được dùng (dtv_cau_log)' from dtv_cau_log b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (nt_tang_toc_de)' from nt_tang_toc_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)   -- cột mảng mã câu
        union all select b.ma_cau, 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có lượt máy chấm (tln_ai_cham_log)' from tln_ai_cham_log b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = any($1)
        union all select coalesce(b.ma_cau_dai, b.ma_cau_hgt), 'đang nằm trong đề thi kiểu cũ (toan_de_thi_cau)' from toan_de_thi_cau b
                   where b.ma_cau_dai = any($1) or b.ma_cau_hgt = any($1)
        union all select t.ma_cau, 'đang nằm trong tài liệu không phải đề thi («' || left(d.ten, 60) || '») — gỡ câu khỏi tài liệu đó trước'
                    from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id
                   where t.ma_cau = any($1) and (d.loai <> 'de_thi' or d.nhanh is not null)
        union all select b.ma_cau, 'đã được xếp vào dạng bài — gỡ dạng trước' from %1$s_bdm_gan_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã qua kiểm mẫu' from %1$s_bdm_kiem_mau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai đã xếp chủ đề' from %1$s_bdm_kho_ds b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có form trắc nghiệm' from %1$s_cau_form_tn b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có yêu cầu giải' from %1$s_cau_hoi_yeu_cau_giai b where b.ma_cau = any($1)
        union all select b.parent_ma_cau, 'có bản sao' from %1$s_cau_hoi b where b.parent_ma_cau = any($1) and b.xoa_at is null
  $q$;
  if v_nguon = 'dai' then
    v_sql := v_sql || $q$
        union all select b.ma_cau, 'đã có form điền ô' from dai_cau_form_dien b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã gắn bổ đề' from dai_cau_bo_de b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong đề xuất câu (dai_de_xuat_cau)' from dai_de_xuat_cau b where b.ma_cau = any($1)
        union all select b.ma_cau_goc, 'đang có yêu cầu sinh bản sao' from dai_cau_hoi_yeu_cau_clone b where b.ma_cau_goc = any($1)
        union all select b.parent_ma_cau, 'đang có bản sao chờ duyệt' from dai_cau_hoi_clone_cho_duyet b where b.parent_ma_cau = any($1)
        union all select b.nguon_ma_cau, 'đã được chép sang kho trên lớp' from dai_cau_lop b where b.nguon_ma_cau = any($1)
    $q$;
  end if;
  v_sql := v_sql || ' ) x group by 1 ) y';
  execute format(v_sql, v_nguon) into v_vuong using v_ma;

  foreach m in array v_ma loop
    begin
      v_md := null;
      execute format('select to_jsonb(c) from %I c where c.ma_cau = $1 for update', v_nguon || '_cau_hoi') into v_c using m;
      if v_c is null then
        raise exception 'Câu % không có ở kho % — chỉ chuyển được câu đang ở kho %.', m, v_nguon, v_nguon;
      end if;
      if v_c->>'xoa_at' is not null then raise exception 'Câu % đang ở kho rác.', m; end if;
      if (v_c->>'da_duyet')::boolean then raise exception 'Câu % đã duyệt vào kho — chỉ chuyển được câu chưa duyệt.', m; end if;
      if coalesce((v_c->>'kho_chuan')::boolean, false) then raise exception 'Câu % đang là câu kho chuẩn.', m; end if;
      if v_c->>'parent_ma_cau' is not null then raise exception 'Câu % là bản sao của % — không chuyển riêng bản sao.', m, v_c->>'parent_ma_cau'; end if;
      if v_c->>'ma_cum' is not null then raise exception 'Câu % đang thuộc cụm %.', m, v_c->>'ma_cum'; end if;
      execute format('select b.khoi from %I b where b.ma_dang = $1', v_nguon || '_ban_do') into v_khoi using v_c->>'dang_chinh';
      if v_khoi is null then raise exception 'Câu %: không xác định được khối (dạng %).', m, v_c->>'dang_chinh'; end if;
      v_cho_n := public._kho_dang_cho(v_nguon, v_khoi);
      v_cho_d := public._kho_dang_cho(p_kho_dich, v_khoi);
      if v_c->>'dang_chinh' is distinct from v_cho_n then
        raise exception 'Câu % đã có dạng % ở kho hiện tại — chỉ chuyển được câu chưa phân dạng.', m, v_c->>'dang_chinh';
      end if;
      if v_vuong ? m then raise exception 'Câu % %.', m, v_vuong->>m; end if;
      execute format('select exists (select 1 from %I where ma_dang = $1)', p_kho_dich || '_ban_do') into v_co using v_cho_d;
      if not v_co then raise exception 'Khối % chưa có kho % (thiếu dạng chờ %).', v_khoi, v_ten_dich, v_cho_d; end if;

      -- Đúng/Sai: 4 ý mang mã dạng chờ của kho cũ ⇒ đổi sang dạng chờ kho đích; ý nào đã phân dạng / đã duyệt thì không chuyển.
      if v_c->>'loai_cau' = 'dung_sai' then
        if jsonb_typeof(v_c->'menh_de') = 'array' then
          if exists (select 1 from jsonb_array_elements(v_c->'menh_de') e where coalesce(e->>'ma_dang', v_cho_n) <> v_cho_n) then
            raise exception 'Câu Đúng/Sai % đã có ý được phân dạng.', m;
          end if;
          select jsonb_agg(case when e ? 'ma_dang' then jsonb_set(e, '{ma_dang}', to_jsonb(v_cho_d)) else e end order by o) into v_md
            from jsonb_array_elements(v_c->'menh_de') with ordinality t(e, o);
        end if;
        execute format('select exists (select 1 from %I d where d.ma_cau_cha = $1 and d.xoa_at is null and (d.da_duyet or d.dang_chinh <> $2))', v_nguon || '_cau_menh_de')
          into v_co using m, v_cho_n;
        if v_co then raise exception 'Câu Đúng/Sai % đã có ý được duyệt / phân dạng.', m; end if;
      end if;

      -- Mã mới: cùng hai khoá + cùng cách đếm với fn_bdm_nhap_cau / scripts/kho/_kho_insert.mjs (mã không cấp lại, tính cả kho rác).
      perform pg_advisory_xact_lock(hashtextextended('macau:' || p_kho_dich || ':' || v_cho_d, 0));
      perform pg_advisory_xact_lock(hashtext(p_kho_dich || '_cau_hoi:' || v_cho_d));
      execute format($q$select coalesce(max(substr(ma_cau, length($1) + 1)::int), 0) from %I
                        where ma_cau like $1 || '%%' and substr(ma_cau, length($1) + 1) ~ '^[0-9]+$'$q$, p_kho_dich || '_cau_hoi')
        into v_seq using v_cho_d;
      v_moi := v_cho_d || lpad((v_seq + 1)::text, greatest(3, length((v_seq + 1)::text)), '0');

      -- 1) câu mới ở kho đích: chép nguyên nội dung; dạng = dạng chờ kho đích; chưa duyệt; không cha, không cụm.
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

      -- 2) đề thi chứa câu: cấu hình đề khoá theo mã câu (nhãn câu, cảnh báo câu…) đổi sang mã mới + khai kho của câu (nhanhByCau) + bump updated_at.
      for tl in select distinct d.id, d.nhanh, d.mon
                  from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id where t.ma_cau = m loop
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
      update tai_lieu_cau t set ma_cau = v_moi where t.ma_cau = m;

      -- 3) thứ đi theo câu: nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa"
      update kho_hinh_nguon h set kho = p_kho_dich, ma_cau = v_moi where h.kho = v_nguon and h.ma_cau = m;
      update kho_hinh_lenh_ve h set kho = p_kho_dich, ma_cau = v_moi where h.kho = v_nguon and h.ma_cau = m;
      update kho_nhan_xet x set mon = v_nx_d, ma = v_moi where x.doi_tuong = 'cau' and x.mon = v_nx_n and x.ma = m;

      -- 4) câu cũ vào kho rác (không xoá cứng — mã cũ không cấp lại); ghi rõ để không ai khôi phục thành câu trùng.
      execute format($q$update %I set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', $2, kiem_may_ghi) where ma_cau = $1 and xoa_at is null$q$, v_nguon || '_cau_hoi')
        using m, format('chuyển kho: câu này đã sang kho %s với mã mới %s — KHÔNG khôi phục', v_ten_dich, v_moi);

      -- 5) sổ mã cũ → mới
      insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi, phien_id)
      values ('Toán', v_khoi, v_nguon, m, p_kho_dich, v_moi, public.current_nhan_su_id(), p_phien);

      v_ok := v_ok || jsonb_build_object('ma_cau', m, 'ma_moi', v_moi);
    exception when others then
      v_loi := v_loi || jsonb_build_object('ma_cau', m, 'loi', sqlerrm);
    end;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- ── 3. Người bấm trên màn: trưởng khối ĐÚNG KHỐI của từng câu trở lên (cùng cổng với duyệt câu vào kho) ───────────
create function public.fn_kho_cau_chuyen_kho(p_ma_cau text[], p_kho_dich text) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare v_nguon text := case p_kho_dich when 'hgt' then 'dai' when 'dai' then 'hgt' end; v_khoi text[]; k text;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if v_nguon is null then raise exception 'Kho đích phải là dai (Đại số) hoặc hgt (Hình giải tích).'; end if;
  if coalesce(cardinality(p_ma_cau), 0) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(p_ma_cau) > 50 then raise exception 'Mỗi lượt chuyển tối đa 50 câu.'; end if;
  execute format('select array_agg(distinct b.khoi) from %I c join %I b on b.ma_dang = c.dang_chinh where c.ma_cau = any($1)', v_nguon || '_cau_hoi', v_nguon || '_ban_do')
    into v_khoi using p_ma_cau;
  if v_khoi is null then raise exception 'Không thấy câu nào trong danh sách ở kho %.', v_nguon; end if;
  foreach k in array v_khoi loop
    if not public._truong_khoi_tro_len('Toán', k) then
      raise exception 'Chỉ trưởng khối Toán khối % (hoặc cấp trên) được chuyển câu sang kho khác.', k using errcode = '42501';
    end if;
  end loop;
  return public._kho_cau_chuyen_kho(p_ma_cau, p_kho_dich, null);
end $$;

-- ── 4. Bot của phiên Claude: {"sang": "hgt" | "dai", "ma_cau": ["…", …]} — đóng vai người mở phiên, cùng cổng trưởng khối ──
create function public.fn_phien_kho_chuyen(p_phien uuid, p_ds jsonb) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare
  v_p claude_phien; v_dich text := p_ds->>'sang'; v_nguon text; v_ma text[] := '{}'; m text; c record;
  v_kq jsonb := jsonb_build_object('ok', '[]'::jsonb, 'loi', '[]'::jsonb); v_loi jsonb := '[]'::jsonb; v_ra jsonb;
begin
  v_p := public._phien_kho_vao(p_phien);
  if not public._truong_khoi_tro_len(v_p.mon, v_p.khoi) then
    raise exception 'Chuyển câu sang kho khác: chỉ khi người mở phiên là trưởng khối % khối % trở lên.', v_p.mon, v_p.khoi using errcode = '42501';
  end if;
  v_nguon := case v_dich when 'hgt' then 'dai' when 'dai' then 'hgt' end;
  if v_nguon is null then raise exception 'Cần "sang": "hgt" (Hình giải tích) hoặc "dai" (Đại số).'; end if;
  if jsonb_typeof(p_ds->'ma_cau') is distinct from 'array' or jsonb_array_length(p_ds->'ma_cau') = 0 then raise exception 'Cần "ma_cau": mảng mã câu.'; end if;
  if jsonb_array_length(p_ds->'ma_cau') > 50 then raise exception 'Mỗi lô tối đa 50 câu.'; end if;
  for m in select distinct btrim(e) from jsonb_array_elements_text(p_ds->'ma_cau') e where btrim(e) <> '' loop
    begin
      select * into c from public._phien_kho_cau(v_p, m);   -- đúng môn + đúng khối của phiên
      if c.nhanh is distinct from v_nguon then
        raise exception 'Câu % đang ở kho %, không phải kho % — không chuyển sang % được.', m, c.nhanh, v_nguon, v_dich;
      end if;
      v_ma := v_ma || m;
    exception when others then
      v_loi := v_loi || jsonb_build_object('ma_cau', m, 'loi', sqlerrm);
    end;
  end loop;
  if cardinality(v_ma) > 0 then v_kq := public._kho_cau_chuyen_kho(v_ma, v_dich, p_phien); end if;
  v_loi := v_loi || (v_kq->'loi');
  v_ra := jsonb_build_object('ok', jsonb_array_length(v_kq->'ok'), 'loi', jsonb_array_length(v_loi), 'chuyen', v_kq->'ok', 'chi_tiet', v_loi);
  insert into claude_phien_ghi (phien_id, viec, tham_so, ket_qua) values (p_phien, 'kho_chuyen', p_ds, v_ra);
  return v_ra;
end $$;

-- Hàm lõi + hàm của bot không phải cửa của màn ⇒ thu quyền gọi của người đăng nhập; bot gọi bằng service_role.
revoke execute on function public._kho_cau_chuyen_kho(text[], text, uuid), public.fn_phien_kho_chuyen(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.fn_phien_kho_chuyen(uuid, jsonb) to service_role;
