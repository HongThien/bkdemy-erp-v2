-- 30/11/2026 · Thùy chốt "Hình khác Đại" (spec-mastery.md §6): Hình–Học đo theo BÀI (đã đúng) · Hình–Luyện đo CHÍNH theo MÔ HÌNH (gốc cây), PHỤ theo nốt
-- · mô hình "tính như nhóm" · phải lên Dashboard học tập.
-- VÌ SAO: Hình–Luyện chỉ đo ở nốt (_mastery_cells_hinh_tai, theo gami_session_problems.hinh_baitoan_id), không có cấp mô hình, không lên Dashboard;
--   ô chấm theo Ý bài kho (hinh_y_id, không nốt, không ma_dang — 1.164 lượt chấm trong 30 ngày, đo 30/11) không vào mastery ở cấp nào.
-- LÀM GÌ: (1) hàm MỚI _mastery_luot_do_hinh_luyen = nguồn lượt đo Hình–Luyện quy về MÔ HÌNH GỐC (ô có nốt: nốt → nút → gốc · ô theo ý: ý → nốt nếu đã gán,
--   không thì bài kho → mô hình → gốc); (2) _mastery_lan_d nối thêm nguồn này: nhóm = chuyên đề = mã mô hình gốc (MH.nnn), chủ đề = chủ đề của gốc, thang 3,
--   cấp dạng để trống (nốt vẫn đo ở _mastery_cells_hinh_tai — không đổi); (3) _mastery_lan_cap_t: cấp dạng bỏ dòng không có dạng;
--   (4) fn_dbht_bang: cột mô hình có tên "Mô hình · …", chủ đề cha, xếp trong khu Hình; (5) fn_dbht_o_lich_su: câu Hình–Luyện ghi tên mô hình.
-- KHÔNG ĐỔI: công thức (≤3 lần · 30 ngày · 80/50) · mọi ô Đại / Hình–Học / KHTN cấp dạng · nhóm · chuyên đề (so từng dòng trước khi áp) · chữ ký · quyền hàm cũ.
--   ĐỔI CÓ CHỦ Ý: ô cấp CHỦ ĐỀ của chủ đề Hình nay gộp cả lần Hình–Luyện (một chủ đề Hình chứa cả Học lẫn Luyện).
-- Hàm bổ trợ / Mục tiêu tuần lọc nhóm theo dai_bdm_nhom / hinh_hoc_bai ⇒ tự bỏ qua nút mô hình (chưa đổi ở mig này). MẤT GÌ: không xoá gì.
-- Sinh bằng gen-mig.mjs từ thân hàm ĐANG CHẠY; chốt chặn dưới dừng nếu phiên khác đã đổi hàm sau lúc sinh.
-- Áp xong: bản lưu sẵn tự chụp lại khi em bẩn + lưới đêm 02:00 (đổi hàm không tự đánh bẩn).
do $chk$ begin
  if md5(pg_get_functiondef('public._mastery_lan_d'::regproc)) <> 'd1eaf97d7db3b979ce357d3118f290ef'
     or md5(pg_get_functiondef('public._mastery_lan_cap_t'::regproc)) <> '4ebb748cf28abf59a98d9f009b9eb46e'
     or md5(pg_get_functiondef('public.fn_dbht_bang'::regproc)) <> 'f3709713afb281fa6301aa49c887195e'
     or md5(pg_get_functiondef('public.fn_dbht_o_lich_su'::regproc)) <> 'da362a0b49780754586faaf19ee110e4' then
    raise exception 'Hàm mastery / dashboard đã bị đổi sau lúc sinh migration — sinh lại từ bản đang chạy';
  end if;
end $chk$;

create or replace function public._mastery_luot_do_hinh_luyen(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)
 returns table(hoc_sinh_id uuid, luot text, value numeric, t timestamp with time zone, src text, not_ma text, mo_hinh text, chu_de_id text)
 language sql
 stable
 set search_path to 'public'
