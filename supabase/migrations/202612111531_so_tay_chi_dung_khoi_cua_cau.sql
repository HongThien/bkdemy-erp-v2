-- Sổ tay bài tập: câu / bài khối nào chỉ vào sổ tay khối đó (Thùy 11/12: "Bài của kho lớp 9 thì chỉ có thể đẩy vào sổ tay lớp 9.
-- Hiện sổ tay các lớp khác làm gì cho bị nhầm?").
--   1) fn_so_tay_ds   : có p_ma ⇒ khối lấy theo câu (hinh_bai.khoi với bài HLB · _kho_khoi_cua_cau = khối của dạng với câu kho),
--                       chỉ trả sổ tay đúng khối đó; trả thêm 'khoi' để hộp khoá khối khi tạo sổ tay mới.
--                       Câu chưa xác định được khối (khối null) ⇒ như cũ, hiện mọi sổ tay của môn (không đoán).
--   2) fn_so_tay_them : chặn câu / bài lệch khối với sổ tay (trả vào 'loi', như chặn lệch môn) — rào cứng ở DB, không chỉ ở màn.
-- Đo 11/12 trước khi viết: 126/126 dòng trong 3 sổ tay hiện có đều đúng khối ⇒ không có dữ liệu cũ phải dọn.
-- Chỉ thay thân hàm (chữ ký, quyền giữ nguyên). Không xoá gì.

-- ── 1) fn_so_tay_ds ─────────────────────────────────────────────────────────────────────────────
create or replace function public.fn_so_tay_ds(p_mon text default null, p_khoi text default null, p_ma text default null)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare v_mon text := nullif(btrim(coalesce(p_mon, '')), ''); v_khoi text := nullif(btrim(coalesce(p_khoi, '')), ''); v_k text; v_ds jsonb;
begin
  if public.current_nhan_su_id() is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_ma is not null then
    select hb.mon, hb.khoi into v_mon, v_khoi from hinh_bai hb where hb.ma_bai = p_ma;   -- bài Hình–Luyện (HLB…)
    if not found then
      v_k := public._kho_cua_cau(p_ma);
      if v_k is null then raise exception 'Không thấy câu % trong kho.', p_ma; end if;
      v_mon := public._kho_mon_label(v_k);
      v_khoi := public._kho_khoi_cua_cau(v_k, p_ma);                        -- khối theo dạng của câu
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
     where t.loai = 'so_tay' and t.mon = v_mon and (v_khoi is null or t.khoi = v_khoi)
     order by t.updated_at desc limit 200
  ) x;
  return jsonb_build_object('mon', v_mon, 'khoi', v_khoi, 'so_tay', v_ds);
end $function$;

-- ── 2) fn_so_tay_them ───────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.fn_so_tay_them(p_so_tay uuid, p_ma text[], p_phan uuid DEFAULT NULL::uuid, p_muc_moi text DEFAULT NULL::text, p_tu_de uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  tl record; v_phan uuid; v_tt integer; m text; x text; v_k text; v_tbl text; v_nhanh text; v_song boolean; v_hong text;
  v_nb_de jsonb := '[]'::jsonb; v_nhom jsonb; v_bai_y text; v_ds text[]; v_hl_mon text; v_hl_khoi text; v_cau_khoi text;
  v_nhanh_by jsonb; v_nb jsonb; v_them text[] := '{}'; v_trung text[] := '{}'; v_loi jsonb := '[]'::jsonb;
begin
  if public.current_nhan_su_id() is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn bài nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 bài.'; end if;
  select t.id, t.mon, t.khoi, t.nhanh, t.cau_hinh into tl from tai_lieu t where t.id = p_so_tay and t.loai = 'so_tay' for update;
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
    select hb.mon, hb.khoi into v_hl_mon, v_hl_khoi from hinh_bai hb where hb.ma_bai = m;
    if found then
      if v_hl_mon is distinct from tl.mon then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('bài thuộc môn %s, sổ tay là môn %s', v_hl_mon, tl.mon)); continue;
      end if;
      if v_hl_khoi is not null and v_hl_khoi is distinct from tl.khoi then     -- Thùy 11/12: bài khối nào vào sổ tay khối đó
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('bài thuộc khối %s, sổ tay là khối %s', v_hl_khoi, tl.khoi)); continue;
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
    v_cau_khoi := public._kho_khoi_cua_cau(v_k, m);                          -- Thùy 11/12: câu khối nào vào sổ tay khối đó
    if v_cau_khoi is not null and v_cau_khoi is distinct from tl.khoi then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('câu thuộc khối %s, sổ tay là khối %s', v_cau_khoi, tl.khoi)); continue;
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
