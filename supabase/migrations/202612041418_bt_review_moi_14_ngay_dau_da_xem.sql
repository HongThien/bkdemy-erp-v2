-- ============================================================================
-- 202612041418 — bt_review_moi_14_ngay_dau_da_xem
-- ----------------------------------------------------------------------------
-- VÌ SAO (Thùy 04/12): mở Hồ sơ học tập lớp 9A1 không thấy em nào "có hoạt động mới" — buổi gần nhất của lớp là 02/12,
-- còn mốc tính "mới" đang là hằng số 00:00 ngày 03/12 (ngày bật, _bt_moc_bat) nên buổi đó không được tính.
-- Thùy: "Có mới hay không thì vẫn cần hiện đầy đủ. Chỉ là xem rồi thì có dấu tích thể hiện đã xem rồi."
--
-- ĐỔI:
--  1. "Hoạt động mới chưa kết luận" (R-RV, spec-bo-tro §0b.1) = sự kiện trong 14 NGÀY gần đây xảy ra sau lần kết luận gần nhất
--     của em × môn; em chưa có kết luận nào ⇒ mọi sự kiện 14 ngày đều là chưa xem. Bỏ mốc cứng 03/12 và cửa sổ 30 ngày ở
--     _bt_review_hs + _ho_so_ngay (14 ngày = đúng cửa sổ khối "Mới nhất" ⇒ mỗi dòng ở đó hoặc là mới, hoặc đã xem).
--     _bt_moc_bat() GIỮ NGUYÊN — fn_bt_dashboard còn dùng làm ngày bắt đầu đo nhịp review.
--  2. fn_bt_review_hang trả thêm dấu ĐÃ XEM bền (không chỉ "hôm nay"): mỗi em `da_kl` (đã kết luận, từ đó chưa có gì mới) +
--     `kl` (ngày kết luận gần nhất); số đếm `da_kl` cho cả khối và từng lớp. Các khoá cũ giữ nguyên nghĩa.
-- MẤT GÌ: không xoá / thu hẹp gì; chỉ create or replace 3 hàm đọc (chữ ký, chủ, quyền gọi giữ nguyên).
-- ============================================================================
set local lock_timeout = '5s';

CREATE OR REPLACE FUNCTION public._bt_review_hs(p_mon text, p_khoi text)
 RETURNS TABLE(hoc_sinh_id uuid, lop_id uuid, ten_lop text, khoi text, kl_at timestamp with time zone, kl_kieu text, moi_tu timestamp with time zone, xem_hom_nay boolean)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with hs as (
    select distinct on (hl.hoc_sinh_id) hl.hoc_sinh_id, l.id as lop_id, l.ten_lop, l.khoi
      from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
     where hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc' and l.mon = p_mon and (p_khoi is null or l.khoi = p_khoi)
     order by hl.hoc_sinh_id, l.ten_lop
  ),
  kl as (
    select h.*, k.tao_at as kl_at, k.kieu as kl_kieu, k.nguoi as kl_nguoi
      from hs h left join lateral (select k.tao_at, k.kieu, k.nguoi from bo_tro_ket_luan k
                                    where k.hoc_sinh_id = h.hoc_sinh_id and k.mon = p_mon order by k.tao_at desc limit 1) k on true
  )
  select kl.hoc_sinh_id, kl.lop_id, kl.ten_lop, kl.khoi, kl.kl_at, kl.kl_kieu,
         (select min(e.at) from public._bt_su_kien(kl.hoc_sinh_id, p_mon, greatest(coalesce(kl.kl_at, '-infinity'), now() - interval '14 days')) e
           where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from kl.kl_nguoi)),
         coalesce(kl.kl_at >= ((now() at time zone 'Asia/Ho_Chi_Minh')::date::timestamp at time zone 'Asia/Ho_Chi_Minh'), false)
    from kl
$function$;

