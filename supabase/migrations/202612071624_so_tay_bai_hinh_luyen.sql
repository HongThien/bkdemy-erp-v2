-- Sổ tay bài tập nhận BÀI HÌNH–LUYỆN (Thùy 07/12: "kho Hình chưa có nút đẩy bài vào Sổ tay như kho Đại").
-- spec-builder §7b ghi nợ: "bài Hình–Luyện (HLB…, bài trọn ý) vào sổ tay". Đơn vị = CẢ BÀI (hinh_bai.ma_bai `HLB…`),
-- đúng luật Hình "chuyển là chuyển cả chuỗi" — một dòng tai_lieu_cau trỏ mã bài, như phần Luyện của chuyên đề Hình.
--   1) fn_so_tay_ds   : p_ma là bài HLB ⇒ môn lấy từ hinh_bai.mon.
--   2) fn_so_tay_them : mã HLB ⇒ thêm cả bài, ghi nhanhByCau[ma] = 'hinh_luyen' (nhánh của DÒNG, không đổi registry kho).
--   3) fn_de_thi_cau  : dòng nhánh 'hinh_luyen' ⇒ kho 'hinh_luyen', đọc hinh_bai (không tra bảng *_cau_hoi, không tra form TN).
--   4) fn_hl_bai_theo_ma(p_ma[]) : nội dung bài (cùng khuôn CdhBai của fn_tl_hl_noi_dung) cho màn soạn + bản in sổ tay — một lượt gọi.
-- Đề thi KHÔNG nhận HLB (chỉ fn_so_tay_them ghi nhánh 'hinh_luyen') ⇒ các hàm đề thi / luyện đề không đổi.

-- ── 1) fn_so_tay_ds ─────────────────────────────────────────────────────────────────────────────
create or replace function public.fn_so_tay_ds(p_mon text default null, p_khoi text default null, p_ma text default null)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare v_mon text := nullif(btrim(coalesce(p_mon, '')), ''); v_k text; v_ds jsonb;
begin
  if public.current_nhan_su_id() is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_ma is not null then
    select hb.mon into v_mon from hinh_bai hb where hb.ma_bai = p_ma;        -- bài Hình–Luyện (HLB…)
    if not found then
      v_k := public._kho_cua_cau(p_ma);
      if v_k is null then raise exception 'Không thấy câu % trong kho.', p_ma; end if;
      v_mon := public._kho_mon_label(v_k);
    end if;
  end if;
  if v_mon is null then raise exception 'Thiếu môn.'; end if;
  select coalesce(jsonb_agg(to_jsonb(x) order by x.updated_at desc), '[]'::jsonb) into v_ds from (
    select t.id, t.ten, t.khoi, t.updated_at,
           (select count(*)::int from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = t.id and p.loai_phan = 'custom') so_bai,
           (p_ma is not null and exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = t.id and c.ma_cau = p_ma)) da_co,
           coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'tieu_de', p.tieu_de,
                              'so_bai', (select count(*)::int from tai_lieu_cau c where c.phan_id = p.id)) order by p.thu_tu)
                       from tai_lieu_phan p where p.tai_lieu_id = t.id and p.loai_phan = 'custom'), '[]'::jsonb) muc
      from tai_lieu t
     where t.loai = 'so_tay' and t.mon = v_mon and (p_khoi is null or t.khoi = p_khoi)
     order by t.updated_at desc limit 200
  ) x;
  return jsonb_build_object('mon', v_mon, 'so_tay', v_ds);
end $function$;

-- ── 2) fn_so_tay_them ───────────────────────────────────────────────────────────────────────────
create or replace function public.fn_so_tay_them(p_so_tay uuid, p_ma text[], p_phan uuid default null, p_muc_moi text default null, p_tu_de uuid default null)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  tl record; v_phan uuid; v_tt integer; m text; x text; v_k text; v_tbl text; v_nhanh text; v_song boolean; v_hong text;
  v_nb_de jsonb := '[]'::jsonb; v_nhom jsonb; v_bai_y text; v_ds text[]; v_hl_mon text;
  v_nhanh_by jsonb; v_nb jsonb; v_them text[] := '{}'; v_trung text[] := '{}'; v_loi jsonb := '[]'::jsonb;
