-- ⇄ Chuyển kho: câu HÌNH GIẢI TÍCH chuyển được từ Kho bài tập / Kho Test sang Kho trên lớp, y như Đại số
-- (Thùy 08/12: "Sao lại đóng chuyển kho nhỉ. Mở ra bình thường như đại số thôi chứ").
--
-- Trước: `fn_kho_cau_chuyen_3kho` raise "Hình giải tích chưa có Kho trên lớp". Thực tế Kho trên lớp là MỘT bảng `dai_cau_lop`
-- khoá theo dạng bài của bản đồ chung (nhánh toan · hgt); chiều ngược (`_kho3_ra_lop`: lớp → bài tập) đã nhận nhánh hgt từ trước.
-- Migration này CHỈ đổi 3 hàm (không bảng, không trigger, không dữ liệu); luật chuyển giữ nguyên như Đại số (spec-kho-cau-hoi §17.4):
-- câu nhận mã mới LOP…, câu cũ vào kho rác, câu đã dùng thì không chuyển, người chuyển phải là trưởng khối đúng khối.
--   1. fn_kho_cau_chuyen_3kho — bỏ dòng chặn kho `hgt` (Hình–Luyện vẫn chặn: chưa có Kho trên lớp).
--   2. _kho3_vuong            — bảng lớp của kho `hgt` = `dai_cau_lop`; rào riêng của kho hgt (đề thi kiểu cũ · kiểm mẫu phân dạng · Đúng/Sai theo chủ đề).
--                               Trước đây nhánh "khác dai" mặc định là Hình–Học ⇒ gọi với 'hgt' sẽ tra bảng không tồn tại.
--   3. _kho3_vao_lop          — kho `hgt` ghi vào `dai_cau_lop` (khoá kho 'dai_lop' cho ⭐ / nhãn hình / lệnh vẽ), dạng lấy từ `hgt_bdm_gan_cau`.

