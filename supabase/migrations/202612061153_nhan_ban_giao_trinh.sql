-- ============================================================================
-- 202612061153 — nhan_ban_giao_trinh
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 06/12: "11B1 và 11B2 tách lớp nên phải tạo giáo trình mới cho 1 lớp nhưng t muốn giữ lại phần chung trước khi tách.
--   Đáng lẽ phải có tính năng nhân bản giáo trình." Trước đó chỉ có "📥 Lấy buổi từ lớp khác" (từng buổi một, luôn dồn xuống
--   cuối, bỏ phần luyện lại) và các migration nhân bản tay (5A1 16/11, 7K2 16/11).
--   (1) fn_tl_nhan_ban_giao_trinh: chép một lượt các buổi được chọn của một giáo trình sang lớp khác (cùng khối, cùng môn, cùng nhánh).
--       Lớp đích chưa có giáo trình nhánh này ⇒ tạo "Giáo trình <lớp>"; đã có ⇒ chép vào giáo trình đó (luật 1 lớp × 1 nhánh = 1 giáo trình).
--       Dùng lại ĐÚNG bộ chép của builder (thân fn_tl_bdm_copy_buoi chuyển vào _tl_bdm_chep_buoi), không viết bộ chép thứ hai.
--       Khác "Lấy buổi": phần LUYỆN LẠI (ontap_nhom, lui_buoi) được chép khi buổi nó trỏ tới cũng được chép (trỏ sang buổi mới).
--   (2) "Học chung (tách lớp)": cột tai_lieu_phan.hoc_chung = buổi lớp này đã học CHUNG với lớp nguồn trước khi tách.
--       Chép kiểu này ⇒ buổi đặt TRƯỚC các buổi đang có, và _gtt_ke_tiep coi là "đã dùng" — nếu không, giáo trình mới tạo cho lớp
--       tách ra sẽ đề xuất dạy lại Buổi 1 (lớp mới chưa có dòng gán nào cho buổi đã học chung).
--   (3) Bộ chép thêm khoá nhanhByCau vào danh sách khoá cấu hình theo câu (spec-builder §1.2: thiếu là câu khác nhánh rụng im lặng
--       khi mở lại — "Lấy buổi" trước giờ bỏ sót khoá này).
--   Lớp chi phí C2 (một giáo trình). Hàm invoker + RLS bảng tai_lieu*. Không trigger mới.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì. Thêm 1 cột (default false), thay thân 2 hàm giữ nguyên chữ ký + quyền. Lệnh delete duy nhất (trong
--   fn_tl_nhan_ban_giao_trinh) chỉ gỡ phần luyện lại VỪA chép (id không có trong v_cu) trong cùng giao dịch khi buổi nó trỏ tới không còn là
--   1–2 buổi ngay trước (người chọn bỏ buổi ở giữa) — không đụng dòng có sẵn.
-- ============================================================================

set local lock_timeout = '3s';

alter table public.tai_lieu_phan add column if not exists hoc_chung boolean not null default false;
comment on column public.tai_lieu_phan.hoc_chung is
  'Buổi lớp của giáo trình này đã học CHUNG với lớp khác trước khi tách lớp (nhân bản kiểu tách lớp, Thùy 06/12). _gtt_ke_tiep coi là đã dùng.';

-- ----------------------------------------------------------------------------
-- Bộ chép một buổi (thân cũ của fn_tl_bdm_copy_buoi, mig 202611161656) + p_map_buoi:
--   p_map_buoi null  ⇒ y như cũ: không chép phần luyện lại.
--   p_map_buoi có    ⇒ chép cả phần luyện lại mà lui_buoi đã có trong map (buổi trước đã chép), lui_buoi trỏ sang buổi mới.
-- ----------------------------------------------------------------------------
create or replace function public._tl_bdm_chep_buoi(p_buoi_nguon uuid, p_tai_lieu_dich uuid, p_ten_moi text, p_map_buoi jsonb)
 returns table(buoi_moi_id uuid, so_phan integer, so_cau integer)
 language plpgsql
