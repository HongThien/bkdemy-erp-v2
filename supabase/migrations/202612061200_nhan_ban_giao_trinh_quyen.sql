-- ============================================================================
-- 202612061200 — nhan_ban_giao_trinh_quyen
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   check:kien-truc K1 sau mig 202612061153: hàm nội bộ _tl_bdm_chep_buoi (bộ chép buổi chung) để client gọi thẳng được
--   (mặc định authenticated có EXECUTE). Đóng lại: thu EXECUTE của authenticated; hai cửa client gọi
--   (fn_tl_bdm_copy_buoi · fn_tl_nhan_ban_giao_trinh) chạy quyền chủ, cổng đầu thân = la_thanh_vien() — đúng điều kiện
--   policy tai_lieu*_member_all mà trước đây RLS kiểm (hành vi với người dùng không đổi). Thân hàm giữ nguyên ngoài cổng.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất dữ liệu. Thu quyền EXECUTE _tl_bdm_chep_buoi của PUBLIC / authenticated / anon (chưa client nào gọi — hàm mới 06/12).
-- ============================================================================

set local lock_timeout = '3s';

create or replace function public.fn_tl_bdm_copy_buoi(p_buoi_nguon uuid, p_tai_lieu_dich uuid, p_ten_moi text default null::text)
 returns table(buoi_moi_id uuid, so_phan integer, so_cau integer)
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not (select la_thanh_vien()) then   -- cổng = đúng policy tai_lieu*_member_all (hàm chạy quyền chủ)
    raise exception 'Không có quyền soạn giáo trình' using errcode = '42501';
  end if;
  return query select * from public._tl_bdm_chep_buoi(p_buoi_nguon, p_tai_lieu_dich, p_ten_moi, null);
end $function$;

create or replace function public.fn_tl_nhan_ban_giao_trinh(
  p_nguon uuid, p_lop_dich uuid, p_buoi uuid[] default null, p_hoc_chung boolean default false, p_mo_ta text default null)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  s tai_lieu%rowtype;
  v_lop lop%rowtype;
  v_dich uuid; v_ten text; v_tao_moi boolean := false;
  v_old_max int; v_new_max int; v_span int;
  v_map jsonb := '{}'::jsonb;
  v_n_chon int; v_n_buoi int := 0; v_so_cau int;
  r record; v_moi uuid;
  v_cu uuid[];   -- phần đã có ở đích trước khi chép
