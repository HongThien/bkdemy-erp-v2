-- ============================================================================
-- 202612051139 — kho_cau_tag  (đợt T1 của spec-kho-cau-hoi.md §17)
-- Thùy duyệt mockup docs/mockup-tag-chuyen-kho.html + "làm đợt 1" (05/12); chạy thử trong giao dịch rồi ROLLBACK trước khi áp.
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 05/12: trên mỗi câu kho cần 3 tag — ⭐ Standard (câu "rất hay", dùng trước, hết mới đến câu khác) · 🔁 Giải lại (giải sai /
--   không đúng ý, để Claude đọc và giải lại) · 🖼 Vẽ lại hình. Cả 3 chỉ trưởng khối đúng khối trở lên gắn / gỡ.
--   ⭐ là DẤU (một bảng dùng chung có cột kho + cột tag, CLAUDE.md §1.6 — như kho_test_cau / kho_nhan_loc_gan), gắn ở MÃ GỐC CỦA HỌ
--   (bản sao cho mã đề 2/3 hưởng theo). Có cả Kho trên lớp (dai_cau_lop / hinh_hoc_cau_lop) vì giáo trình cũng ưu tiên câu ⭐.
--   🔁 / 🖼 KHÔNG có bảng tag: Thùy chọn "đổ vào hàng ✎ Cần sửa" ⇒ là một dòng kho_nhan_xet mở đầu "[Giải lại]" / "[Vẽ lại hình]";
--   tag đang bật = nhận xét đó chưa xử lý (trạng thái SUY, CLAUDE.md §4) ⇒ Claude ghi xử lý xong là tag tự tắt.
--   Sửa xong có hiệu lực ngay, người HẬU KIỂM (Thùy 05/12) ⇒ cần nơi ghi "trưởng khối đã xem bản sửa": bảng kho_nhan_xet_hau_kiem
--   (chỉ thêm, như kho_nhan_xet_xu_ly).
--   Đợt này chỉ có bảng + ghi + đọc dấu. Ưu tiên ⭐ khi chọn câu (T4, T5), nút trên màn (T2), chuyển kho (T3) là các đợt sau (§17.5).
--
--   Sửa kèm (bắt buộc): trigger _bao_sai_dong_theo_nhan_xet đóng MỌI báo sai đang mở của câu khi BẤT KỲ nhận xét 'cau' của câu đó
--   được xử lý ⇒ gỡ tag 🔁 (ghi 'khong_sua') sẽ đóng nhầm báo sai của học sinh / nhân sự thành "không lỗi". Thêm một dòng bỏ qua
--   nhận xét của tag; mọi nhánh khác giữ nguyên.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration không xoá / sửa dữ liệu nào (2 bảng mới, hàm mới, thay thân 1 hàm trigger — chỉ THÊM điều kiện bỏ qua).
--   Khi fn_kho_tag_gan được gọi với p_bat = false: xoá dòng DẤU ⭐ của họ câu đó (đúng thiết kế "gỡ = không còn dòng"); câu không bị đụng.
-- ============================================================================

