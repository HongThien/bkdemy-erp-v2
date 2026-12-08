-- ============================================================================
-- 202612081628 — tong_ket_tuan_tu_dong
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 08/12: nhiều việc, không đảm bảo được việc đặt mục tiêu đầu tuần — nhưng tổng kết cuối tuần vẫn phải chạy và lên app cho HS + PH.
--   Đo 08/12: tuần 30/11 và 07/12 không lớp nào bấm Công bố (0/57, 0/58) ⇒ sổ kết quả tuần 30/11 = 0 dòng, PH cả tuần chỉ thấy "đang soạn".
--   Gốc: lượt chốt sổ chỉ lấy tờ của lớp đã công bố, và tờ đã công bố tính theo bản khoá kế hoạch.
--   Luật mới (spec-van-hanh-tuan.md §4.0): "tính theo thực tế, rule đo chung với mọi lớp, thứ Hai tự công bố lên app HS + PH".
--     · _mtt_tinh: tính tại / sau mốc đóng tuần ⇒ bỏ bản khoá kế hoạch (một luật cho mọi lớp); thêm nhom_dat · nhom_tong · cờ tong_ket.
--     · _mtt_chot_so (mới): bước 1 tính lại từng tờ tại mốc (có ngân sách giây), bước 2 khi cả môn đã tính xong ⇒ xếp hạng trên MỌI em rồi ghi sổ
--       một lượt (sổ bất biến nên hạng phải có trước khi ghi). Em không có việc lẫn nhóm ⇒ không có dòng sổ (CLAUDE §1.5).
--     · _mtt_lam_moi: khối (a) gọi _mtt_chot_so; chỉ từ tuần 07/12 (chốt 00:00 14/12). Tuần 30/11 KHÔNG tự chốt bù — chờ Thùy.
--     · fn_mtt_cua_toi: kèm tk_truoc (tóm tắt tổng kết tuần trước) để ô Home app HS luôn có số trong một lượt gọi.
--   Quyền đọc mtt_chot của app PH (role fdw_bkdemy_web) vốn đã using (true) ⇒ không đổi quyền nào.
--   Số lần đo "thật": 2 lần cho mỗi buổi lớp ĐÃ HỌC (buoi_hoc không huỷ; tại mốc không còn ca chiếu TKB) + lần BTVN xếp chồng + ca bổ trợ đã có.
--   CHƯA tách buổi không giao BTVN / không có ET (nợ ghi ở spec §4.0).
--
-- MẤT GÌ: không xoá / drop / thu hẹp gì. Bốn hàm create or replace cùng chữ ký; hai hàm mới.
-- ============================================================================