CREATE OR REPLACE FUNCTION public._ho_so_ngay(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_khoi text; v_kl record; v_tu timestamptz; v_ls jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select x.khoi into v_khoi from public._btk_lop_hs(p_hs, p_mon) x;
  select k.tao_at, k.kieu, k.nguoi, k.ghi_chu, n.ho_ten into v_kl
    from bo_tro_ket_luan k left join nhan_su n on n.id = k.nguoi
   where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1;
  v_tu := greatest(coalesce(v_kl.tao_at, '-infinity'), now() - interval '14 days');   -- 04/12: "mới" = 14 ngày chưa có kết luận phủ lên (bỏ mốc cứng 03/12)
  v_ls := public._bt_lich_su_hs(p_hs, p_mon, v_hn - 90);

  return jsonb_build_object(
    'khoi', v_khoi,
    'quyen_chot', v_khoi is not null and public._bt_duoc_chot(p_mon, v_khoi),
    'ket_luan', case when v_kl.tao_at is not null then jsonb_build_object('at', v_kl.tao_at, 'kieu', v_kl.kieu, 'nguoi', v_kl.ho_ten, 'ghi_chu', v_kl.ghi_chu,
                                                                         'hom_nay', (v_kl.tao_at at time zone 'Asia/Ho_Chi_Minh')::date = v_hn) end,
    'moi_tu', (select (min(e.at) at time zone 'Asia/Ho_Chi_Minh')::date from public._bt_su_kien(p_hs, p_mon, v_tu) e
                where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_kl.nguoi)),
    -- Mới nhất: sự kiện 14 ngày, mới nhất trước; `moi` = xảy ra sau kết luận gần nhất
    'su_kien', (select coalesce(jsonb_agg(x.j order by x.at desc), '[]'::jsonb) from (
        select e.at, jsonb_build_object('loai', e.loai, 'id', e.ref, 'at', e.at, 'ngay', (e.at at time zone 'Asia/Ho_Chi_Minh')::date,
                 'moi', e.at > v_tu and not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_kl.nguoi))
               || coalesce(case e.loai
                    when 'ca' then (
                      select jsonb_build_object('ca_loai', b.loai, 'ca_ngay', b.ngay, 'diem_danh', hh.diem_danh, 'huy', b.trang_thai = 'huy', 'nguoi', ns.ho_ten,
                               'muc', case when b.loai = 'bo_tro_nhe' then 1 else (select d.muc from bo_tro_yeu y join bo_tro_de_xuat d on d.id = y.de_xuat_id where y.id = hh.bo_tro_yeu_id) end,
                               'nhom', (select string_agg(n->>'ten', ' · ') from bo_tro_yeu y join bo_tro_de_xuat d on d.id = y.de_xuat_id cross join lateral jsonb_array_elements(d.nhom) n where y.id = hh.bo_tro_yeu_id),
                               'so_dang', (select count(*)::int from bo_tro_yeu_dang x where x.bo_tro_yeu_id = hh.bo_tro_yeu_id and x.day_buoi_id = b.id),
                               'het_yeu', (select count(*)::int from bo_tro_yeu_dang x join mastery_luu_san m on m.hoc_sinh_id = p_hs and m.btvn and m.cap = 'dang' and m.nut = x.ma_dang
                                            where x.bo_tro_yeu_id = hh.bo_tro_yeu_id and x.day_buoi_id = b.id and m.muc <> 'yeu'),
                               'test_dung', t.dung, 'test_tong', t.tong, 'nhan_xet', nullif(btrim(dg.nhan_xet), ''))
                        from buoi_hoc b join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id and hh.hoc_sinh_id = p_hs
                        left join nhan_su ns on ns.id = b.nguoi_day_tg
                        left join buoi_danh_gia dg on dg.buoi_hoc_id = b.id and dg.hoc_sinh_id = p_hs
                        cross join lateral (select count(*)::int as tong, count(*) filter (where blc.verdict = 'correct')::int as dung
                                              from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = p_hs join bai_lam_cau blc on blc.bai_lam_id = bl.id
                                             where bt.buoi_hoc_id = b.id) t
                       where b.id = e.ref)
                    when 'bao_dong' then (
                      select jsonb_build_object('nguon', cb.nguon, 'nguoi', ns.ho_ten,
                               'ghi_chu', (select string_agg(distinct nullif(btrim(o.ghi_chu), ''), ' · ') from canh_bao_yeu o
                                            where o.hoc_sinh_id = p_hs and o.buoi_hoc_id is not distinct from cb.buoi_hoc_id and o.created_by is not distinct from cb.created_by
                                              and (o.created_at at time zone 'Asia/Ho_Chi_Minh')::date = (cb.created_at at time zone 'Asia/Ho_Chi_Minh')::date),
                               'dang', (select string_agg(distinct public._kho_ten_dang(p_mon, o.ma_dang), ' · ') from canh_bao_yeu o
                                         where o.hoc_sinh_id = p_hs and o.buoi_hoc_id is not distinct from cb.buoi_hoc_id and o.created_by is not distinct from cb.created_by
                                           and (o.created_at at time zone 'Asia/Ho_Chi_Minh')::date = (cb.created_at at time zone 'Asia/Ho_Chi_Minh')::date and o.ma_dang is not null))
                        from canh_bao_yeu cb left join nhan_su ns on ns.id = cb.created_by where cb.id = e.ref)
                    when 'ghi_chu' then (
                      select jsonb_build_object('nguon', g.nguon, 'noi_dung', g.noi_dung, 'nguoi', ns.ho_ten)
                        from ho_so_ghi_chu g left join nhan_su ns on ns.id = g.nguoi where g.id = e.ref)
                    when 'huy' then (
                      select jsonb_build_object('muc', d.muc, 'ly_do', d.dong_ly_do, 'nguoi', ns.ho_ten)
                        from bo_tro_de_xuat d left join nhan_su ns on ns.id = d.dong_boi where d.id = e.ref)
                  end, '{}'::jsonb) as j
          from public._bt_su_kien(p_hs, p_mon, now() - interval '14 days') e
         order by e.at desc limit 20) x),
    -- Kế hoạch đang triển khai: hoạt động mở (tối đa một)
    'ke_hoach', (select jsonb_build_object('id', v.id, 'muc', v.muc, 'uu_tien', v.uu_tien, 'nhom', v.nhom, 'ghi_chu', v.ghi_chu, 'so_dang', v.so_dang,
                          'chot_at', v.chot_at, 'chot_ten', ns.ho_ten, 'tt', v.tt, 'lan', v.so_lan_hut + 1,
                          'cho_ngay', v_hn - (v.chot_at at time zone 'Asia/Ho_Chi_Minh')::date,
                          'sua_duoc', v.tt <> 'cho_ket_qua',
                          'hut_ngay', v.hut_ngay, 'hut_ly_do', v.hut_ly_do,
                          'ca', case when v.buoi_id is not null then jsonb_build_object('ngay', v.ngay, 'gio', to_char(v.gio_bat_dau, 'HH24:MI'), 'phong', v.phong, 'nguoi', nd.ho_ten, 'diem_danh', v.diem_danh, 'qua_ngay', v.ngay < v_hn) end)
                   from bt_hoat_dong_v v left join nhan_su ns on ns.id = v.chot_boi left join nhan_su nd on nd.id = v.nguoi_day
                  where v.hoc_sinh_id = p_hs and v.mon = p_mon and v.dong_at is null limit 1),
    -- đề xuất của luật cũ còn treo (nháp / chờ trưởng bộ môn duyệt / bị trả lại) — chốt ở Hồ sơ là dùng luôn dòng này
    'cho_duyet', (select jsonb_build_object('id', dx.id, 'tt', dx.trang_thai, 'muc', dx.muc, 'nhom', dx.nhom, 'uu_tien', dx.uu_tien, 'ghi_chu', dx.ghi_chu)
                    from bo_tro_de_xuat dx where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
    -- Lịch sử bổ trợ: tóm tắt 30 ngày + danh sách ca 90 ngày (bảng đầy đủ trong popup)
    'ls', (select jsonb_build_object(
                    'ca', v_ls,
                    'gan_nhat', (select to_jsonb(c) from jsonb_to_recordset(v_ls) as c(ngay date, loai text, muc int, diem_danh text, xong boolean, test_dung int, test_tong int)
                                  where c.diem_danh is distinct from 'vang' and c.diem_danh is distinct from 'vang_phep' and (c.xong or c.diem_danh = 'co_mat') order by c.ngay desc limit 1),
                    'so_ca_30', count(*) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')),
                    'vang_30', count(*) filter (where c.ngay >= v_hn - 30 and c.diem_danh in ('vang', 'vang_phep')),
                    'l1_30', count(*) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat') and c.muc = 1),
                    'dang_30', coalesce(sum(c.so_dang) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')), 0),
                    'het_yeu_30', coalesce(sum(c.het_yeu) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')), 0))
             from jsonb_to_recordset(v_ls) as c(ngay date, muc int, diem_danh text, xong boolean, so_dang int, het_yeu int)),
    'huy_30', (select count(*) from bo_tro_de_xuat d where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.dong_kieu = 'huy' and d.dong_at >= now() - interval '30 days'),
    'ghi_chu', (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'at', g.tao_at, 'nguon', g.nguon, 'noi_dung', g.noi_dung, 'nguoi', ns.ho_ten) order by g.tao_at desc), '[]'::jsonb)
                  from (select * from ho_so_ghi_chu g0 where g0.hoc_sinh_id = p_hs and g0.mon = p_mon order by g0.tao_at desc limit 30) g
                  left join nhan_su ns on ns.id = g.nguoi));