begin
  if public.current_nhan_su_id() is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn bài nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 bài.'; end if;
  select t.id, t.mon, t.nhanh, t.cau_hinh into tl from tai_lieu t where t.id = p_so_tay and t.loai = 'so_tay' for update;
  if tl.id is null then raise exception 'Không thấy sổ tay.'; end if;

  if p_phan is not null then
    select p.id into v_phan from tai_lieu_phan p where p.id = p_phan and p.tai_lieu_id = p_so_tay and p.loai_phan = 'custom';
    if v_phan is null then raise exception 'Mục không thuộc sổ tay này.'; end if;
  elsif btrim(coalesce(p_muc_moi, '')) <> '' then
    insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de)
      values (p_so_tay, (select coalesce(max(p.thu_tu), -1) + 1 from tai_lieu_phan p where p.tai_lieu_id = p_so_tay), 'custom', btrim(p_muc_moi))
      returning id into v_phan;
  else
    select p.id into v_phan from tai_lieu_phan p where p.tai_lieu_id = p_so_tay and p.loai_phan = 'custom' order by p.thu_tu desc limit 1;
    if v_phan is null then
      insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values (p_so_tay, 0, 'custom', 'Bài tập') returning id into v_phan;
    end if;
  end if;
  select coalesce(max(c.thu_tu), -1) into v_tt from tai_lieu_cau c where c.phan_id = v_phan;

  v_nhanh_by := coalesce(tl.cau_hinh -> 'nhanhByCau', '{}'::jsonb);
  v_nb := case when jsonb_typeof(tl.cau_hinh -> 'deThi' -> 'nhomBai') = 'array' then tl.cau_hinh -> 'deThi' -> 'nhomBai' else '[]'::jsonb end;
  if p_tu_de is not null then
    select case when jsonb_typeof(t.cau_hinh -> 'deThi' -> 'nhomBai') = 'array' then t.cau_hinh -> 'deThi' -> 'nhomBai' else '[]'::jsonb end
      into v_nb_de from tai_lieu t where t.id = p_tu_de and t.loai in ('de_thi', 'so_tay');
    v_nb_de := coalesce(v_nb_de, '[]'::jsonb);
  end if;

  for m in select btrim(u.x) from unnest(p_ma) with ordinality u(x, o) where btrim(coalesce(u.x, '')) <> '' group by 1 order by min(u.o) loop
    if m = any (v_them) or m = any (v_trung) then continue; end if;

    -- BÀI HÌNH–LUYỆN (HLB…): cả bài là MỘT dòng (các ý nằm trong bài, không tách) — Thùy 07/12
    select hb.mon into v_hl_mon from hinh_bai hb where hb.ma_bai = m;
    if found then
      if v_hl_mon is distinct from tl.mon then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('bài thuộc môn %s, sổ tay là môn %s', v_hl_mon, tl.mon)); continue;
      end if;
      if exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_so_tay and c.ma_cau = m) then
        v_trung := v_trung || m; continue;
      end if;
      v_tt := v_tt + 1;
      insert into tai_lieu_cau (phan_id, ma_cau, thu_tu) values (v_phan, m, v_tt);
      v_nhanh_by := v_nhanh_by || jsonb_build_object(m, 'hinh_luyen');
      v_them := v_them || m;
      continue;
    end if;

    v_k := public._kho_cua_cau(m);
    if v_k is null then v_loi := v_loi || jsonb_build_object('ma', m, 'loi', 'không thấy câu trong kho'); continue; end if;
    if public._kho_mon_label(v_k) is distinct from tl.mon then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('câu thuộc môn %s, sổ tay là môn %s', public._kho_mon_label(v_k), tl.mon)); continue;
    end if;
    v_tbl := public.fn_kho_tbl(v_k);
    v_nhanh := case v_tbl when 'hgt' then 'hinh_gt' when 'hinh_hoc' then 'hinh_hoc' end;   -- nhánh theo từ vựng registry _kho_cau_tbl
    if public._kho_cau_tbl(tl.mon, coalesce(v_nhanh, tl.nhanh)) is distinct from v_tbl || '_cau_hoi' then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('sổ tay chưa nhận câu của kho %s', v_tbl)); continue;
    end if;

    -- bài nhiều ý: lấy cả nhóm (đề đang đọc › bài nhiều ý Hình–Học)
    v_nhom := null;
    select g into v_nhom from jsonb_array_elements(v_nb_de) g
     where jsonb_typeof(g -> 'cau') = 'array' and jsonb_array_length(g -> 'cau') > 1
       and exists (select 1 from jsonb_array_elements(g -> 'cau') e where e ->> 'ma_cau' = m) limit 1;
    if v_nhom is null and v_tbl = 'hinh_hoc' then
      select c.bai_y into v_bai_y from hinh_hoc_cau_hoi c where c.ma_cau = m;
      if v_bai_y is not null then
        select jsonb_build_object('dan', (select y.loi_dan from hinh_hoc_bai_y y where y.ma_bai_y = v_bai_y),
                 'cau', jsonb_agg(jsonb_build_object('y', chr(96 + s.rn::int), 'ma_cau', s.ma_cau) order by s.rn))
          into v_nhom
          from (select c.ma_cau, row_number() over (order by c.thu_tu, c.ma_cau) rn from hinh_hoc_cau_hoi c where c.bai_y = v_bai_y and c.xoa_at is null) s
        having count(*) > 1;
      end if;
    end if;
    if v_nhom is not null then
      select array_agg(e ->> 'ma_cau' order by o) into v_ds from jsonb_array_elements(v_nhom -> 'cau') with ordinality a(e, o);
    else
      v_ds := array[m];
    end if;

    if exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_so_tay and c.ma_cau = any (v_ds)) then
      v_trung := v_trung || m; continue;
    end if;
    v_hong := null;
    foreach x in array v_ds loop
      execute format('select xoa_at is null from %I where ma_cau = $1', v_tbl || '_cau_hoi') into v_song using x;
      if v_song is not true then v_hong := x; exit; end if;
    end loop;
    if v_hong is not null then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('câu %s đã vào kho rác hoặc không còn trong kho', v_hong)); continue;
    end if;

    foreach x in array v_ds loop
      v_tt := v_tt + 1;
      insert into tai_lieu_cau (phan_id, ma_cau, thu_tu) values (v_phan, x, v_tt);
      if v_nhanh is distinct from tl.nhanh and v_nhanh is not null then v_nhanh_by := v_nhanh_by || jsonb_build_object(x, v_nhanh); end if;
    end loop;
    if v_nhom is not null then
      -- nhãn nhóm trong sổ tay = mã ý đầu (duy nhất trong sổ; nhãn "Câu 17" của đề gốc không còn nghĩa ở đây — số bài suy lúc hiện)
      v_nb := v_nb || jsonb_build_array(jsonb_build_object('nhan', v_ds[1], 'dan', coalesce(v_nhom ->> 'dan', ''), 'cau', v_nhom -> 'cau'));
    end if;
    v_them := v_them || v_ds;
  end loop;

  if cardinality(v_them) > 0 then
    update tai_lieu t
       set cau_hinh = coalesce(t.cau_hinh, '{}'::jsonb)
                      || jsonb_build_object('nhanhByCau', v_nhanh_by)
                      || jsonb_build_object('deThi', coalesce(t.cau_hinh -> 'deThi', '{}'::jsonb) || jsonb_build_object('nhomBai', v_nb)),
           updated_at = now()
     where t.id = p_so_tay;
  end if;
  return jsonb_build_object('phan_id', v_phan, 'them', to_jsonb(v_them), 'trung', to_jsonb(v_trung), 'loi', v_loi);