as $function$
  /* 30/11 Thùy: lượt đo Hình–Luyện quy về MÔ HÌNH GỐC của cây (cấp chính). Cùng luật nguồn với _mastery_cells_hinh_tai:
     một lần = một bài làm (phase + buổi / một bài app) · chỉ TEST tính · câu app đã có bản sao ở bảng chấm buổi thì lấy bản chấm buổi.
     not_ma = mã nốt nếu ô chấm / ý đã gắn nốt (NULL = ý chưa gán nốt — không đoán). */
  with m as (
    select g.hoc_sinh_id,
           sp.phase || ':' || coalesce(sp.buoi_hoc_id::text, 'd' || (g.graded_at at time zone 'Asia/Ho_Chi_Minh')::date::text) as luot,
           case g.result when 'correct' then 1.0 when 'partial' then 0.5 else 0 end as value,
           coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) as t,
           sp.phase as src,
           coalesce(sp.hinh_baitoan_id, y.baitoan_id) as bt_id,
           hbk.mo_hinh_id as mh_bai_kho
      from gami_grades g
      join gami_session_problems sp on sp.id = g.problem_id
      left join buoi_hoc bh on bh.id = sp.buoi_hoc_id
      left join hinh_y y on y.id = sp.hinh_y_id
      left join hinh_bai hbk on hbk.id = y.bai_id
     where g.hoc_sinh_id = any(p_hs) and (sp.hinh_baitoan_id is not null or sp.hinh_y_id is not null)
       and (sp.phase in ('et', 'mt') or (p_include_btvn and sp.phase = 'btvn'))
       and (p_since is null or coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) >= p_since)
       and (p_den is null or coalesce((bh.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', g.graded_at) < p_den)
    union all
    select bl.hoc_sinh_id, 'bl:' || bl.id,
           case blc.verdict when 'correct' then 1.0 when 'partial' then 0.5 else 0 end,
           coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at),
           case when bt.loai in ('et', 'de_thi', 'bo_tro_test', 'bu_test', 'htd_test') then 'et' else 'btvn' end,
           hb.id, null::uuid
      from bai_lam_cau blc
      join bai_lam bl on bl.id = blc.bai_lam_id
      join bai_test bt on bt.id = bl.bai_test_id
      join bai_test_cau btc on btc.id = blc.bai_test_cau_id
      join hinh_baitoan hb on hb.ma = btc.ma_dang
      left join buoi_hoc bh2 on bh2.id = bt.buoi_hoc_id
     where bl.hoc_sinh_id = any(p_hs) and blc.verdict is not null
       and not exists (select 1 from gami_grades gx where gx.bai_lam_cau_id = blc.id)
       and (bt.loai not in ('et', 'de_thi') or bl.trang_thai = 'da_nop')
       and (bt.loai in ('et', 'de_thi', 'bo_tro_test', 'bu_test', 'htd_test') or (p_include_btvn and bt.loai in ('btvn', 'giao_trinh')))
       and (p_since is null or coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at) >= p_since)
       and (p_den is null or coalesce((bh2.ngay::timestamp) at time zone 'Asia/Ho_Chi_Minh', blc.cham_at) < p_den)
  ),
  mm as (
    select m.hoc_sinh_id, m.luot, m.value, m.t, m.src, hb.ma as not_ma, coalesce(hb.mo_hinh_id, m.mh_bai_kho) as mh_id
      from m left join hinh_baitoan hb on hb.id = m.bt_id
  ),
  goc as materialized (   -- gốc cây tính MỘT lần cho mỗi nút
    select k.mh_id, g.ma, g.chu_de_id
      from (select distinct mm.mh_id from mm where mm.mh_id is not null) k
      join hinh_mo_hinh g on g.id = public.fn_hl_goc_mo_hinh(k.mh_id)
  )
  select mm.hoc_sinh_id, mm.luot, mm.value, mm.t, mm.src, mm.not_ma, goc.ma, goc.chu_de_id
    from mm join goc on goc.mh_id = mm.mh_id
$function$;

-- Quyền: đúng bộ vai đang gọi được _mastery_lan_d (không thêm người chưa đăng nhập). Hàm chỉ đọc, invoker ⇒ RLS của người gọi vẫn áp.
revoke execute on function public._mastery_luot_do_hinh_luyen(uuid[], boolean, timestamptz, timestamptz) from public;
grant execute on function public._mastery_luot_do_hinh_luyen(uuid[], boolean, timestamptz, timestamptz) to authenticated, service_role, claude_ro;
-- hai hàm tìm gốc cây trước chỉ authenticated gọi được; nay lõi mastery gọi ⇒ cấp cho service_role + claude_ro (chỉ đọc, không cấp anon)
grant execute on function public.fn_hl_goc_mo_hinh(uuid) to service_role, claude_ro;
grant execute on function public._hl_cha_mo_hinh(uuid) to service_role, claude_ro;