-- ── 1. Bảng dấu ⭐ ─────────────────────────────────────────────────────────────────────────────────────────────
create table public.kho_cau_tag (
  kho  text not null check (kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen', 'dai_lop', 'hinh_hoc_lop')),
  ma   text not null check (btrim(ma) <> ''),           -- mã gốc của HỌ (kho luyện) · mã câu (kho trên lớp) — spec §17.2
  tag  text not null check (tag in ('standard')),       -- thêm tag sau này = nới CHECK, không đẻ bảng
  mon  text not null check (mon <> ''),
  boi  uuid not null,                                   -- nhan_su.id người gắn (không FK: chỉ để hiện / truy vết)
  at   timestamptz not null default now(),
  primary key (kho, ma, tag)
);
comment on table public.kho_cau_tag is 'Tag trên câu kho (spec-kho-cau-hoi §17). standard = câu rất hay, chọn trước. ma = mã gốc họ (kho luyện) / mã câu (kho trên lớp). Gỡ = xoá dòng. Ghi chỉ qua fn_kho_tag_gan (Thùy 05/12).';
alter table public.kho_cau_tag enable row level security;
create policy kho_cau_tag_nhan_su_doc on public.kho_cau_tag for select to authenticated using ((select public.la_thanh_vien()));

-- ── 2. Sổ hậu kiểm bản sửa của Claude (🔁 / 🖼) ────────────────────────────────────────────────────────────────
create table public.kho_nhan_xet_hau_kiem (
  nhan_xet_id bigint primary key references public.kho_nhan_xet(id),
  nguoi       uuid not null,
  at          timestamptz not null default now()
);
comment on table public.kho_nhan_xet_hau_kiem is 'Trưởng khối đã xem bản Claude sửa theo tag 🔁 / 🖼 (✓ Đã xem trên thẻ câu). Chỉ thêm. Ghi qua fn_kho_tag_da_xem (spec-kho-cau-hoi §17.3).';
alter table public.kho_nhan_xet_hau_kiem enable row level security;
create policy kho_nhan_xet_hau_kiem_nhan_su_doc on public.kho_nhan_xet_hau_kiem for select to authenticated using ((select public.la_thanh_vien()));

-- ── 3. Một mã bất kì → đơn vị của tag ──────────────────────────────────────────────────────────────────────────
-- goc = đơn vị dấu ⭐ · khoi = khối để xét quyền · loi = vì sao CHƯA gắn ⭐ được (NULL = được) · song = câu / bài còn sống ·
-- nx_* = đích nhận xét 🔁 / 🖼 theo đúng khoá luồng ✎ Cần sửa đang dùng (cau·toan|hgt|hinh_hoc = mã câu; hinh_bai·toan = hinh_bai.id).
-- Kho luyện dùng lại _kho_test_don_vi (một nguồn cho "mã gốc họ" + "khối" + điều kiện vào kho, như Kho Test).
create function public._kho_tag_don_vi(p_kho text, p_ma text,
  out goc text, out khoi text, out loi text, out song boolean, out nx_doi_tuong text, out nx_mon text, out nx_ma text[])
language plpgsql stable set search_path to 'public' as $$
declare d record; v_bai_y text;
begin
  song := false;
  if p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen') then
    select * into d from public._kho_test_don_vi(p_kho, p_ma);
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
end $$;

create function public._kho_tag_mon(p_kho text) returns text
language sql immutable as $$
  select case when p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen', 'dai_lop', 'hinh_hoc_lop') then 'Toán' end
$$;

-- nhãn đầu dòng nhận xét + khâu của luồng ✎ Cần sửa
create function public._kho_tag_tien_to(p_loai text) returns text
language sql immutable as $$ select case p_loai when 'giai_lai' then '[Giải lại]' when 've_lai' then '[Vẽ lại hình]' end $$;

-- Trạng thái 🔁 / 🖼 của một đơn vị: {cho: nhận xét đang mở, xong: bản xử lý mới nhất mỗi câu chưa hậu kiểm (trừ "người gỡ tag")}
create function public._kho_tag_nx(p_doi_tuong text, p_mon text, p_ma text[], p_loai text) returns jsonb
language sql stable set search_path to 'public' as $$
  with nx as (
    select n.id, n.ma, n.at, ltrim(substr(n.noi_dung, length(public._kho_tag_tien_to(p_loai)) + 1)) as ghi_chu, ns.ho_ten as nguoi_ten,
           x.ket_qua, x.ghi_chu as xu_ly, x.boi, x.at as xu_ly_at,
           row_number() over (partition by n.ma order by n.at desc, n.id desc) as moi_nhat
      from kho_nhan_xet n
      left join lateral (select * from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id order by x.at desc, x.id desc limit 1) x on true
      left join nhan_su ns on ns.id = n.nguoi
     where n.doi_tuong = p_doi_tuong and n.mon = p_mon and n.ma = any (p_ma) and starts_with(n.noi_dung, public._kho_tag_tien_to(p_loai))
  )
  select jsonb_build_object(
    'cho',  coalesce((select jsonb_agg(jsonb_build_object('id', id, 'ma', ma, 'at', at, 'nguoi_ten', nguoi_ten, 'ghi_chu', ghi_chu) order by at)
                        from nx where ket_qua is null), '[]'::jsonb),
    'xong', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'ma', ma, 'ket_qua', ket_qua, 'xu_ly', xu_ly, 'boi', boi, 'xu_ly_at', xu_ly_at) order by xu_ly_at)
                        from nx where moi_nhat = 1 and ket_qua is not null and not (boi = 'nguoi' and ket_qua = 'khong_sua')
                         and not exists (select 1 from kho_nhan_xet_hau_kiem h where h.nhan_xet_id = nx.id)), '[]'::jsonb))
