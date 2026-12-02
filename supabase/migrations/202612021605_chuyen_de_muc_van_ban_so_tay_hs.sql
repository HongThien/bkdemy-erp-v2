-- ============================================================================
-- 202612021605 — chuyen_de_muc_van_ban_so_tay_hs
-- ----------------------------------------------------------------------------
-- VÌ SAO: Thùy 02/12 — "Sổ tay kiến thức học kì 1" (khối 9) lưu ở Chuyên đề, một tài liệu chung cả Đại lẫn Hình,
-- vừa IN vừa lên APP HỌC SINH. Chuyên đề trước giờ chỉ có Phần → nhóm → dạng bài → câu kho; sổ tay là VĂN BẢN
-- (phương pháp + ví dụ, thẻ ##PP/##VD… của spec-ban-do-toan §8.2) không gắn dạng nào ⇒ thêm MỤC VĂN BẢN nằm trong Phần.
--
-- Phiếu 10 câu (spec-kien-truc §9):
--  1. Miền tài liệu (builder) — dùng lại bảng tai_lieu_phan, KHÔNG bảng mới.  2. Mã gốc = tai_lieu_phan.id (uuid, DB cấp lúc chèn).
--  3. Nhãn môn: mục thuộc tài liệu, tài liệu có `mon`.  4. Ghi: nhân sự (RLS tai_lieu_phan sẵn có + cổng la_thanh_vien ở đầu hàm);
--     HS đọc qua 2 hàm hs_sotay_tl_* (chạy quyền chủ, cổng HS / nhân sự, chỉ tài liệu bật `cau_hinh.hienHS`, lớp ≤ lớp em).
--  5. Màn HS: mở sổ tay gọi 1 hàm danh sách (chỉ tên mục); bấm mục nào gọi nội dung mục đó.  6. Chi phí theo MỘT tài liệu (C1).
--  7. Không có số tính sẵn.  8. Lọc theo tai_lieu_id / cha_id (đã có index) + index bộ phận mới cho tài liệu bật hienHS.
--  9. Không polling.  10. Lớn theo số mục người soạn (vài chục mỗi tài liệu).
--
-- MẤT GÌ: không xoá gì. CHECK loai_phan được NỚI thêm 'van_ban' (bỏ ràng buộc cũ, tạo lại rộng hơn trong cùng giao dịch).
-- ============================================================================

-- ── 1. Loại phần mới 'van_ban' (CLAUDE §2.1: thêm giá trị ⇒ nới CHECK). not valid + validate: không giữ khoá nặng lúc quét bảng.
alter table public.tai_lieu_phan drop constraint tai_lieu_phan_loai_phan_check;
alter table public.tai_lieu_phan add constraint tai_lieu_phan_loai_phan_check
  check (loai_phan in ('buoi', 'custom', 'dang', 'dang_bai', 'nhom', 'nhom_chua_phan', 'chua_khop', 'btvn', 'btvn_nhom', 'ontap', 'ontap_nhom',
                       'hl_mo_hinh', 'hl_khac', 'hl_btvn', 'lt_chuyen_de', 'van_ban')) not valid;
alter table public.tai_lieu_phan validate constraint tai_lieu_phan_loai_phan_check;

-- Mục văn bản: thiếu nội dung = KHÔNG có dòng (CLAUDE §1.5) ⇒ dòng 'van_ban' luôn có tên mục + nội dung + nằm trong một Phần.
alter table public.tai_lieu_phan add constraint tai_lieu_phan_van_ban_du_check
  check (loai_phan <> 'van_ban' or (cha_id is not null and btrim(coalesce(tieu_de, '')) <> '' and btrim(coalesce(noi_dung, '')) <> '')) not valid;
alter table public.tai_lieu_phan validate constraint tai_lieu_phan_van_ban_du_check;

-- Tài liệu chuyên đề đang bật "hiện trên app học sinh" — vài dòng; hàm HS lọc theo môn.
create index if not exists tai_lieu_chuyen_de_hien_hs_idx on public.tai_lieu (mon)
  where loai = 'chuyen_de' and (cau_hinh ->> 'hienHS') = 'true';

-- ── 2. Nội dung tài liệu bản đồ mới: mỗi Phần / buổi trả thêm `van_ban` (mục văn bản, đứng TRƯỚC các nhóm bài khi hiện / in).
--        Thân lấy từ hàm đang chạy 02/12, chỉ thêm khoá 'van_ban'.
create or replace function public.fn_tl_bdm_noi_dung(p_tai_lieu uuid, p_buoi uuid default null::uuid)
 returns jsonb
 language sql
 stable
as $function$
  with ph as materialized (select p.* from tai_lieu_phan p where p.tai_lieu_id = p_tai_lieu),
  cau as materialized (
    select tc.phan_id, array_agg(tc.ma_cau order by tc.thu_tu, tc.id) as ds
      from tai_lieu_cau tc where tc.phan_id in (select ph.id from ph) group by 1
  ),
  khoi_cau as (select c.phan_id, jsonb_build_object('phan_id', c.phan_id, 'caus', to_jsonb(c.ds)) as j from cau c)
  select jsonb_build_object(
    'tai_lieu', (select jsonb_build_object('id', t.id, 'ten', t.ten, 'khoi', t.khoi, 'mon', t.mon, 'nhanh', t.nhanh,
                                           'ban_do', t.ban_do, 'luu_tru_tu', t.luu_tru_tu, 'cau_hinh', t.cau_hinh, 'updated_at', t.updated_at)
                   from tai_lieu t where t.id = p_tai_lieu),
    'buoi', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', b.id, 'tieu_de', b.tieu_de, 'thu_tu', b.thu_tu,
        'van_ban', coalesce((
          select jsonb_agg(jsonb_build_object('phan_id', p.id, 'tieu_de', p.tieu_de, 'noi_dung', p.noi_dung) order by p.thu_tu, p.id)
            from ph p where p.cha_id = b.id and p.loai_phan = 'van_ban'), '[]'::jsonb),
        'nhom', coalesce((
          select jsonb_agg(jsonb_build_object(
            'phan_id', pn.id, 'id', pn.ref_ma, 'stt', pn.stt, 'hien_lt', pn.hien_lt,
            'ten', n.ten, 'mo_ta', n.mo_ta, 'con_tren_ban_do', n.id is not null,
            'ly_thuyet', n.ly_thuyet, 'ly_thuyet_file_url', n.ly_thuyet_file_url,
            'dang_bai', coalesce((
              select jsonb_agg(jsonb_build_object(
                'phan_id', pd.id, 'id', pd.ref_ma, 'stt', pd.stt, 'hien_lt', pd.hien_lt, 'hien_vi_du', pd.hien_vi_du,
                'ten', d.ten, 'mo_ta', d.mo_ta, 'con_tren_ban_do', d.id is not null,
                'ly_thuyet', d.ly_thuyet, 'ly_thuyet_file_url', d.ly_thuyet_file_url,
                'vi_du', d.vi_du, 'vi_du_file_url', d.vi_du_file_url,
                'caus', coalesce(to_jsonb((select c.ds from cau c where c.phan_id = pd.id)), '[]'::jsonb)
              ) order by pd.stt)
              from (select p.*, row_number() over (order by p.thu_tu, p.id) as stt
                      from ph p where p.cha_id = pn.id and p.loai_phan = 'dang_bai') pd
              left join tl_bdm_dang_bai_v d on d.id = pd.ref_ma), '[]'::jsonb),
            'chua_phan', (select coalesce(k.j, jsonb_build_object('phan_id', p.id, 'caus', '[]'::jsonb))
                            from ph p left join khoi_cau k on k.phan_id = p.id
                           where p.cha_id = pn.id and p.loai_phan = 'nhom_chua_phan' order by p.thu_tu, p.id limit 1),
            'btvn', (select coalesce(k.j, jsonb_build_object('phan_id', p.id, 'caus', '[]'::jsonb))
                       from ph p left join khoi_cau k on k.phan_id = p.id
                      where p.cha_id = pn.id and p.loai_phan = 'btvn_nhom' order by p.thu_tu, p.id limit 1)
          ) order by pn.stt)
          from (select p.*, row_number() over (order by p.thu_tu, p.id) as stt
                  from ph p where p.cha_id = b.id and p.loai_phan = 'nhom') pn
          left join tl_bdm_nhom_v n on n.id = pn.ref_ma), '[]'::jsonb),
        'chua_khop', (select coalesce(k.j, jsonb_build_object('phan_id', p.id, 'caus', '[]'::jsonb))
                        from ph p left join khoi_cau k on k.phan_id = p.id
                       where p.cha_id = b.id and p.loai_phan = 'chua_khop' order by p.thu_tu, p.id limit 1),
        'on_tap', coalesce((
          select jsonb_agg(jsonb_build_object('phan_id', p.id, 'id', p.ref_ma, 'ten', n.ten, 'lui_bac', p.lui_bac, 'lui_buoi', p.lui_buoi,
                   'caus', coalesce(to_jsonb((select c.ds from cau c where c.phan_id = p.id)), '[]'::jsonb)) order by p.thu_tu, p.id)
            from ph p left join tl_bdm_nhom_v n on n.id = p.ref_ma
           where p.cha_id = b.id and p.loai_phan = 'ontap_nhom'), '[]'::jsonb)
      ) order by b.thu_tu, b.id)
      from ph b where b.loai_phan = 'buoi' and (p_buoi is null or b.id = p_buoi)), '[]'::jsonb)
  )