CREATE OR REPLACE FUNCTION public._mastery_lan_d(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)
 RETURNS TABLE(hoc_sinh_id uuid, luot text, value numeric, t timestamp with time zone, src text, dang text, nhom text, chuyen_de text, chu_de text, hh boolean)
 LANGUAGE sql
 STABLE
AS $function$
  select l.hoc_sinh_id, l.luot, l.value, l.t, l.src, l.ma_dang,
         coalesce(hh.ma_bai, db.nhom_id),
         coalesce(hh.ma_bai, nb.chuyen_de_id),        -- Hình–Học: bài học = chuyên đề = nhóm (Thùy 28/10)
         coalesce(hh.chu_de_id, nb.chu_de_id),
         (hh.ma_bai is not null)
    from public._mastery_luot_do_quy(p_bdm, false, p_hs, p_include_btvn, p_since, p_den) l
    left join hinh_hoc_bai hh on hh.ma_bai = l.ma_dang
    left join dai_bdm_dang_bai db on db.id = l.ma_dang
    left join dai_bdm_nhom nb on nb.id = db.nhom_id
   where l.src <> 'tu_luyen'          -- Thùy 17/11: MỘT mastery, KHÔNG tính tự luyện cho mọi khối (bỏ ngoại lệ cấp 1)
  union all
  /* 30/11 Thùy "Hình khác Đại": Hình–Luyện đo CHÍNH theo MÔ HÌNH (gốc cây) — nhóm = chuyên đề = mã mô hình gốc, chủ đề = chủ đề của gốc, thang 3 như Hình–Học.
     Cấp dạng để trống: nốt là cấp PHỤ, đo ở _mastery_cells_hinh_tai (spec-mastery.md §6). */
  select h.hoc_sinh_id, h.luot, h.value, h.t, h.src, null::text, h.mo_hinh, h.mo_hinh, h.chu_de_id, true
    from public._mastery_luot_do_hinh_luyen(p_hs, p_include_btvn, p_since, p_den) h
$function$;

CREATE OR REPLACE FUNCTION public._mastery_lan_cap_t(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_caps text[], p_window integer, p_tin_cao integer, p_tin_tb integer)
 RETURNS TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text, t_cuoi timestamp with time zone)
 LANGUAGE sql
 STABLE ROWS 20000
AS $function$
  with d as materialized (
    -- Thùy 10/11: mastery tối đa 30 ngày tính tới mốc (p_den hoặc bây giờ)
    select * from public._mastery_lan_d(p_bdm, p_hs, p_include_btvn,
                                        greatest(p_since, coalesce(p_den, now()) - interval '30 days'), p_den)
  ),
  lan as (
    select hoc_sinh_id, 'dang'::text as cap, dang as nut, luot, bool_or(hh) as hh, avg(value) as p, max(t) as t
    from d where 'dang' = any(p_caps) and dang is not null /* 30/11: dòng Hình–Luyện không có cấp dạng */ group by hoc_sinh_id, dang, luot
    union all
    select hoc_sinh_id, 'nhom', nhom, luot, bool_or(hh), avg(value), max(t)
    from d where 'nhom' = any(p_caps) and nhom is not null group by hoc_sinh_id, nhom, luot
    union all
    select hoc_sinh_id, 'chuyen_de', chuyen_de, luot, bool_or(hh), avg(value), max(t)
    from d where 'chuyen_de' = any(p_caps) and chuyen_de is not null group by hoc_sinh_id, chuyen_de, luot
    union all
    select hoc_sinh_id, 'chu_de', chu_de, luot, bool_or(hh), avg(value), max(t)
    from d where 'chu_de' = any(p_caps) and chu_de is not null group by hoc_sinh_id, chu_de, luot
  ),
  rk as (
    select lan.*,
           row_number() over (partition by hoc_sinh_id, cap, nut order by t desc, luot desc) as rn,
           -- Hình–Học (CEO 14/10): thang 3 thay 5, độ tin 3/2
           case when hh then least(p_window, 3)  else p_window  end as cs,
           case when hh then least(p_tin_cao, 3) else p_tin_cao end as tc,
           case when hh then least(p_tin_tb, 2)  else p_tin_tb  end as tt
    from lan
  )
  select hoc_sinh_id, cap, nut,
         avg(p) filter (where rn <= cs) as score,     -- mọi lần ngang nhau
         count(*) as n,                               -- n = SỐ LẦN (trong 30 ngày)
         case when avg(p) filter (where rn <= cs) >= 0.8 then 'dat'
              when avg(p) filter (where rn <= cs) >= 0.5 then 'can_luyen'
              else 'yeu' end,
         case when count(*) >= max(tc) then 'cao' when count(*) >= max(tt) then 'tb' else 'thap' end,
         max(t)                                       -- [14/11] lần đo gần nhất của nút trong cửa sổ
  from rk
  group by hoc_sinh_id, cap, nut