$$;

-- ── 4. Gắn / gỡ ⭐ (màn kho gọi). Trưởng khối ĐÚNG KHỐI của từng câu trở lên. Câu vướng bị từ chối RIÊNG, câu khác vẫn làm. ──
create function public.fn_kho_tag_gan(p_kho text, p_ma text[], p_tag text, p_bat boolean) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare
  v_mon text := public._kho_tag_mon(p_kho); v_nguoi uuid := public.current_nhan_su_id();
  m text; d record; v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if v_mon is null then raise exception 'Tag chưa mở cho kho %.', p_kho; end if;
  if p_tag is distinct from 'standard' then raise exception 'Tag % không có (chỉ có standard).', p_tag; end if;
  if p_bat is null then raise exception 'Thiếu lệnh: gắn hay gỡ.'; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 câu.'; end if;

  for m in select distinct btrim(x) from unnest(p_ma) x where btrim(coalesce(x, '')) <> '' loop
    select * into d from public._kho_tag_don_vi(p_kho, m);
    if d.goc is null then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', d.loi);
    elsif d.khoi is null or not public._truong_khoi_tro_len(v_mon, d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi',
        case when d.khoi is null then coalesce(d.loi, 'không xác định được khối của câu')
             else format('chỉ trưởng khối %s khối %s (hoặc cấp trên) được gắn / gỡ tag', v_mon, d.khoi) end);
    elsif p_bat then
      if d.loi is not null then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', d.loi);
      else
        insert into kho_cau_tag (kho, ma, tag, mon, boi) values (p_kho, d.goc, p_tag, v_mon, v_nguoi) on conflict do nothing;
        v_ok := v_ok || jsonb_build_object('ma', m, 'goc', d.goc);
      end if;
    else
      delete from kho_cau_tag t where t.kho = p_kho and t.ma = d.goc and t.tag = p_tag;
      v_ok := v_ok || jsonb_build_object('ma', m, 'goc', d.goc);
    end if;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- ── 5. 🔁 Giải lại / 🖼 Vẽ lại hình: gửi (p_bat = true) hoặc gỡ (false) — ghi vào hàng ✎ Cần sửa ─────────────────────