end $function$;

-- ── 3) fn_de_thi_cau ────────────────────────────────────────────────────────────────────────────
create or replace function public.fn_de_thi_cau(p_de uuid)
 returns table(stt integer, phan_id uuid, phan_thu_tu integer, phan_tieu_de text, ma_cau text, kho text, loai_cau text, dang_chinh text, dap_an text, lua_chon jsonb, menh_de jsonb, da_duyet boolean, xoa boolean, co_form boolean, form_duyet boolean, diem numeric)
 language plpgsql
 stable
 set search_path to 'public'
as $function$
#variable_conflict use_column
declare tl record; r record; v jsonb; n int := 0; v_form text;
begin
  select t.id, t.cau_hinh, t.nhanh, t.mon into tl from tai_lieu t where t.id = p_de and t.loai in ('de_thi', 'so_tay');
  if tl.id is null then raise exception 'Không phải đề thi / sổ tay: %', p_de; end if;
  for r in
    select p.id pid, p.thu_tu ptt, p.tieu_de ptd, p.diem_moi_cau pdiem, c.ma_cau cma, c.diem cdiem
    from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id
    where p.tai_lieu_id = p_de and p.loai_phan = 'custom'
    order by p.thu_tu, c.thu_tu
  loop
    n := n + 1;
    stt := n; phan_id := r.pid; phan_thu_tu := r.ptt; phan_tieu_de := r.ptd; ma_cau := r.cma;
    v := null; co_form := false; form_duyet := false;
    if tl.cau_hinh -> 'nhanhByCau' ->> r.cma = 'hinh_luyen' then
      -- bài Hình–Luyện trọn ý (sổ tay, mig 202612071624): đọc hinh_bai; bài không có form TN, không có dạng ở dòng này
      kho := 'hinh_luyen';
      select jsonb_build_object('loai_cau', hb.loai_cau, 'da_duyet', hb.da_duyet) into v from hinh_bai hb where hb.ma_bai = r.cma;
    else
      kho := public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, r.cma);
      if to_regclass('public.' || kho || '_cau_hoi') is not null then
        execute format('select to_jsonb(q) from %I q where q.ma_cau = $1', kho || '_cau_hoi') into v using r.cma;
      end if;
      v_form := public._kho_form_tn_cua(kho || '_cau_hoi');
      if v_form is not null then
        execute format('select count(*) > 0, coalesce(bool_or(f.da_duyet), false) from %I f where f.ma_cau = $1 and f.xoa_at is null', v_form)
          into co_form, form_duyet using r.cma;
      end if;
    end if;
    xoa := v is null or (v ->> 'xoa_at') is not null;
    loai_cau := v ->> 'loai_cau'; dang_chinh := v ->> 'dang_chinh'; dap_an := v ->> 'dap_an';
    lua_chon := v -> 'lua_chon'; menh_de := v -> 'menh_de';
    da_duyet := coalesce((v ->> 'da_duyet')::boolean, false);
    diem := coalesce(r.cdiem, r.pdiem,
                     case loai_cau when 'trac_nghiem' then 0.25 when 'dung_sai' then 1 else 0.5 end);
    return next;
  end loop;
