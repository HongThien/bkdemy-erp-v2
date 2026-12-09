-- ============================================================================
-- 202612091531 — lay_buoi_chep_luyen_lai
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 09/12: "lấy buổi học lớp khác — hiện tại BTVN là của 3 buổi gần đây nhưng nhân bản thì chỉ lấy được phần của buổi hiện tại."
--   Từ 13/11 phiếu BTVN của một buổi có 3 phần (bài buổi này · luyện lại buổi trước · luyện lại buổi trước nữa), nhưng
--   "📥 Lấy buổi từ lớp khác" cố ý bỏ 2 phần luyện lại (mig 202611131755 mục 8: "luyện lại bám buổi trước của giáo trình NGUỒN").
--   ⇒ lớp lấy buổi phải soạn lại từ đầu 2 phần đó. Đo 09/12: 20 buổi là bản lấy từ lớp khác mà không có phần luyện lại nào,
--   trong khi buổi nguồn có 41 ô; 26 / 41 ô có đúng nhóm đó trong 2 buổi trước của giáo trình đích.
--   LUẬT MỚI (chỉ đường "Lấy buổi", p_map_buoi null):
--     · Ô luyện lại (nhóm X) của buổi nguồn được chép sang buổi mới và GẮN vào buổi trước của GIÁO TRÌNH ĐÍCH có nhóm X
--       (_tl_bdm_buoi_truoc của buổi mới: 2 buổi có nhóm đứng trước, thiếu thì buổi lớp đã được gán từ giáo trình khác);
--       ưu tiên cùng bậc với nguồn, không có thì bậc còn lại. Hai ô nguồn rơi vào cùng một ô đích ⇒ gộp câu.
--     · 2 buổi trước của giáo trình đích không có nhóm X ⇒ KHÔNG chép ô đó (lớp đích không học nhóm đó ở 2 buổi trước;
--       builder vẫn bày ô trống theo buổi trước thật của lớp đích để bấm Gợi ý).
--     · Giữ luật "học sinh không gặp một câu 2 lần" (y fn_tl_bdm_dat_cau_lui): bỏ câu đã có ở bất cứ đâu trong giáo trình đích,
--       câu thuộc bài của chính buổi được luyện lại, câu đã dùng để luyện lại buổi đó ở giáo trình khác. Ô hết câu ⇒ không tạo.
--     · thu_tu của ô = cùng công thức fn_tl_bdm_dat_cau_lui (900000 + bậc × 1000 + vị trí nhóm) ⇒ ô chép giống hệt ô soạn tay.
--     · Câu luyện lại được chép kèm cấu hình in theo câu (đi chung danh sách v_ma_cau_copy).
--   Đường "⧉ Nhân bản giáo trình" (p_map_buoi có) KHÔNG đổi: luyện lại chép khi buổi nó trỏ tới cũng được chép.
--   Lớp chi phí C2 (một buổi, một giáo trình). Không bảng / trigger / quyền mới: create or replace giữ chủ + ACL
--   (authenticated không gọi thẳng được — mig 202612061200).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì. Thay thân 1 hàm nội bộ, giữ nguyên chữ ký. Không delete / drop / alter.
-- ============================================================================

set local lock_timeout = '3s';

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
  v_lui uuid; v_bac int; v_idx int; v_caus text[]; v_goc int;   -- 09/12: phần luyện lại của "Lấy buổi"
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

  -- 09/12 — "Lấy buổi từ lớp khác" (p_map_buoi null): BTVN đủ 3 phần. Ô luyện lại của buổi nguồn gắn vào buổi trước
  -- của GIÁO TRÌNH ĐÍCH có đúng nhóm đó (khoá tự nhiên = nhóm, không nối theo vị trí buổi); không có ⇒ không chép ô.
  if p_map_buoi is null then
    for r in
      select k.id, k.ref_ma, k.lui_bac
        from tai_lieu_phan k
       where k.cha_id = p_buoi_nguon and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null and k.ref_ma is not null
       order by k.lui_bac, k.thu_tu, k.id
    loop
      v_lui := null; v_bac := null; v_idx := null;
      select t.bac, t.buoi, z.rn into v_bac, v_lui, v_idx
        from public._tl_bdm_buoi_truoc(p_tai_lieu_dich, v_buoi_moi) t
        join lateral (select n.ref_ma, (row_number() over (order by n.thu_tu, n.id))::int as rn
                        from tai_lieu_phan n where n.cha_id = t.buoi and n.loai_phan = 'nhom') z on z.ref_ma = r.ref_ma
       order by (t.bac = r.lui_bac) desc, t.bac
       limit 1;
      if v_lui is null then continue; end if;

      -- cùng 3 điều kiện của fn_tl_bdm_dat_cau_lui (học sinh không gặp một câu 2 lần); phần luyện lại của chính buổi nguồn không tính
      v_caus := array(
        select c.ma_cau
          from tai_lieu_cau c
         where c.phan_id = r.id and c.ma_cau is not null
           and not (c.ma_cau = any (public._tl_bdm_cau_da_dung(v_lui)))
           and not exists (
             select 1 from tai_lieu_phan k2 join tai_lieu_cau c2 on c2.phan_id = k2.id
              where c2.ma_cau = c.ma_cau
                and (k2.tai_lieu_id = p_tai_lieu_dich
                     or (k2.loai_phan = 'ontap_nhom' and k2.lui_bac is not null and k2.lui_buoi = v_lui
                         and k2.cha_id is distinct from p_buoi_nguon)))
         order by c.thu_tu, c.id);
      if cardinality(v_caus) = 0 then continue; end if;

      select p.id into v_id_moi from tai_lieu_phan p
       where p.cha_id = v_buoi_moi and p.loai_phan = 'ontap_nhom' and p.lui_bac is not null and p.lui_buoi = v_lui and p.ref_ma = r.ref_ma
       order by p.thu_tu, p.id limit 1;
      if v_id_moi is null then
        insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, ref_ma, cha_id, lui_bac, lui_buoi)
        values (p_tai_lieu_dich, 900000 + v_bac * 1000 + v_idx, 'ontap_nhom', r.ref_ma, v_buoi_moi, v_bac, v_lui)
        returning id into v_id_moi;
        v_so_phan := v_so_phan + 1;
      end if;
      select coalesce(max(c.thu_tu), -1) + 1 into v_goc from tai_lieu_cau c where c.phan_id = v_id_moi;
      insert into tai_lieu_cau (phan_id, ma_cau, thu_tu, diem)
      select v_id_moi, y.m, v_goc + (y.o - 1)::int,
             (select c.diem from tai_lieu_cau c where c.phan_id = r.id and c.ma_cau = y.m order by c.thu_tu, c.id limit 1)
        from unnest(v_caus) with ordinality as y(m, o);
      v_map := v_map || jsonb_build_object(r.id::text, v_id_moi::text);
    end loop;
  end if;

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
