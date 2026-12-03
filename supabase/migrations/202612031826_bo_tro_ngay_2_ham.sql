-- ============================================================================
-- 202612031826 — bo_tro_ngay_2_ham
-- ----------------------------------------------------------------------------
-- VÌ SAO: Bổ trợ theo NGÀY (spec-bo-tro.md §0b, Thùy chốt 03/12). File 2/3 — HÀM. Không đụng dữ liệu.
--   A. Hàm MỚI: chốt hiệu lực ngay (fn_bt_chot) · kết luận review (fn_bt_ket_luan) · huỷ (fn_bt_huy) · ghi chú hồ sơ ·
--      hàng review theo khối (fn_bt_review_hang) · Danh sách bổ trợ tab Tổng (fn_bt_ds) · Dashboard (fn_bt_dashboard) ·
--      phần "theo ngày" của Hồ sơ học tập (_ho_so_ngay) · view trạng thái hoạt động (bt_hoat_dong_v — SUY, không lưu) ·
--      trigger case đóng ⇒ hoạt động đóng + mức về L0 (_trg_bt_hd_sau_case).
--   B. Hàm ĐANG CHẠY vá lại (sinh từ pg_get_functiondef ngày 03/12 + thay chuỗi, không chép tay): bỏ điều kiện TUẦN ở hàng chờ
--      Sau giờ, case ghi de_xuat_id, lượt chốt mới thay hoạt động đang mở, Hồ sơ học tập trả thêm khoá 'ngay'.
--   Phiếu 10 câu (spec-kien-truc §9): mọi hàm màn gọi tốn theo MỘT em (Hồ sơ) hoặc MỘT khối / MỘT môn (hàng review, danh sách);
--   Hồ sơ vẫn MỘT lượt gọi (K11); không quét lịch sử đo (đọc mastery_luu_san); không job mới; secdef đều có cổng la_thanh_vien +
--   quyền môn / quyền chốt; hàm nội bộ thu EXECUTE. Trigger mới chỉ chạy khi bo_tro_yeu ĐỔI trang_thai (đóng / mở lại case).
-- MẤT GÌ: không xoá dữ liệu / đối tượng nào. Hành vi đổi: xem từng khối B. Đường cũ Nháp → Gửi → Duyệt (fn_btk_luu / gui / duyet) vẫn chạy.
-- ============================================================================

-- ════════════════════════════════════════════════════════════════════════════
-- A. HÀM MỚI
-- ════════════════════════════════════════════════════════════════════════════

-- Ai được CHỐT / KẾT LUẬN: trưởng khối đúng môn × khối, trưởng bộ môn, QLCL toàn hệ (Phó khối: chỉ xem + ghi chú — §0b.9, tạm).
create or replace function public._bt_duoc_chot(p_mon text, p_khoi text)
returns boolean language sql stable security definer set search_path to 'public'
as $function$ select coalesce(public.la_thanh_vien() and public._btnhe_duoc_tao(p_mon, p_khoi), false) $function$;

-- Mốc bật bổ trợ theo ngày: sự kiện trước mốc này không tính là "hoạt động mới chưa kết luận".
create or replace function public._bt_moc_bat()
returns timestamptz language sql immutable
as $function$ select timestamptz '2026-12-03 00:00:00+07' $function$;

-- Ảnh chụp nhóm lúc chốt (DB tự đọc lại số — không tin số client gửi). Tách từ fn_btk_luu để fn_bt_chot dùng chung MỘT công thức.
create or replace function public._btk_nhom_chup(p_hs uuid, p_mon text, p_nhom text[])
returns jsonb language sql stable security definer set search_path to 'public'
as $function$
  select jsonb_agg(jsonb_build_object('ma', x.ma,
           'ten', coalesce(m.ten, nb.ten, hh.ten_bai, 'Mô hình · ' || mhl.ten, x.ma), 'cha', coalesce(m.cha, ch.ten),
           'p', case when m.score is not null then round(100 * m.score)::int end, 'n', m.n, 'muc', m.muc) order by m.score nulls last)
    from (select distinct unnest(p_nhom) as ma) x
    left join public._btk_nhom_hs(array[p_hs], p_mon) m on m.ma = x.ma
    left join dai_bdm_nhom nb on nb.id = x.ma left join dai_bdm_chuyen_de ch on ch.id = nb.chuyen_de_id
    left join hinh_hoc_bai hh on hh.ma_bai = x.ma
    left join hinh_mo_hinh mhl on mhl.ma = x.ma and mhl.la_mo_hinh is distinct from false
   where nb.id is not null or hh.ma_bai is not null or mhl.id is not null
$function$;

-- "Nhóm quyết, dạng thực thi": đổ dạng của các nhóm đã chọn vào case ca khối. Tách từ _btk_duyet_chay (bước 4) để lúc SỬA nhóm dùng lại.
create or replace function public._btk_do_dang(p_case uuid, p_hs uuid, p_mon text, p_nhom text[])
returns integer language plpgsql security definer set search_path to 'public'
as $function$
declare v_n integer := 0;
begin
  with dg as (
    select m.nut as ma_dang, m.score, m.n, m.muc, coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
      left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false
     where (m.cap = 'dang' or mhl.id is not null)
  ),
  ung as (select dg.*, row_number() over (partition by dg.nhom order by dg.score, dg.n desc, dg.ma_dang) as rn from dg where dg.nhom = any(p_nhom)),
  chon as (
    select u.* from ung u
     where (u.muc <> 'dat' or u.rn = 1)
       and public._kho_ten_dang(p_mon, u.ma_dang) is not null and not public._kho_dang_da_xoa_mem(u.ma_dang)
  ),
  ins as (
    insert into bo_tro_yeu_dang (bo_tro_yeu_id, ma_dang, nguon, diem_luc_mo, so_lan_do_luc_mo)
    select p_case, c.ma_dang, 'duyet', c.score, least(c.n, 32767)::smallint from chon c
    on conflict (bo_tro_yeu_id, ma_dang) do nothing
    returning 1
  )
  select count(*) into v_n from ins;
  return v_n;
end $function$;

-- Em đã CÓ MẶT ở ca của hoạt động (có điểm danh có mặt, hoặc đã có bài làm) ⇒ không sửa / không huỷ được nữa.
create or replace function public._bt_em_da_co_mat(p_dx uuid)
returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select exists (
    select 1 from bo_tro_yeu y join buoi_hoc_hs hh on hh.bo_tro_yeu_id = y.id join buoi_hoc b on b.id = hh.buoi_hoc_id
     where y.de_xuat_id = p_dx and b.loai in ('bo_tro_yeu', 'bo_tro_nhe') and b.trang_thai = 'mo' and b.danh_gia_xong_at is null
       and (hh.diem_danh = 'co_mat'
            or exists (select 1 from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = hh.hoc_sinh_id where bt.buoi_hoc_id = b.id)))
$function$;

-- Mức (hs_level) về L0 khi em × môn không còn hoạt động mở — L0 = không có dòng (§1.5); ghi vết trước khi bỏ dòng.
create or replace function public._bt_muc_ve_0(p_hs uuid, p_mon text, p_dx uuid, p_ly_do text)
returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if exists (select 1 from bo_tro_de_xuat d where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.trang_thai = 'da_duyet' and d.dong_at is null) then return; end if;
  if exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu') then return; end if;
  with ghi as (
    insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
    select l.hoc_sinh_id, l.mon, 'kien_thuc', l.level, null, jsonb_build_object('nguon', 'dong_hoat_dong', 'de_xuat_id', p_dx), 0, p_ly_do, public.jwt_uid()
      from hs_level l where l.hoc_sinh_id = p_hs and l.mon = p_mon and l.loai = 'kien_thuc'
    returning hoc_sinh_id, mon
  )
  delete from hs_level l using ghi g where l.hoc_sinh_id = g.hoc_sinh_id and l.mon = g.mon and l.loai = 'kien_thuc';
end $function$;

-- Case đóng / mở lại ⇒ hoạt động đóng / mở lại theo (trạng thái suy từ bảng khác = trigger, §2.0).
--   ca khối (hoan_thanh): day_xong ⇒ xong · còn lại ⇒ huy (lý do = ghi_chu_dong).
--   sau giờ (nhe_xong):   day_xong ⇒ xong · 'bo' (em vắng / ca huỷ) ⇒ hoạt động Ở LẠI, chờ khởi tạo lại.
create or replace function public._trg_bt_hd_sau_case()
returns trigger language plpgsql security definer set search_path to 'public'
as $function$
declare v_dx uuid; v_kieu text; v_muc smallint;
begin
  if new.trang_thai is not distinct from old.trang_thai then return new; end if;
  if new.trang_thai = 'nhe_xong' then
    if new.ket_qua = 'day_xong' and new.de_xuat_id is not null then
      update bo_tro_de_xuat set dong_at = coalesce(new.hoan_thanh_at, now()), dong_kieu = 'xong', dong_boi = new.dong_boi, updated_at = now()
       where id = new.de_xuat_id and trang_thai = 'da_duyet' and dong_at is null returning id into v_dx;
    end if;
  elsif new.trang_thai = 'hoan_thanh' then
    v_kieu := case when new.ket_qua = 'day_xong' then 'xong' else 'huy' end;
    update bo_tro_de_xuat set dong_at = coalesce(new.hoan_thanh_at, now()), dong_kieu = v_kieu, dong_boi = new.dong_boi,
           dong_ly_do = case when v_kieu = 'huy' then new.ghi_chu_dong end, updated_at = now()
     where case_id = new.id and trang_thai = 'da_duyet' and dong_at is null returning id into v_dx;
  elsif new.trang_thai = 'dang_xu' and old.trang_thai = 'hoan_thanh' then
    -- mở lại case ca khối ⇒ mở lại đúng hoạt động của nó (nếu em chưa có hoạt động mở khác) + trả mức
    update bo_tro_de_xuat d set dong_at = null, dong_kieu = null, dong_boi = null, dong_ly_do = null, updated_at = now()
     where d.case_id = new.id and d.trang_thai = 'da_duyet' and d.dong_kieu in ('xong', 'huy')
       and not exists (select 1 from bo_tro_de_xuat o where o.hoc_sinh_id = d.hoc_sinh_id and o.mon = d.mon and o.trang_thai = 'da_duyet' and o.dong_at is null)
    returning d.muc into v_muc;
    if v_muc is not null then
      insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (new.hoc_sinh_id, new.mon, 'kien_thuc', v_muc, now())
      on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();
    end if;
    return new;
  end if;
  if v_dx is not null then
    perform public._bt_muc_ve_0(new.hoc_sinh_id, new.mon, v_dx, case when new.ket_qua = 'day_xong' then 'Xong ca bổ trợ — hoạt động đóng' else coalesce(new.ghi_chu_dong, 'Hoạt động bổ trợ đóng') end);
  end if;
  return new;
