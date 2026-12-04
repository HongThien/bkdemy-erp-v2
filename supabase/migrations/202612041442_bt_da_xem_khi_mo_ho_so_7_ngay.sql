-- ============================================================================
-- 202612041442 — bt_da_xem_khi_mo_ho_so_7_ngay
-- ----------------------------------------------------------------------------
-- VÌ SAO (Thùy 04/12, sau mig 202612041418):
--  · "Khi t xem rồi thì chỗ ngày đã xem phải thay đổi chứ. Có những học sinh sẽ không chốt gì cả, chỉ xem thôi thì vẫn phải
--    thay đổi theo." — hiện dấu ĐÃ XEM chỉ lên khi bấm một kết luận; em chỉ mở xem thì mãi "từ dd/mm".
--  · "Phần Mới nhất hiện tối đa 1 tuần gần đây — tức là 2 buổi thôi đủ rồi."
--
-- ĐỔI:
--  1. BẢNG MỚI ho_so_da_xem (sổ gốc, CHỈ THÊM): một dòng = một lần người có quyền chốt MỞ hồ sơ (em × môn) lúc em đang có
--     hoạt động chưa xem. Có nhãn môn (CLAUDE §1.6). Mã gốc = id. Không sửa, không xoá. Dòng chỉ sinh khi có người mở thật (§1.5).
--  2. fn_ho_so_da_xem(p_hs, p_mon): màn Hồ sơ gọi SAU khi đã hiện dữ liệu. Chỉ ghi khi người gọi có quyền chốt khối đó
--     (_bt_duoc_chot — cùng cổng với kết luận) VÀ em đang có hoạt động chưa xem; còn lại trả {ghi:false}, không báo lỗi
--     (giáo viên / TA mở hồ sơ là chuyện thường, không tính là review).
--  3. _bt_moc_xem(hs, mon): MỘT nguồn cho "mốc đã xem" = dòng mới nhất trong (kết luận ∪ lượt xem). _bt_review_hs, _ho_so_ngay
--     và fn_ho_so_da_xem cùng đọc hàm này. Đã xem tính theo EM × MÔN (không theo từng người) — như kết luận; người + giờ có lưu.
--  4. Cửa sổ "chưa xem" và khối Mới nhất: 14 ngày ⇒ 7 NGÀY (_bt_review_hs, _ho_so_ngay). _ho_so_ngay trả thêm khoá `xem`
--     (lần xem / kết luận gần nhất: at · kieu · nguoi · hom_nay); khoá `ket_luan` giữ nguyên nghĩa (kết luận thật gần nhất).
--  5. fn_bt_dashboard: nhịp "xem trong ngày" tính cả lượt mở hồ sơ; thêm `xem` = số lượt chỉ xem 7 ngày của khối.
--  fn_bt_review_hang KHÔNG đổi thân: `da_kl` / `kl` / `da_xem` nay tự mang nghĩa "đã xem" vì đọc mốc từ _bt_review_hs.
-- MẤT GÌ: không xoá / thu hẹp gì. Thêm 1 bảng, 2 hàm; create or replace 3 hàm đọc (chữ ký, chủ, quyền gọi giữ nguyên).
-- ============================================================================
set local lock_timeout = '5s';

create table if not exists public.ho_so_da_xem (
  id          uuid primary key default gen_random_uuid(),
  hoc_sinh_id uuid not null references public.hoc_sinh(id),
  mon         text not null,
  khoi        text not null,
  nguoi       uuid not null references public.nhan_su(id),
  tao_at      timestamptz not null default now()
);
comment on table public.ho_so_da_xem is 'Sổ gốc CHỈ THÊM: lượt người có quyền chốt mở Hồ sơ học tập của (em × môn) khi em có hoạt động chưa xem. Mốc "đã xem" = max(dòng này, bo_tro_ket_luan) — đọc qua _bt_moc_xem. spec-bo-tro §0b.1.';
create index if not exists ho_so_da_xem_hs_idx    on public.ho_so_da_xem (hoc_sinh_id, mon, tao_at desc);
create index if not exists ho_so_da_xem_khoi_idx  on public.ho_so_da_xem (mon, khoi, tao_at desc);
create index if not exists ho_so_da_xem_nguoi_idx on public.ho_so_da_xem (nguoi);
alter table public.ho_so_da_xem enable row level security;
drop policy if exists ho_so_da_xem_doc on public.ho_so_da_xem;   -- bảng vừa tạo ở trên; để file chạy lại được
create policy ho_so_da_xem_doc on public.ho_so_da_xem for select to authenticated using ((select public.la_thanh_vien()));
revoke insert, update, delete, truncate on public.ho_so_da_xem from authenticated;   -- ghi chỉ qua fn_ho_so_da_xem
grant select on public.ho_so_da_xem to authenticated;