as $function$
declare
  v_tl_nguon uuid; v_tieu_de text; v_noi_dung text;
  v_buoi_moi uuid; v_tt int;
  v_so_phan int := 1;  -- tính cả buổi
  v_so_cau int := 0;
  v_map jsonb := '{}'::jsonb;  -- (old id)::text → (new id)::text
  r record;
  v_cha_moi uuid; v_id_moi uuid;
  v_ma_cau_copy text[];
  v_ch_nguon jsonb; v_ch_dich jsonb; v_ch_moi jsonb;
  v_k text;
  v_khoa text[] := array['btvnLinesByCau','colByCau','hinhCheDoByCau','anhMmByCau','anhPctByCau','anhPhaiByCau','etFormByCau','diemByCau','nhanhByCau'];   -- 06/12: + nhanhByCau
begin
  select p.tai_lieu_id, p.tieu_de, p.noi_dung
    into v_tl_nguon, v_tieu_de, v_noi_dung
    from tai_lieu_phan p
   where p.id = p_buoi_nguon and p.loai_phan = 'buoi';
  if v_tl_nguon is null then
    raise exception 'Phần % không phải buổi hợp lệ', p_buoi_nguon using errcode = 'P0001';
  end if;
  if not exists (select 1 from tai_lieu where id = p_tai_lieu_dich) then
    raise exception 'Tài liệu đích % không tồn tại', p_tai_lieu_dich using errcode = 'P0001';
  end if;

  select coalesce(max(thu_tu), -1) + 1 into v_tt from tai_lieu_phan where tai_lieu_id = p_tai_lieu_dich;

  insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, ref_ma, tieu_de, noi_dung)
  values (p_tai_lieu_dich, v_tt, 'buoi', null, coalesce(nullif(trim(p_ten_moi), ''), v_tieu_de), v_noi_dung)
  returning id into v_buoi_moi;
  v_tt := v_tt + 1;
  v_map := v_map || jsonb_build_object(p_buoi_nguon::text, v_buoi_moi::text);

  insert into tai_lieu_cau (phan_id, ma_cau, thu_tu, diem)
  select v_buoi_moi, c.ma_cau, c.thu_tu, c.diem
    from tai_lieu_cau c
   where c.phan_id = p_buoi_nguon;

  for r in
    with recursive t as (
      select p.*, 1 as depth
        from tai_lieu_phan p
       where p.cha_id = p_buoi_nguon
         and (p.lui_bac is null                                                  -- 13/11: luyện lại bám buổi trước của giáo trình NGUỒN
              or (p_map_buoi is not null and p_map_buoi ? p.lui_buoi::text))     -- 06/12: trừ khi buổi đó cũng được chép (nhân bản)
      union all
      select p.*, t.depth + 1
        from tai_lieu_phan p
        join t on p.cha_id = t.id
    )
    select * from t order by depth, thu_tu, id
  loop
    v_cha_moi := (v_map ->> r.cha_id::text)::uuid;
    if v_cha_moi is null then
      continue;
    end if;
    insert into tai_lieu_phan (
      tai_lieu_id, thu_tu, loai_phan, ref_ma, tieu_de, noi_dung,
      kieu, hien_lt, hien_vi_du, diem_moi_cau, nang_cao, cha_id, lui_bac, lui_buoi
    ) values (
      p_tai_lieu_dich, v_tt, r.loai_phan, r.ref_ma, r.tieu_de, r.noi_dung,
      coalesce(r.kieu, 'thuong'),
      coalesce(r.hien_lt, true),
      coalesce(r.hien_vi_du, true),
      r.diem_moi_cau,
      coalesce(r.nang_cao, false),
      v_cha_moi,
      case when r.lui_buoi is not null and p_map_buoi ? r.lui_buoi::text then r.lui_bac end,
      case when r.lui_buoi is not null then (p_map_buoi ->> r.lui_buoi::text)::uuid end
    ) returning id into v_id_moi;
    v_tt := v_tt + 1;
    v_so_phan := v_so_phan + 1;
    v_map := v_map || jsonb_build_object(r.id::text, v_id_moi::text);

    insert into tai_lieu_cau (phan_id, ma_cau, thu_tu, diem)
    select v_id_moi, c.ma_cau, c.thu_tu, c.diem
      from tai_lieu_cau c
     where c.phan_id = r.id;
  end loop;

  select coalesce(array_agg(distinct c.ma_cau), '{}')
    into v_ma_cau_copy
    from tai_lieu_cau c
   where c.phan_id in (select (v_map ->> k)::uuid from jsonb_object_keys(v_map) k);
  v_so_cau := coalesce(array_length(v_ma_cau_copy, 1), 0);

  select cau_hinh into v_ch_nguon from tai_lieu where id = v_tl_nguon;
  select cau_hinh into v_ch_dich  from tai_lieu where id = p_tai_lieu_dich;
  v_ch_nguon := coalesce(v_ch_nguon, '{}'::jsonb);
  v_ch_dich  := coalesce(v_ch_dich,  '{}'::jsonb);
  v_ch_moi   := v_ch_dich;

  if v_so_cau > 0 then
    foreach v_k in array v_khoa loop
      if v_ch_nguon ? v_k then
        declare
          v_src jsonb := v_ch_nguon -> v_k;
          v_dst jsonb := coalesce(v_ch_moi -> v_k, '{}'::jsonb);
          v_ma text;
        begin
          foreach v_ma in array v_ma_cau_copy loop
            if v_src ? v_ma then
              v_dst := v_dst || jsonb_build_object(v_ma, v_src -> v_ma);
            end if;
          end loop;
          v_ch_moi := v_ch_moi || jsonb_build_object(v_k, v_dst);
        end;
      end if;
    end loop;
  end if;

  update tai_lieu
     set cau_hinh = v_ch_moi, updated_at = now()
   where id = p_tai_lieu_dich;

  return query select v_buoi_moi, v_so_phan, v_so_cau;