end $function$;
create or replace trigger trg_bt_hd_sau_case after update of trang_thai on public.bo_tro_yeu
  for each row execute function public._trg_bt_hd_sau_case();

-- Đóng một hoạt động đang mở bằng HUỶ: huỷ buổi đã xếp mà em chưa học, đóng case, ghi lý do. Em đã có mặt ⇒ không huỷ.
create or replace function public._bt_dong_hd(p_id uuid, p_ly_do text, p_boi uuid)
returns void language plpgsql security definer set search_path to 'public'
as $function$
declare d bo_tro_de_xuat;
begin
  select * into d from bo_tro_de_xuat where id = p_id for update;
  if d.id is null or d.trang_thai <> 'da_duyet' or d.dong_at is not null then raise exception 'Hoạt động bổ trợ không còn mở.'; end if;
  if public._bt_em_da_co_mat(p_id) then raise exception 'Em đã có mặt ở ca — không huỷ / không thay được; chờ ca xong.'; end if;
  -- buổi đã xếp, em chưa học ⇒ huỷ (ca sau giờ: trigger _trg_btnhe_dong_case đóng lần xếp đó)
  update buoi_hoc b set trang_thai = 'huy', ly_do_huy = 'Huỷ hoạt động bổ trợ — ' || p_ly_do, updated_at = now()
    from buoi_hoc_hs hh, bo_tro_yeu y
   where hh.buoi_hoc_id = b.id and y.id = hh.bo_tro_yeu_id and y.de_xuat_id = p_id
     and b.loai in ('bo_tro_yeu', 'bo_tro_nhe') and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and hh.diem_danh is null;
  -- ca khối: đóng case ⇒ trigger _trg_bt_hd_sau_case đóng hoạt động + hạ mức
  if d.case_id is not null then
    update bo_tro_yeu_dang set dong_at = now() where bo_tro_yeu_id = d.case_id and dong_at is null;
    update bo_tro_yeu set trang_thai = 'hoan_thanh', hoan_thanh_at = now(), ket_qua = 'bo', dong_boi = p_boi, ghi_chu_dong = 'Huỷ — ' || p_ly_do
     where id = d.case_id and trang_thai = 'dang_xu';
  end if;
  -- sau giờ (không có case khối) hoặc case đã đóng từ trước: đóng thẳng
  update bo_tro_de_xuat set dong_at = now(), dong_kieu = 'huy', dong_boi = p_boi, dong_ly_do = coalesce(dong_ly_do, p_ly_do), updated_at = now()
   where id = p_id and dong_at is null;
  update bo_tro_de_xuat set dong_ly_do = p_ly_do where id = p_id and dong_kieu = 'huy' and dong_ly_do is distinct from p_ly_do;
  perform public._bt_muc_ve_0(d.hoc_sinh_id, d.mon, p_id, 'Huỷ hoạt động bổ trợ — ' || p_ly_do);
end $function$;

-- ── TRẠNG THÁI hoạt động: SUY từ case + buổi (không lưu) ──
create or replace view public.bt_hoat_dong_v with (security_invoker = true) as
select d.id, d.hoc_sinh_id, d.mon, d.khoi, d.lop_id, d.muc, d.uu_tien, d.nhom, d.ghi_chu, d.so_dang,
       d.duyet_at as chot_at, d.duyet_boi as chot_boi, d.case_id, d.dong_at, d.dong_kieu, d.dong_boi, d.dong_ly_do,
       a.buoi_id, a.ngay, a.gio_bat_dau, a.gio_ket_thuc, a.phong, a.nguoi_day, a.diem_danh,
       coalesce(h.n, 0) as so_lan_hut, h.ngay_gan_nhat as hut_ngay, h.ly_do as hut_ly_do,
       case when d.dong_kieu = 'xong' then 'xong'
            when d.dong_kieu = 'luat_cu' then 'luat_cu'
            when d.dong_kieu is not null then 'huy'
            when a.buoi_id is not null and (a.diem_danh = 'co_mat' or a.co_bai) then 'cho_ket_qua'
            when a.buoi_id is not null then 'da_xep'
            when coalesce(h.n, 0) > 0 then 'cho_xep_lai'
            when d.muc = 1 then 'cho_khoi_tao'
            else 'cho_xep' end as tt
  from bo_tro_de_xuat d
  left join lateral (   -- buổi ĐANG SỐNG của hoạt động (đã xếp, chưa xong)
    select b.id as buoi_id, b.ngay, b.gio_bat_dau, b.gio_ket_thuc, b.phong, b.nguoi_day_tg as nguoi_day, hh.diem_danh,
           exists (select 1 from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = hh.hoc_sinh_id where bt.buoi_hoc_id = b.id) as co_bai
      from bo_tro_yeu y join buoi_hoc_hs hh on hh.bo_tro_yeu_id = y.id join buoi_hoc b on b.id = hh.buoi_hoc_id
     where y.de_xuat_id = d.id and b.loai in ('bo_tro_yeu', 'bo_tro_nhe') and b.trang_thai = 'mo' and b.danh_gia_xong_at is null
     order by b.ngay, b.gio_bat_dau limit 1) a on d.dong_at is null
  left join lateral (   -- số lần đã xếp mà KHÔNG diễn ra (em vắng / ca huỷ) ⇒ "chờ xếp lại · lần n+1"
    select count(*)::int as n, max(b.ngay) as ngay_gan_nhat, (array_agg(b.ly_do_huy order by b.ngay desc))[1] as ly_do
      from bo_tro_yeu y join buoi_hoc_hs hh on hh.bo_tro_yeu_id = y.id join buoi_hoc b on b.id = hh.buoi_hoc_id
     where y.de_xuat_id = d.id and b.loai in ('bo_tro_yeu', 'bo_tro_nhe') and b.trang_thai = 'huy') h on d.dong_kieu is distinct from 'xong'
 where d.trang_thai = 'da_duyet';

-- ── "HOẠT ĐỘNG MỚI" của em × môn sau một mốc — MỘT định nghĩa cho hàng review, Hồ sơ và số theo dõi (R-RV §0b.1) ──
create or replace function public._bt_su_kien(p_hs uuid, p_mon text, p_tu timestamptz)
returns table(at timestamptz, loai text, ref uuid, nguoi uuid)
language sql stable set search_path to 'public'
as $function$
  -- ① buổi học chính đã kết thúc
  select x.at, 'buoi'::text, x.id, null::uuid
    from (select b.id, ((b.ngay + coalesce(b.gio_ket_thuc, b.gio_bat_dau, time '23:59'))::timestamp at time zone 'Asia/Ho_Chi_Minh') as at
            from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id join lop l on l.id = b.lop_id
           where hh.hoc_sinh_id = p_hs and l.mon = p_mon and b.loai = 'thuong' and b.trang_thai <> 'huy'
             and b.ngay >= (p_tu at time zone 'Asia/Ho_Chi_Minh')::date and b.ngay <= (now() at time zone 'Asia/Ho_Chi_Minh')::date) x
   where x.at > p_tu and x.at <= now()
  union all
  -- ② ca bổ trợ (yếu · sau giờ · bù · đuổi) đã có kết quả, hoặc em vắng
  select x.at, 'ca', x.id, null
    from (select b.id, coalesce(b.danh_gia_xong_at, b.updated_at) as at,
                 public._bo_tro_mon(hh.bo_tro_yeu_id, hh.bo_tro_hinh_id, hh.bo_tro_duoi_id, hh.bu_cho_buoi_id, b.ca_bo_tro_nhe_id, b.ca_bo_tro_id) as mon
            from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
           where hh.hoc_sinh_id = p_hs and b.loai in ('bo_tro_yeu', 'bo_tro_nhe', 'bu', 'bo_tro_duoi')
             and b.ngay >= (p_tu at time zone 'Asia/Ho_Chi_Minh')::date - 14
             and (b.danh_gia_xong_at is not null or b.trang_thai = 'hoan_tat' or hh.diem_danh in ('vang', 'vang_phep'))
             and coalesce(b.danh_gia_xong_at, b.updated_at) > p_tu
          offset 0) x
   where x.mon = p_mon
  union all
  -- ③ báo động của giáo viên / TA — gom theo (buổi, người báo, ngày): một lần báo nhiều dạng = một sự kiện
  select min(cb.created_at), 'bao_dong', (array_agg(cb.id order by cb.created_at, cb.id))[1], null
    from canh_bao_yeu cb left join buoi_hoc b on b.id = cb.buoi_hoc_id left join lop bl on bl.id = b.lop_id
   where cb.hoc_sinh_id = p_hs and cb.created_at > p_tu and (bl.mon is null or bl.mon = p_mon)
   group by cb.buoi_hoc_id, cb.created_by, (cb.created_at at time zone 'Asia/Ho_Chi_Minh')::date
  union all
  -- ④ ghi chú hồ sơ
  select g.tao_at, 'ghi_chu', g.id, g.nguoi from ho_so_ghi_chu g where g.hoc_sinh_id = p_hs and g.mon = p_mon and g.tao_at > p_tu
  union all
  -- ⑤ hoạt động bổ trợ bị huỷ
  select d.dong_at, 'huy', d.id, d.dong_boi from bo_tro_de_xuat d
   where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.dong_kieu = 'huy' and d.dong_at > p_tu
$function$;

-- Hàng review: mỗi em của (môn, khối) — kết luận gần nhất + hoạt động mới sớm nhất chưa kết luận.
-- Ghi chú / lệnh huỷ do CHÍNH người kết luận gần nhất ghi thì không tạo việc tồn.
create or replace function public._bt_review_hs(p_mon text, p_khoi text)
returns table(hoc_sinh_id uuid, lop_id uuid, ten_lop text, khoi text, kl_at timestamptz, kl_kieu text, moi_tu timestamptz, xem_hom_nay boolean)
language sql stable set search_path to 'public'
as $function$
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
         (select min(e.at) from public._bt_su_kien(kl.hoc_sinh_id, p_mon, greatest(coalesce(kl.kl_at, '-infinity'), public._bt_moc_bat(), now() - interval '30 days')) e
           where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from kl.kl_nguoi)),
         coalesce(kl.kl_at >= ((now() at time zone 'Asia/Ho_Chi_Minh')::date::timestamp at time zone 'Asia/Ho_Chi_Minh'), false)
    from kl