begin
  if not (select la_thanh_vien()) then   -- cổng = đúng policy tai_lieu*_member_all (hàm chạy quyền chủ)
    raise exception 'Không có quyền soạn giáo trình' using errcode = '42501';
  end if;
  select * into s from tai_lieu where id = p_nguon;
  if s.id is null or s.loai <> 'giao_trinh' or s.ban_do <> 'moi' then
    raise exception 'Không thấy giáo trình bản đồ mới %', p_nguon using errcode = 'P0001';
  end if;
  select * into v_lop from lop where id = p_lop_dich;
  if v_lop.id is null or v_lop.trang_thai <> 'dang_hoc' then
    raise exception 'Lớp đích không tồn tại hoặc không còn học' using errcode = 'P0001';
  end if;
  if v_lop.mon is distinct from s.mon or v_lop.khoi is distinct from s.khoi then
    raise exception 'Lớp % không cùng khối/môn với giáo trình (khối %, %)', v_lop.ten_lop, s.khoi, s.mon using errcode = 'P0001';
  end if;
  if p_buoi is not null then
    if cardinality(p_buoi) = 0 then
      raise exception 'Chưa chọn buổi nào' using errcode = 'P0001';
    end if;
    select count(*) into v_n_chon from tai_lieu_phan where id = any(p_buoi) and tai_lieu_id = p_nguon and loai_phan = 'buoi';
    if v_n_chon <> (select count(distinct x) from unnest(p_buoi) x) then
      raise exception 'Có buổi không thuộc giáo trình nguồn' using errcode = 'P0001';
    end if;
  end if;

  -- Đích: giáo trình đang dùng cùng nhánh của lớp đích (1 lớp × 1 nhánh = 1 giáo trình), chưa có thì tạo.
  select t.id, t.ten into v_dich, v_ten
    from tai_lieu t
   where t.loai = 'giao_trinh' and t.ban_do = 'moi' and t.lop_id = p_lop_dich and t.luu_tru_tu is null
     and coalesce(t.phase, 1) <> 0 and t.nhanh is not distinct from s.nhanh
   order by t.updated_at desc limit 1;
  if v_dich = p_nguon then
    raise exception 'Giáo trình đích trùng giáo trình nguồn' using errcode = 'P0001';
  end if;
  if v_dich is null then
    v_ten := 'Giáo trình ' || v_lop.ten_lop || coalesce(' · ' || nullif(trim(p_mo_ta), ''), '');
    insert into tai_lieu (loai, ten, khoi, mon, nhanh, theme, cau_hinh, ban_do, lop_id, created_by)
    values ('giao_trinh', v_ten, s.khoi, s.mon, s.nhanh, s.theme,
            -- khoá in chung (inLyThuyet · inViDu · mau · header · footer); khoá theo câu do bộ chép thêm đúng câu được chép
            coalesce((select jsonb_object_agg(k, v) from jsonb_each(s.cau_hinh) e(k, v) where k not like '%ByCau'), '{}'::jsonb),
            'moi', p_lop_dich, coalesce((nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid, s.created_by))   -- người bấm (= auth.uid(), claude_build không đọc được schema auth)
    returning id into v_dich;
    v_tao_moi := true;
  end if;

  select coalesce(max(thu_tu), -1), coalesce(array_agg(id), '{}') into v_old_max, v_cu from tai_lieu_phan where tai_lieu_id = v_dich;

  for r in
    select p.id from tai_lieu_phan p
     where p.tai_lieu_id = p_nguon and p.loai_phan = 'buoi' and (p_buoi is null or p.id = any(p_buoi))
     order by p.thu_tu, p.id
  loop
    select c.buoi_moi_id into v_moi from public._tl_bdm_chep_buoi(r.id, v_dich, null, v_map) c;
    v_map := v_map || jsonb_build_object(r.id::text, v_moi::text);
    v_n_buoi := v_n_buoi + 1;
  end loop;
  if v_n_buoi = 0 then
    raise exception 'Giáo trình nguồn chưa có buổi nào' using errcode = 'P0001';
  end if;

  if p_hoc_chung then
    update tai_lieu_phan set hoc_chung = true
     where id in (select (v_map ->> k)::uuid from jsonb_object_keys(v_map) k);
    -- Học chung = học TRƯỚC những buổi lớp đích đang có ⇒ đặt lên đầu (thu_tu chỉ để xếp, mã gốc không đổi).
    if v_old_max >= 0 then
      select max(thu_tu) into v_new_max from tai_lieu_phan where tai_lieu_id = v_dich;
      v_span := v_new_max - v_old_max;
      update tai_lieu_phan
         set thu_tu = case when thu_tu > v_old_max then thu_tu - v_old_max - 1 else thu_tu + v_span end
       where tai_lieu_id = v_dich;
    end if;
  end if;

  -- Phần luyện lại vừa chép: bậc tính lại theo vị trí trong giáo trình đích (1 = buổi ngay trước, 2 = trước nữa,
  -- chỉ đếm buổi có nhóm — cùng luật _tl_bdm_buoi_truoc). Xa hơn 2 (người chọn bỏ buổi ở giữa) ⇒ gỡ phần vừa chép.
  for r in
    select x.id, x.lui_bac,
           (select count(*) from tai_lieu_phan y, tai_lieu_phan cha, tai_lieu_phan lb
             where cha.id = x.cha_id and lb.id = x.lui_buoi
               and y.tai_lieu_id = v_dich and y.loai_phan = 'buoi'
               and (y.thu_tu, y.id) < (cha.thu_tu, cha.id) and (y.thu_tu, y.id) >= (lb.thu_tu, lb.id)
               and exists (select 1 from tai_lieu_phan n where n.cha_id = y.id and n.loai_phan = 'nhom'))::int as bac
      from tai_lieu_phan x
     where x.tai_lieu_id = v_dich and x.lui_buoi is not null and not (x.id = any(v_cu))
  loop
    if r.bac between 1 and 2 then
      if r.bac is distinct from r.lui_bac then update tai_lieu_phan set lui_bac = r.bac where id = r.id; end if;
    else
      delete from tai_lieu_cau where phan_id = r.id;
      delete from tai_lieu_phan where id = r.id;
    end if;
  end loop;

  select count(distinct c.ma_cau)::int into v_so_cau
    from tai_lieu_cau c join tai_lieu_phan p on p.id = c.phan_id
   where p.tai_lieu_id = v_dich and not (p.id = any(v_cu));

  update tai_lieu set updated_at = now() where id = v_dich;

  return jsonb_build_object('tai_lieu_id', v_dich, 'ten', v_ten, 'tao_moi', v_tao_moi, 'nhanh', s.nhanh,
                            'so_buoi', v_n_buoi, 'so_cau', v_so_cau, 'hoc_chung', p_hoc_chung);
end $function$;


revoke execute on function public._tl_bdm_chep_buoi(uuid, uuid, text, jsonb) from public, anon, authenticated;