-- Mốc ĐÃ XEM của (em × môn): dòng mới nhất trong (kết luận ∪ lượt mở hồ sơ). 0 dòng = chưa ai xem.
create or replace function public._bt_moc_xem(p_hs uuid, p_mon text)
 returns table(at timestamptz, kieu text, nguoi uuid)
 language sql stable set search_path to 'public'
as $function$
  select x.at, x.kieu, x.nguoi from (
    (select k.tao_at as at, k.kieu, k.nguoi from bo_tro_ket_luan k where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1)
    union all
    (select d.tao_at, 'xem'::text, d.nguoi from ho_so_da_xem d where d.hoc_sinh_id = p_hs and d.mon = p_mon order by d.tao_at desc limit 1)
  ) x order by x.at desc limit 1
$function$;
revoke execute on function public._bt_moc_xem(uuid, text) from public, anon, authenticated;

-- Ghi "đã xem" khi mở hồ sơ. Trả {ghi, at?, ngay?}. Không có quyền chốt / không có gì chưa xem ⇒ {ghi:false}, không lỗi.
create or replace function public.fn_ho_so_da_xem(p_hs uuid, p_mon text)
 returns jsonb
 language plpgsql security definer set search_path to 'public'
as $function$
declare v_khoi text; v_me uuid := public.current_nhan_su_id(); v_moc record; v_at timestamptz;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_me is null then return jsonb_build_object('ghi', false); end if;
  select x.khoi into v_khoi from public._btk_lop_hs(p_hs, p_mon) x;
  if v_khoi is null or not public._bt_duoc_chot(p_mon, v_khoi) then return jsonb_build_object('ghi', false); end if;
  select m.at, m.nguoi into v_moc from public._bt_moc_xem(p_hs, p_mon) m;
  if not exists (select 1 from public._bt_su_kien(p_hs, p_mon, greatest(coalesce(v_moc.at, '-infinity'), now() - interval '7 days')) e
                  where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_moc.nguoi)) then
    return jsonb_build_object('ghi', false);   -- không có gì chưa xem ⇒ không đẻ dòng
  end if;
  insert into ho_so_da_xem (hoc_sinh_id, mon, khoi, nguoi) values (p_hs, p_mon, v_khoi, v_me) returning tao_at into v_at;
  return jsonb_build_object('ghi', true, 'at', v_at, 'ngay', (v_at at time zone 'Asia/Ho_Chi_Minh')::date);