$function$;

-- Lịch sử ca bổ trợ yếu + sau giờ của em × môn từ một ngày (kể cả lần em vắng). Mở rộng _btk_lich_su_hs (chỉ 2 tuần, bỏ ca huỷ).
create or replace function public._bt_lich_su_hs(p_hs uuid, p_mon text, p_tu date)
returns jsonb language sql stable set search_path to 'public'
as $function$
  with ca as (
    select b.id as buoi, b.ngay, b.gio_bat_dau, b.loai, hh.diem_danh, b.trang_thai, b.danh_gia_xong_at, b.ly_do_huy, y.id as case_id, ns.ho_ten as nguoi,
           case when b.loai = 'bo_tro_nhe' then 1 else coalesce(dx.muc::int, y.muc::int) end as muc,
           (select string_agg(e->>'ten', ' · ') from jsonb_array_elements(dx.nhom) e) as nhom
      from buoi_hoc_hs hh
      join buoi_hoc b on b.id = hh.buoi_hoc_id
      join bo_tro_yeu y on y.id = hh.bo_tro_yeu_id and y.mon = p_mon
      left join bo_tro_de_xuat dx on dx.id = y.de_xuat_id
      left join nhan_su ns on ns.id = b.nguoi_day_tg
     where hh.hoc_sinh_id = p_hs and b.loai in ('bo_tro_yeu', 'bo_tro_nhe') and b.ngay >= p_tu
       and (b.trang_thai <> 'huy' or hh.diem_danh in ('vang', 'vang_phep'))
     order by b.ngay desc, b.gio_bat_dau desc limit 40
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'buoi_id', ca.buoi, 'ngay', ca.ngay, 'tuan', date_trunc('week', ca.ngay)::date, 'loai', ca.loai, 'muc', ca.muc, 'diem_danh', ca.diem_danh,
           'xong', ca.danh_gia_xong_at is not null, 'huy', ca.trang_thai = 'huy', 'nguoi', ca.nguoi, 'nhom', ca.nhom,
           'so_dang', d.so_dang, 'het_yeu', d.het_yeu, 'con_yeu', d.con_yeu, 'test_dung', t.dung, 'test_tong', t.tong)
         order by ca.ngay desc, ca.gio_bat_dau desc), '[]'::jsonb)
    from ca
    cross join lateral (
      select count(*)::int as so_dang,
             count(*) filter (where m.muc is not null and m.muc <> 'yeu')::int as het_yeu,
             count(*) filter (where m.muc = 'yeu')::int as con_yeu
        from bo_tro_yeu_dang x
        left join mastery_luu_san m on m.hoc_sinh_id = p_hs and m.btvn and m.cap = 'dang' and m.nut = x.ma_dang
       where x.bo_tro_yeu_id = ca.case_id and x.day_buoi_id = ca.buoi) d
    cross join lateral (
      select count(*)::int as tong, count(*) filter (where blc.verdict = 'correct')::int as dung
        from bai_test bt
        join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = p_hs
        join bai_lam_cau blc on blc.bai_lam_id = bl.id
       where bt.buoi_hoc_id = ca.buoi and bt.loai = 'bo_tro_test') t
$function$;

-- Phần "theo ngày" của Hồ sơ học tập: kết luận gần nhất · Mới nhất · Kế hoạch đang triển khai · Lịch sử bổ trợ · ghi chú.
-- Chỉ fn_ho_so_hoc_tap gọi (đã kiểm quyền nhân sự + quyền môn ở đó) ⇒ MỘT lượt gọi cho cả màn (K11).
create or replace function public._ho_so_ngay(p_hs uuid, p_mon text)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_khoi text; v_kl record; v_tu timestamptz; v_ls jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select x.khoi into v_khoi from public._btk_lop_hs(p_hs, p_mon) x;
  select k.tao_at, k.kieu, k.nguoi, k.ghi_chu, n.ho_ten into v_kl
    from bo_tro_ket_luan k left join nhan_su n on n.id = k.nguoi
   where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1;
  v_tu := greatest(coalesce(v_kl.tao_at, '-infinity'), public._bt_moc_bat(), now() - interval '30 days');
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

-- ── GHI: chốt (hiệu lực ngay) · kết luận · huỷ · ghi chú ──

-- CHỐT bổ trợ ở Hồ sơ học tập — hiệu lực NGAY (không Nháp → Gửi → Duyệt). Em đang có hoạt động mở ⇒ là SỬA mức / nhóm
-- (được tới lúc em có mặt): cùng đường (L1↔L1, L2–L4↔L2–L4) sửa tại chỗ; đổi đường (L1 ↔ L2–L4) = huỷ hoạt động cũ + chốt mới.
create or replace function public.fn_bt_chot(p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare
  v_lop record; v_mo bo_tro_de_xuat; v_nhom jsonb; v_id uuid; v_me uuid := public.current_nhan_su_id();
  v_kieu text := 'chot'; v_lv_cu smallint; v_nhe uuid; v_n integer;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) chốt bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  if p_muc is null or p_muc not in (1, 2, 3, 4) or p_uu_tien is null or p_uu_tien not in (1, 2, 3) then raise exception 'Mức / ưu tiên không hợp lệ.'; end if;
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);
  if v_nhom is null then raise exception 'Nhóm không có trong bản đồ.'; end if;

  select * into v_mo from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null for update;

  if v_mo.id is not null then
    v_kieu := 'sua';
    if public._bt_em_da_co_mat(v_mo.id) then raise exception 'Em đã có mặt ở ca — không sửa được nữa; chờ ca xong rồi chốt hoạt động kế tiếp.'; end if;
    if (v_mo.muc = 1) = (p_muc = 1) then
      -- ── cùng đường: sửa TẠI CHỖ ──
      update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''), updated_at = now() where id = v_mo.id;
      if v_mo.muc <> p_muc then
        select level into v_lv_cu from hs_level where hoc_sinh_id = p_hs and mon = p_mon and loai = 'kien_thuc';
        insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
        values (p_hs, p_mon, 'kien_thuc', coalesce(v_lv_cu, 0), null, jsonb_build_object('nguon', 'sua_hoat_dong', 'de_xuat_id', v_mo.id), p_muc, 'Trưởng khối sửa mức hoạt động bổ trợ', public.jwt_uid());
        insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (p_hs, p_mon, 'kien_thuc', p_muc, now())
        on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();
      end if;
      if p_muc >= 2 and v_mo.case_id is not null then
        update bo_tro_yeu set uu_tien = p_uu_tien where id = v_mo.case_id;
        -- dạng chưa dạy của lần chốt cũ: bỏ, đổ lại theo nhóm mới (dòng suy ra từ nhóm, chưa mang kết quả nào)
        delete from bo_tro_yeu_dang where bo_tro_yeu_id = v_mo.case_id and nguon = 'duyet' and day_at is null and dong_at is null;
        v_n := public._btk_do_dang(v_mo.case_id, p_hs, p_mon, p_nhom);
        update bo_tro_de_xuat set so_dang = (select count(*) from bo_tro_yeu_dang where bo_tro_yeu_id = v_mo.case_id and dong_at is null) where id = v_mo.id;
        update buoi_hoc_hs hh set don_vi = public._ca_bo_tro_don_vi('yeu', p_hs, p_mon)
          from buoi_hoc b where b.id = hh.buoi_hoc_id and hh.bo_tro_yeu_id = v_mo.case_id and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and hh.don_vi is not null;
      elsif p_muc = 1 then
        -- lần xếp sau giờ đang sống mà CHƯA soạn bài ⇒ đổ lại dạng theo nhóm mới; đã soạn thì giữ bài đã soạn
        select y.id into v_nhe from bo_tro_yeu y where y.de_xuat_id = v_mo.id and y.trang_thai = 'nhe_mo'
           and not exists (select 1 from buoi_hoc_hs hh join bai_test bt on bt.buoi_hoc_id = hh.buoi_hoc_id where hh.bo_tro_yeu_id = y.id) limit 1;
        if v_nhe is not null then
          delete from bo_tro_yeu_dang where bo_tro_yeu_id = v_nhe and day_at is null and dong_at is null;
          perform public.fn_btnhe_fill_dang(v_nhe);
        end if;
        update bo_tro_de_xuat set so_dang = (select count(*) from public._btnhe_dang_chot(p_hs, p_mon)) where id = v_mo.id;
      end if;
      v_id := v_mo.id;
    end if;
    -- đổi đường: rơi xuống "chốt mới" — _btk_duyet_chay tự huỷ hoạt động cũ (huỷ buổi chưa học) rồi mở hoạt động mới
  end if;

  if v_id is null then
    select id into v_id from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai in ('nhap', 'cho_duyet', 'tra_lai') for update;
    if v_id is null then
      insert into bo_tro_de_xuat (hoc_sinh_id, mon, khoi, lop_id, nhom, muc, uu_tien, ghi_chu, tao_boi, trang_thai, gui_boi, gui_at)
      values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, v_nhom, p_muc, p_uu_tien, coalesce(p_ghi_chu, ''), v_me, 'cho_duyet', v_me, now())
      returning id into v_id;
    else
      update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''), khoi = v_lop.khoi, lop_id = v_lop.lop_id,
             trang_thai = 'cho_duyet', gui_boi = v_me, gui_at = now(), ly_do_tra = null, updated_at = now()
       where id = v_id;
    end if;
    perform public._btk_duyet_chay(v_id);
  end if;

  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi)
  values (p_hs, p_mon, v_lop.khoi, v_kieu, v_id, coalesce(p_ghi_chu, ''), v_me);
  return jsonb_build_object('id', v_id, 'kieu', v_kieu, 'muc', p_muc);
end $function$;