$function$;

-- ── 3. Ghi mục văn bản (nhân sự). Chạy quyền người gọi — RLS tai_lieu_phan / tai_lieu vẫn áp; cổng đầu hàm để báo lỗi rõ.
--        p_phan null ⇒ tạo mới ở cuối Phần; có ⇒ sửa tên + nội dung. Luôn bump tai_lieu.updated_at (CLAUDE §2 "đổi nội dung con").
create or replace function public.fn_tl_vb_ghi(p_buoi uuid, p_phan uuid, p_tieu_de text, p_noi_dung text)
 returns jsonb
 language plpgsql
 set search_path to 'public'
as $function$
declare
  v_tl uuid; v_loai text; v_luu uuid; v_id uuid; v_tt integer;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if btrim(coalesce(p_tieu_de, '')) = '' then raise exception 'Chưa đặt tên mục.'; end if;
  if btrim(coalesce(p_noi_dung, '')) = '' then raise exception 'Mục chưa có nội dung.'; end if;

  if p_phan is null then
    select b.tai_lieu_id, b.thu_tu, t.loai, t.luu_tru_tu into v_tl, v_tt, v_loai, v_luu
      from tai_lieu_phan b join tai_lieu t on t.id = b.tai_lieu_id
     where b.id = p_buoi and b.loai_phan = 'buoi';
    if v_tl is null then raise exception 'Không tìm thấy Phần để thêm mục.'; end if;
  else
    select p.tai_lieu_id, t.loai, t.luu_tru_tu into v_tl, v_loai, v_luu
      from tai_lieu_phan p join tai_lieu t on t.id = p.tai_lieu_id
     where p.id = p_phan and p.loai_phan = 'van_ban';
    if v_tl is null then raise exception 'Không tìm thấy mục văn bản.'; end if;
  end if;
  if v_loai <> 'chuyen_de' then raise exception 'Mục văn bản chỉ dùng cho tài liệu Chuyên đề.'; end if;
  if v_luu is not null then raise exception 'Bản lưu trữ chỉ xem, không sửa được.'; end if;

  if p_phan is null then
    select coalesce(max(p.thu_tu), v_tt) + 1 into v_tt from tai_lieu_phan p where p.cha_id = p_buoi and p.loai_phan = 'van_ban';
    insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id, tieu_de, noi_dung, hien_lt)
    values (v_tl, v_tt, 'van_ban', p_buoi, btrim(p_tieu_de), p_noi_dung, false)
    returning id into v_id;
  else
    update tai_lieu_phan set tieu_de = btrim(p_tieu_de), noi_dung = p_noi_dung where id = p_phan returning id into v_id;
  end if;
  update tai_lieu set updated_at = now() where id = v_tl;
  return (select jsonb_build_object('phan_id', p.id, 'tieu_de', p.tieu_de, 'noi_dung', p.noi_dung) from tai_lieu_phan p where p.id = v_id);