end $function$;

-- Nút "📥 Lấy buổi từ lớp khác": chữ ký + quyền giữ nguyên, thân gọi bộ chép chung.
create or replace function public.fn_tl_bdm_copy_buoi(p_buoi_nguon uuid, p_tai_lieu_dich uuid, p_ten_moi text default null::text)
 returns table(buoi_moi_id uuid, so_phan integer, so_cau integer)
 language plpgsql
as $function$
begin
  return query select * from public._tl_bdm_chep_buoi(p_buoi_nguon, p_tai_lieu_dich, p_ten_moi, null);
end $function$;

-- ----------------------------------------------------------------------------
-- Buổi kế tiếp: buổi "học chung" (tách lớp) tính như đã dùng.
-- ----------------------------------------------------------------------------
create or replace function public._gtt_ke_tiep(p_tai_lieu uuid)
 returns uuid
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select b.id from (
    select x.*, max(case when x.dung then x.stt end) over () as cuoi
      from (select p.id, row_number() over (order by p.thu_tu, p.id) as stt,
                   (p.hoc_chung   -- 06/12: đã học chung với lớp nguồn trước khi tách lớp
                    or exists (select 1 from tai_lieu d where d.lop_id = t.lop_id and d.loai = 'giao_trinh_buoi' and d.nguon_buoi = p.id::text)
                    or exists (select 1 from gtt_ca g where g.buoi_id = p.id)) as dung
              from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id and p.loai_phan = 'buoi'
             where t.id = p_tai_lieu) x) b
   where b.stt > coalesce(b.cuoi, 0)
   order by b.stt limit 1
$function$;