-- KẾT LUẬN không đổi kế hoạch: "Không cần bổ trợ" (em không có hoạt động mở) · "Giữ nguyên" (em đang có).
create or replace function public.fn_bt_ket_luan(p_hs uuid, p_mon text, p_kieu text, p_ghi_chu text)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v_lop record; v_mo uuid; v_me uuid := public.current_nhan_su_id(); v_id uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) kết luận.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if p_kieu is null or p_kieu not in ('khong_can', 'giu') then raise exception 'Kết luận phải là khong_can | giu.'; end if;
  select id into v_mo from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null;
  if p_kieu = 'khong_can' and v_mo is not null then raise exception 'Em đang có hoạt động bổ trợ mở — chọn Giữ nguyên, Sửa hoặc Huỷ.'; end if;
  if p_kieu = 'giu' and v_mo is null then raise exception 'Em không có hoạt động bổ trợ nào đang mở.'; end if;
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi)
  values (p_hs, p_mon, v_lop.khoi, p_kieu, v_mo, coalesce(btrim(p_ghi_chu), ''), v_me) returning id into v_id;
  return jsonb_build_object('id', v_id, 'kieu', p_kieu);
end $function$;

-- HUỶ một hoạt động đang mở — người xếp (nhân sự có quyền môn) hoặc trưởng khối; bắt buộc lý do; em đã có mặt thì không huỷ.
-- Người có quyền chốt huỷ ⇒ đồng thời là một kết luận review.
create or replace function public.fn_bt_huy(p_id uuid, p_ly_do text)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare d bo_tro_de_xuat; v_ly text := nullif(btrim(coalesce(p_ly_do, '')), ''); v_me uuid := public.current_nhan_su_id(); v_kl boolean;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_ly is null then raise exception 'Phải ghi lý do huỷ.'; end if;
  select * into d from bo_tro_de_xuat where id = p_id;
  if d.id is null then raise exception 'Không thấy hoạt động bổ trợ.'; end if;
  if not public._mon_duoc_xem(d.mon) then raise exception 'Môn % ngoài quyền môn của bạn.', d.mon using errcode = '42501'; end if;
  perform public._bt_dong_hd(p_id, v_ly, v_me);
  v_kl := public._bt_duoc_chot(d.mon, d.khoi);
  if v_kl then
    insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi) values (d.hoc_sinh_id, d.mon, d.khoi, 'huy', p_id, v_ly, v_me);
  end if;
  return jsonb_build_object('id', p_id, 'ket_luan', v_kl);
end $function$;

-- GHI CHÚ hồ sơ — ai mở được Hồ sơ của môn thì ghi được; chỉ thêm.
create or replace function public.fn_ho_so_ghi_chu_them(p_hs uuid, p_mon text, p_nguon text, p_noi_dung text)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v_me uuid := public.current_nhan_su_id(); v_nd text := nullif(btrim(coalesce(p_noi_dung, '')), ''); v_id uuid; v_at timestamptz;
begin
  if not public.la_thanh_vien() or v_me is null then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Môn % ngoài quyền môn của bạn.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  if p_nguon is null or p_nguon not in ('phu_huynh', 'gv_ta', 'khac') then raise exception 'Nguồn phải là phu_huynh | gv_ta | khac.'; end if;
  if v_nd is null then raise exception 'Chưa nhập nội dung ghi chú.'; end if;
  if length(v_nd) > 2000 then raise exception 'Ghi chú tối đa 2.000 ký tự.'; end if;
  if not exists (select 1 from hoc_sinh where id = p_hs) then raise exception 'Không thấy học sinh.'; end if;
  insert into ho_so_ghi_chu (hoc_sinh_id, mon, nguon, noi_dung, nguoi) values (p_hs, p_mon, p_nguon, v_nd, v_me) returning id, tao_at into v_id, v_at;
  return jsonb_build_object('id', v_id, 'at', v_at, 'nguon', p_nguon, 'noi_dung', v_nd, 'nguoi', (select ho_ten from nhan_su where id = v_me));
end $function$;

-- ── ĐỌC ──

-- Hàng review của MỘT khối × môn (cột học sinh ở Hồ sơ học tập): ai cần xem, ai tồn, ai đã kết luận hôm nay.
-- Tồn = hoạt động mới xảy ra TRƯỚC HÔM QUA mà chưa kết luận (review hôm nay cho hoạt động hôm qua là đúng nhịp).
create or replace function public.fn_bt_review_hang(p_mon text, p_khoi text)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare v jsonb; v_hq timestamptz := (((now() at time zone 'Asia/Ho_Chi_Minh')::date - 1)::timestamp at time zone 'Asia/Ho_Chi_Minh');
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  if p_khoi is null then raise exception 'Chọn khối.'; end if;
  with r as materialized (select * from public._bt_review_hs(p_mon, p_khoi)),
  lp as (select r.lop_id, r.ten_lop, count(*) as so, count(*) filter (where r.xem_hom_nay or r.moi_tu is not null) as can_xem,
                count(*) filter (where r.moi_tu is not null) as con_xem, count(*) filter (where r.xem_hom_nay and r.moi_tu is null) as da_xem
           from r group by r.lop_id, r.ten_lop)
  select jsonb_build_object(
           'quyen_chot', public._bt_duoc_chot(p_mon, p_khoi),
           'so_hs', count(*),
           'da_xem', count(*) filter (where r.xem_hom_nay and r.moi_tu is null),
           'can_xem', count(*) filter (where r.xem_hom_nay or r.moi_tu is not null),
           'con_xem', count(*) filter (where r.moi_tu is not null),
           'ton', count(*) filter (where r.moi_tu < v_hq),
           'lop', (select coalesce(jsonb_agg(jsonb_build_object('lop_id', lp.lop_id, 'lop', lp.ten_lop, 'so', lp.so, 'can_xem', lp.can_xem, 'con_xem', lp.con_xem, 'da_xem', lp.da_xem)
                                             order by lp.ten_lop), '[]'::jsonb) from lp),
           'hs', coalesce(jsonb_agg(jsonb_build_object(
                   'id', r.hoc_sinh_id, 'ho_ten', h.ho_ten, 'ma_hs', h.ma_hs, 'lop_id', r.lop_id, 'lop', r.ten_lop,
                   'can_xem', r.moi_tu is not null, 'moi_tu', (r.moi_tu at time zone 'Asia/Ho_Chi_Minh')::date,
                   'ton', coalesce(r.moi_tu < v_hq, false), 'da_xem', r.xem_hom_nay and r.moi_tu is null,
                   'hd', (select jsonb_build_object('muc', v.muc, 'tt', v.tt) from bt_hoat_dong_v v
                           where v.hoc_sinh_id = r.hoc_sinh_id and v.mon = p_mon and v.dong_at is null limit 1))
                 order by r.ten_lop, h.ho_ten), '[]'::jsonb))
    into v
    from r join hoc_sinh h on h.id = r.hoc_sinh_id;
  return v;
end $function$;