$function$;

CREATE OR REPLACE FUNCTION public.fn_dbht_bang(p_mon text, p_khoi text, p_so_tuan integer DEFAULT 4, p_cap text DEFAULT 'chuyen_de'::text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with hs as (
    select distinct on (hl.hoc_sinh_id) hl.hoc_sinh_id, l.id as lop_id, l.ten_lop
      from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
     where hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc' and l.mon = p_mon and l.khoi = p_khoi
       and public._mon_duoc_xem(p_mon)   -- 16/11: quyền môn (fn_mon_cua_toi)
     order by hl.hoc_sinh_id, l.ten_lop
  ),
  ca as (select case p_cap when 'nhom' then 'nhom' when 'chu_de' then 'chu_de' else 'chuyen_de' end as c),
  -- ⭐ 10/11 (Thùy): đọc BẢNG CHỤP mastery theo lần (em bẩn mới tính trực tiếp) — một lượt cho cấp đang xem + cấp nhóm (cột Nhóm yếu)
  m as materialized (
    select x.* from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), (select array_agg(hoc_sinh_id) from hs), true,
                                                  null, null, array[(select c from ca), 'nhom'], 5, 5, 3) x
     where public._kho_ban_do_tbl(p_mon) = 'dai_ban_do' and x.score is not null
    union all   -- 13/11: môn một vùng (KHTN · Vật lý · Hóa học) — cache theo môn
    select x.* from public._mastery_mon_doc(p_mon, (select array_agg(hoc_sinh_id) from hs), true, array[(select c from ca), 'nhom']) x
     where x.score is not null
  ),
  o as (select m.hoc_sinh_id, m.nut as cot, round(100 * m.score)::int as p, m.n, m.muc, m.tin from m where m.cap = (select c from ca)),
  ny as (select m.hoc_sinh_id, count(*) filter (where m.muc = 'yeu')::int as nhom_yeu from m where m.cap = 'nhom' group by m.hoc_sinh_id),
  cot as (select distinct o.cot from o),
  cot_ten as (
    select cot.cot as ma,
           coalesce(case when hb.ma_bai is not null then 'Hình · ' || hb.ten_bai
                         when mhl.id is not null then 'Mô hình · ' || mhl.ten   /* 30/11: Hình–Luyện, cột = mô hình gốc */
                         when p_cap = 'nhom' then nb.ten when p_cap = 'chu_de' then cd.ten else ch.ten end,
                    case when p_cap = 'nhom' then vn.ten when p_cap = 'chu_de' then vcd.ten else vch.ten end, cot.cot) as ten,
           coalesce(case when p_cap = 'nhom' then coalesce(ch.ten, cd.ten) when (hb.ma_bai is not null or mhl.id is not null) and p_cap <> 'chu_de' then cd.ten end,
                    case when p_cap = 'nhom' then coalesce(vch.ten, vcd.ten) end) as cha,
           (hb.ma_bai is not null or mhl.id is not null or cd.nhanh in ('hinh', 'hinh_hoc', 'hinh_luyen'))::int as t0,
           coalesce(cd.thu_tu, vcd.thu_tu, 0) as t1, coalesce(bo.thu_tu, vo.thu_tu, 0) as t2, coalesce(nb.thu_tu, hb.thu_tu, 1000 + mhl.thu_tu, vn.thu_tu, 0) as t3
      from cot
      left join hinh_hoc_bai hb on hb.ma_bai = cot.cot
      left join hinh_mo_hinh mhl on p_cap <> 'chu_de' and mhl.ma = cot.cot   /* 30/11: mô hình Hình–Luyện */
      left join dai_bdm_nhom nb on p_cap = 'nhom' and nb.id = cot.cot
      left join dai_bdm_chuyen_de ch on ch.id = case when p_cap = 'nhom' then nb.chuyen_de_id when p_cap = 'chuyen_de' then cot.cot end
      left join lateral (select o2.chu_de_id, o2.thu_tu from dai_bdm_o o2 join dai_bdm_chu_de c2 on c2.id = o2.chu_de_id
                          where ch.id is not null and o2.chuyen_de_id = ch.id and (nb.id is null or o2.chu_de_id = nb.chu_de_id)
                          order by c2.thu_tu limit 1) bo on true
      left join dai_bdm_chu_de cd on cd.id = coalesce(case when p_cap = 'chu_de' then cot.cot end, hb.chu_de_id, mhl.chu_de_id, nb.chu_de_id, bo.chu_de_id)
      -- 13/11: môn một vùng — tên/thứ tự từ cây bản đồ mới của ĐÚNG môn (view có cột mon)
      left join tl_bdm_nhom_v vn on public._kho_ban_do_tbl(p_mon) <> 'dai_ban_do' and p_cap = 'nhom' and vn.mon = p_mon and vn.id = cot.cot
      left join tl_bdm_chuyen_de_v vch on public._kho_ban_do_tbl(p_mon) <> 'dai_ban_do' and vch.mon = p_mon
                                       and vch.id = case when p_cap = 'nhom' then vn.chuyen_de_id when p_cap = 'chuyen_de' then cot.cot end
      left join lateral (select o3.chu_de_id, o3.thu_tu from tl_bdm_o_v o3 join tl_bdm_chu_de_v c3 on c3.id = o3.chu_de_id and c3.mon = p_mon
                          where o3.mon = p_mon and vch.id is not null and o3.chuyen_de_id = vch.id and (vn.id is null or o3.chu_de_id = vn.chu_de_id)
                          order by c3.thu_tu limit 1) vo on true
      left join tl_bdm_chu_de_v vcd on public._kho_ban_do_tbl(p_mon) <> 'dai_ban_do' and vcd.mon = p_mon
                                    and vcd.id = coalesce(case when p_cap = 'chu_de' then cot.cot end, vn.chu_de_id, vo.chu_de_id)
  ),
  bd as (   -- báo động (chuông GV/TA) 30 ngày, đúng môn, chưa có quyết định bổ trợ nào sau chuông
    select cb.hoc_sinh_id, count(*)::int as so, max(cb.created_at) as moi_nhat,
           (array_agg(coalesce(nullif(btrim(cb.ghi_chu), ''), cb.nguon) order by cb.created_at desc))[1] as ghi_chu
      from canh_bao_yeu cb left join buoi_hoc b on b.id = cb.buoi_hoc_id left join lop bl on bl.id = b.lop_id
     where cb.hoc_sinh_id in (select hoc_sinh_id from hs) and cb.created_at >= now() - interval '30 days' and (bl.mon is null or bl.mon = p_mon)
       and not exists (select 1 from bo_tro_de_xuat dx where dx.hoc_sinh_id = cb.hoc_sinh_id and dx.mon = p_mon and dx.trang_thai <> 'huy' and dx.tao_at >= cb.created_at)
     group by cb.hoc_sinh_id
  ),
  bt as (   -- 18/11: mức L1–L4 + trạng thái hiện tại (đề xuất sống > case mở > case xong tuần này)
    select hs.hoc_sinh_id,
           coalesce(
          (select jsonb_build_object('id', dx.id, 'tt', dx.trang_thai, 'muc', dx.muc) from bo_tro_de_xuat dx
            where dx.hoc_sinh_id = hs.hoc_sinh_id and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
          (select jsonb_build_object('id', y.id, 'tt', 'dang_bo_tro',
                    'muc', coalesce((select dx.muc from bo_tro_de_xuat dx where dx.case_id = y.id order by dx.duyet_at desc nulls last limit 1), y.muc::int),
                    -- đã có ca xếp cho em chưa (ca chưa huỷ, từ hôm nay trở đi) — để phân biệt "chờ xếp ca" với "đã có lịch"
                    'ca_ngay', (select min(b.ngay) from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
                                 where hh.bo_tro_yeu_id = y.id and b.trang_thai <> 'huy' and b.ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date))
             from bo_tro_yeu y
            where y.hoc_sinh_id = hs.hoc_sinh_id and y.mon = p_mon and y.trang_thai in ('dang_xu', 'nhe_mo')
            order by (y.trang_thai = 'dang_xu') desc, y.created_at desc limit 1),
          (select jsonb_build_object('id', y.id, 'tt', 'xong',
                    'muc', coalesce((select dx.muc from bo_tro_de_xuat dx where dx.case_id = y.id order by dx.duyet_at desc nulls last limit 1), y.muc::int),
                    'at', y.hoan_thanh_at)
             from bo_tro_yeu y
            where y.hoc_sinh_id = hs.hoc_sinh_id and y.mon = p_mon and y.trang_thai in ('hoan_thanh', 'nhe_xong') and y.ket_qua not in ('bo', 'het_han')
              and y.hoan_thanh_at >= (date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')   -- mức thuộc lượt chốt tuần: hết tuần về L0
            order by y.hoan_thanh_at desc limit 1),
          -- 23/11: em ĐÃ ĐƯỢC DUYỆT mức nhưng chưa có case (L1 sau giờ không mở case khối — em nằm ở hàng chờ sau giờ) ⇒ vẫn hiện mức.
          -- Mức hiện tại = hs_level (kien_thuc); dòng này tự mất khi hết lượt chốt tuần (_bt_muc_het_tuan xoá dòng hs_level).
          (select jsonb_build_object('tt', 'dang_bo_tro', 'muc', hl.level, 'ca_ngay', null,
                    'id', (select dx.id from bo_tro_de_xuat dx where dx.hoc_sinh_id = hs.hoc_sinh_id and dx.mon = p_mon and dx.trang_thai = 'da_duyet' order by dx.duyet_at desc nulls last limit 1))
             from hs_level hl
            where hl.hoc_sinh_id = hs.hoc_sinh_id and hl.mon = p_mon and hl.loai = 'kien_thuc' and hl.level > 0)) as j
      from hs
  )
  select jsonb_build_object(
    'tu', null, 'ngoai_quyen', not public._mon_duoc_xem(p_mon),
    'tinh_at', (select max(t.tinh_at) from mastery_luu_san_tinh t where t.hoc_sinh_id in (select hoc_sinh_id from hs)),
    'co_do', (public._kho_ban_do_tbl(p_mon) = 'dai_ban_do' or p_mon = any(public._mastery_mon_ds())),   -- 13/11: môn đã đo theo bản đồ mới chưa
    'cot', coalesce((select jsonb_agg(jsonb_build_object('ma', ma, 'ten', ten, 'cha', cha) order by t0, t1, t2, t3, ten) from cot_ten), '[]'::jsonb),
    'hs', coalesce((select jsonb_agg(jsonb_build_object(
              'id', hs.hoc_sinh_id, 'ten', x.ho_ten, 'lop_id', hs.lop_id, 'lop', hs.ten_lop,
              'nhom_yeu', ny.nhom_yeu, 'dang_yeu', dy.so_dang_yeu,
              'bao_dong', case when bd.so > 0 then jsonb_build_object('so', bd.so, 'at', bd.moi_nhat, 'ghi_chu', bd.ghi_chu) end,
              'bt', bt.j,
              'o', coalesce((select jsonb_object_agg(o.cot, jsonb_build_object('p', o.p, 'n', o.n, 'muc', o.muc, 'tin', o.tin, 'd', null, 'dk', false))
                               from o where o.hoc_sinh_id = hs.hoc_sinh_id), '{}'::jsonb))
            order by hs.ten_lop, x.ho_ten)
            from hs join hoc_sinh x on x.id = hs.hoc_sinh_id
            left join ny on ny.hoc_sinh_id = hs.hoc_sinh_id
            left join dang_yeu_hien_tai dy on dy.hoc_sinh_id = hs.hoc_sinh_id and dy.mon = p_mon
            left join bd on bd.hoc_sinh_id = hs.hoc_sinh_id
            left join bt on bt.hoc_sinh_id = hs.hoc_sinh_id), '[]'::jsonb)
  )
$function$;

CREATE OR REPLACE FUNCTION public.fn_dbht_o_lich_su(p_hs uuid, p_mon text, p_cap text, p_ma text, p_so_ngay integer DEFAULT 30)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with d as (
    select x.* from public._mastery_lan_d(public._mastery_bdm_bat(), array[p_hs], true, null, null) x
     where case p_cap when 'nhom' then x.nhom when 'chu_de' then x.chu_de else x.chuyen_de end = p_ma
       and public._kho_ban_do_tbl(p_mon) = 'dai_ban_do' and public._mon_duoc_xem(p_mon)
    union all   -- 13/11: môn một vùng
    select x.hoc_sinh_id, x.luot, x.value, x.t, x.src, x.dang, x.nhom, x.chuyen_de, x.chu_de, false
      from public._mastery_mon_d(array[p_hs], true, null, null) x
     where p_mon = any(public._mastery_mon_ds()) and public._mon_duoc_xem(p_mon)   -- [15/11] điều kiện KHÔNG phụ thuộc dòng ⇒ Postgres bỏ hẳn nhánh này khi ô là Toán (trước: tính trọn rồi mới lọc)
       and x.mon = p_mon and case p_cap when 'nhom' then x.nhom when 'chu_de' then x.chu_de else x.chuyen_de end = p_ma
  ),
  moc as (select now() - make_interval(days => greatest(1, coalesce(p_so_ngay, 30))) as tu),
  lu as (select luot, min(t) as t, min(src) as src, sum(value) as dung, count(*) as tong, avg(value) as p_lan from d group by luot),
  k as (select lu.*, row_number() over (order by t, luot) as k, case when (select bool_or(hh) from d) then 3 else 5 end as cs from lu),
  lq as (   -- "hiện tại" tại lần k = TB ≤cs lần gần nhất trong 30 ngày tính tới lần k (cùng luật _mastery_lan_cap)
    select k.*, w.tl, w.so_lan5
      from k cross join lateral (
        select avg(x.p_lan) as tl, count(*)::int as so_lan5
          from (select x.p_lan from k x where x.k <= k.k and x.t > k.t - interval '30 days' order by x.k desc limit k.cs) x
      ) w
  ),
  ld as (
    select lq.*, round(100 * tl)::int as p, round(100 * p_lan)::int as p_luot,
           round(100 * (p_lan - lag(tl) over (order by k)))::int as delta, round(100 * lag(tl) over (order by k))::int as p_truoc
      from lq
  )
  select jsonb_build_object(
    'tu', ((select tu from moc) at time zone 'Asia/Ho_Chi_Minh')::date, 'dau_ky', null, 'so_ngay', greatest(1, coalesce(p_so_ngay, 30)),
    'co_cu', exists (select 1 from ld where ld.t < (select tu from moc)),
    'luot', coalesce((select jsonb_agg(jsonb_build_object(
              'ngay', (ld.t at time zone 'Asia/Ho_Chi_Minh')::date, 'kenh', ld.src, 'dung', round(ld.dung, 2), 'tong', ld.tong, 'so_lan5', ld.so_lan5,
              'p', ld.p, 'p_luot', ld.p_luot, 'p_truoc', ld.p_truoc, 'delta', ld.delta,
              'cau', (select jsonb_agg(jsonb_build_object('ma_cau', null, 'dang', coalesce(public._kho_ten_dang(p_mon, w.dang), case when public._kho_ban_do_tbl(p_mon) <> 'dai_ban_do' then (select v.ten from tl_bdm_dang_bai_v v where v.id = w.dang and v.mon = p_mon) end, w.dang, (select 'Mô hình · ' || mh.ten from hinh_mo_hinh mh where w.dang is null and mh.ma = w.nhom) /* 30/11: câu Hình–Luyện */), 'g', round(w.value, 2)))
                        from d w where w.luot = ld.luot))
            order by ld.k) from ld where ld.t >= (select tu from moc)), '[]'::jsonb)
  )
$function$;