end $function$;

CREATE OR REPLACE FUNCTION public.fn_bt_review_hang(p_mon text, p_khoi text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v jsonb; v_hq timestamptz := (((now() at time zone 'Asia/Ho_Chi_Minh')::date - 1)::timestamp at time zone 'Asia/Ho_Chi_Minh');
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  if p_khoi is null then raise exception 'Chọn khối.'; end if;
  with r as materialized (select * from public._bt_review_hs(p_mon, p_khoi)),
  lp as (select r.lop_id, r.ten_lop, count(*) as so, count(*) filter (where r.xem_hom_nay or r.moi_tu is not null) as can_xem,
                count(*) filter (where r.moi_tu is not null) as con_xem, count(*) filter (where r.xem_hom_nay and r.moi_tu is null) as da_xem,
                count(*) filter (where r.kl_at is not null and r.moi_tu is null) as da_kl
           from r group by r.lop_id, r.ten_lop)
  select jsonb_build_object(
           'quyen_chot', public._bt_duoc_chot(p_mon, p_khoi),
           'so_hs', count(*),
           'da_xem', count(*) filter (where r.xem_hom_nay and r.moi_tu is null),
           'da_kl', count(*) filter (where r.kl_at is not null and r.moi_tu is null),
           'can_xem', count(*) filter (where r.xem_hom_nay or r.moi_tu is not null),
           'con_xem', count(*) filter (where r.moi_tu is not null),
           'ton', count(*) filter (where r.moi_tu < v_hq),
           'lop', (select coalesce(jsonb_agg(jsonb_build_object('lop_id', lp.lop_id, 'lop', lp.ten_lop, 'so', lp.so, 'can_xem', lp.can_xem, 'con_xem', lp.con_xem, 'da_xem', lp.da_xem, 'da_kl', lp.da_kl)
                                             order by lp.ten_lop), '[]'::jsonb) from lp),
           'hs', coalesce(jsonb_agg(jsonb_build_object(
                   'id', r.hoc_sinh_id, 'ho_ten', h.ho_ten, 'ma_hs', h.ma_hs, 'lop_id', r.lop_id, 'lop', r.ten_lop,
                   'can_xem', r.moi_tu is not null, 'moi_tu', (r.moi_tu at time zone 'Asia/Ho_Chi_Minh')::date,
                   'ton', coalesce(r.moi_tu < v_hq, false), 'da_xem', r.xem_hom_nay and r.moi_tu is null,
                   'da_kl', r.kl_at is not null and r.moi_tu is null, 'kl', (r.kl_at at time zone 'Asia/Ho_Chi_Minh')::date,
                   'hd', (select jsonb_build_object('muc', v.muc, 'tt', v.tt) from bt_hoat_dong_v v
                           where v.hoc_sinh_id = r.hoc_sinh_id and v.mon = p_mon and v.dong_at is null limit 1))
                 order by r.ten_lop, h.ho_ten), '[]'::jsonb))
    into v
    from r join hoc_sinh h on h.id = r.hoc_sinh_id;
  return v;
end $function$;