-- Danh sách bổ trợ · tab TỔNG: mỗi hoạt động một dòng (dữ liệu thô — xong, huỷ đều còn). Đang mở luôn hiện; đã đóng hiện theo khoảng ngày chốt.
-- p_hs ≠ null ⇒ MỌI hoạt động của một em (popup Lịch sử bổ trợ ở Hồ sơ — gọi lúc bấm "Xem chi tiết"), kèm các buổi bù / đuổi của em (khoá `khac`).
-- Ô đếm (`dem`) tính trên TOÀN BỘ tập đã lọc (môn · khối · lớp · mức · khoảng ngày) — không bị giới hạn 600 dòng của danh sách; `cat` = danh sách bị cắt.
create or replace function public.fn_bt_ds(p_mon text, p_khoi text, p_tu date, p_den date, p_hs uuid default null, p_lop uuid default null, p_muc integer default null)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare v jsonb; v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_tu timestamptz := (coalesce(p_tu, v_hn - 7)::timestamp at time zone 'Asia/Ho_Chi_Minh');
  v_den timestamptz := ((coalesce(p_den, v_hn) + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh');
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  if v_den - v_tu > interval '100 days' then raise exception 'Khoảng ngày tối đa 100 ngày.'; end if;
  with hd0 as materialized (
    select v.* from bt_hoat_dong_v v
     where v.mon = p_mon and (p_khoi is null or v.khoi = p_khoi) and (p_lop is null or v.lop_id = p_lop) and (p_muc is null or v.muc = p_muc)
       and case when p_hs is not null then v.hoc_sinh_id = p_hs else (v.dong_at is null or (v.chot_at >= v_tu and v.chot_at < v_den)) end
  ),
  hd as (select * from hd0 order by (hd0.dong_at is not null), hd0.chot_at desc limit 600)
  select jsonb_build_object(
           'tu', coalesce(p_tu, v_hn - 7), 'den', coalesce(p_den, v_hn),
           'dem', (select coalesce(jsonb_object_agg(x.tt, x.n), '{}'::jsonb) from (select hd0.tt, count(*) as n from hd0 group by hd0.tt) x)
                  || (select jsonb_build_object('dang_mo', count(*) filter (where hd0.dong_at is null), 'tat_ca', count(*)) from hd0),
           'cat', (select count(*) from hd0) > 600,
           'rows', coalesce((select jsonb_agg(jsonb_build_object(
                     'id', hd.id, 'hoc_sinh_id', hd.hoc_sinh_id, 'ho_ten', hs.ho_ten, 'ma_hs', hs.ma_hs, 'lop', l.ten_lop, 'khoi', hd.khoi,
                     'muc', hd.muc, 'uu_tien', hd.uu_tien, 'nhom', hd.nhom, 'so_dang', hd.so_dang, 'ghi_chu', hd.ghi_chu,
                     'chot_at', hd.chot_at, 'chot_ten', nc.ho_ten, 'tt', hd.tt, 'lan', hd.so_lan_hut + 1,
                     'cho_ngay', case when hd.dong_at is null and hd.buoi_id is null then v_hn - (hd.chot_at at time zone 'Asia/Ho_Chi_Minh')::date end,
                     'hut_ngay', hd.hut_ngay, 'hut_ly_do', hd.hut_ly_do,
                     'ca', case when hd.buoi_id is not null then jsonb_build_object('ngay', hd.ngay, 'gio', to_char(hd.gio_bat_dau, 'HH24:MI'), 'phong', hd.phong, 'nguoi', nd.ho_ten, 'qua_ngay', hd.ngay < v_hn)
                                when kq.buoi is not null then jsonb_build_object('ngay', kq.ngay, 'gio', to_char(kq.gio, 'HH24:MI'), 'phong', kq.phong, 'nguoi', kq.nguoi) end,
                     'kq', case when hd.dong_kieu = 'xong' and kq.buoi is not null then jsonb_build_object('test_dung', kq.dung, 'test_tong', kq.tong, 'so_dang', kq.so_dang, 'het_yeu', kq.het_yeu) end,
                     'dong', case when hd.dong_at is not null then jsonb_build_object('at', hd.dong_at, 'kieu', hd.dong_kieu, 'ly_do', hd.dong_ly_do, 'nguoi', ng.ho_ten) end)
                   order by (hd.dong_at is not null), hd.chot_at desc)
                   from hd
                   join hoc_sinh hs on hs.id = hd.hoc_sinh_id
                   left join lop l on l.id = hd.lop_id
                   left join nhan_su nc on nc.id = hd.chot_boi left join nhan_su nd on nd.id = hd.nguoi_day left join nhan_su ng on ng.id = hd.dong_boi
                   left join lateral (   -- ca đã diễn ra của hoạt động đã xong: kết quả test + dạng hết yếu
                     select b.id as buoi, b.ngay, b.gio_bat_dau as gio, b.phong, ns.ho_ten as nguoi, t.tong, t.dung, dg.so_dang, dg.het_yeu
                       from bo_tro_yeu y join buoi_hoc_hs hh on hh.bo_tro_yeu_id = y.id join buoi_hoc b on b.id = hh.buoi_hoc_id
                       left join nhan_su ns on ns.id = b.nguoi_day_tg
                       cross join lateral (select count(*)::int as tong, count(*) filter (where blc.verdict = 'correct')::int as dung
                                             from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = hd.hoc_sinh_id join bai_lam_cau blc on blc.bai_lam_id = bl.id
                                            where bt.buoi_hoc_id = b.id and bt.loai = 'bo_tro_test') t
                       cross join lateral (select count(*)::int as so_dang, count(*) filter (where m.muc is not null and m.muc <> 'yeu')::int as het_yeu
                                             from bo_tro_yeu_dang x left join mastery_luu_san m on m.hoc_sinh_id = hd.hoc_sinh_id and m.btvn and m.cap = 'dang' and m.nut = x.ma_dang
                                            where x.bo_tro_yeu_id = y.id and x.day_buoi_id = b.id) dg
                      where y.de_xuat_id = hd.id and b.danh_gia_xong_at is not null and b.trang_thai <> 'huy'
                      order by b.danh_gia_xong_at desc limit 1) kq on hd.dong_kieu = 'xong'), '[]'::jsonb),
           'khac', case when p_hs is not null then (
                     select coalesce(jsonb_agg(jsonb_build_object('buoi_id', x.id, 'ngay', x.ngay, 'loai', x.loai, 'diem_danh', x.diem_danh,
                              'xong', x.danh_gia_xong_at is not null or x.trang_thai = 'hoan_tat', 'huy', x.trang_thai = 'huy') order by x.ngay desc), '[]'::jsonb)
                       from (select b.id, b.ngay, b.loai, hh.diem_danh, b.trang_thai, b.danh_gia_xong_at,
                                    public._bo_tro_mon(hh.bo_tro_yeu_id, hh.bo_tro_hinh_id, hh.bo_tro_duoi_id, hh.bu_cho_buoi_id, b.ca_bo_tro_nhe_id, b.ca_bo_tro_id) as mon
                               from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
                              where hh.hoc_sinh_id = p_hs and b.loai in ('bu', 'bo_tro_duoi')
                              order by b.ngay desc limit 40 offset 0) x
                      where x.mon = p_mon) end)
    into v;
  return v;
end $function$;

-- Danh sách bổ trợ · tab DASHBOARD: số hoạt động đang mở + review hằng ngày của trưởng khối theo từng khối (7 ngày).
-- "Xem đúng nhịp" = em có buổi học / ca bổ trợ ngày D được kết luận muộn nhất hết ngày D+1.
create or replace function public.fn_bt_dashboard(p_mon text)
returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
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
                                                  and k.tao_at < ((e.ngay + 2)::timestamp at time zone 'Asia/Ho_Chi_Minh'))) as dung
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
                      'chot', coalesce(kl.chot, 0), 'khong_can', coalesce(kl.khong_can, 0), 'giu', coalesce(kl.giu, 0), 'huy', coalesce(kl.huy, 0),
                      'truong', (select string_agg(n.ho_ten, ', ' order by n.ho_ten) from public._khoi_quan_ly() q join nhan_su n on n.id = q.nhan_su_id
                                  where q.mon = p_mon and q.khoi = rv.khoi and q.cap = 'truong'),
                      'mo', (select count(*) from hd where hd.khoi = rv.khoi and hd.tt not in ('xong', 'huy', 'luat_cu')))
                    order by (case when rv.khoi ~ '^[0-9]+' then (substring(rv.khoi from '^[0-9]+'))::int else 99 end), rv.khoi)
                    from rv left join kl on kl.khoi = rv.khoi left join nhip on nhip.khoi = rv.khoi), '[]'::jsonb))
    into v;
  return v;
end $function$;

-- ════════════════════════════════════════════════════════════════════════════
-- B. HÀM ĐANG CHẠY — VÁ (định nghĩa lấy từ DB ngày 03/12, chỉ đổi đúng các chỗ ghi chú "03/12")
-- ════════════════════════════════════════════════════════════════════════════

CREATE OR REPLACE FUNCTION public._btk_duyet_chay(p_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v bo_tro_de_xuat; v_chan text; v_lv_cu smallint; v_case uuid; v_truoc uuid; v_n integer := 0;
  v_nhom text[]; v_uid uuid := public.jwt_uid(); v_ly_do text; v_khac uuid;
begin
  select * into v from bo_tro_de_xuat where id = p_id for update;
  if v.id is null then raise exception 'Không thấy dòng bổ trợ.'; end if;
  if v.trang_thai <> 'cho_duyet' then raise exception 'Dòng không ở trạng thái chờ duyệt.'; end if;
  -- 03/12 bổ trợ theo NGÀY: mỗi em × môn tối đa MỘT hoạt động mở ⇒ lượt chốt mới THAY hoạt động đang mở
  -- (huỷ buổi đã xếp mà em chưa học; em đã có mặt ⇒ _bt_dong_hd từ chối).
  for v_khac in select d.id from bo_tro_de_xuat d
                 where d.hoc_sinh_id = v.hoc_sinh_id and d.mon = v.mon and d.trang_thai = 'da_duyet' and d.dong_at is null and d.id <> p_id loop
    perform public._bt_dong_hd(v_khac, 'Thay bằng lượt chốt mới (L' || v.muc || ')', public.current_nhan_su_id());
  end loop;

  -- (1) trần 70 em / 20 Cao — cùng hàm màn duyệt cũ (trigger trg_btyeu_suc_chua vẫn chặn lần nữa khi mở case)
  if v.muc <> 1 and not exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = v.hoc_sinh_id and y.mon = v.mon and y.trang_thai = 'dang_xu') then -- L1 sau giờ: không mở case khối ⇒ không kiểm trần
    v_chan := public.fn_btyeu_kiem_suc_chua(v.hoc_sinh_id, v.mon, v.uu_tien::int);
    if v_chan is not null then raise exception '%', v_chan; end if;
  end if;

  -- (2) mức: ghi log trước rồi trạng thái (y như duyetLevel)
  select level into v_lv_cu from hs_level where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and loai = 'kien_thuc';
  select string_agg(n->>'ten', ', ') into v_ly_do from jsonb_array_elements(v.nhom) n;
  v_ly_do := 'Trưởng khối chốt bổ trợ — nhóm: ' || coalesce(v_ly_do, '') || case when v.ghi_chu <> '' then ' · ' || v.ghi_chu else '' end;
  insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
  values (v.hoc_sinh_id, v.mon, 'kien_thuc', coalesce(v_lv_cu, 0), null, jsonb_build_object('nguon', 'truong_khoi_de_xuat', 'de_xuat_id', v.id),
          v.muc, v_ly_do, v_uid);
  insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (v.hoc_sinh_id, v.mon, 'kien_thuc', v.muc, now())
  on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();

  -- 11/11 Thùy: L1 = bổ trợ SAU GIỜ ⇒ KHÔNG mở case vào hàng xếp của Lộc; em vào HÀNG CHỜ SAU GIỜ (fn_btnhe_cho) chờ khởi tạo ca.
  if v.muc = 1 then
    update bo_tro_de_xuat set trang_thai = 'da_duyet', duyet_boi = public.current_nhan_su_id(), duyet_at = now(),
           case_id = null, so_dang = (select count(*) from public._btnhe_dang_chot(v.hoc_sinh_id, v.mon)), updated_at = now()
     where id = p_id;
    -- 13/11: đếm SAU khi dòng đã duyệt (_btnhe_dang_chot đọc lượt chốt da_duyet mới nhất)
    update bo_tro_de_xuat set so_dang = (select count(*) from public._btnhe_dang_chot(v.hoc_sinh_id, v.mon)) where id = p_id;
    return jsonb_build_object('case_id', null, 'sau_gio', true, 'so_dang', (select so_dang from bo_tro_de_xuat where id = p_id));
  end if;

  -- (3) mở case mới hoặc gộp vào case đang mở (y như moHoacGopCaseBoTroYeu)
  select id into v_case from bo_tro_yeu where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and trang_thai = 'dang_xu';
  if v_case is null then
    select id into v_truoc from bo_tro_yeu where hoc_sinh_id = v.hoc_sinh_id and mon = v.mon and trang_thai = 'hoan_thanh' order by created_at desc limit 1;
    insert into bo_tro_yeu (hoc_sinh_id, lop_id, mon, nguon, ly_do, actor, case_truoc_id, uu_tien)
    values (v.hoc_sinh_id, v.lop_id, v.mon, 'thu_cong', v_ly_do, v_uid, v_truoc, v.uu_tien)
    returning id into v_case;
  end if;
  update bo_tro_yeu set de_xuat_id = p_id where id = v_case;   -- 03/12: case thuộc hoạt động nào

  -- (4) dạng vào case: "nhóm quyết, dạng thực thi" — mọi dạng ĐÃ ĐO chưa đạt của nhóm tick; nhóm mà mọi dạng đạt ⇒ dạng thấp nhất
  select array_agg(n->>'ma') into v_nhom from jsonb_array_elements(v.nhom) n;
  v_n := public._btk_do_dang(v_case, v.hoc_sinh_id, v.mon, v_nhom);   -- 03/12: tách ra để lúc SỬA nhóm dùng lại

  update bo_tro_de_xuat set trang_thai = 'da_duyet', duyet_boi = public.current_nhan_su_id(), duyet_at = now(),
         case_id = v_case, so_dang = v_n, updated_at = now()
   where id = p_id;
  return jsonb_build_object('case_id', v_case, 'so_dang', v_n);
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btk_luu(p_id uuid, p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v_dx bo_tro_de_xuat; v_nhom jsonb; v_id uuid; v_me uuid := public.current_nhan_su_id();
begin
  if p_id is not null then
    select * into v_dx from bo_tro_de_xuat where id = p_id for update;
    if v_dx.id is null then raise exception 'Không thấy dòng bổ trợ.'; end if;
    p_hs := v_dx.hoc_sinh_id; p_mon := v_dx.mon;
  end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._btk_la_tk(p_mon, v_lop.khoi) then raise exception 'Không có quyền đề xuất bổ trợ khối % môn %', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  if p_muc not in (1, 2, 3, 4) or p_uu_tien not in (1, 2, 3) then raise exception 'Mức / ưu tiên không hợp lệ.'; end if;
  -- ảnh chụp nhóm do DB đọc lại (không tin số client gửi); nhóm em chưa đo vẫn nhận (p null)
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);   -- 03/12: một công thức chụp nhóm, dùng chung với fn_bt_chot
  if v_nhom is null then raise exception 'Nhóm không có trong bản đồ.'; end if;

  if p_id is null then
    if exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu') then
      raise exception 'Em đang có case bổ trợ % mở — chờ xong case rồi đề xuất tiếp.', p_mon;
    end if;
    if exists (select 1 from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai in ('nhap', 'cho_duyet', 'tra_lai')) then
      raise exception 'Em đã có trong Danh sách bổ trợ — sửa dòng đó.';
    end if;
    insert into bo_tro_de_xuat (hoc_sinh_id, mon, khoi, lop_id, nhom, muc, uu_tien, ghi_chu, tao_boi)
    values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, v_nhom, p_muc, p_uu_tien, coalesce(p_ghi_chu, ''), v_me)
    returning id into v_id;
    return v_id;
  end if;
  if v_dx.trang_thai not in ('nhap', 'tra_lai') then raise exception 'Dòng đã gửi trưởng bộ môn / đã xử lý — không sửa được.'; end if;
  update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''),
         trang_thai = 'nhap', khoi = v_lop.khoi, lop_id = v_lop.lop_id, updated_at = now()
   where id = p_id;
  return p_id;