end $function$;

-- Xoá một mục văn bản (không bảng nào trỏ tới mục ⇒ xoá thật; màn hỏi lại trước khi gọi).
create or replace function public.fn_tl_vb_xoa(p_phan uuid)
 returns void
 language plpgsql
 set search_path to 'public'
as $function$
declare v_tl uuid; v_luu uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select p.tai_lieu_id, t.luu_tru_tu into v_tl, v_luu
    from tai_lieu_phan p join tai_lieu t on t.id = p.tai_lieu_id
   where p.id = p_phan and p.loai_phan = 'van_ban';
  if v_tl is null then raise exception 'Không tìm thấy mục văn bản.'; end if;
  if v_luu is not null then raise exception 'Bản lưu trữ chỉ xem, không sửa được.'; end if;
  delete from tai_lieu_phan where id = p_phan and loai_phan = 'van_ban';
  update tai_lieu set updated_at = now() where id = v_tl;
end $function$;

-- Xếp lại thứ tự các mục văn bản của một Phần: p_ids = đủ các mục theo thứ tự mới. Giữ nguyên TẬP số thứ tự đang có, chỉ hoán vị.
create or replace function public.fn_tl_vb_xep(p_buoi uuid, p_ids uuid[])
 returns void
 language plpgsql
 set search_path to 'public'