end $function$;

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
      from hs h left join lateral (select m.at as tao_at, m.kieu, m.nguoi from public._bt_moc_xem(h.hoc_sinh_id, p_mon) m) k on true   -- mốc ĐÃ XEM = lần mở hồ sơ / kết luận gần nhất
  )
  select kl.hoc_sinh_id, kl.lop_id, kl.ten_lop, kl.khoi, kl.kl_at, kl.kl_kieu,
         (select min(e.at) from public._bt_su_kien(kl.hoc_sinh_id, p_mon, greatest(coalesce(kl.kl_at, '-infinity'), now() - interval '7 days')) e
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
  v_khoi text; v_kl record; v_moc record; v_tu timestamptz; v_ls jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select x.khoi into v_khoi from public._btk_lop_hs(p_hs, p_mon) x;
  select k.tao_at, k.kieu, k.nguoi, k.ghi_chu, n.ho_ten into v_kl
    from bo_tro_ket_luan k left join nhan_su n on n.id = k.nguoi
   where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1;
  -- 04/12 (2): mốc ĐÃ XEM = lần mở hồ sơ (ho_so_da_xem) hoặc kết luận gần nhất; "chưa xem" tính trong 7 ngày
  select m.at, m.kieu, m.nguoi, n.ho_ten into v_moc from public._bt_moc_xem(p_hs, p_mon) m left join nhan_su n on n.id = m.nguoi;
  v_tu := greatest(coalesce(v_moc.at, '-infinity'), now() - interval '7 days');
  v_ls := public._bt_lich_su_hs(p_hs, p_mon, v_hn - 90);

  return jsonb_build_object(
    'khoi', v_khoi,
    'quyen_chot', v_khoi is not null and public._bt_duoc_chot(p_mon, v_khoi),
    'ket_luan', case when v_kl.tao_at is not null then jsonb_build_object('at', v_kl.tao_at, 'kieu', v_kl.kieu, 'nguoi', v_kl.ho_ten, 'ghi_chu', v_kl.ghi_chu,
                                                                         'hom_nay', (v_kl.tao_at at time zone 'Asia/Ho_Chi_Minh')::date = v_hn) end,
    'xem', case when v_moc.at is not null then jsonb_build_object('at', v_moc.at, 'kieu', v_moc.kieu, 'nguoi', v_moc.ho_ten,
                                                                  'hom_nay', (v_moc.at at time zone 'Asia/Ho_Chi_Minh')::date = v_hn) end,
    'moi_tu', (select (min(e.at) at time zone 'Asia/Ho_Chi_Minh')::date from public._bt_su_kien(p_hs, p_mon, v_tu) e
                where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_moc.nguoi)),
    -- Mới nhất: sự kiện 7 ngày (Thùy 04/12 "tối đa 1 tuần"), mới nhất trước; `moi` = xảy ra sau lần xem / kết luận gần nhất
    'su_kien', (select coalesce(jsonb_agg(x.j order by x.at desc), '[]'::jsonb) from (
        select e.at, jsonb_build_object('loai', e.loai, 'id', e.ref, 'at', e.at, 'ngay', (e.at at time zone 'Asia/Ho_Chi_Minh')::date,
                 'moi', e.at > v_tu and not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_moc.nguoi))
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
          from public._bt_su_kien(p_hs, p_mon, now() - interval '7 days') e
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

CREATE OR REPLACE FUNCTION public.fn_bt_dashboard(p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v jsonb; v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_hq timestamptz := ((v_hn - 1)::timestamp at time zone 'Asia/Ho_Chi_Minh');
  v_7 timestamptz := ((v_hn - 7)::timestamp at time zone 'Asia/Ho_Chi_Minh');
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  with hd as (select v.khoi, v.tt, v.muc, v.chot_at, v.buoi_id from bt_hoat_dong_v v where v.mon = p_mon and (v.dong_at is null or v.dong_at >= v_7)),
  rv as (select r.khoi, count(*) filter (where r.xem_hom_nay and r.moi_tu is null) as da_xem, count(*) filter (where r.xem_hom_nay or r.moi_tu is not null) as can_xem,
                count(*) filter (where r.moi_tu < v_hq) as ton, count(*) as so_hs
           from public._bt_review_hs(p_mon, null) r group by r.khoi),
  kl as (select k.khoi, count(*) filter (where k.kieu in ('chot', 'sua')) as chot, count(*) filter (where k.kieu = 'khong_can') as khong_can,
                count(*) filter (where k.kieu = 'giu') as giu, count(*) filter (where k.kieu = 'huy') as huy
           from bo_tro_ket_luan k where k.mon = p_mon and k.tao_at >= v_7 group by k.khoi),
  xm as (select d.khoi, count(*) as xem from ho_so_da_xem d where d.mon = p_mon and d.tao_at >= v_7 group by d.khoi),
  ev as (   -- (em, ngày) có buổi học chính / ca bổ trợ đã xong trong 7 ngày trước hôm nay — và đã được kết luận đúng nhịp chưa
    select l.khoi, hh.hoc_sinh_id, b.ngay
      from buoi_hoc b join lop l on l.id = b.lop_id and l.mon = p_mon join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id
     where b.loai = 'thuong' and b.trang_thai <> 'huy' and b.ngay >= v_hn - 7 and b.ngay < v_hn
       and (b.ngay::timestamp at time zone 'Asia/Ho_Chi_Minh') >= public._bt_moc_bat()
     group by 1, 2, 3
  ),
  nhip as (select e.khoi, count(*) as tong,
                  count(*) filter (where exists (select 1 from bo_tro_ket_luan k where k.hoc_sinh_id = e.hoc_sinh_id and k.mon = p_mon
                                                  and k.tao_at >= (e.ngay::timestamp at time zone 'Asia/Ho_Chi_Minh')
                                                  and k.tao_at < ((e.ngay + 2)::timestamp at time zone 'Asia/Ho_Chi_Minh'))
                                or exists (select 1 from ho_so_da_xem d where d.hoc_sinh_id = e.hoc_sinh_id and d.mon = p_mon
                                                  and d.tao_at >= (e.ngay::timestamp at time zone 'Asia/Ho_Chi_Minh')
                                                  and d.tao_at < ((e.ngay + 2)::timestamp at time zone 'Asia/Ho_Chi_Minh'))) as dung
             from ev e group by e.khoi)
  select jsonb_build_object(
           'tinh_at', now(),
           'so', (select jsonb_build_object(
                    'dang_mo', count(*) filter (where hd.tt not in ('xong', 'huy', 'luat_cu')),
                    'cho_khoi_tao', count(*) filter (where hd.tt = 'cho_khoi_tao'), 'cho_xep', count(*) filter (where hd.tt = 'cho_xep'),
                    'cho_xep_lai', count(*) filter (where hd.tt = 'cho_xep_lai'), 'da_xep', count(*) filter (where hd.tt = 'da_xep'),
                    'cho_ket_qua', count(*) filter (where hd.tt = 'cho_ket_qua'),
                    'cho_qua_7', count(*) filter (where hd.tt in ('cho_khoi_tao', 'cho_xep', 'cho_xep_lai') and hd.chot_at < v_7),
                    'xong_7', count(*) filter (where hd.tt = 'xong'), 'huy_7', count(*) filter (where hd.tt = 'huy')) from hd),
           'khoi', coalesce((select jsonb_agg(jsonb_build_object(
                      'khoi', rv.khoi, 'so_hs', rv.so_hs, 'da_xem', rv.da_xem, 'can_xem', rv.can_xem, 'ton', rv.ton,
                      'nhip_dung', coalesce(nhip.dung, 0), 'nhip_tong', coalesce(nhip.tong, 0),
                      'chot', coalesce(kl.chot, 0), 'khong_can', coalesce(kl.khong_can, 0), 'giu', coalesce(kl.giu, 0), 'huy', coalesce(kl.huy, 0), 'xem', coalesce(xm.xem, 0),
                      'truong', (select string_agg(n.ho_ten, ', ' order by n.ho_ten) from public._khoi_quan_ly() q join nhan_su n on n.id = q.nhan_su_id
                                  where q.mon = p_mon and q.khoi = rv.khoi and q.cap = 'truong'),
                      'mo', (select count(*) from hd where hd.khoi = rv.khoi and hd.tt not in ('xong', 'huy', 'luat_cu')))
                    order by (case when rv.khoi ~ '^[0-9]+' then (substring(rv.khoi from '^[0-9]+'))::int else 99 end), rv.khoi)
                    from rv left join kl on kl.khoi = rv.khoi left join xm on xm.khoi = rv.khoi left join nhip on nhip.khoi = rv.khoi), '[]'::jsonb))
    into v;
  return v;
end $function$;