end $function$;

CREATE OR REPLACE FUNCTION public._btnhe_dang_chot(p_hs uuid, p_mon text)
 RETURNS TABLE(ma_dang text, ten_dang text, nhom text, nhom_yeu boolean, score numeric, n integer, thu_tu integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with dx as (
    select d.nhom from bo_tro_de_xuat d
     where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.trang_thai = 'da_duyet' and d.muc = 1 and d.dong_at is null   /* 03/12: hoạt động L1 đang mở */
  ),
  nchot as (select e->>'ma' as nhom, o::int as stt from dx, jsonb_array_elements(dx.nhom) with ordinality t(e, o)),
  m as materialized (
    select * from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) x0
     where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.la_mo_hinh is distinct from false))
  ),
  dg as (
    select m.nut as ma_dang, m.score, m.n, m.muc, coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom
      from m left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
  ),
  x as (
    select dg.*, nc.stt,
           row_number() over (partition by dg.nhom order by dg.score, dg.n desc, dg.ma_dang) as rn,
           bool_or(dg.muc = 'yeu') over (partition by dg.nhom) as co_yeu
      from dg join nchot nc on nc.nhom = dg.nhom
  ),
  chon as (select * from x where x.muc = 'yeu' or (not x.co_yeu and x.rn = 1 and x.muc <> 'dat'))
  select c.ma_dang, t.ten_dang::text, c.nhom, true, c.score, c.n::int,
         (row_number() over (order by c.stt, c.score, c.ma_dang))::int
    from chon c cross join lateral (select public._kho_ten_dang(p_mon, c.ma_dang) as ten_dang) t
   where t.ten_dang is not null and not public._kho_dang_da_xoa_mem(c.ma_dang)
$function$;

CREATE OR REPLACE FUNCTION public.fn_btnhe_hs_duyet(p_lop uuid)
 RETURNS TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, cho boolean, duyet_at timestamp with time zone, so_ca_tuan integer, so_dang integer, nhom jsonb, ghi_chu text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