as $function$
declare v_tl uuid; v_luu uuid; v_cu uuid[];
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select b.tai_lieu_id, t.luu_tru_tu into v_tl, v_luu
    from tai_lieu_phan b join tai_lieu t on t.id = b.tai_lieu_id where b.id = p_buoi and b.loai_phan = 'buoi';
  if v_tl is null then raise exception 'Không tìm thấy Phần.'; end if;
  if v_luu is not null then raise exception 'Bản lưu trữ chỉ xem, không sửa được.'; end if;
  v_cu := array(select p.id from tai_lieu_phan p where p.cha_id = p_buoi and p.loai_phan = 'van_ban' order by p.thu_tu, p.id);
  if cardinality(v_cu) <> cardinality(coalesce(p_ids, '{}')) or not (v_cu @> p_ids and p_ids @> v_cu) then
    raise exception 'Danh sách mục đã đổi — tải lại rồi xếp lại.';
  end if;
  update tai_lieu_phan p set thu_tu = s.thu_tu
    from (select x.id, x.o from unnest(p_ids) with ordinality as x(id, o)) m
    join (select q.thu_tu, row_number() over (order by q.thu_tu, q.id) as o
            from tai_lieu_phan q where q.cha_id = p_buoi and q.loai_phan = 'van_ban') s on s.o = m.o
   where p.id = m.id and p.thu_tu is distinct from s.thu_tu;
  update tai_lieu set updated_at = now() where id = v_tl;
end $function$;