-- Gửi: mỗi câu đích chưa có nhận xét cùng loại đang mở ⇒ thêm 1 dòng kho_nhan_xet "[Giải lại] <ghi chú>" (khâu loi_giai / hinh).
-- Gỡ: mọi nhận xét cùng loại đang mở ⇒ ghi xử lý 'khong_sua' "người gỡ tag" (bảng chỉ thêm — không xoá nhận xét).
create function public.fn_kho_can_lam_lai(p_kho text, p_ma text[], p_loai text, p_bat boolean, p_ghi_chu text default null) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare
  v_mon text := public._kho_tag_mon(p_kho); v_nguoi uuid := public.current_nhan_su_id();
  v_tt text := public._kho_tag_tien_to(p_loai); v_ghi text := nullif(btrim(coalesce(p_ghi_chu, '')), '');
  m text; t text; d record; v_n integer; v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if v_tt is null then raise exception 'Loại % không có (giai_lai · ve_lai).', p_loai; end if;
  if p_kho in ('dai_lop', 'hinh_hoc_lop') then raise exception 'Kho trên lớp không có 🔁 / 🖼 — sửa thẳng bằng ✎ Sửa.'; end if;
  if v_mon is null then raise exception 'Tag chưa mở cho kho %.', p_kho; end if;
  if p_bat is null then raise exception 'Thiếu lệnh: gửi hay gỡ.'; end if;
  if length(v_ghi) > 500 then raise exception 'Ghi chú tối đa 500 chữ.'; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 câu.'; end if;

  for m in select distinct btrim(x) from unnest(p_ma) x where btrim(coalesce(x, '')) <> '' loop
    select * into d from public._kho_tag_don_vi(p_kho, m);
    if d.goc is null or not d.song then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', coalesce(case when d.goc is not null then 'câu / bài đã vào kho rác' end, d.loi, 'không thấy câu'));
      continue;
    elsif d.khoi is null or not public._truong_khoi_tro_len(v_mon, d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi',
        case when d.khoi is null then 'không xác định được khối của câu'
             else format('chỉ trưởng khối %s khối %s (hoặc cấp trên) được gắn / gỡ tag', v_mon, d.khoi) end);
      continue;
    end if;
    v_n := 0;
    foreach t in array d.nx_ma loop
      if p_bat then
        if not exists (select 1 from kho_nhan_xet n
                        where n.doi_tuong = d.nx_doi_tuong and n.mon = d.nx_mon and n.ma = t and starts_with(n.noi_dung, v_tt)
                          and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)) then
          insert into kho_nhan_xet (doi_tuong, mon, ma, khau, noi_dung, man, nguoi)
          values (d.nx_doi_tuong, d.nx_mon, t, case p_loai when 'giai_lai' then 'loi_giai' else 'hinh' end,
                  v_tt || coalesce(' ' || v_ghi, ''), case p_loai when 'giai_lai' then 'Tag 🔁 Giải lại' else 'Tag 🖼 Vẽ lại hình' end, v_nguoi);
          v_n := v_n + 1;
        end if;
      else
        insert into kho_nhan_xet_xu_ly (nhan_xet_id, ket_qua, ghi_chu, boi, nguoi)
        select n.id, 'khong_sua', 'Người gỡ tag (không cần làm nữa)', 'nguoi', v_nguoi
          from kho_nhan_xet n
         where n.doi_tuong = d.nx_doi_tuong and n.mon = d.nx_mon and n.ma = t and starts_with(n.noi_dung, v_tt)
           and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id);
        get diagnostics v_n = row_count;
      end if;
    end loop;
    v_ok := v_ok || jsonb_build_object('ma', m, 'so', v_n);
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- ── 6. ✓ Đã xem — trưởng khối hậu kiểm xong bản sửa (cả 🔁 lẫn 🖼 của đơn vị đó) ──────────────────────────────────
create function public.fn_kho_tag_da_xem(p_kho text, p_ma text[]) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare
  v_mon text := public._kho_tag_mon(p_kho); v_nguoi uuid := public.current_nhan_su_id();
  m text; d record; v_n integer; v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if v_mon is null or p_kho in ('dai_lop', 'hinh_hoc_lop') then raise exception 'Kho % không có 🔁 / 🖼.', p_kho; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 câu.'; end if;
  for m in select distinct btrim(x) from unnest(p_ma) x where btrim(coalesce(x, '')) <> '' loop
    select * into d from public._kho_tag_don_vi(p_kho, m);
    if d.goc is null or d.nx_ma is null then v_loi := v_loi || jsonb_build_object('ma', m, 'loi', coalesce(d.loi, 'không thấy câu')); continue; end if;
    if d.khoi is null or not public._truong_khoi_tro_len(v_mon, d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', format('chỉ trưởng khối %s khối %s (hoặc cấp trên) được hậu kiểm', v_mon, coalesce(d.khoi, '?')));
      continue;
    end if;
    insert into kho_nhan_xet_hau_kiem (nhan_xet_id, nguoi)
    select n.id, v_nguoi from kho_nhan_xet n
     where n.doi_tuong = d.nx_doi_tuong and n.mon = d.nx_mon and n.ma = any (d.nx_ma)
       and (starts_with(n.noi_dung, '[Giải lại]') or starts_with(n.noi_dung, '[Vẽ lại hình]'))
       and exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)
    on conflict do nothing;
    get diagnostics v_n = row_count;
    v_ok := v_ok || jsonb_build_object('ma', m, 'so', v_n);
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- ── 7. Dấu của MỘT trang câu đang hiện (≤ 500 mã) — một lượt gọi cho cả trang ──────────────────────────────────────
-- p_kho: toan (Đại hoặc Hình giải tích — DB tự tìm bảng) · hinh_hoc · hinh_luyen · lop (LOP… / HHL…).
-- kho = kho thật để gọi lại hàm ghi · standard · duoc_sua (trưởng khối đúng khối trở lên) · loi (vì sao chưa gắn ⭐ được) ·
-- giai_lai / ve_lai = {cho, xong} (NULL ở Kho trên lớp).
create function public.fn_kho_tag_cua_ma(p_kho text, p_ma text[])
returns table (ma text, kho text, standard boolean, duoc_sua boolean, loi text, giai_lai jsonb, ve_lai jsonb)
language plpgsql stable security definer set search_path to 'public' as $$
declare m text; v_kho text; d record; v_quyen jsonb := '{}'::jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if p_kho not in ('toan', 'hinh_hoc', 'hinh_luyen', 'lop') then raise exception 'Kho % chưa có tag.', p_kho; end if;
  if coalesce(cardinality(p_ma), 0) > 500 then raise exception 'Mỗi lượt tối đa 500 mã.'; end if;
  for m in select distinct btrim(x) from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '' loop
    v_kho := case when p_kho in ('hinh_hoc', 'hinh_luyen') then p_kho
                  when p_kho = 'lop' then case when m like 'LOP%' then 'dai_lop' when m like 'HHL%' then 'hinh_hoc_lop' end
                  when exists (select 1 from dai_cau_hoi c where c.ma_cau = m) then 'dai'
                  when exists (select 1 from hgt_cau_hoi c where c.ma_cau = m) then 'hgt' end;
    continue when v_kho is null;
    select * into d from public._kho_tag_don_vi(v_kho, m);
    continue when d.goc is null;
    if d.khoi is not null and not v_quyen ? d.khoi then
      v_quyen := v_quyen || jsonb_build_object(d.khoi, public._truong_khoi_tro_len(public._kho_tag_mon(v_kho), d.khoi));
    end if;
    ma := m; kho := v_kho;
    standard := exists (select 1 from kho_cau_tag t where t.kho = v_kho and t.ma = d.goc and t.tag = 'standard');
    duoc_sua := coalesce((v_quyen ->> d.khoi)::boolean, false);
    loi := d.loi;
    giai_lai := case when d.nx_ma is not null then public._kho_tag_nx(d.nx_doi_tuong, d.nx_mon, d.nx_ma, 'giai_lai') end;
    ve_lai   := case when d.nx_ma is not null then public._kho_tag_nx(d.nx_doi_tuong, d.nx_mon, d.nx_ma, 've_lai') end;
    return next;
  end loop;