#variable_conflict use_column
declare l record; v_tuan date := date_trunc('week', (now() at time zone 'Asia/Ho_Chi_Minh')::date)::date;
begin
  select * into l from lop where id = p_lop;
  if l.id is null then raise exception 'Không thấy lớp.'; end if;
  if not public.la_thanh_vien() or not public._btnhe_duoc_tao(l.mon, l.khoi) then raise exception 'Lớp ngoài phạm vi khối của bạn.'; end if;
  return query
  with dx as (
    select distinct on (d.hoc_sinh_id) d.*
      from bo_tro_de_xuat d
      join hoc_sinh_lop hl on hl.hoc_sinh_id = d.hoc_sinh_id and hl.lop_id = p_lop and hl.trang_thai = 'dang_hoc'
     where d.mon = l.mon and d.trang_thai = 'da_duyet' and d.muc = 1 and d.dong_at is null   /* 03/12: hoạt động L1 đang mở, không còn theo tuần */
     order by d.hoc_sinh_id, d.tao_at desc
  )
  select h.id, h.ho_ten, h.ma_hs,
         not public._btnhe_da_co_tuan(h.id, l.mon)   /* 03/12: chưa có ca sau giờ đang chờ */,
         dx.duyet_at,
         (case when public._btnhe_da_co_tuan(h.id, l.mon) then 1 else 0 end)   /* 03/12: số ca sau giờ ĐANG CHỜ (0 / 1) — không còn đếm theo tuần; tên cột giữ cho màn đang chạy */,
         (select count(*)::int from public._btnhe_dang_chot(h.id, l.mon)),
         dx.nhom, dx.ghi_chu
    from dx join hoc_sinh h on h.id = dx.hoc_sinh_id

   order by h.ho_ten;
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btnhe_tao(p_lop uuid, p_kieu text, p_ngay date, p_gio_bat_dau time without time zone, p_phut integer, p_phong text, p_hs uuid[], p_ta uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare l record; v_me uuid := public.current_nhan_su_id(); v_ca uuid; v_kt time; v_tuan date := date_trunc('week', p_ngay)::date;
  v_hs uuid; v_dx uuid; v_case uuid; v_buoi uuid; v_ten text; v_n int; v_khong text[] := '{}'; v_trung int := 0; v_trung_ds jsonb := '[]'::jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  select * into l from lop where id = p_lop and trang_thai = 'dang_hoc';
  if l.id is null then raise exception 'Không thấy lớp đang học.'; end if;
  if not public._btnhe_duoc_tao(l.mon, l.khoi) then raise exception 'Chỉ trưởng khối % · % (hoặc Quản lý chất lượng) tạo được ca Nhẹ cho lớp này.', l.mon, l.khoi; end if;
  if p_kieu not in ('sau_buoi', 'khac') then raise exception 'Loại thời gian phải là sau_buoi | khac.'; end if;
  if p_ngay is null or p_gio_bat_dau is null then raise exception 'Thiếu ngày/giờ.'; end if;
  if coalesce(p_phut, 0) < 10 or p_phut > 90 then raise exception 'Thời lượng 10–90 phút.'; end if;
  if coalesce(cardinality(p_hs), 0) = 0 then raise exception 'Chưa chọn học sinh.'; end if;
  if p_ta is not null and not exists (select 1 from nhan_su where id = p_ta) then raise exception 'TA không hợp lệ.'; end if;
  v_kt := p_gio_bat_dau + make_interval(mins => p_phut);
  if v_kt <= p_gio_bat_dau then raise exception 'Ca vắt qua nửa đêm.'; end if;

  foreach v_hs in array p_hs loop
    select h.ho_ten into v_ten from hoc_sinh_lop hl join hoc_sinh h on h.id = hl.hoc_sinh_id
     where hl.lop_id = p_lop and hl.hoc_sinh_id = v_hs and hl.trang_thai = 'dang_hoc';
    if v_ten is null then raise exception 'Có học sinh không thuộc lớp %.', l.ten_lop; end if;
    -- 03/12 bổ trợ theo NGÀY: không còn "1 lần / tuần", lượt chốt không hết hạn theo tuần. Điều kiện: em có hoạt động L1 ĐANG MỞ và chưa có ca sau giờ nào đang chờ.
    if not exists (select 1 from bo_tro_de_xuat d where d.hoc_sinh_id = v_hs and d.mon = l.mon and d.trang_thai = 'da_duyet' and d.muc = 1 and d.dong_at is null) then
      raise exception '% không có hoạt động bổ trợ sau giờ (L1) đang mở — trưởng khối chốt ở Hồ sơ học tập trước.', v_ten;
    end if;
    if public._btnhe_da_co_tuan(v_hs, l.mon) then raise exception '% đang có ca sau giờ chưa xong — không khởi tạo ca thứ hai.', v_ten; end if;
  end loop;

  -- Trùng phòng: CẢNH BÁO, không chặn (spec §8.2) — đếm trên lịch phòng chung, TRƯỚC khi ghi ca này
  if nullif(trim(coalesce(p_phong, '')), '') is not null then
    select count(*), coalesce(jsonb_agg(jsonb_build_object('tieu_de', x.tieu_de, 'gio_bat_dau', to_char(x.gio_bat_dau, 'HH24:MI'), 'gio_ket_thuc', to_char(x.gio_ket_thuc, 'HH24:MI'), 'nguon', x.nguon) order by x.gio_bat_dau), '[]'::jsonb)
      into v_trung, v_trung_ds
      from public.fn_phong_kiem_trung(trim(p_phong), p_ngay, p_gio_bat_dau, v_kt) x;
  end if;

  insert into ca_bo_tro_nhe (lop_id, mon, khoi, kieu, ngay, gio_bat_dau, gio_ket_thuc, phong, truong_khoi_id, ta_id, created_by)
    values (p_lop, l.mon, l.khoi, p_kieu, p_ngay, p_gio_bat_dau, v_kt, nullif(trim(coalesce(p_phong, '')), ''), v_me, p_ta, public.jwt_uid())
    returning id into v_ca;

  foreach v_hs in array p_hs loop
    select d.id into v_dx from bo_tro_de_xuat d where d.hoc_sinh_id = v_hs and d.mon = l.mon and d.trang_thai = 'da_duyet' and d.muc = 1 and d.dong_at is null;
    insert into bo_tro_yeu (hoc_sinh_id, lop_id, mon, nguon, ly_do, trang_thai, muc, uu_tien, de_xuat_id)
      values (v_hs, p_lop, l.mon, 'nhe', 'Bổ trợ Nhẹ ' || to_char(p_ngay, 'DD/MM'), 'nhe_mo', 1, 2, v_dx)
      returning id into v_case;
    if public.fn_btnhe_fill_dang(v_case) = 0 then -- 11/11: dạng sau giờ = nhóm yếu trước (_sau_gio_dang)
      v_khong := v_khong || (select ho_ten from hoc_sinh where id = v_hs);
    end if;
    insert into buoi_hoc (loai, lop_id, ngay, thu, gio_bat_dau, gio_ket_thuc, phong, nguoi_day_tg, trang_thai, created_by, ca_bo_tro_nhe_id)
      values ('bo_tro_nhe', null, p_ngay, public._thu_cua_ngay(p_ngay), p_gio_bat_dau, v_kt, nullif(trim(coalesce(p_phong, '')), ''),
              v_me, 'mo', public.jwt_uid(), v_ca)
      returning id into v_buoi;
    insert into buoi_hoc_hs (buoi_hoc_id, hoc_sinh_id, bo_tro_yeu_id) values (v_buoi, v_hs, v_case);
  end loop;

  return jsonb_build_object('ca_id', v_ca, 'so_hs', cardinality(p_hs), 'em_khong_dang', to_jsonb(v_khong), 'trung_phong', v_trung, 'trung_ds', v_trung_ds);
end
$function$;

CREATE OR REPLACE FUNCTION public.fn_btnhe_diem_danh(p_bhh uuid, p_tt text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record; v_dau date := public._btnhe_dau_tuan();
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if not public.co_quyen_ghi('diem_danh_sau_gio') then
    raise exception 'Điểm danh ca Sau giờ chỉ Trang tích được. TA ghi chú; không có bài thì hệ thống tự điểm danh vắng.'; end if;
  if p_tt is null or p_tt not in ('co_mat', 'vang') then raise exception 'Điểm danh phải là co_mat | vang.'; end if;
  select hh.id, hh.diem_danh, hh.bo_tro_yeu_id, b.id as buoi_id, b.ngay, b.trang_thai, b.danh_gia_xong_at, cn.trang_thai as ca_tt
    into r from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
    left join ca_bo_tro_nhe cn on cn.id = b.ca_bo_tro_nhe_id
   where hh.id = p_bhh and b.loai = 'bo_tro_nhe';
  if r.id is null then raise exception 'Không phải buổi Bổ trợ sau giờ.'; end if;
  if r.diem_danh is not distinct from p_tt and (p_tt = 'co_mat' or r.trang_thai = 'huy') then return jsonb_build_object('diem_danh', p_tt, 'doi', false); end if;
  if r.danh_gia_xong_at is not null then raise exception 'Ca đã xong (có bài nộp) — không đổi điểm danh được.'; end if;

  if p_tt = 'co_mat' then
    if r.trang_thai = 'huy' then   -- đang huỷ vì vắng ⇒ mở lại
      if r.ca_tt = 'huy' or not exists (select 1 from bo_tro_yeu y join bo_tro_de_xuat d on d.id = y.de_xuat_id
                                         where y.id = r.bo_tro_yeu_id and d.trang_thai = 'da_duyet' and d.dong_at is null) then
        raise exception 'Ca đã bị huỷ, hoặc hoạt động bổ trợ của em đã đóng — không mở lại được; trưởng khối khởi tạo ca mới.'; end if;
      if exists (select 1 from buoi_hoc_hs x join buoi_hoc bb on bb.id = x.buoi_hoc_id
                  where x.bo_tro_yeu_id = r.bo_tro_yeu_id and bb.id <> r.buoi_id and bb.loai = 'bo_tro_nhe' and bb.trang_thai = 'mo' and bb.danh_gia_xong_at is null) then
        raise exception 'Em đã có buổi sau giờ khác đang mở — không mở lại buổi này được.'; end if;
      update buoi_hoc set trang_thai = 'mo', ly_do_huy = null, updated_at = now() where id = r.buoi_id;
      update bo_tro_yeu set trang_thai = 'nhe_mo', hoan_thanh_at = null, ket_qua = null, dong_boi = null, ghi_chu_dong = null
       where id = r.bo_tro_yeu_id and trang_thai = 'nhe_xong' and ket_qua = 'bo';
      update bo_tro_yeu_dang set dong_at = null where bo_tro_yeu_id = r.bo_tro_yeu_id and dong_at is not null
         and exists (select 1 from bo_tro_yeu y where y.id = r.bo_tro_yeu_id and y.trang_thai = 'nhe_mo');
    end if;
    update buoi_hoc_hs set diem_danh = 'co_mat' where id = p_bhh;
  else
    if r.trang_thai = 'mo' then
      update buoi_hoc set trang_thai = 'huy', ly_do_huy = 'Trang điểm danh vắng — ca sau giờ không bù', updated_at = now() where id = r.buoi_id;
    end if;
    update buoi_hoc_hs set diem_danh = 'vang', btyeu_che_do = null where id = p_bhh;
  end if;
  return jsonb_build_object('diem_danh', p_tt, 'doi', true);
end $function$;

CREATE OR REPLACE FUNCTION public.fn_btyeu_doi_level(p_case uuid, p_level integer, p_ly_do text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare y record; v_cu integer; v_huy integer := 0; v_rt integer := 0; v_ly text := nullif(trim(coalesce(p_ly_do, '')), '');
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if p_level not in (0, 1, 2, 3, 4) then raise exception 'Mức phải là 0–4.'; end if;
  select * into y from bo_tro_yeu where id = p_case;
  if y.id is null then raise exception 'Không thấy case.'; end if;
  if y.trang_thai <> 'dang_xu' then raise exception 'Case đã đóng — không đổi mức được.'; end if;
  select coalesce((select level from hs_level where hoc_sinh_id = y.hoc_sinh_id and mon = y.mon and loai = 'kien_thuc'), 0) into v_cu;
  if p_level = v_cu then return jsonb_build_object('level', v_cu, 'khong_doi', true); end if;
  if p_level = 0 and exists (select 1 from buoi_hoc_hs hh join buoi_hoc b on b.id = hh.buoi_hoc_id
                             where hh.bo_tro_yeu_id = p_case and b.loai = 'bo_tro_yeu' and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and hh.diem_danh = 'co_mat') then
    raise exception 'Em đang có ca đã điểm danh có mặt mà chưa đóng — TA hoàn tất ca đó trước rồi mới hạ L0.';
  end if;

  -- Log TRƯỚC (bằng chứng) — cùng khuôn duyetLevel (src/lib/danhgia.ts)
  insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
    values (y.hoc_sinh_id, y.mon, 'kien_thuc', v_cu, null, jsonb_build_object('nguon', 'doi_level_case', 'case_id', p_case), p_level,
            coalesce(v_ly, case when p_level = 0 then 'Hạ L0 — hết yếu, dừng bổ trợ' else 'Đổi mức bổ trợ' end), public.jwt_uid());
  if p_level = 0 then
    delete from hs_level where hoc_sinh_id = y.hoc_sinh_id and mon = y.mon and loai = 'kien_thuc'; -- L0 = không có dòng (§1.5)
    update buoi_hoc b set trang_thai = 'huy', ly_do_huy = 'Hạ L0 — dừng bổ trợ' || coalesce(': ' || v_ly, ''), updated_at = now()
      from buoi_hoc_hs hh where hh.buoi_hoc_id = b.id and hh.bo_tro_yeu_id = p_case and b.loai = 'bo_tro_yeu' and b.trang_thai = 'mo' and b.danh_gia_xong_at is null
        and hh.diem_danh is null;
    get diagnostics v_huy = row_count;
    update bai_test t set trang_thai = 'dong', dong_at = now()
      where t.loai = 'retest' and t.trang_thai = 'mo' and t.hoc_sinh_id = y.hoc_sinh_id
        and exists (select 1 from buoi_hoc_hs hh where hh.buoi_hoc_id = t.buoi_hoc_id and hh.bo_tro_yeu_id = p_case)
        and not exists (select 1 from bai_lam bl where bl.bai_test_id = t.id and bl.trang_thai = 'da_nop');
    get diagnostics v_rt = row_count;
    update bo_tro_yeu set trang_thai = 'hoan_thanh', hoan_thanh_at = now(), ket_qua = 'bo',
      ghi_chu_dong = concat_ws(' — ', 'Hạ L0 (hết yếu, dừng bổ trợ)', v_ly) where id = p_case;
  else
    insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (y.hoc_sinh_id, y.mon, 'kien_thuc', p_level, now())
      on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();
    if p_level >= 2 then   -- 03/12: mức thuộc HOẠT ĐỘNG
      update bo_tro_de_xuat set muc = p_level, updated_at = now() where case_id = p_case and trang_thai = 'da_duyet' and dong_at is null and muc <> p_level;
    end if;
    -- đơn vị của buổi đã xếp chưa học theo mức mới (L1 = 1 · L2+ = 4)
    update buoi_hoc_hs hh set don_vi = public._ca_bo_tro_don_vi('yeu', y.hoc_sinh_id, y.mon)
      from buoi_hoc b where b.id = hh.buoi_hoc_id and hh.bo_tro_yeu_id = p_case and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and hh.don_vi is not null;
  end if;
  return jsonb_build_object('level_cu', v_cu, 'level', p_level, 'buoi_huy', v_huy, 'retest_dong', v_rt, 'dong_case', p_level = 0);
end $function$;

CREATE OR REPLACE FUNCTION public.fn_ho_so_hoc_tap(p_hs uuid, p_mon text, p_so_tuan integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
    select distinct on (e.ma) e.ma, x.trang_thai, x.muc, x.duyet_at, x.case_id, x.dong_at, y.trang_thai as case_tt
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
                when dx.trang_thai = 'da_duyet' and dx.dong_at is null then 'dang_bo_tro'   /* 03/12: hoạt động đang mở, không còn theo tuần */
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
    'truong', v_truong,
    'ngay', public._ho_so_ngay(p_hs, p_mon));   -- 03/12 bổ trợ theo ngày: Mới nhất · Kế hoạch · Lịch sử bổ trợ · ghi chú (cùng MỘT lượt gọi)
end
$function$;

-- Em đang có ca sau giờ CHƯA XONG (đã khởi tạo, chưa có kết quả). Trước 03/12: "đã có ca trong tuần" (1 tuần 1 lần) — tên hàm giữ để 5 hàm gọi không phải đổi.
create or replace function public._btnhe_da_co_tuan(p_hs uuid, p_mon text)
returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select exists (select 1 from bo_tro_yeu y join buoi_hoc_hs hh on hh.bo_tro_yeu_id = y.id join buoi_hoc b on b.id = hh.buoi_hoc_id
                   join ca_bo_tro_nhe cn on cn.id = b.ca_bo_tro_nhe_id
                  where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.nguon = 'nhe' and y.trang_thai = 'nhe_mo' and cn.trang_thai <> 'huy')
$function$;

-- Hàng chờ Sau giờ: em có hoạt động L1 ĐANG MỞ mà chưa có ca đang chờ (không còn điều kiện tuần / "lớp đã khởi tạo tuần này").
create or replace function public.fn_btnhe_cho()
returns jsonb language sql stable security definer set search_path to 'public'
as $function$
  select coalesce(jsonb_agg(jsonb_build_object(
      'de_xuat_id', d.id, 'hoc_sinh_id', d.hoc_sinh_id, 'ho_ten', h.ho_ten, 'ma_hs', h.ma_hs, 'mon', d.mon, 'khoi', d.khoi,
      'lop_id', d.lop_id, 'ten_lop', l.ten_lop, 'nhom', d.nhom, 'uu_tien', d.uu_tien, 'ghi_chu', d.ghi_chu, 'duyet_at', d.duyet_at,
      'so_dang', (select count(*) from public._btnhe_dang_chot(d.hoc_sinh_id, d.mon)))
    order by d.mon, d.khoi, l.ten_lop, h.ho_ten), '[]'::jsonb)
    from bo_tro_de_xuat d join hoc_sinh h on h.id = d.hoc_sinh_id left join lop l on l.id = d.lop_id
   where d.trang_thai = 'da_duyet' and d.muc = 1 and d.dong_at is null
     and public.la_thanh_vien() and public._btnhe_duoc_tao(d.mon, d.khoi)
     and not public._btnhe_da_co_tuan(d.hoc_sinh_id, d.mon)
$function$;

create or replace function public.fn_btnhe_lop_cho()
returns table(lop_id uuid, ten_lop text, mon text, khoi text, so_em integer, so_cho integer)
language sql stable security definer set search_path to 'public'
as $function$
  with em as (
    select l.id as lop_id, l.ten_lop, l.mon, l.khoi, dx.hoc_sinh_id,
           not public._btnhe_da_co_tuan(dx.hoc_sinh_id, dx.mon) as cho
      from bo_tro_de_xuat dx join hoc_sinh_lop hl on hl.hoc_sinh_id = dx.hoc_sinh_id and hl.trang_thai = 'dang_hoc'
      join lop l on l.id = hl.lop_id and l.mon = dx.mon and l.trang_thai = 'dang_hoc'
     where dx.trang_thai = 'da_duyet' and dx.muc = 1 and dx.dong_at is null
       and public.la_thanh_vien() and public._btnhe_duoc_tao(l.mon, l.khoi)
  )
  select lop_id, ten_lop, mon, khoi, count(*)::int, count(*) filter (where cho)::int
    from em group by lop_id, ten_lop, mon, khoi
   order by mon, khoi, ten_lop
$function$;

-- Đổi mức từ Sau giờ (L1) lên L2–L4 = một lần CHỐT lại (đường duy nhất fn_bt_chot): huỷ hoạt động L1 (buổi chưa học), mở hoạt động mới.
create or replace function public.fn_btnhe_doi_muc(p_hs uuid, p_mon text, p_muc integer)
returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare v bo_tro_de_xuat; v_r jsonb; v_moi bo_tro_de_xuat;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if p_muc not in (2, 3, 4) then raise exception 'Chỉ đổi từ sau giờ (L1) lên L2, L3 hoặc L4.'; end if;
  select * into v from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null;
  if v.id is null or v.muc <> 1 then raise exception 'Em không đang ở bổ trợ sau giờ (L1) — không đổi mức ở đây.'; end if;
  v_r := public.fn_bt_chot(p_hs, p_mon, (select array_agg(n->>'ma') from jsonb_array_elements(v.nhom) n), p_muc, v.uu_tien,
                           'Đổi mức từ bổ trợ sau giờ (L1) lên L' || p_muc || case when v.ghi_chu <> '' then ' · ' || v.ghi_chu else '' end);
  select * into v_moi from bo_tro_de_xuat where id = (v_r->>'id')::uuid;
  return jsonb_build_object('de_xuat_id', v_moi.id, 'muc', p_muc, 'case_id', v_moi.case_id, 'so_dang', coalesce(v_moi.so_dang, 0), 'ca_sau_gio_con_mo', 0);
end $function$;

-- Không còn HẠN 14 ngày (§0b.3): màn Xếp lịch (bản đang chạy trên máy người dùng) vẫn gọi hàm này mỗi lần mở ⇒ giữ tên + chữ ký, không đóng case nào nữa.
-- Thân cũ (đóng case dang_xu quá 14 ngày qua _btyeu_dong_case_het_han) còn nguyên trong lịch sử migration; _btyeu_dong_case_het_han không đụng.
create or replace function public.fn_btyeu_het_han_xu_ly()
returns jsonb language sql stable security definer set search_path to 'public'
as $function$ select case when public.la_thanh_vien() then jsonb_build_object('dong', 0, 'tat', true) else jsonb_build_object('dong', 0) end $function$;

-- Lưới an toàn (job bt_muc_het_tuan giữ lịch cũ; fn_dbht_bang cũng gọi): mức về L0 khi em × môn không còn hoạt động mở / case mở. Trước 03/12: "hết lượt chốt tuần".
create or replace function public._bt_muc_het_tuan()
returns integer language plpgsql security definer set search_path to 'public'
as $function$
declare v_n int;
begin
  with het as (
    select l.hoc_sinh_id, l.mon, l.level from hs_level l
     where l.loai = 'kien_thuc'
       and not exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = l.hoc_sinh_id and y.mon = l.mon and y.trang_thai in ('dang_xu', 'nhe_mo'))
       and not exists (select 1 from bo_tro_de_xuat d where d.hoc_sinh_id = l.hoc_sinh_id and d.mon = l.mon and d.trang_thai = 'da_duyet' and d.dong_at is null)
  ), ghi as (
    insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
    select hoc_sinh_id, mon, 'kien_thuc', level, null, jsonb_build_object('nguon', 'khong_con_hoat_dong'), 0, 'Không còn hoạt động bổ trợ mở', null from het
    returning hoc_sinh_id, mon
  )
  delete from hs_level l using ghi g where l.hoc_sinh_id = g.hoc_sinh_id and l.mon = g.mon and l.loai = 'kien_thuc';
  get diagnostics v_n = row_count;
  return v_n;
end $function$;

-- Ghi vết lượt chốt: thêm thay đổi ĐÓNG / MỞ LẠI hoạt động (dong_kieu).
create or replace function public._btk_ghi_log()
returns trigger language plpgsql security definer set search_path to 'public'
as $function$
begin
  if tg_op = 'INSERT' or new.trang_thai is distinct from old.trang_thai or new.nhom is distinct from old.nhom
     or new.muc is distinct from old.muc or new.uu_tien is distinct from old.uu_tien or new.ghi_chu is distinct from old.ghi_chu
     or new.dong_kieu is distinct from old.dong_kieu then
    insert into bo_tro_de_xuat_log (de_xuat_id, actor, tt_cu, tt_moi, du_lieu)
    values (new.id, public.current_nhan_su_id(), case when tg_op = 'UPDATE' then old.trang_thai end, new.trang_thai,
            jsonb_build_object('nhom', new.nhom, 'muc', new.muc, 'uu_tien', new.uu_tien, 'ghi_chu', new.ghi_chu,
                               'ly_do_tra', new.ly_do_tra, 'case_id', new.case_id)
            || case when new.dong_kieu is not null then jsonb_build_object('dong_kieu', new.dong_kieu, 'dong_ly_do', new.dong_ly_do) else '{}'::jsonb end);
  end if;
  return new;
end $function$;

-- ════════════════════════════════════════════════════════════════════════════
-- C. QUYỀN — hàm nội bộ (_…) không cho client gọi thẳng; hàm màn gọi: chỉ người đã đăng nhập (mặc định của claude_build).
-- ════════════════════════════════════════════════════════════════════════════
revoke execute on function public._bt_duoc_chot(text, text)                      from public, anon, authenticated;
revoke execute on function public._bt_moc_bat()                                  from public, anon, authenticated;
revoke execute on function public._btk_nhom_chup(uuid, text, text[])             from public, anon, authenticated;
revoke execute on function public._btk_do_dang(uuid, uuid, text, text[])         from public, anon, authenticated;
revoke execute on function public._bt_em_da_co_mat(uuid)                         from public, anon, authenticated;
revoke execute on function public._bt_muc_ve_0(uuid, text, uuid, text)           from public, anon, authenticated;
revoke execute on function public._trg_bt_hd_sau_case()                          from public, anon, authenticated;
revoke execute on function public._bt_dong_hd(uuid, text, uuid)                  from public, anon, authenticated;
revoke execute on function public._bt_su_kien(uuid, text, timestamptz)           from public, anon, authenticated;
revoke execute on function public._bt_review_hs(text, text)                      from public, anon, authenticated;
revoke execute on function public._bt_lich_su_hs(uuid, text, date)               from public, anon, authenticated;
revoke execute on function public._ho_so_ngay(uuid, text)                        from public, anon, authenticated;
revoke all on public.bt_hoat_dong_v from public, anon;
grant select on public.bt_hoat_dong_v to authenticated;
