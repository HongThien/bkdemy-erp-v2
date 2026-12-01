-- ============================================================================
-- 202612011549_ho_so_hoc_tap_ham_bt_co_cong
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Mig 202612011544 tạo hàm phụ `_bt_hien_tai_hs` (tên nội bộ, bắt đầu `_`) nhưng người đăng nhập gọi được ⇒ cổng
--   `check:kien-truc` mục K1 "hàm nội bộ mà client gọi được" tăng. Hàm chính `fn_ho_so_hoc_tap` chạy bằng quyền người gọi
--   nên không thu quyền gọi hàm phụ được. Sửa đúng bản chất: đây là hàm ĐỌC công khai cho nhân sự ⇒ đổi tên thành
--   `fn_bt_hien_tai_hs` và gắn cổng (chỉ nhân sự + `_mon_duoc_xem`; ngoài quyền ⇒ trả null). Luật bên trong giữ nguyên.
--   Kèm: `fn_ho_so_hoc_tap` gọi tên mới và trả thêm `so.et.chenh` (ET gần đây − trước đó) để màn không tự trừ (§2.0).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá): KHÔNG xoá gì. `_bt_hien_tai_hs` được ĐỔI TÊN
--   (alter … rename) — hàm mới tạo 15:5x cùng ngày, chỉ `fn_ho_so_hoc_tap` gọi, và hàm đó được thay ngay trong file này.
-- ============================================================================

alter function public._bt_hien_tai_hs(uuid, text) rename to fn_bt_hien_tai_hs;