end $$;

-- ── 8. Sửa kèm: xử lý nhận xét của tag 🔁 / 🖼 KHÔNG được đóng báo sai của câu ──────────────────────────────────────
create or replace function public._bao_sai_dong_theo_nhan_xet() returns trigger
language plpgsql security definer set search_path to 'public' as $function$
declare n public.kho_nhan_xet;
begin
  select * into n from public.kho_nhan_xet where id = new.nhan_xet_id;
  if n.id is null or n.doi_tuong <> 'cau' then return null; end if;
  -- tag 🔁 / 🖼 (mig 202612051139): gỡ tag / Claude giải lại xong không nói gì về báo sai đang mở của câu
  if starts_with(n.noi_dung, '[Giải lại]') or starts_with(n.noi_dung, '[Vẽ lại hình]') then return null; end if;
  update public.bai_cau_bao_loi
     set trang_thai = case when new.ket_qua = 'da_sua' then 'da_xu_ly' else 'khong_loi' end,
         hanh_dong = case when new.ket_qua = 'da_sua' then 'sua' else 'khong_loi' end,
         xu_ly_at = new.at,
         xu_ly_ghi_chu = case when new.boi = 'claude' then 'Claude: ' else '' end || coalesce(new.ghi_chu, '')
   where kho = n.mon and ma_cau = n.ma and nguon = 'nhan_su' and trang_thai = 'moi';
  return null;
end $function$;

-- Hàm nội bộ: thu quyền gọi của người đăng nhập (các hàm cửa chạy quyền chủ nên vẫn gọi được).
revoke execute on function public._kho_tag_don_vi(text, text), public._kho_tag_mon(text), public._kho_tag_tien_to(text),
  public._kho_tag_nx(text, text, text[], text) from public, anon, authenticated;
revoke execute on function public.fn_kho_tag_gan(text, text[], text, boolean), public.fn_kho_can_lam_lai(text, text[], text, boolean, text),
  public.fn_kho_tag_da_xem(text, text[]), public.fn_kho_tag_cua_ma(text, text[]) from public, anon;
grant execute on function public.fn_kho_tag_gan(text, text[], text, boolean), public.fn_kho_can_lam_lai(text, text[], text, boolean, text),
  public.fn_kho_tag_da_xem(text, text[]), public.fn_kho_tag_cua_ma(text, text[]) to authenticated;