-- ── 1 ────────────────────────────────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.fn_kho_cau_chuyen_3kho(p_kho text, p_ma text[], p_dich text, p_vai text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_nguoi uuid := public.current_nhan_su_id();
  v_ma text[]; m text; d record; v_r jsonb; v_moi text; v_moi_ds text[];
  v_dv jsonb := '[]'::jsonb; v_tat text[] := '{}'; v_da text[] := '{}'; v_vuong jsonb; u jsonb; v_ds text[];
  v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if p_kho is null or p_kho not in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen', 'dai_lop', 'hinh_hoc_lop') then
    raise exception 'Chuyển kho chưa mở cho kho %.', coalesce(p_kho, '∅');
  end if;
  if p_dich is null or p_dich not in ('bai_tap', 'test', 'lop') then raise exception 'Kho đích phải là bai_tap · test · lop.'; end if;
  if p_dich = 'lop' and coalesce(p_vai, '') not in ('giang', 'luyen') then raise exception 'Sang Kho trên lớp phải chọn vai: giang (📘 Bài giảng) hoặc luyen (✏ Luyện trên lớp).'; end if;
  select coalesce(array_agg(distinct btrim(x)), '{}'::text[]) into v_ma from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '';
  if cardinality(v_ma) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(v_ma) > 50 then raise exception 'Mỗi lượt chuyển tối đa 50 câu / bài.'; end if;

  -- (a) Bài tập ⇄ Test: giữ mã — dùng thẳng lõi Kho Test (cùng cổng trưởng khối, cùng đơn vị họ / bài)
  if p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen') and p_dich in ('bai_tap', 'test') then
    v_r := public.fn_kho_test_gan(p_kho, v_ma, p_dich = 'test');
    return jsonb_build_object(
      'ok',  coalesce((select jsonb_agg(jsonb_build_object('ma', e->>'ma', 'ma_moi', '[]'::jsonb)) from jsonb_array_elements(v_r->'ok') e), '[]'::jsonb),
      'loi', coalesce(v_r->'loi', '[]'::jsonb));
  end if;

  -- (b) Trên lớp → Bài tập / Test: từng câu một
  if p_kho in ('dai_lop', 'hinh_hoc_lop') then
    if p_dich = 'lop' then raise exception 'Câu đang ở Kho trên lớp — đổi Giảng / Luyện bằng nút ⇄ vai trong 🏫.'; end if;
    foreach m in array v_ma loop
      begin
        v_moi := public._kho3_ra_lop(p_kho, m, p_dich = 'test', v_nguoi);
        v_ok := v_ok || jsonb_build_object('ma', m, 'ma_moi', jsonb_build_array(v_moi));
      exception when others then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', sqlerrm);
      end;
    end loop;
    return jsonb_build_object('ok', v_ok, 'loi', v_loi);
  end if;

  -- (c) Bài tập / Test → Trên lớp
  -- Hình giải tích: Kho trên lớp là bảng chung dai_cau_lop (khoá theo dạng bài của bản đồ chung) ⇒ chuyển được như Đại số (Thùy 08/12)
  if p_kho = 'hinh_luyen' then
    raise exception 'Hình–Luyện chưa có Kho trên lớp — chỉ chuyển được giữa Kho bài tập và Kho Test.';
  end if;
  -- c1) quy về đơn vị (câu đơn / cả chuỗi Hình), xét quyền theo khối của đơn vị
  foreach m in array v_ma loop
    select * into d from public._kho_test_don_vi(p_kho, m);
    if d.goc is null then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', coalesce(d.loi, 'không thấy câu'));
    elsif d.goc = any(v_da) then
      continue;                                                          -- hai ý của cùng một bài trong lô ⇒ chuyển một lần
    elsif d.khoi is null or not public._truong_khoi_tro_len('Toán', d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', case when d.khoi is null then coalesce(d.loi, 'không xác định được khối')
                                                              else format('chỉ trưởng khối Toán khối %s (hoặc cấp trên) được chuyển', d.khoi) end);
    else
      if p_kho = 'hinh_hoc' and exists (select 1 from hinh_hoc_cau_hoi c where c.ma_cau = m and c.parent_ma_cau is not null) then
        v_ds := array[m];                                                -- bản sao ⇒ rào "chỉ chuyển câu gốc" ở _kho3_vao_lop
      elsif p_kho = 'hinh_hoc' then
        select array_agg(c.ma_cau order by c.nhan_y, c.ma_cau) into v_ds from hinh_hoc_cau_hoi c
         where c.xoa_at is null and (c.bai_y = d.goc or (c.bai_y is null and c.ma_cau = d.goc));
      else
        v_ds := array[m];
      end if;
      if coalesce(cardinality(v_ds), 0) = 0 then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', 'bài không còn câu sống');
      else
        v_da := v_da || d.goc;
        v_tat := v_tat || v_ds;
        v_dv := v_dv || jsonb_build_object('ma', m, 'goc', d.goc, 'khoi', d.khoi, 'ds', to_jsonb(v_ds));
      end if;
    end if;
  end loop;
  -- c2) vướng: một lượt cho cả lô
  v_vuong := case when cardinality(v_tat) > 0 then public._kho3_vuong(p_kho, v_tat) else '{}'::jsonb end;
  -- c3) chuyển từng đơn vị
  for u in select * from jsonb_array_elements(v_dv) loop
    begin
      select array_agg(x) into v_ds from jsonb_array_elements_text(u->'ds') x;
      v_moi_ds := public._kho3_vao_lop(p_kho, u->>'ma', p_vai, v_nguoi, v_vuong, v_ds, u->>'goc', u->>'khoi');
      v_ok := v_ok || jsonb_build_object('ma', u->>'ma', 'ma_moi', to_jsonb(v_moi_ds));
    exception when others then
      v_loi := v_loi || jsonb_build_object('ma', u->>'ma', 'loi', sqlerrm);
    end;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $function$;

-- ── 2 ────────────────────────────────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public._kho3_vuong(p_tbl text, p_ma text[])
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'public'
AS $function$
declare v_sql text; v jsonb; v_nx text := case p_tbl when 'dai' then 'toan' else p_tbl end;
  v_lop text := case p_tbl when 'hgt' then 'dai' else p_tbl end || '_cau_lop';   -- Hình giải tích dùng chung Kho trên lớp với Đại số