end $function$;

-- ── 4) fn_hl_bai_theo_ma ────────────────────────────────────────────────────────────────────────
-- Nội dung bài Hình–Luyện theo danh sách mã (khuôn CdhBai — y hệt bai_json của fn_tl_hl_noi_dung). Invoker: RLS hinh_bai / hinh_y
-- (la_thanh_vien) lo quyền. Tối đa 500 mã một lượt (sổ tay một lượt đọc cả cuốn).
create or replace function public.fn_hl_bai_theo_ma(p_ma text[])
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  select coalesce(jsonb_agg(jsonb_build_object(
      'ma_bai', hb.ma_bai, 'id', hb.id, 'de_bai', hb.de_bai, 'gia_thiet_chung', hb.gia_thiet_chung, 'anh_de', hb.anh_de,
      'con_trong_kho', true, 'loai_cau', hb.loai_cau,
      'y', (select coalesce(jsonb_agg(jsonb_build_object('nhan', y.nhan_hien_thi, 'noi_dung', y.noi_dung, 'dap_an', y.dap_an,
              'loi_giai', y.loi_giai, 'anh_de', y.anh_de, 'anh_loi_giai', y.anh_loi_giai, 'gia_thiet_them', y.gia_thiet_them) order by y.thu_tu), '[]'::jsonb)
              from hinh_y y where y.bai_id = hb.id)
    )), '[]'::jsonb)
    from hinh_bai hb
   where hb.ma_bai = any ((p_ma)[1:500])
$function$;
revoke execute on function public.fn_hl_bai_theo_ma(text[]) from public, anon;
grant execute on function public.fn_hl_bai_theo_ma(text[]) to authenticated;