-- Trạng thái bổ trợ HIỆN TẠI của 1 em × 1 môn (cùng luật khối `bt` của fn_dbht_bang). Chỉ nhân sự, đúng quyền môn.
create or replace function public.fn_bt_hien_tai_hs(p_hs uuid, p_mon text)
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  select case when public.la_thanh_vien() and public._mon_duoc_xem(p_mon) then coalesce(
    (select jsonb_build_object('id', dx.id, 'tt', dx.trang_thai, 'muc', dx.muc, 'gui_at', dx.gui_at) from bo_tro_de_xuat dx
      where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
    (select jsonb_build_object('id', y.id, 'tt', 'dang_bo_tro',
              'muc', coalesce((select dx.muc from bo_tro_de_xuat dx where dx.case_id = y.id order by dx.duyet_at desc nulls last limit 1), y.muc::int),
              'ca_ngay', (select min(b.ngay) from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
                           where hh.bo_tro_yeu_id = y.id and b.trang_thai <> 'huy' and b.ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date))
       from bo_tro_yeu y
      where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai in ('dang_xu', 'nhe_mo')
      order by (y.trang_thai = 'dang_xu') desc, y.created_at desc limit 1),
    (select jsonb_build_object('id', y.id, 'tt', 'xong',
              'muc', coalesce((select dx.muc from bo_tro_de_xuat dx where dx.case_id = y.id order by dx.duyet_at desc nulls last limit 1), y.muc::int),
              'at', y.hoan_thanh_at)
       from bo_tro_yeu y
      where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai in ('hoan_thanh', 'nhe_xong') and y.ket_qua not in ('bo', 'het_han')
        and y.hoan_thanh_at >= (date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')
      order by y.hoan_thanh_at desc limit 1),
    (select jsonb_build_object('tt', 'dang_bo_tro', 'muc', hl.level, 'ca_ngay', null,
              'id', (select dx.id from bo_tro_de_xuat dx where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai = 'da_duyet' order by dx.duyet_at desc nulls last limit 1))
       from hs_level hl
      where hl.hoc_sinh_id = p_hs and hl.mon = p_mon and hl.loai = 'kien_thuc' and hl.level > 0)) end
$function$;

-- HỒ SƠ HỌC TẬP 1 em × 1 môn — MỘT lượt gọi cho cả màn. p_so_tuan: 2 hoặc 4 (giá trị khác ⇒ 4).
create or replace function public.fn_ho_so_hoc_tap(p_hs uuid, p_mon text, p_so_tuan integer)
 returns jsonb
 language plpgsql
 stable
 set search_path to 'public'
as $function$
declare
  v_homnay   date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_tuan     int  := case when p_so_tuan = 2 then 2 else 4 end;
  v_tu       date;
  v_giua     date;          -- ngày đầu của nửa "gần đây"
  v_toan     boolean := public._kho_ban_do_tbl(p_mon) = 'dai_ban_do';
  v_mon_vung boolean := p_mon = any(public._mastery_mon_ds());
  v_bdm      boolean := public._mastery_bdm_bat();
  v_moc      timestamptz := now() - interval '30 days';   -- cùng cửa sổ 30 ngày của _mastery_lan_cap_t
  v_lop_id   uuid; v_ten_lop text;
  v_ds       uuid[];        -- các em cùng lớp (để biết nhóm nào lớp đã đo mà em chưa)
  v_hs       jsonb;
  v_buoi     jsonb; v_cc jsonb; v_et jsonb; v_btvn jsonb;
  v_nhom     jsonb; v_chua_do jsonb; v_ms jsonb;
  v_mt       jsonb := '[]'::jsonb; v_truong jsonb;
  v_co       jsonb := '[]'::jsonb;
  e_gan int; e_truoc int; e_gn int; e_tn int; e_lop int; e_giam int; e_duoi int;
  m0 jsonb; m_giam numeric; m_tut int;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự xem được hồ sơ học tập.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  v_tu   := v_homnay - (7 * v_tuan - 1);
  v_giua := v_homnay - (7 * v_tuan / 2 - 1);

  select l.id, l.ten_lop into v_lop_id, v_ten_lop
    from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
   where hl.hoc_sinh_id = p_hs and hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc' and l.mon = p_mon
   order by l.ten_lop limit 1;

  select jsonb_build_object('id', h.id, 'ho_ten', h.ho_ten, 'ma_hs', h.ma_hs, 'khoi', h.khoi, 'lop_id', v_lop_id, 'lop', v_ten_lop,
           'gv', (select string_agg(n.ho_ten, ', ' order by pc.la_chinh desc, n.ho_ten) from phan_cong_lop pc join nhan_su n on n.id = pc.nhan_su_id
                   where pc.lop_id = v_lop_id and pc.vai_tro = 'gv'),
           'ta', (select string_agg(n.ho_ten, ', ' order by pc.la_chinh desc, n.ho_ten) from phan_cong_lop pc join nhan_su n on n.id = pc.nhan_su_id
                   where pc.lop_id = v_lop_id and pc.vai_tro = 'tg'))
    into v_hs from hoc_sinh h where h.id = p_hs;
  if v_hs is null then raise exception 'Không thấy học sinh.'; end if;

  v_ds := array(select hl.hoc_sinh_id from hoc_sinh_lop hl where hl.lop_id = v_lop_id and hl.trang_thai = 'dang_hoc');
  if not (p_hs = any(v_ds)) then v_ds := v_ds || p_hs; end if;

  -- ── ① TỪNG BUỔI học thường của môn trong cửa sổ: điểm danh · bù · ET (em / lớp / hạng) · BTVN ──
  with b as (
    select b.id, b.ngay, b.gio_bat_dau, nullif(btrim(b.noi_dung_buoi), '') as noi_dung, hh.id as bhh, hh.diem_danh
      from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id join lop l on l.id = b.lop_id
     where hh.hoc_sinh_id = p_hs and l.mon = p_mon and b.loai = 'thuong' and b.trang_thai <> 'huy'
       and b.ngay >= v_tu and b.ngay <= v_homnay
  ),
  et as (   -- điểm ET từng bạn ở mỗi buổi đó
    select sp.buoi_hoc_id, g.hoc_sinh_id, 100.0 * avg(case g.result when 'correct' then 1.0 when 'partial' then 0.5 else 0 end) as d
      from gami_session_problems sp join gami_grades g on g.problem_id = sp.id
     where sp.buoi_hoc_id in (select id from b) and sp.phase = 'et'
     group by sp.buoi_hoc_id, g.hoc_sinh_id
  ),
  eth as (select et.buoi_hoc_id, avg(et.d) as tb, count(*)::int as n from et group by et.buoi_hoc_id),
  bd as (   -- BTVN của em: đúng / một phần / sai
    select sp.buoi_hoc_id, count(*) filter (where g.result = 'correct')::int as d, count(*)::int as tong
      from gami_session_problems sp join gami_grades g on g.problem_id = sp.id and g.hoc_sinh_id = p_hs
     where sp.buoi_hoc_id in (select id from b) and sp.phase = 'btvn' and g.result in ('correct', 'partial', 'wrong')
     group by sp.buoi_hoc_id
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', b.id, 'ngay', b.ngay, 'noi_dung', b.noi_dung, 'diem_danh', b.diem_danh, 'gan', b.ngay >= v_giua, 'bu', bu.bu,
           'et', round(em.d)::int, 'et_lop', case when em.d is not null then round(eth.tb)::int end,
           'et_hang', hg.hang, 'et_n', case when em.d is not null then eth.n end,
           'nop', k.trang_thai_nop, 'thai_do', k.thai_do, 'bt_pct', case when bd.tong > 0 then round(100.0 * bd.d / bd.tong)::int end)
         order by b.ngay desc, b.gio_bat_dau desc), '[]'::jsonb)
    into v_buoi
    from b
    left join et em on em.buoi_hoc_id = b.id and em.hoc_sinh_id = p_hs
    left join eth on eth.buoi_hoc_id = b.id
    left join lateral (select (count(*) + 1)::int as hang from et o where o.buoi_hoc_id = b.id and o.d > em.d) hg on em.d is not null
    left join btvn_ket_qua k on k.hoc_sinh_id = p_hs and k.buoi_hoc_id = b.id
    left join bd on bd.buoi_hoc_id = b.id
    left join lateral (
      select case
               when exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id
                             where x.hoc_sinh_id = p_hs and x.bu_cho_buoi_id = b.id and bb.trang_thai <> 'huy' and x.diem_danh = 'co_mat') then 'da_bu'
               when exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id
                             where x.hoc_sinh_id = p_hs and x.bu_cho_buoi_id = b.id and bb.trang_thai <> 'huy' and x.diem_danh is null and bb.ngay >= v_homnay) then 'da_xep'
               when exists (select 1 from bang_khong_bu kb where kb.buoi_hoc_hs_id = b.bhh) then 'khong_bu'
               else 'chua' end as bu
    ) bu on b.diem_danh in ('vang', 'vang_phep');

  select jsonb_build_object(
           'so_buoi', count(*) filter (where x.diem_danh is not null),
           'co_mat', count(*) filter (where x.diem_danh = 'co_mat'),
           'vang', count(*) filter (where x.diem_danh in ('vang', 'vang_phep')),
           'khong_phep', count(*) filter (where x.diem_danh = 'vang'),
           'chua_bu', count(*) filter (where x.bu = 'chua'),
           'ngay_chua_bu', coalesce(jsonb_agg(x.ngay order by x.ngay) filter (where x.bu = 'chua'), '[]'::jsonb)),
         jsonb_build_object(
           'gan', round(avg(x.et) filter (where x.gan))::int, 'gan_n', count(x.et) filter (where x.gan),
           'truoc', round(avg(x.et) filter (where not x.gan))::int, 'truoc_n', count(x.et) filter (where not x.gan),
           'lop_gan', round(avg(x.et_lop) filter (where x.gan and x.et is not null))::int,
           'chenh', round(avg(x.et) filter (where x.gan))::int - round(avg(x.et) filter (where not x.gan))::int),
         jsonb_build_object(
           'giao', count(x.nop),
           'nop', count(*) filter (where x.nop in ('nop_dung_han', 'nop_muon')),
           'khong_lam', count(*) filter (where x.nop = 'khong_lam'),
           'muon', count(*) filter (where x.nop = 'nop_muon'),
           'xin_phep', count(*) filter (where x.nop = 'xin_phep'),
           'dung', round(avg(x.bt_pct) filter (where x.nop in ('nop_dung_han', 'nop_muon')))::int,
           'gan_giao', count(x.nop) filter (where x.gan),
           'gan_nop', count(*) filter (where x.gan and x.nop in ('nop_dung_han', 'nop_muon')),
           'gan_khong_lam', count(*) filter (where x.gan and x.nop = 'khong_lam'),
           'gan_muon', count(*) filter (where x.gan and x.nop = 'nop_muon'))
    into v_cc, v_et, v_btvn
    from jsonb_to_recordset(v_buoi) as x(ngay date, diem_danh text, gan boolean, bu text, et int, et_lop int, nop text, bt_pct int);

  -- ── ② MASTERY theo nhóm bài: kết luận (cửa lưu sẵn) + các lần đo đang được tính + trạng thái bổ trợ từng nhóm ──
  with m as materialized (
    select x.hoc_sinh_id, x.nut, x.score, x.n, x.muc, x.tin
      from public._mastery_lan_cap_nhanh(v_bdm, v_ds, true, null, null, array['nhom'], 5, 5, 3) x
     where v_toan and x.cap = 'nhom' and x.score is not null
    union all
    select x.hoc_sinh_id, x.nut, x.score, x.n, x.muc, x.tin
      from public._mastery_mon_doc(p_mon, v_ds, true, array['nhom']) x
     where v_mon_vung and x.cap = 'nhom' and x.score is not null
  ),
  ten as (
    select k.nut,
           coalesce(nb.ten, hb.ten_bai, 'Mô hình · ' || mhl.ten, vn.ten) as ten,
           coalesce(ch.ten, vch.ten, case when hb.ma_bai is not null or mhl.id is not null then 'Hình học' end) as cha,
           (hb.ma_bai is not null or mhl.id is not null) as hinh
      from (select distinct m.nut from m) k
      left join dai_bdm_nhom nb on v_toan and nb.id = k.nut
      left join dai_bdm_chuyen_de ch on ch.id = nb.chuyen_de_id
      left join hinh_hoc_bai hb on v_toan and hb.ma_bai = k.nut
      left join hinh_mo_hinh mhl on v_toan and mhl.ma = k.nut and mhl.la_mo_hinh is distinct from false
      left join tl_bdm_nhom_v vn on v_mon_vung and vn.mon = p_mon and vn.id = k.nut
      left join tl_bdm_chuyen_de_v vch on v_mon_vung and vch.mon = p_mon and vch.id = vn.chuyen_de_id
  ),
  em as (select m.*, t.ten, t.cha, t.hinh from m join ten t on t.nut = m.nut where m.hoc_sinh_id = p_hs and t.ten is not null),
  d as materialized (   -- từng lần đo của EM trong 30 ngày (cùng nguồn + cùng cửa sổ với kết luận)
    select x.luot, x.value, x.t, x.src, x.nhom, x.hh
      from public._mastery_lan_d(v_bdm, array[p_hs], true, v_moc, null) x where v_toan
    union all
    select x.luot, x.value, x.t, x.src, x.nhom, false
      from public._mastery_mon_d(array[p_hs], true, v_moc, null) x where v_mon_vung and x.mon = p_mon
  ),
  lan as (select d.nhom, d.luot, bool_or(d.hh) as hh, avg(d.value) as p, max(d.t) as t, min(d.src) as src from d where d.nhom is not null group by d.nhom, d.luot),
  rk as (select lan.*, row_number() over (partition by lan.nhom order by lan.t desc, lan.luot desc) as rn, case when lan.hh then 3 else 5 end as cs from lan),
  lj as (
    select rk.nhom, max(rk.cs) as cs,
           jsonb_agg(jsonb_build_object('ngay', (rk.t at time zone 'Asia/Ho_Chi_Minh')::date, 'kenh', rk.src, 'p', round(100 * rk.p)::int) order by rk.t, rk.luot)
             filter (where rk.rn <= rk.cs) as lan
      from rk group by rk.nhom
  ),
  dx as (   -- đề xuất bổ trợ gần nhất (chưa huỷ) có chứa nhóm
    select distinct on (e.ma) e.ma, x.trang_thai, x.muc, x.duyet_at, x.case_id, y.trang_thai as case_tt
      from bo_tro_de_xuat x
      cross join lateral (select el->>'ma' as ma from jsonb_array_elements(x.nhom) el) e
      left join bo_tro_yeu y on y.id = x.case_id
     where x.hoc_sinh_id = p_hs and x.mon = p_mon and x.trang_thai <> 'huy'
     order by e.ma, x.tao_at desc
  ),
  ls as (
    select el->>'ma' as ma, (el->>'so_ca')::int as so_ca, (el->>'lan_cuoi')::date as lan_cuoi
      from jsonb_array_elements(public._btk_nhom_lich_su(p_hs, p_mon, (select jsonb_agg(jsonb_build_object('ma', em.nut)) from em), null)) el
  ),
  kq as (
    select em.nut, em.ten, em.cha, em.hinh, em.score, em.n, em.muc, em.tin, lj.cs, lj.lan, ls.so_ca, ls.lan_cuoi, dx.muc as bt_muc,
           case when dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') then dx.trang_thai
                when dx.trang_thai = 'da_duyet' and (dx.case_tt in ('dang_xu', 'nhe_mo')
                       or (dx.case_id is null and dx.duyet_at >= (date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'))) then 'dang_bo_tro'
                when coalesce(ls.so_ca, 0) > 0 then 'da_hoc' end as bt_tt
      from em left join lj on lj.nhom = em.nut left join dx on dx.ma = em.nut left join ls on ls.ma = em.nut
  )
  select
    coalesce((select jsonb_agg(jsonb_build_object(
                'ma', kq.nut, 'ten', kq.ten, 'cha', kq.cha, 'hinh', kq.hinh, 'p', round(100 * kq.score)::int, 'n', kq.n, 'muc', kq.muc, 'tin', kq.tin,
                'cs', coalesce(kq.cs, case when kq.hinh then 3 else 5 end), 'lan', coalesce(kq.lan, '[]'::jsonb),
                'bt', case when kq.bt_tt is not null then jsonb_build_object('tt', kq.bt_tt, 'muc', case when kq.bt_tt <> 'da_hoc' then kq.bt_muc end,
                                                                             'so_ca', coalesce(kq.so_ca, 0), 'lan_cuoi', kq.lan_cuoi) end)
              order by case kq.muc when 'yeu' then 0 when 'can_luyen' then 1 else 2 end, kq.score, kq.ten) from kq), '[]'::jsonb),
    coalesce((select jsonb_agg(jsonb_build_object('ma', t.nut, 'ten', t.ten, 'cha', t.cha) order by t.cha nulls last, t.ten)
                from ten t where t.ten is not null and not exists (select 1 from em where em.nut = t.nut)), '[]'::jsonb),
    (select jsonb_build_object(
              'dat', count(*) filter (where kq.muc = 'dat'), 'can_luyen', count(*) filter (where kq.muc = 'can_luyen'), 'yeu', count(*) filter (where kq.muc = 'yeu'),
              'yeu_chua_bt', count(*) filter (where kq.muc = 'yeu' and kq.bt_tt is null)) from kq)
    into v_nhom, v_chua_do, v_ms;
  v_ms := v_ms || jsonb_build_object('chua_do', jsonb_array_length(v_chua_do));

  -- ── ③ MT theo tháng (≤3 tháng có điểm gần nhất) + điểm thi trường ──
  if v_lop_id is not null then
    with y as (select to_char((date_trunc('month', v_homnay::timestamp) - make_interval(months => i))::date, 'YYYY-MM') as ym from generate_series(0, 3) i),
    r as (
      select y.ym, f.tb, f.rank_now, f.rank_total
        from y cross join lateral public.fn_rank_diem_mt_lop(v_lop_id, p_mon, y.ym) f
       where f.hoc_sinh_id = p_hs and f.tb is not null
    ),
    c as (select r.*, lag(r.tb) over (order by r.ym) as tb_truoc, lag(r.rank_now) over (order by r.ym) as hang_truoc, lag(r.ym) over (order by r.ym) as ym_truoc from r)
    select coalesce(jsonb_agg(jsonb_build_object(
             'ym', c.ym, 'diem', c.tb, 'hang', c.rank_now, 'tong', c.rank_total,
             'ym_truoc', c.ym_truoc, 'diem_truoc', c.tb_truoc, 'hang_truoc', c.hang_truoc,
             'co_ban', k.cb, 'khung_cb', k.kcb, 'nang_cao', k.nc, 'khung_nc', k.knc) order by c.ym desc), '[]'::jsonb)
      into v_mt
      from (select * from c order by c.ym desc limit 3) c
      left join lateral (
        select round(avg(dt.diem_co_ban), 1) as cb, round(avg(dt.diem_nang_cao), 1) as nc,
               max(kt.khung_co_ban) filter (where kt.khung_co_ban > 0) as kcb, max(kt.khung_nang_cao) filter (where kt.khung_nang_cao > 0) as knc
          from diem_thi dt
          join ky_thi kt on kt.id = dt.ky_thi_id and kt.loai = 'mt_sat_hach' and kt.mon = p_mon
          join buoi_hoc bh on bh.id = kt.buoi_hoc_id
         where dt.hoc_sinh_id = p_hs and dt.diem is not null
           and bh.ngay >= (c.ym || '-25')::date and bh.ngay < ((c.ym || '-01')::date + interval '1 month' + interval '10 days')::date
      ) k on true;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object('ten', t.ten, 'dot', t.dot, 'ngay', t.ngay, 'diem', t.diem) order by t.ngay desc nulls last), '[]'::jsonb)
    into v_truong
    from (select kt.ten, kt.dot, kt.ngay, dt.diem
            from diem_thi dt join ky_thi kt on kt.id = dt.ky_thi_id
           where dt.hoc_sinh_id = p_hs and kt.loai = 'truong' and (coalesce(kt.mon, '') = '' or kt.mon = p_mon) and dt.diem is not null
           order by kt.ngay desc nulls last limit 2) t;

  -- ── ④ CỜ vấn đề (luật ở đầu file) ──
  e_gan := (v_et->>'gan')::int; e_truoc := (v_et->>'truoc')::int; e_gn := (v_et->>'gan_n')::int; e_tn := (v_et->>'truoc_n')::int; e_lop := (v_et->>'lop_gan')::int;
  if e_gn >= 2 then
    e_giam := case when e_tn >= 2 then e_truoc - e_gan end;
    e_duoi := e_lop - e_gan;
    if coalesce(e_giam, 0) >= 10 or coalesce(e_duoi, 0) >= 15 then
      v_co := v_co || jsonb_build_object('ma', 'et', 'muc', case when coalesce(e_giam, 0) >= 20 or coalesce(e_duoi, 0) >= 25 then 'nang' else 'vua' end,
                                         'gan', e_gan, 'truoc', case when e_tn >= 2 then e_truoc end, 'giam', e_giam, 'lop', e_lop, 'duoi_lop', e_duoi);
    end if;
  end if;
  if (v_btvn->>'gan_khong_lam')::int >= 1 or (v_btvn->>'gan_muon')::int >= 2 then
    v_co := v_co || jsonb_build_object('ma', 'btvn', 'muc', case when (v_btvn->>'gan_khong_lam')::int >= 2 then 'nang' else 'vua' end,
                                       'giao', (v_btvn->>'gan_giao')::int, 'nop', (v_btvn->>'gan_nop')::int,
                                       'khong_lam', (v_btvn->>'gan_khong_lam')::int, 'muon', (v_btvn->>'gan_muon')::int);
  end if;
  if (v_cc->>'chua_bu')::int >= 1 then
    v_co := v_co || jsonb_build_object('ma', 'vang', 'muc', case when (v_cc->>'chua_bu')::int >= 2 then 'nang' else 'vua' end,
                                       'chua_bu', (v_cc->>'chua_bu')::int, 'ngay', v_cc->'ngay_chua_bu');
  end if;
  if (v_ms->>'yeu')::int >= 1 then
    v_co := v_co || jsonb_build_object('ma', 'nhom_yeu', 'muc', case when (v_ms->>'yeu_chua_bt')::int >= 3 then 'nang' else 'vua' end,
                                       'yeu', (v_ms->>'yeu')::int, 'chua_bt', (v_ms->>'yeu_chua_bt')::int);
  end if;
  m0 := v_mt->0;
  if m0 is not null and m0->>'diem_truoc' is not null and v_homnay - ((m0->>'ym') || '-25')::date <= 45 then
    m_giam := (m0->>'diem_truoc')::numeric - (m0->>'diem')::numeric;
    m_tut  := (m0->>'hang')::int - (m0->>'hang_truoc')::int;
    if m_giam >= 1 or m_tut >= greatest(5, ceil(0.15 * (m0->>'tong')::int)) then
      v_co := v_co || jsonb_build_object('ma', 'mt', 'muc', case when m_giam >= 2 then 'nang' else 'vua' end,
                                         'diem', (m0->>'diem')::numeric, 'diem_truoc', (m0->>'diem_truoc')::numeric,
                                         'hang', (m0->>'hang')::int, 'hang_truoc', (m0->>'hang_truoc')::int, 'tong', (m0->>'tong')::int);
    end if;
  end if;
  select coalesce(jsonb_agg(e.v order by (e.v->>'muc' = 'nang') desc, e.o), '[]'::jsonb) into v_co from jsonb_array_elements(v_co) with ordinality e(v, o);

  return jsonb_build_object(
    'hs', v_hs,
    'cua_so', jsonb_build_object('tu', v_tu, 'den', v_homnay, 'giua', v_giua, 'so_tuan', v_tuan),
    'tinh_at', (select max(t.tinh_at) from mastery_luu_san_tinh t where t.hoc_sinh_id = p_hs),
    'co_do', (v_toan or v_mon_vung),
    'co', v_co,
    'so', jsonb_build_object('chuyen_can', v_cc, 'et', v_et, 'btvn', v_btvn, 'mastery', v_ms),
    'buoi', v_buoi,
    'nhom', v_nhom,
    'chua_do', v_chua_do,
    'bt', jsonb_build_object('hien_tai', public.fn_bt_hien_tai_hs(p_hs, p_mon), 'ca', public._btk_lich_su_hs(p_hs, p_mon)),
    'mt', v_mt,
    'truong', v_truong);
end
$function$;