begin
  v_sql := $q$
    select coalesce(jsonb_object_agg(y.ma_cau, y.ly_do), '{}'::jsonb) from (
      select x.ma_cau, string_agg(distinct x.o, ' · ') as ly_do from (
        select b.ma_cau, 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có điểm bài tập' from bt_grades b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ca test' from ca_test_cau b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (đấu trường)' from dtv_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)
        union all select b.ma_cau, 'đã được dùng (đấu trường)' from dtv_cau_log b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (game tăng tốc)' from nt_tang_toc_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)
        union all select b.ma_cau, 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có lượt máy chấm' from tln_ai_cham_log b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = any($1)
        union all select t.ma_cau, 'đang nằm trong tài liệu «' || left(d.ten, 60) || '»'
                    from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id where t.ma_cau = any($1)
        union all select n.ma, 'đang có nhận xét / 🔁 / 🖼 chờ xử lý' from kho_nhan_xet n
                   where n.doi_tuong = 'cau' and n.mon = $2 and n.ma = any($1)
                     and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)
        union all select b.ma_cau, 'đã có form trắc nghiệm' from %1$s_cau_form_tn b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có yêu cầu giải' from %1$s_cau_hoi_yeu_cau_giai b where b.ma_cau = any($1)
        union all select b.parent_ma_cau, 'có bản sao' from %1$s_cau_hoi b where b.parent_ma_cau = any($1) and b.xoa_at is null
        union all select b.nguon_ma_cau, 'đã có bản chép ở Kho trên lớp (📋)' from %2$s b where b.nguon_ma_cau = any($1) and b.xoa_at is null
  $q$;
  if p_tbl = 'dai' then
    v_sql := v_sql || $q$
        union all select coalesce(b.ma_cau_dai, b.ma_cau_hgt), 'đang nằm trong đề thi kiểu cũ' from toan_de_thi_cau b where b.ma_cau_dai = any($1) or b.ma_cau_hgt = any($1)
        union all select b.ma_cau, 'đã qua kiểm mẫu phân dạng' from dai_bdm_kiem_mau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai xếp theo chủ đề' from dai_bdm_kho_ds b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có form điền ô' from dai_cau_form_dien b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã gắn bổ đề' from dai_cau_bo_de b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong đề xuất câu' from dai_de_xuat_cau b where b.ma_cau = any($1)
        union all select b.ma_cau_goc, 'đang có yêu cầu sinh bản sao' from dai_cau_hoi_yeu_cau_clone b where b.ma_cau_goc = any($1)
        union all select b.parent_ma_cau, 'đang có bản sao chờ duyệt' from dai_cau_hoi_clone_cho_duyet b where b.parent_ma_cau = any($1)
    $q$;
  elsif p_tbl = 'hgt' then
    v_sql := v_sql || $q$
        union all select coalesce(b.ma_cau_hgt, b.ma_cau_dai), 'đang nằm trong đề thi kiểu cũ' from toan_de_thi_cau b where b.ma_cau_dai = any($1) or b.ma_cau_hgt = any($1)
        union all select b.ma_cau, 'đã qua kiểm mẫu phân dạng' from hgt_bdm_kiem_mau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai xếp theo chủ đề' from hgt_bdm_kho_ds b where b.ma_cau = any($1)
    $q$;
  else
    v_sql := v_sql || $q$
        union all select b.ma_cau, 'đã có sơ đồ lời giải' from hinh_hoc_cau_so_do b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai xếp theo chủ đề' from hinh_hoc_kho_ds b where b.ma_cau = any($1)
    $q$;
  end if;
  v_sql := v_sql || ' ) x where x.ma_cau is not null group by 1 ) y';
  execute format(v_sql, p_tbl, v_lop) into v using p_ma, v_nx;
  return v;
end $function$;

-- ── 3 ────────────────────────────────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public._kho3_vao_lop(p_kho text, p_ma text, p_vai text, p_nguoi uuid, p_vuong jsonb, p_ds text[], p_goc text, p_khoi text)
 RETURNS text[]
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare
  v_goc_lop text := case p_kho when 'hgt' then 'dai' else p_kho end;   -- Hình giải tích dùng chung Kho trên lớp với Đại số (mã LOP…)
  v_lop text := v_goc_lop || '_cau_lop'; v_kho_lop text := v_goc_lop || '_lop';
  v_c jsonb; v_dang text; v_tt int; m text; v_moi text; v_out text[] := '{}'; v_vuong text;
begin
  -- rào cho CẢ đơn vị trước khi ghi gì
  select string_agg(x || ' ' || (p_vuong->>x), '; ') into v_vuong from unnest(p_ds) x where p_vuong ? x;
  if v_vuong is not null then
    raise exception '% % — câu đã dùng không đổi mã; dùng 📋 Chép lên Kho trên lớp (câu cũ ở lại).',
      case when cardinality(p_ds) > 1 then 'Chuỗi ' || p_goc || ' có ý vướng:' else 'Câu' end, v_vuong;
  end if;
  foreach m in array p_ds loop
    execute format('select to_jsonb(c) from %I c where c.ma_cau = $1 for update', p_kho || '_cau_hoi') into v_c using m;
    if v_c is null or v_c->>'xoa_at' is not null then raise exception 'Câu % không còn trong kho.', m; end if;
    if v_c->>'parent_ma_cau' is not null then raise exception 'Câu % là bản sao của % — chỉ chuyển câu gốc.', m, v_c->>'parent_ma_cau'; end if;
    if v_c->>'ma_cum' is not null then raise exception 'Câu % đang thuộc cụm %.', m, v_c->>'ma_cum'; end if;
    if v_c->>'loai_cau' = 'dung_sai' then raise exception 'Câu % là câu Đúng/Sai — Kho trên lớp chưa nhận.', m; end if;
  end loop;
  if p_kho = 'dai' then
    select g.dang_bai_id into v_dang from dai_bdm_gan_cau g where g.ma_cau = p_ds[1];
    if v_dang is null then raise exception 'Câu % chưa có dạng bài.', p_ds[1]; end if;
  elsif p_kho = 'hgt' then
    select g.dang_bai_id into v_dang from hgt_bdm_gan_cau g where g.ma_cau = p_ds[1];
    if v_dang is null then raise exception 'Câu % chưa có dạng bài.', p_ds[1]; end if;
  else
    select c.dang_chinh into v_dang from hinh_hoc_cau_hoi c join hinh_hoc_bai b on b.ma_bai = c.dang_chinh where c.ma_cau = p_ds[1];
    if v_dang is null then raise exception 'Câu % chưa thuộc bài học nào.', p_ds[1]; end if;
  end if;

  execute format('select coalesce(max(thu_tu), -1) from %I where dang_bai_id = $1 and vai = $2 and xoa_at is null', v_lop)
    into v_tt using v_dang, p_vai;
  foreach m in array p_ds loop
    v_tt := v_tt + 1;
    execute format($q$insert into %I (dang_bai_id, vai, thu_tu, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, nguon_ma_cau)
                      select $2, $3, $4, case when q.loai_cau in ('tu_luan', 'trac_nghiem', 'tra_loi_ngan') then q.loai_cau else 'tu_luan' end,
                             q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.anh_dap_an, q.ma_cau
                        from %I q where q.ma_cau = $1 returning ma_cau$q$, v_lop, p_kho || '_cau_hoi')
      into v_moi using m, v_dang, p_vai, v_tt;
    v_out := v_out || v_moi;
    -- nhãn nguồn hình · lệnh vẽ của đúng câu này đi theo
    update kho_hinh_nguon h set kho = v_kho_lop, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = m;
    update kho_hinh_lenh_ve h set kho = v_kho_lop, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = m;
    insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi) values ('Toán', p_khoi, p_kho, m, v_kho_lop, v_moi, p_nguoi);
  end loop;

  -- ⭐ của đơn vị (khoá = mã gốc họ / mã bài) ⇒ mỗi câu lớp mới một dấu
  insert into kho_cau_tag (kho, ma, tag, mon, boi, at)
  select v_kho_lop, x, t.tag, t.mon, t.boi, t.at from kho_cau_tag t cross join unnest(v_out) x where t.kho = p_kho and t.ma = p_goc;
  delete from kho_cau_tag t where t.kho = p_kho and t.ma = p_goc;
  -- rời Kho Test (dấu người chọn; câu đã thi thì đã bị chặn ở rào)
  delete from kho_test_cau t where t.kho = p_kho and t.ma = p_goc and t.nguon = 'chon';
  -- câu cũ vào kho rác, ghi rõ để không ai khôi phục thành câu trùng (Hình: bài nhiều ý hết ý sống ⇒ tự ẩn, không đụng hinh_hoc_bai_y)
  execute format($q$update %I set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', $2, kiem_may_ghi) where ma_cau = any($1) and xoa_at is null$q$, p_kho || '_cau_hoi')
    using p_ds, format('chuyển kho: đã sang Kho trên lớp mã %s — KHÔNG khôi phục', array_to_string(v_out, ', '));
  return v_out;
end $function$;