CREATE OR REPLACE FUNCTION public._mtt_tinh(p_hs uuid, p_mon text, p_tuan date, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_bdm    boolean := public._mastery_bdm_bat();
  v_tu     date := p_tuan;
  v_toi    date := p_tuan + 6;
  v_den    timestamptz := coalesce(p_den, now());
  v_today  date := (coalesce(p_den, now()) at time zone 'Asia/Ho_Chi_Minh')::date;
  v_han30  bigint := extract(epoch from public._mtt_moc(p_tuan + 7) - interval '30 days')::bigint;
  v_hs     record;
  v_lop    uuid[];
  v_lop1   uuid;
  v_chot   boolean;
  v_buoi   jsonb;
  v_ho_tro jsonb;
  v_p      jsonb;
  v_dau    jsonb;
  v_n2     text[];
  v_nhom   jsonb;
  v_viec   jsonb;
  v_tl     jsonb;
  v_sap    jsonb;
  v_hang   jsonb;
  v_td     numeric;
  v_td_dau numeric;
  v_kh     record;
  v_dmap   jsonb;
  v_them   jsonb := '[]'::jsonb;
  /* 08/12 (Thùy: "tính theo thực tế, rule đo chung với mọi lớp"): tính TẠI / SAU mốc đóng tuần = TỔNG KẾT tuần ⇒ bỏ qua bản khoá kế hoạch,
     nhóm · số lần đo · mục tiêu lấy từ buổi lớp đã học thật (lớp có công bố hay không đều một luật). Tờ trong tuần (p_den null) giữ nguyên. */
  v_tk     boolean := p_den is not null and p_den >= public._mtt_moc(p_tuan + 7);
  v_nd     int;
  v_nt     int;
begin
  select h.id, h.ho_ten, h.khoi into v_hs from hoc_sinh h where h.id = p_hs;
  if not found then return null; end if;

  -- lớp của em cho môn này có mặt trong tuần (vào trước hết tuần, chưa rời trước đầu tuần)
  select array_agg(distinct l.id), (array_agg(l.id order by hl.ngay_vao desc))[1]
    into v_lop, v_lop1
    from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
   where hl.hoc_sinh_id = p_hs and l.mon = p_mon
     and hl.ngay_vao <= v_toi and coalesce(hl.ngay_roi, 'infinity'::date) >= v_tu;
  v_lop := coalesce(v_lop, '{}');
  v_chot := exists (select 1 from mtt_lop_chot c where c.tuan = p_tuan and c.lop_id = any(v_lop));

  -- buổi thường của lớp quanh tuần + buổi kế (lead) — chỉ buổi em đã ở trong lớp
  -- 16/11 Giáo trình tuần (spec-giao-trinh-tuan §6): buổi thường tương lai chưa có dòng buoi_hoc (sinh lúc mở buổi) ⇒ thêm CA CHIẾU từ TKB
  -- (_gtt_ca, từ hôm nay trở đi, chưa có buổi thường, không huỷ; id null). Nhờ vậy cửa sổ "buổi cuối tuần trước + buổi đầu tuần này" đủ ngay
  -- thứ Hai (lead 'sau' thấy buổi kế), và nhóm của buổi sắp dạy lấy từ kế hoạch tuần (_mtt_nhom_buoi nhánh gtt_ca).
  with b0 as (
    select bh.id, bh.lop_id, bh.ngay, bh.gio_bat_dau
      from buoi_hoc bh
     where bh.lop_id = any(v_lop) and bh.loai = 'thuong' and bh.trang_thai <> 'huy'
       and bh.ngay between v_tu - 28 and v_toi + 21
    union all
    select null::uuid, c.lop_id, c.ngay, c.gio_bat_dau
      from public._gtt_ca(v_lop, greatest(v_tu - 28, v_today), v_toi + 21) c
     where c.buoi_hoc_id is null and not c.huy
  ),
  b as (
    select b0.*, lead(b0.ngay) over (partition by b0.lop_id order by b0.ngay, b0.gio_bat_dau) as sau from b0
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', b.id, 'lop_id', b.lop_id, 'ngay', b.ngay, 'sau', b.sau,
           'w', b.ngay between v_tu and v_toi, 's', coalesce(b.sau between v_tu and v_toi, false),
           'dd', (select x.diem_danh from buoi_hoc_hs x where x.buoi_hoc_id = b.id and x.hoc_sinh_id = p_hs limit 1),
           'nhom', to_jsonb(public._mtt_nhom_buoi(b.lop_id, b.ngay, b.id)),
           'lui', case when coalesce(b.sau between v_tu and v_toi, false)
                       then to_jsonb(public._mtt_nhom_lui(b.lop_id, b.ngay)) else '[]'::jsonb end) order by b.ngay, b.gio_bat_dau), '[]'::jsonb)
    into v_buoi
    from b
   where (b.ngay between v_tu and v_toi or b.sau between v_tu and v_toi)
     and exists (select 1 from hoc_sinh_lop hl where hl.hoc_sinh_id = p_hs and hl.lop_id = b.lop_id
                    and hl.ngay_vao <= b.ngay and coalesce(hl.ngay_roi, 'infinity'::date) >= b.ngay);

  -- ca hỗ trợ trong tuần: test sau giờ (bo_tro_nhe) · bổ trợ yếu (bo_tro_yeu)
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', b.id, 'loai', b.loai, 'ngay', b.ngay, 'gio', to_char(b.gio_bat_dau, 'HH24:MI'),
           'phong', coalesce(b.phong, cn.phong, cb.phong), 'dd', x.diem_danh) order by b.ngay, b.gio_bat_dau), '[]'::jsonb)
    into v_ho_tro
    from buoi_hoc_hs x
    join buoi_hoc b on b.id = x.buoi_hoc_id
    left join ca_bo_tro_nhe cn on cn.id = b.ca_bo_tro_nhe_id
    left join ca_bo_tro cb on cb.id = b.ca_bo_tro_id
    left join lop lb on lb.id = b.lop_id
   where x.hoc_sinh_id = p_hs and b.loai in ('bo_tro_nhe', 'bo_tro_yeu') and b.trang_thai <> 'huy'
     and b.ngay between v_tu and v_toi
     and coalesce(cn.mon, cb.mon, lb.mon) = p_mon
     and coalesce(cn.trang_thai, 'mo') <> 'huy' and coalesce(cb.trang_thai, 'mo') <> 'huy';

  -- % nhóm hiện tại = mastery theo lần ĐANG CHẠY (có BTVN), chỉ nhóm của bản đồ môn này (như Dashboard học tập / bổ trợ)
  select coalesce(jsonb_object_agg(m.nut, jsonb_build_object('s', round(m.score, 4), 'n', m.n, 'muc', m.muc)), '{}'::jsonb)
    into v_p
    from public._mastery_lan_cap_nhanh(v_bdm, array[p_hs], true, null, p_den, array['nhom'], 5, 5, 3) m
    left join dai_bdm_nhom nb on nb.id = m.nut
    left join hinh_hoc_bai hh on hh.ma_bai = m.nut
   where public._kho_ban_do_tbl(p_mon) = 'dai_ban_do' and m.cap = 'nhom' and m.score is not null
     and (nb.id is not null or hh.ma_bai is not null);

  -- số đầu tuần: bản chụp nếu đã có (bất biến), chưa có thì tính tại mốc
  select d.nhom into v_dau from mtt_dau d where d.tuan = p_tuan and d.hoc_sinh_id = p_hs;
  v_dau := coalesce(v_dau, public._mtt_dau_tinh(p_hs, p_tuan));

  -- Phần 2 = nhóm do lượt chốt bổ trợ đưa vào: đề xuất MỚI NHẤT đã duyệt gần đây + dạng của case bổ trợ còn mở
  select coalesce(array_agg(distinct x.ma) filter (where x.ma is not null), '{}') into v_n2 from (
    select e->>'ma' as ma
      from bo_tro_de_xuat d cross join lateral jsonb_array_elements(d.nhom) e
     where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.trang_thai = 'da_duyet'
       and d.id = (select d2.id from bo_tro_de_xuat d2 where d2.hoc_sinh_id = p_hs and d2.mon = p_mon
                     and d2.tao_at < v_den order by d2.tao_at desc limit 1)
       and coalesce(d.duyet_at, d.tao_at) >= public._mtt_moc(v_tu) and coalesce(d.duyet_at, d.tao_at) < v_den   /* 16/11: lượt chốt chỉ hiệu lực trong tuần duyệt */
    union all
    select public._mtt_nhom_cua_o(public._do_o_quy(v_bdm, false, '', yd.ma_dang))   /* 16/11: ô → nhóm */
      from bo_tro_yeu y join bo_tro_yeu_dang yd on yd.bo_tro_yeu_id = y.id
     where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai in ('dang_xu', 'nhe_mo')
       and yd.dong_at is null and y.created_at < v_den
  ) x;

  -- NHÓM của tờ: Phần 1 (dạy trong cửa sổ) + Phần 2 (nợ). Một nhóm chỉ ở 1 phần (nợ ưu tiên).
  with bb as (select e as b from jsonb_array_elements(v_buoi) e),
  n1 as (   -- nhóm của buổi thuộc cửa sổ (s) + số lần đo dự kiến trong tuần: ET của buổi trong tuần (w) + BTVN của buổi cửa sổ (s)
    -- 13/11 BTVN xếp chồng: nhóm luyện lại trong phiếu của buổi cửa sổ (lui) = thêm 1 lần đo, vẫn thuộc Phần 1
    select x.ma, sum(x.k)::int as k, bool_or(x.s) as trong_cua_so,
           jsonb_agg(distinct x.ngay) filter (where x.s and x.goc) as ngay_hoc
      from (
        select n.value #>> '{}' as ma,
               case when (bb.b->>'s')::boolean then 2 else 0 end as k,
               (bb.b->>'s')::boolean as s, true as goc, bb.b->'ngay' as ngay   /* 17/11 tối (Thùy): buổi thuộc tuần của BUỔI KẾ (lùi một buổi); ET + BTVN của buổi đi CÙNG buổi ⇒ 2 lần đo */
          from bb cross join lateral jsonb_array_elements(bb.b->'nhom') n
        union all
        select n.value #>> '{}', 1, true, false, bb.b->'ngay'
          from bb cross join lateral jsonb_array_elements(coalesce(bb.b->'lui', '[]'::jsonb)) n
         where not coalesce(bb.b->'nhom', '[]'::jsonb) @> jsonb_build_array(n.value)
      ) x
     group by 1
  ),
  tat as (
    select coalesce(n2.ma, n1.ma) as ma,
           case when n2.ma is not null then 2 else 1 end as phan,
           coalesce(n1.k, 0) + case when n2.ma is not null then jsonb_array_length(v_ho_tro) else 0 end as k,
           n1.ngay_hoc
      from (select ma, k, ngay_hoc from n1 where trong_cua_so) n1
      full join (select unnest(v_n2) as ma) n2 on n2.ma = n1.ma
  ),
  t2 as (
    select tat.*, public._mtt_ten_nhom(tat.ma) as ten,
           (v_p->tat.ma->>'s')::numeric as p, (v_p->tat.ma->>'n')::int as n,
           (public._mtt_dau_buoi(v_dau->tat.ma, tat.ngay_hoc)->>'s')::numeric as p_dau,   /* 17/11 tối: khởi điểm = TRƯỚC buổi của tuần */
           coalesce((v_dau->tat.ma->>'cs')::int, case when tat.ma like 'HH%' then 3 else 5 end) as cs,
           coalesce(public._mtt_dau_buoi(v_dau->tat.ma, tat.ngay_hoc)->'lan', '[]'::jsonb) as lan,
           (select count(*) from dai_bdm_dang_bai db where db.nhom_id = tat.ma)::int as tong_dang
      from tat
  ),
  t3 as (
    select t2.*,
           case when t2.k > 0 then (
             select least(0.8, avg(z.v)) from (
               select s.v from (
                 select 0.8::numeric as v, 0 as o, gs as i from generate_series(1, t2.k) gs
                 union all
                 select (a.e->>1)::numeric, 1, a.ord::int from jsonb_array_elements(t2.lan) with ordinality as a(e, ord)
                  where (a.e->>0)::bigint > v_han30
               ) s order by s.o, s.i limit t2.cs
             ) z) end as mt
      from t2
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'ma', t3.ma, 'ten', t3.ten, 'phan', t3.phan,
           'p', case when t3.p is not null then round(100 * t3.p)::int end, 'n', t3.n,
           'muc', v_p->t3.ma->>'muc',   /* 17/11 tối: mức của nhóm (dat · can_luyen · yeu — ngưỡng 80/50 của mastery) ⇒ màn hiện Đạt · Chưa đạt · Yếu */
           'p_dau', case when t3.p_dau is not null then round(100 * t3.p_dau)::int end,
           'd', case when t3.p is not null and t3.p_dau is not null then round(100 * t3.p)::int - round(100 * t3.p_dau)::int end,
           'mt', case when t3.mt is not null then round(100 * t3.mt)::int end, 'dich', 80,
           'k', t3.k, 'tong_dang', t3.tong_dang, 'ngay_hoc', coalesce(t3.ngay_hoc, '[]'::jsonb),
           'tien', case when t3.p is not null and t3.mt is not null and t3.mt > 0 then round(least(t3.p / t3.mt, 1), 4) end,
           'tien_dau', case when t3.p_dau is not null and t3.mt is not null and t3.mt > 0 then round(least(t3.p_dau / t3.mt, 1), 4) end)
         order by t3.phan, t3.p nulls last, t3.ten), '[]'::jsonb)
    into v_nhom
    from t3;

  -- ⭐ KẾ HOẠCH ĐÃ KHOÁ lúc chốt lớp (mig 202611161844): danh sách nhóm · phần · mục tiêu tuần · số lần đo = bản khoá;
  -- số đo (% hiện tại, đầu tuần, tiến độ) vẫn tính trực tiếp. Nhóm mới xuất hiện sau khi chốt ⇒ them_sau_chot (chỉ để nhân sự thấy).
  select k.nhom, k.viec, k.chot_at into v_kh from mtt_ke_hoach k where k.tuan = p_tuan and k.mon = p_mon and k.hoc_sinh_id = p_hs
     and k.chot_at >= coalesce(public._mtt_moc_cong_bo_lai(p_tuan, v_lop), '-infinity'::timestamptz)   /* 18/11: công bố lại ⇒ bản khoá cũ hết hiệu lực (mig 202611181916) */
   order by k.chot_at desc limit 1;
  if found and not v_tk then
    select coalesce(jsonb_agg(jsonb_build_object('ma', e->>'ma', 'ten', e->>'ten', 'phan', (e->>'phan')::int)), '[]'::jsonb)
      into v_them
      from jsonb_array_elements(v_nhom) e
     where (e->>'phan')::int = 1   /* 17/11 tối: chỉ Phần 1 bị khoá — Phần 2 luôn theo lượt chốt bổ trợ mới nhất */
       and not exists (select 1 from jsonb_array_elements(v_kh.nhom) x where x->>'ma' = e->>'ma' and (x->>'phan')::int = 1);
    with x as (
      select x.e->>'ma' as ma, x.e->>'ten' as ten, (x.e->>'phan')::int as phan, (x.e->>'mt')::numeric / 100 as mt,
             (x.e->>'k')::int as k, coalesce(x.e->'ngay_hoc', '[]'::jsonb) as ngay_hoc, x.o
        from jsonb_array_elements(v_kh.nhom) with ordinality as x(e, o)
       where (x.e->>'phan')::int = 1   /* 17/11 tối: bản khoá chỉ giữ Phần 1; nhóm nay là nợ (Phần 2 sống) thì nhường cho Phần 2 */
         and not exists (select 1 from jsonb_array_elements(v_nhom) l where (l->>'phan')::int = 2 and l->>'ma' = x.e->>'ma')
    ),
    y as (
      select x.*, (v_p->x.ma->>'s')::numeric as p, (v_p->x.ma->>'n')::int as n, (public._mtt_dau_buoi(v_dau->x.ma, x.ngay_hoc)->>'s')::numeric as p_dau,   /* 17/11 tối: khởi điểm trước buổi */
             (select count(*) from dai_bdm_dang_bai db where db.nhom_id = x.ma)::int as tong_dang
        from x
    )
    select coalesce(jsonb_agg(jsonb_build_object(
             'ma', y.ma, 'ten', y.ten, 'phan', y.phan,
             'p', case when y.p is not null then round(100 * y.p)::int end, 'n', y.n,
             'muc', v_p->y.ma->>'muc',   /* 17/11 tối */
             'p_dau', case when y.p_dau is not null then round(100 * y.p_dau)::int end,
             'd', case when y.p is not null and y.p_dau is not null then round(100 * y.p)::int - round(100 * y.p_dau)::int end,
             'mt', case when y.mt is not null then round(100 * y.mt)::int end, 'dich', 80,
             'k', y.k, 'tong_dang', y.tong_dang, 'ngay_hoc', y.ngay_hoc,
             'tien', case when y.p is not null and y.mt is not null and y.mt > 0 then round(least(y.p / y.mt, 1), 4) end,
             'tien_dau', case when y.p_dau is not null and y.mt is not null and y.mt > 0 then round(least(y.p_dau / y.mt, 1), 4) end)
           order by y.o), '[]'::jsonb)
           || coalesce((select jsonb_agg(l order by l->>'ten') from jsonb_array_elements(v_nhom) l where (l->>'phan')::int = 2), '[]'::jsonb)   /* 17/11 tối: Phần 2 LUÔN SỐNG */
      into v_nhom
      from y;
  end if;

  -- DẠNG của từng nhóm trong tuần (Thùy 16/11: "học sinh có mục tiêu học dạng A, click vào dạng A ⇒ lý thuyết · luyện tập") — để app mở thẳng màn dạng
  -- của Học từ đầu. Không khoá: là đường dẫn, đơn vị đánh giá vẫn là NHÓM. Nhóm không có dạng nào thấy được ⇒ 'dang' = [] (app hiện nút chung).
  v_dmap := public._mtt_dang_nhom(p_hs, p_mon, v_buoi, v_den, v_bdm);
  select coalesce(jsonb_agg(e || jsonb_build_object('dang', coalesce(v_dmap->(e->>'ma'), '[]'::jsonb),
                                              /* mig 202611180010: cờ đạt mục tiêu tuần — cùng điều kiện với tiến độ */
                                              'dat_mt', (e->>'p') is not null and (e->>'p')::numeric >= coalesce((e->>'mt')::numeric, (e->>'dich')::numeric, 80))
                              order by o), '[]'::jsonb)
    into v_nhom
    from jsonb_array_elements(v_nhom) with ordinality as t(e, o);

  -- đầu tuần: cùng tập nhóm đang tính tiến độ; nhóm CHƯA có số lúc đầu tuần (kiến thức mới) tính 0 — chưa học thì chưa tới đâu
  -- TIẾN ĐỘ (Thùy 17/11 khuya, mig 202611172340) = số nhóm CHẠM MỤC TIÊU TUẦN ÷ MỌI nhóm trên tờ (chưa đo = chưa đạt;
  -- nhóm không có mục tiêu tuần ⇒ so với đích 80). Đầu tuần: cùng phép đếm trên p_dau.
  select round(100.0 * count(*) filter (where e->>'p' is not null
                 and (e->>'p')::numeric >= coalesce((e->>'mt')::numeric, (e->>'dich')::numeric, 80)) / nullif(count(*), 0), 1),
         round(100.0 * count(*) filter (where e->>'p_dau' is not null
                 and (e->>'p_dau')::numeric >= coalesce((e->>'mt')::numeric, (e->>'dich')::numeric, 80)) / nullif(count(*), 0), 1),
         count(*) filter (where (e->>'dat_mt')::boolean), count(*)   /* 08/12: số nhóm đạt / mọi nhóm — màn đọc, không tự đếm */
    into v_td, v_td_dau, v_nd, v_nt
    from jsonb_array_elements(v_nhom) e;

  -- đang xếp hàng: nhóm đang YẾU mà chưa vào tờ tuần này
  select coalesce(jsonb_agg(jsonb_build_object('ma', k.key, 'ten', public._mtt_ten_nhom(k.key),
                                                'p', round(100 * (k.value->>'s')::numeric)::int) order by (k.value->>'s')::numeric), '[]'::jsonb)
    into v_hang
    from jsonb_each(v_p) k
   where k.value->>'muc' = 'yeu'
     and not exists (select 1 from jsonb_array_elements(v_nhom) e where e->>'ma' = k.key);

  -- sắp học: buổi trong tuần mà buổi kế đã sang tuần sau ⇒ tính vào mục tiêu tuần sau
  select jsonb_build_object('ngay', e->'ngay',
           'nhom', coalesce((select jsonb_agg(public._mtt_ten_nhom(n.value #>> '{}')) from jsonb_array_elements(e->'nhom') n), '[]'::jsonb))
    into v_sap
    from jsonb_array_elements(v_buoi) e
   where (e->>'w')::boolean and not (e->>'s')::boolean   /* 17/11 tối: khôi phục — buổi trong tuần mà buổi kế sang tuần sau ⇒ tính vào tuần sau */
   order by e->>'ngay' limit 1;

  -- VIỆC CỦA CON
  with bb as (select e as b from jsonb_array_elements(v_buoi) e),
  et as (
    select case when exists (select 1 from tai_lieu tl where tl.loai = 'mt_buoi' and tl.lop_id = (bb.b->>'lop_id')::uuid
                                and tl.ngay = (bb.b->>'ngay')::date and tl.hoc_sinh_id is null)
                  or exists (select 1 from gtt_ca_mt gm where gm.lop_id = (bb.b->>'lop_id')::uuid and gm.ngay = (bb.b->>'ngay')::date)   /* 23/11: ca đã đặt Kiểm tra tháng ở Giáo trình tuần */
                then 'mt' else 'et' end::text as loai,   /* 17/11 tối: buổi có MT ⇒ việc MT thay ET (như việc nhân sự: buổi gán MT chỉ có Chấm MT) */
           (bb.b->>'id')::uuid as buoi_id, (bb.b->>'ngay')::date as ngay, null::date as han, bb.b->>'dd' as dd, 1 as o
      from bb where (bb.b->>'s')::boolean   /* 17/11 tối: ET của buổi thuộc tuần (s) — kể cả ca chiếu chưa mở buổi (id null ⇒ "sắp tới") */
  ),
  bt as (
    select 'btvn'::text, (bb.b->>'id')::uuid, (bb.b->>'ngay')::date, (bb.b->>'sau')::date, bb.b->>'dd', 2
      from bb where (bb.b->>'s')::boolean   /* 17/11 tối: BTVN của buổi thuộc tuần (s) — đi cùng ET của buổi đó, kể cả ca chiếu */
       /* 23/11 (Thùy: "MT ko có bài tập về nhà"): buổi KIỂM TRA THÁNG (đã gán đề MT, hoặc đã đặt MT ở Giáo trình tuần) KHÔNG có việc BTVN — không ngoại lệ */
       and not (exists (select 1 from tai_lieu tl where tl.loai = 'mt_buoi' and tl.lop_id = (bb.b->>'lop_id')::uuid and tl.ngay = (bb.b->>'ngay')::date and tl.hoc_sinh_id is null)
                or exists (select 1 from gtt_ca_mt gm where gm.lop_id = (bb.b->>'lop_id')::uuid and gm.ngay = (bb.b->>'ngay')::date))
  ),
  ht as (
    select case h.value->>'loai' when 'bo_tro_nhe' then 'sau_gio' else 'bo_tro' end, (h.value->>'id')::uuid, (h.value->>'ngay')::date,
           null::date, h.value->>'dd', 3
      from jsonb_array_elements(v_ho_tro) h
  ),
  tat as (select * from et union all select * from bt union all select * from ht),
  d as (
    select tat.*, dm.pct, dm.so_cau,
           kq.thai_do, kq.trang_thai_nop,
           exists (select 1 from btvn_nop np where np.hoc_sinh_id = p_hs and np.buoi_hoc_id = tat.buoi_id and np.nop_at < v_den) as da_nop
      from tat
      left join lateral public._mtt_diem(p_hs, tat.buoi_id, case when tat.loai in ('btvn', 'mt') then tat.loai else 'et' end, p_den) dm on true
      left join btvn_ket_qua kq on tat.loai = 'btvn' and kq.hoc_sinh_id = p_hs and kq.buoi_hoc_id = tat.buoi_id
  ),
  d2 as (
    select d.*,
           case
             when d.pct is not null then 'xong'
             when d.loai = 'btvn' then case when d.da_nop or d.trang_thai_nop in ('nop_dung_han', 'nop_muon') then 'cho_cham'
                                            when d.trang_thai_nop = 'xin_phep' then 'xin_phep'
                                            when d.han is null or d.han > v_today then 'sap_toi'
                                            else 'chua_nop' end
             when d.ngay >= v_today then 'sap_toi'
             when d.dd in ('vang', 'vang_phep') then 'vang'
             else 'cho_cham'
           end as tt,
           case when d.pct is null then null
                when d.loai = 'btvn' and d.thai_do is not null and d.thai_do <> 'nghiem_tuc' then public._mtt_ha_muc(public._mtt_muc(d.pct))
                else public._mtt_muc(d.pct) end as muc
      from d
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'loai', d2.loai, 'buoi_id', d2.buoi_id, 'ngay', d2.ngay, 'han', d2.han, 'tt', d2.tt,
           'pct', case when d2.pct is not null then round(100 * d2.pct)::int end, 'so_cau', d2.so_cau, 'muc', d2.muc,
           'thai_do', d2.thai_do, 'nop', d2.trang_thai_nop, 'dd', d2.dd,
           'ghi_chu', case when d2.loai = 'btvn' and d2.pct is not null and d2.thai_do is not null and d2.thai_do <> 'nghiem_tuc'
                             then 'Thiếu nghiêm túc (hạ 1 mức)'
                           when d2.tt = 'vang' then 'Vắng — cần học bù'
                           when d2.loai = 'btvn' and d2.trang_thai_nop = 'nop_muon' then 'Nộp muộn' end,
           'nhom', case when d2.loai in ('sau_gio', 'bo_tro') then
                     (select jsonb_agg(e->'ten') from jsonb_array_elements(v_nhom) e where (e->>'phan')::int = 2)
                   else (select jsonb_agg(public._mtt_ten_nhom(n.value #>> '{}'))
                           from jsonb_array_elements(v_buoi) bx cross join lateral jsonb_array_elements(bx->'nhom') n
                          where (bx->>'id')::uuid = d2.buoi_id
                             or (d2.buoi_id is null and bx->>'id' is null and (bx->>'ngay')::date = d2.ngay)) end,   /* 17/11 tối: việc của ca chiếu */
           'gio', (select h.value->>'gio' from jsonb_array_elements(v_ho_tro) h where (h.value->>'id')::uuid = d2.buoi_id),
           'phong', (select h.value->>'phong' from jsonb_array_elements(v_ho_tro) h where (h.value->>'id')::uuid = d2.buoi_id))
         order by d2.ngay, d2.o), '[]'::jsonb)
    into v_viec
    from d2;

  -- tự luyện trên app (không bắt buộc, không tính vào x/y)
  select jsonb_build_object('so_cau', count(*), 'so_luot', count(distinct bl.id),
           'pct', case when count(*) > 0 then round(100 * avg(case blc.verdict when 'correct' then 1.0 when 'partial' then 0.5 else 0 end))::int end,
           'nhom', coalesce((select jsonb_agg(distinct public._mtt_ten_nhom(q.n)) from (
                     select public._mtt_nhom_cua_o(public._do_o_quy(v_bdm, false, coalesce(btc2.ma_cau, ''), coalesce(btc2.ma_dang, ''))) as n   /* 16/11: ô → nhóm */
                       from bai_lam bl2 join bai_test bt2 on bt2.id = bl2.bai_test_id
                       join bai_lam_cau blc2 on blc2.bai_lam_id = bl2.id join bai_test_cau btc2 on btc2.id = blc2.bai_test_cau_id
                      where bl2.hoc_sinh_id = p_hs and bt2.loai = 'tu_luyen' and bt2.mon = p_mon and blc2.verdict is not null
                        and blc2.cham_at >= public._mtt_moc(v_tu) and blc2.cham_at < least(v_den, public._mtt_moc(v_toi + 1))
                      group by 1 limit 6) q where q.n is not null), '[]'::jsonb))
    into v_tl
    from bai_lam bl join bai_test bt on bt.id = bl.bai_test_id
    join bai_lam_cau blc on blc.bai_lam_id = bl.id
   where bl.hoc_sinh_id = p_hs and bt.loai = 'tu_luyen' and bt.mon = p_mon and blc.verdict is not null
     and blc.cham_at >= public._mtt_moc(v_tu) and blc.cham_at < least(v_den, public._mtt_moc(v_toi + 1));

  if v_kh.nhom is not null and not v_tk then
    select coalesce(jsonb_agg(e || jsonb_build_object('them_sau', e->>'loai' not in ('sau_gio', 'bo_tro') and not exists (   /* 17/11 tối: ca bổ trợ luôn sống */
             select 1 from jsonb_array_elements(v_kh.viec) x where x->>'loai' = e->>'loai' and x->>'ngay' = e->>'ngay'))   /* 17/11 tối: so theo NGÀY — lúc công bố buổi sắp dạy chưa có mã buổi */
           order by o), '[]'::jsonb)
      into v_viec
      from jsonb_array_elements(v_viec) with ordinality as t(e, o);
  end if;

  return jsonb_build_object(
    'tuan', v_tu, 'den_ngay', v_toi, 'mon', p_mon, 'chot', v_chot, 'tong_ket', v_tk,
    'ke_hoach_at', v_kh.chot_at, 'them_sau_chot', v_them,
    'hs', jsonb_build_object('id', v_hs.id, 'ten', v_hs.ho_ten, 'khoi', v_hs.khoi,
                             'lop_id', v_lop1, 'lop', (select l.ten_lop from lop l where l.id = v_lop1)),
    'tien_do', v_td, 'tien_do_dau', v_td_dau, 'tien_do_d', round(v_td - v_td_dau), 'nhom_dat', v_nd, 'nhom_tong', v_nt,
    'nhom', v_nhom, 'xep_hang_cho', v_hang, 'sap_hoc', v_sap,
    'viec', v_viec,
    'viec_tong', jsonb_array_length(v_viec),
    'viec_xong', (select count(*) from jsonb_array_elements(v_viec) e where e->>'tt' in ('xong', 'cho_cham')),
    'viec_den_han', (select count(*) from jsonb_array_elements(v_viec) e where e->>'tt' <> 'sap_toi'),
    'tu_luyen', v_tl,
    'tinh_at', now());
end $function$
;

-- Tóm tắt một dòng sổ kết quả tuần (ô Home). Invoker: chỉ chạy được bên trong hàm security definer đã kiểm người gọi.
create or replace function public._mtt_tk_tom(p_hs uuid, p_mon text, p_tuan date)
returns jsonb language sql stable set search_path to 'public' as $$
  select jsonb_build_object(
           'tuan', c.tuan, 'den_ngay', c.tuan + 6, 'tien_do', c.tien_do, 'tien_do_d', (c.payload->>'tien_do_d')::numeric,
           'viec_xong', c.viec_xong, 'viec_tong', c.viec_tong, 'hang', c.hang, 'so_hs', c.so_hs,
           'nhom_dat', (select count(*) from jsonb_array_elements(c.payload->'nhom') e where (e->>'dat_mt')::boolean),
           'nhom_tong', jsonb_array_length(c.payload->'nhom'), 'chot_at', c.chot_at)
    from mtt_chot c where c.tuan = p_tuan and c.mon = p_mon and c.hoc_sinh_id = p_hs
$$;
revoke all on function public._mtt_tk_tom(uuid, text, date) from public, anon, authenticated, service_role, claude_ro;

-- Chốt sổ kết quả một tuần ĐÃ QUA cho mọi tờ. Invoker (không security definer): bộ điều phối gọi qua _mtt_lam_moi (definer);
-- người dùng thường không có quyền ghi mtt_* (RLS không policy) và không được cấp execute.
create or replace function public._mtt_chot_so(p_tuan date, p_giay numeric default 20)
returns jsonb language plpgsql set search_path to 'public' as $$
declare
  v_bat  timestamptz := clock_timestamp();
  v_moc  timestamptz := public._mtt_moc(p_tuan + 7);
  r      record;
  v      jsonb;
  v_mon  text;
  v_n    int;
  v_tinh int := 0;
  v_chot int := 0;
begin
  if p_tuan is distinct from public._mtt_tuan(p_tuan) then raise exception 'p_tuan phải là thứ Hai.'; end if;
  if now() < v_moc then return jsonb_build_object('tuan', p_tuan, 'tinh', 0, 'chot', 0, 'ly_do', 'tuần chưa đóng'); end if;

  -- bước 1: tính lại từng tờ TẠI MỐC (bài chấm sau mốc không vào), ghi tạm vào bảng đệm kèm dấu tk_at
  for r in
    select m.hoc_sinh_id, m.mon from mtt_luu m
     where m.tuan = p_tuan and not (m.payload ? 'tk_at')
       and not exists (select 1 from mtt_chot c where c.tuan = p_tuan and c.mon = m.mon)   /* môn đã có sổ của tuần ⇒ không đụng */
     order by m.mon, m.hoc_sinh_id
  loop
    exit when clock_timestamp() - v_bat > make_interval(secs => p_giay);
    v := public._mtt_tinh(r.hoc_sinh_id, r.mon, p_tuan, v_moc);
    if v is null then
      update mtt_luu set payload = payload || jsonb_build_object('tk_at', now(), 'tk_rong', true)
       where tuan = p_tuan and mon = r.mon and hoc_sinh_id = r.hoc_sinh_id;
    else
      update mtt_luu set
        lop_id = (v->'hs'->>'lop_id')::uuid, khoi = v->'hs'->>'khoi', tien_do = (v->>'tien_do')::numeric,
        viec_xong = (v->>'viec_xong')::int, viec_tong = (v->>'viec_tong')::int, viec_den_han = (v->>'viec_den_han')::int,
        payload = v || jsonb_build_object('tk_at', now()), tinh_at = now()
       where tuan = p_tuan and mon = r.mon and hoc_sinh_id = r.hoc_sinh_id;
    end if;
    v_tinh := v_tinh + 1;
  end loop;

  -- bước 2: môn nào MỌI tờ đã tính tại mốc và chưa có sổ ⇒ xếp hạng trên mọi em rồi ghi sổ một lượt
  for v_mon in
    select distinct m.mon from mtt_luu m
     where m.tuan = p_tuan and m.payload ? 'tk_at'
       and not exists (select 1 from mtt_luu x where x.tuan = p_tuan and x.mon = m.mon and not (x.payload ? 'tk_at'))
       and not exists (select 1 from mtt_chot c where c.tuan = p_tuan and c.mon = m.mon)
  loop
    with du as (   -- em có việc hoặc có nhóm trong tuần; em không có gì ⇒ không có dòng sổ
      select m.* from mtt_luu m
       where m.tuan = p_tuan and m.mon = v_mon and not (m.payload ? 'tk_rong')
         and (m.viec_tong > 0 or jsonb_array_length(coalesce(m.payload->'nhom', '[]'::jsonb)) > 0)
    ),
    xh as (   -- cùng thứ tự xét với _mtt_xep_hang: % tiến độ → số việc đã làm → tổng điểm tăng của các nhóm
      select d.hoc_sinh_id,
             rank() over (order by d.tien_do desc, coalesce(d.viec_xong, 0) desc,
                                   coalesce((select sum((e->>'d')::numeric) from jsonb_array_elements(coalesce(d.payload->'nhom', '[]'::jsonb)) e
                                              where e->>'d' is not null), 0) desc) as h,
             count(*) over () as so
        from du d where d.tien_do is not null
    )
    insert into mtt_chot (tuan, mon, hoc_sinh_id, lop_id, khoi, tien_do, viec_xong, viec_tong, viec_den_han, hang, so_hs, payload)
    select p_tuan, v_mon, d.hoc_sinh_id, d.lop_id, d.khoi, d.tien_do, d.viec_xong, d.viec_tong, d.viec_den_han, xh.h, xh.so, d.payload - 'tk_at'
      from du d left join xh on xh.hoc_sinh_id = d.hoc_sinh_id
    on conflict do nothing;
    get diagnostics v_n = row_count;
    v_chot := v_chot + v_n;

    -- top 20 của tuần đã chốt (màn tổng kết đọc theo tuần)
    insert into mtt_top (tuan, mon, ds, tinh_at)
    select p_tuan, v_mon, coalesce((
             select jsonb_agg(jsonb_build_object('hang', c.hang, 'ten', public._mtt_ten_goi(h.ho_ten),
                                                 'lop', c.payload->'hs'->>'lop', 'tien_do', round(c.tien_do)::int) order by c.hang, h.ho_ten)
               from (select * from mtt_chot where tuan = p_tuan and mon = v_mon and hang is not null and hang <= 20) c
               join hoc_sinh h on h.id = c.hoc_sinh_id), '[]'::jsonb), now()
    on conflict (tuan, mon) do update set ds = excluded.ds, tinh_at = excluded.tinh_at;
  end loop;

  return jsonb_build_object('tuan', p_tuan, 'tinh', v_tinh, 'chot', v_chot,
                            'con', (select count(*) from mtt_luu m where m.tuan = p_tuan and not (m.payload ? 'tk_at')
                                       and not exists (select 1 from mtt_chot c where c.tuan = p_tuan and c.mon = m.mon)),
                            'giay', round(extract(epoch from clock_timestamp() - v_bat)::numeric, 1));
end $$;
revoke all on function public._mtt_chot_so(date, numeric) from public, anon, authenticated, service_role, claude_ro;

CREATE OR REPLACE FUNCTION public._mtt_lam_moi(p_giay integer DEFAULT 40)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_bat   timestamptz := clock_timestamp();
  v_w     date := public._mtt_tuan(public._mtt_hom_nay());
  v_p     date := v_w - 7;
  r       record;
  v_chot  int := 0;
  v_tinh  int := 0;
  v_mon   text;
  v_pl    jsonb;
begin
  -- (a) SỔ KẾT QUẢ TUẦN vừa qua — 08/12 (Thùy): TỔNG KẾT TỰ ĐỘNG cho MỌI tờ, không cần lớp công bố (spec-van-hanh-tuan §4.0).
  --     Tuần đầu tiên chốt kiểu mới = tuần 07/12 (chốt 00:00 14/12). Tuần cũ hơn KHÔNG tự chốt bù — chốt bù là lệnh riêng: select public._mtt_chot_so('<tuần>', 20).
  if v_p >= date '2026-12-07' then
    v_chot := coalesce((public._mtt_chot_so(v_p, p_giay * 0.5)->>'chot')::int, 0);
  end if;

  -- (b) tờ tuần này cho MỌI em đang học (16/11, Thùy: "thứ Hai mở mục tiêu tuần mới · hệ đọc bổ trợ + giáo trình dựng mục tiêu · trưởng khối xem
  --     theo từng lớp · bấm công bố mới lên app"). Lớp chưa công bố = NHÁP (payload chot = false): chỉ nhân sự đọc, không xếp hạng, không vào sổ.
  --     Thứ tự: lớp vừa công bố mà tờ còn là nháp / chưa khoá ⇒ thiếu tờ ⇒ cũ nhất (cache mastery mới hơn lần tính, hoặc quá 20 phút).
  for r in
    select x.hoc_sinh_id, x.mon from (
      select hl.hoc_sinh_id, l.mon, bool_or(c.lop_id is not null) as cong_bo
        from lop l
        join hoc_sinh_lop hl on hl.lop_id = l.id and hl.trang_thai = 'dang_hoc'
        join hoc_sinh h on h.id = hl.hoc_sinh_id and h.trang_thai = 'dang_hoc'
        left join mtt_lop_chot c on c.tuan = v_w and c.lop_id = l.id
       group by hl.hoc_sinh_id, l.mon
    ) x
    left join mtt_luu m on m.tuan = v_w and m.mon = x.mon and m.hoc_sinh_id = x.hoc_sinh_id
    left join mastery_luu_san_tinh t on t.hoc_sinh_id = x.hoc_sinh_id
   where m.hoc_sinh_id is null or m.tinh_at < now() - interval '20 minutes' or m.tinh_at < t.tinh_at
      or exists (select 1 from bo_tro_de_xuat d where d.hoc_sinh_id = x.hoc_sinh_id and d.mon = x.mon and d.duyet_at > m.tinh_at)   /* 17/11 tối: lượt chốt bổ trợ mới ⇒ tính lại ngay lượt kế */
      or (x.cong_bo and (not coalesce((m.payload->>'chot')::boolean, false) or m.payload->>'ke_hoach_at' is null))
   order by (x.cong_bo and m.hoc_sinh_id is not null and (not coalesce((m.payload->>'chot')::boolean, false) or m.payload->>'ke_hoach_at' is null)) desc,
            (m.hoc_sinh_id is not null), m.tinh_at nulls first
  loop
    exit when clock_timestamp() - v_bat > make_interval(secs => p_giay * 0.9);
    perform public._mtt_ghi(r.hoc_sinh_id, r.mon, v_w);
    v_tinh := v_tinh + 1;
  end loop;

  -- (c) xếp hạng + top 20 từng môn của tuần này
  -- mig 202611180040: xếp hạng MỖI NGÀY MỘT LẦN, từ 05:00 (Thùy: "không cần realtime")
  for v_mon in
    select distinct l.mon from mtt_luu l
     where l.tuan = v_w
       and extract(hour from now() at time zone 'Asia/Ho_Chi_Minh') >= 5
       and not exists (select 1 from mtt_top t where t.tuan = v_w and t.mon = l.mon
                          and (t.tinh_at at time zone 'Asia/Ho_Chi_Minh')::date = public._mtt_hom_nay())
  loop
    perform public._mtt_xep_hang(v_w, v_mon);
  end loop;

  return jsonb_build_object('tuan', v_w, 'chot_so', v_chot, 'tinh', v_tinh,
                            'giay', round(extract(epoch from clock_timestamp() - v_bat)::numeric, 1));
end $function$
;

CREATE OR REPLACE FUNCTION public.fn_mtt_cua_toi(p_mon text, p_tuan date DEFAULT NULL::date)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hs uuid := public.my_hoc_sinh_id();
  v_w  date := public._mtt_tuan(public._mtt_hom_nay());
  v    jsonb;
begin
  if v_hs is null then raise exception 'Chỉ tài khoản học sinh.'; end if;
  v := public._mtt_kem_kiem_tra(public._mtt_doc(v_hs, p_mon, p_tuan, true), v_hs, p_mon, p_tuan);
  /* 08/12: tuần đang chạy ⇒ kèm TÓM TẮT tổng kết tuần trước (một dòng sổ, đọc theo khoá chính). Lớp chưa công bố ⇒ ô Home hiện số này
     thay cho "đang soạn"; tờ tổng kết đủ ba phần gọi riêng lúc bấm (p_tuan = tuần trước). */
  if v is not null and public._mtt_tuan(coalesce(p_tuan, public._mtt_hom_nay())) = v_w then
    v := v || jsonb_build_object('tk_truoc', public._mtt_tk_tom(v_hs, p_mon, v_w - 7));
  end if;
  return v;
end $function$
;