-- ── 4. HỌC SINH đọc sổ tay (app HS › Sổ tay kiến thức). Chạy quyền chủ vì HS không đọc thẳng tai_lieu / tai_lieu_phan.
--        Thấy: tài liệu Chuyên đề bật `cau_hinh.hienHS`, đúng môn, lớp ≤ lớp em đang học môn đó (cùng luật với hs_sotay_tim_lt),
--        có ít nhất một mục văn bản. Nhân sự gọi (xem thử) thấy mọi lớp. Hàm danh sách KHÔNG trả nội dung (bấm mục nào gọi mục đó).
create or replace function public.hs_sotay_tl_ds(p_mon text)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  v_max integer;
begin
  if not (v_hs is not null or public.la_thanh_vien()) then raise exception 'Không có quyền đọc sổ tay.' using errcode = '42501'; end if;
  if btrim(coalesce(p_mon, '')) = '' then raise exception 'Thiếu môn.'; end if;
  if v_hs is not null then v_max := public._khoi_so(public._sotay_khoi_hs(p_mon)); end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', t.id, 'ten', t.ten, 'khoi', t.khoi, 'phan', ph.ds) order by public._khoi_so(t.khoi) desc, t.ten)
      from tai_lieu t
      cross join lateral (
        select jsonb_agg(jsonb_build_object('id', b.id, 'tieu_de', b.tieu_de, 'muc', m.ds) order by b.thu_tu, b.id) as ds
          from tai_lieu_phan b
          cross join lateral (
            select jsonb_agg(jsonb_build_object('id', p.id, 'tieu_de', p.tieu_de) order by p.thu_tu, p.id) as ds
              from tai_lieu_phan p where p.cha_id = b.id and p.loai_phan = 'van_ban') m
         where b.tai_lieu_id = t.id and b.loai_phan = 'buoi' and m.ds is not null) ph
     where t.loai = 'chuyen_de' and (t.cau_hinh ->> 'hienHS') = 'true' and t.mon = p_mon and t.luu_tru_tu is null
       and (v_max is null or public._khoi_so(t.khoi) <= v_max)
       and ph.ds is not null), '[]'::jsonb);
end $function$;

-- Nội dung MỘT mục + mục liền trước / liền sau trong cùng tài liệu (để lật trang).
create or replace function public.hs_sotay_tl_muc(p_muc uuid)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  r record;
  v_ds uuid[]; v_i integer;
begin
  if not (v_hs is not null or public.la_thanh_vien()) then raise exception 'Không có quyền đọc sổ tay.' using errcode = '42501'; end if;
  select p.id, p.tieu_de, p.noi_dung, p.tai_lieu_id, b.tieu_de as phan, t.ten, t.khoi, t.mon, t.updated_at
    into r
    from tai_lieu_phan p
    join tai_lieu_phan b on b.id = p.cha_id and b.loai_phan = 'buoi'
    join tai_lieu t on t.id = p.tai_lieu_id
   where p.id = p_muc and p.loai_phan = 'van_ban'
     and t.loai = 'chuyen_de' and (t.cau_hinh ->> 'hienHS') = 'true' and t.luu_tru_tu is null;
  if r.id is null then return null; end if;
  if v_hs is not null and public._khoi_so(r.khoi) > public._khoi_so(public._sotay_khoi_hs(r.mon)) then return null; end if;
  v_ds := array(select p.id from tai_lieu_phan p join tai_lieu_phan b on b.id = p.cha_id and b.loai_phan = 'buoi'
                 where p.tai_lieu_id = r.tai_lieu_id and p.loai_phan = 'van_ban' order by b.thu_tu, b.id, p.thu_tu, p.id);
  v_i := array_position(v_ds, r.id);
  return jsonb_strip_nulls(jsonb_build_object(
    'id', r.id, 'tieu_de', r.tieu_de, 'noi_dung', r.noi_dung, 'phan', r.phan,
    'tai_lieu', r.ten, 'khoi', r.khoi, 'mon', r.mon, 'cap_nhat_at', r.updated_at,
    'truoc', case when v_i > 1 then v_ds[v_i - 1] end,
    'sau', case when v_i < cardinality(v_ds) then v_ds[v_i + 1] end));
end $function$;