-- ----------------------------------------------------------------------------
-- Màn nhân bản: MỘT lượt gọi — buổi của giáo trình nguồn (ngày lớp nguồn dạy, số câu) + lớp đích được chọn
-- (cùng khối, cùng môn, đang học) kèm giáo trình cùng nhánh đang có của lớp đó.
-- ----------------------------------------------------------------------------
create or replace function public.fn_tl_nhan_ban_xem(p_nguon uuid)
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  with s as (
    select t.* from tai_lieu t where t.id = p_nguon and t.loai = 'giao_trinh' and t.ban_do = 'moi'
  ),
  b as (
    select p.id, p.tieu_de, p.hoc_chung, row_number() over (order by p.thu_tu, p.id) as stt,
           coalesce(
             (select min(d.ngay) from tai_lieu d, s where d.lop_id = s.lop_id and d.loai = 'giao_trinh_buoi' and d.nguon_buoi = p.id::text),
             (select min(g.ngay) from gtt_ca g, s where g.lop_id = s.lop_id and g.buoi_id = p.id)) as ngay,
           (with recursive c as (select x.id from tai_lieu_phan x where x.id = p.id
                                 union all select x.id from tai_lieu_phan x join c on x.cha_id = c.id)
            select count(*) from tai_lieu_cau q where q.phan_id in (select id from c))::int as so_cau
      from tai_lieu_phan p join s on p.tai_lieu_id = s.id
     where p.loai_phan = 'buoi'
  )
  select jsonb_build_object(
    'nguon', (select jsonb_build_object('id', s.id, 'ten', s.ten, 'khoi', s.khoi, 'mon', s.mon, 'nhanh', s.nhanh,
                                        'lop_id', s.lop_id, 'ten_lop', (select l.ten_lop from lop l where l.id = s.lop_id)) from s),
    'buoi', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'tieu_de', b.tieu_de, 'stt', b.stt, 'ngay', b.ngay,
                                                          'so_cau', b.so_cau, 'hoc_chung', b.hoc_chung) order by b.stt) from b), '[]'::jsonb),
    'lop', coalesce((
      select jsonb_agg(jsonb_build_object('id', l.id, 'ten_lop', l.ten_lop, 'bac', l.bac,
                                          'gt_id', g.id, 'gt_ten', g.ten, 'gt_so_buoi', g.so_buoi) order by l.ten_lop)
        from s
        join lop l on l.khoi = s.khoi and l.mon = s.mon and l.trang_thai = 'dang_hoc' and l.id is distinct from s.lop_id
        left join lateral (
          select t2.id, t2.ten, (select count(*) from tai_lieu_phan p2 where p2.tai_lieu_id = t2.id and p2.loai_phan = 'buoi')::int as so_buoi
            from tai_lieu t2
           where t2.loai = 'giao_trinh' and t2.ban_do = 'moi' and t2.lop_id = l.id and t2.luu_tru_tu is null
             and coalesce(t2.phase, 1) <> 0 and t2.nhanh is not distinct from s.nhanh
           order by t2.updated_at desc limit 1
        ) g on true), '[]'::jsonb)
  )
  where exists (select 1 from s)
$function$;

-- ----------------------------------------------------------------------------
-- Nhân bản: một giao dịch. p_buoi null = mọi buổi. p_hoc_chung = tách lớp (đặt trước buổi đang có + đánh dấu học chung).
-- ----------------------------------------------------------------------------
create or replace function public.fn_tl_nhan_ban_giao_trinh(
  p_nguon uuid, p_lop_dich uuid, p_buoi uuid[] default null, p_hoc_chung boolean default false, p_mo_ta text default null)
 returns jsonb
 language plpgsql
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

comment on function public.fn_tl_nhan_ban_giao_trinh(uuid, uuid, uuid[], boolean, text) is
  'Nhân bản giáo trình sang lớp khác cùng khối/môn/nhánh (Thùy 06/12). Lớp đích có giáo trình cùng nhánh ⇒ chép vào đó; chưa ⇒ tạo "Giáo trình <lớp>". p_hoc_chung = tách lớp.';
