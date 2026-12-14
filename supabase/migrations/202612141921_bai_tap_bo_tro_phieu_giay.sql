-- BÀI TẬP BỔ TRỢ: Ô "HIỆN TRÊN APP HỌC SINH" + IN PHIẾU (Thùy 14/12 — bước 3 của đợt đổi logic; luật ở spec-luyen-de.md §0a + §6.5).
--   Thùy: "Giao bài tập này có tuỳ chọn hiện trên app của học sinh không — và vẫn phải có chế độ để in như bình thường." ·
--         "Bài tập bổ trợ chủ yếu là giao điện thoại, in giấy là option hỗ trợ học sinh." ·
--         "Làm giấy thì ko tính nhập DCS, vì cái này là phát về nhà cho học sinh."
--   ① HIỆN TRÊN APP (mặc định) — như cũ: nhóm treo trên app tới khi em nộp test. IN ĐƯỢC: phiếu giấy = lô luyện CHƯA LÀM kế tiếp của từng dạng,
--      tức đúng lô em sẽ gặp khi bấm "Luyện" trên app (fn_hs_bt_luyen_sinh trả lại lô đó) ⇒ giấy và app là một.
--   ② TẮT "hiện trên app" — chỉ phát PHIẾU GIẤY: dòng bt_nhom_treo sinh ra đã ĐÓNG (dong_kieu = 'giay', dong_at = giao_at) ⇒ không vào bất kỳ
--      danh sách / số đếm "đang treo" nào, không hiện trên app em, không có test; còn trong lịch sử (Hồ sơ 14 ngày) + Kho tài liệu để in lại.
--      (Thùy duyệt đề xuất này 14/12: giấy không chấm ⇒ không có gì đóng nó lại, nên không để treo.)
--   GIẤY KHÔNG CHẤM: không hàm nào ở đây nhận Đúng/Sai từ giấy. Kết quả chỉ đến từ bài em làm trên app.
--   Bảng: nới CHECK dong_kieu thêm 'giay' (không mất dữ liệu — bảng đang 0 dòng) · thêm cột bt_nhom_treo_bai.chi_giay. Không xoá gì.

-- ── 1. Bảng ──
alter table public.bt_nhom_treo drop constraint bt_nhom_treo_dong_kieu_ck;
alter table public.bt_nhom_treo add constraint bt_nhom_treo_dong_kieu_ck check (dong_kieu is null or dong_kieu in ('test', 'huy', 'giay'));
comment on column public.bt_nhom_treo.dong_kieu is
  'test = em nộp bài test của nhóm · huy = trưởng khối huỷ (có lý do) · giay = chỉ phát PHIẾU GIẤY, không hiện trên app: dòng sinh ra đã đóng (dong_at = giao_at), không tính là "treo"';

-- chi_giay = lô chỉ để IN (nhóm phiếu giấy, hoặc dạng không có câu làm được trên app) ⇒ app không bao giờ đưa lô này cho em.
alter table public.bt_nhom_treo_bai add column chi_giay boolean not null default false;
comment on column public.bt_nhom_treo_bai.chi_giay is 'true = lô sinh ra chỉ để in giấy (fn_bt_phieu_in): app không đưa lô này cho em. false = lô làm được trên app (em tự sinh, hoặc in sẵn rồi em làm tiếp trên app).';

-- ── 2. _bt_giao — thân chung của hai nút giao (hiện trên app · chỉ phiếu giấy). Đóng với client: chỉ hai hàm fn_ bên dưới gọi. ──
create or replace function public._bt_giao(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text, p_hien_app boolean)
 returns jsonb
 language plpgsql
 set search_path to 'public'
as $function$
declare
  v_lop record; v_me uuid := public.current_nhan_su_id(); v_nhom jsonb; v_kl uuid; e jsonb; v_id uuid; v_lan integer;
  v_moi integer := 0; v_nhac integer := 0; v_giay integer := 0; v_ra jsonb := '[]'::jsonb; v_dang text[]; v_la_giay boolean;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) giao bài tập bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);
  if v_nhom is null or jsonb_array_length(v_nhom) <> (select count(distinct x) from unnest(p_nhom) x) then
    raise exception 'Có nhóm không có trong bản đồ môn %.', p_mon; end if;

  -- giao (cả hai kiểu) vẫn là một lần trưởng khối đã xem em ⇒ em rời hàng việc tồn của ngày
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
  values (p_hs, p_mon, v_lop.khoi, 'chot', null, coalesce(btrim(p_ghi_chu), ''), v_me, 'tu_lam') returning id into v_kl;

  for e in select * from jsonb_array_elements(v_nhom) loop
    v_la_giay := false;
    select id into v_id from bt_nhom_treo where hoc_sinh_id = p_hs and mon = p_mon and ma_nhom = e->>'ma' and dong_at is null for update;
    if v_id is null then
      select g.dang into v_dang from public._bt_nhom_treo_dang_goi_y(p_hs, p_mon, array[e->>'ma']) g;
      if coalesce(p_hien_app, true) then
        insert into bt_nhom_treo (hoc_sinh_id, mon, khoi, lop_id, ma_nhom, nhom, dang, giao_boi)
        values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, e->>'ma', e, coalesce(v_dang, '{}'), v_me) returning id into v_id;
        v_moi := v_moi + 1;
      else   -- chỉ phiếu giấy: dòng sinh ra đã đóng — không treo, không lên app
        insert into bt_nhom_treo (hoc_sinh_id, mon, khoi, lop_id, ma_nhom, nhom, dang, giao_boi, dong_at, dong_kieu, dong_boi)
        values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, e->>'ma', e, coalesce(v_dang, '{}'), v_me, now(), 'giay', v_me) returning id into v_id;
        v_giay := v_giay + 1; v_la_giay := true;
      end if;
      v_lan := 1;
    else   -- nhóm ĐANG treo trên app: chọn lại (dù bật hay tắt ô hiện app) = nhắc lại, nhóm vẫn ở trên app
      select coalesce(max(lan), 0) + 1 into v_lan from bt_nhom_treo_giao where nhom_treo_id = v_id;
      v_nhac := v_nhac + 1;
    end if;
    insert into bt_nhom_treo_giao (nhom_treo_id, ket_luan_id, lan, nguoi) values (v_id, v_kl, v_lan, v_me);
    v_ra := v_ra || jsonb_build_object('id', v_id, 'ma', e->>'ma', 'ten', e->>'ten', 'lan', v_lan, 'giay', v_la_giay);
  end loop;
  return jsonb_build_object('ket_luan_id', v_kl, 'moi', v_moi, 'nhac_lai', v_nhac, 'giay', v_giay, 'nhom', v_ra);
end $function$;
revoke execute on function public._bt_giao(uuid, text, text[], text, boolean) from public, anon, authenticated;

-- ── 3. fn_bt_giao_bai_tap — GIỮ chữ ký: giao HIỆN TRÊN APP (như trước), thân chuyển vào _bt_giao ──
create or replace function public.fn_bt_giao_bai_tap(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text default null::text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  return public._bt_giao(p_hs, p_mon, p_nhom, p_ghi_chu, true);
end $function$;

-- ── 4. fn_bt_giao_phieu_giay — giao mà TẮT "hiện trên app học sinh": chỉ phát phiếu giấy ──
create or replace function public.fn_bt_giao_phieu_giay(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text default null::text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  return public._bt_giao(p_hs, p_mon, p_nhom, p_ghi_chu, false);
end $function$;

-- ── 5. fn_bt_phieu_in — NỘI DUNG PHIẾU GIẤY của các nhóm (một hay nhiều em), in lại bao nhiêu lần cũng ra đúng phiếu đó khi em chưa làm ──
--   Mỗi dạng của nhóm một lô 3 câu: còn lô CHƯA LÀM thì in đúng lô đó; hết thì sinh lô mới (né câu em đã gặp ở nhóm này, kể cả lần giao trước).
--   Nhóm đang treo trên app: chọn câu bằng bộ chọn của APP (trắc nghiệm trước, hết thì trả lời ngắn; chừa 2 câu cho test) ⇒ lô đó em làm tiếp được trên app.
--     Dạng không có câu làm được trên app (Hình mô hình, dạng chỉ có tự luận) ⇒ lấy bằng bộ chọn của GIẤY (mọi loại câu) và đánh dấu chi_giay.
--   Nhóm phiếu giấy: luôn bộ chọn của giấy, chi_giay.
--   Nhóm đã rời vì test / huỷ: không in (trả ở 'bo_qua'). Quyền: nhân sự xem được môn, hoặc được phân công lớp của em.
create or replace function public.fn_bt_phieu_in(p_nhom uuid[])
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  t bt_nhom_treo; d record; v_me uuid := public.current_nhan_su_id();
  v_nhanh text; v_cautbl text; v_lttbl text; v_tru text[]; v_caus text[]; v_bt uuid; v_giay boolean; v_chi_giay boolean; c text; i integer;
  v_dang jsonb; v_nhom jsonb := '[]'::jsonb; v_bo jsonb := '[]'::jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự in được phiếu bài tập.' using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chưa chọn nhóm nào để in.'; end if;
  if cardinality(p_nhom) > 300 then raise exception 'Mỗi lần in tối đa 300 nhóm.'; end if;

  for t in select x.* from bt_nhom_treo x where x.id = any(p_nhom) order by x.hoc_sinh_id, x.mon, x.giao_at, x.ma_nhom for update loop
    if not (public._mon_duoc_xem(t.mon) or exists (select 1 from phan_cong_lop pc where pc.lop_id = t.lop_id and pc.nhan_su_id = v_me)) then
      raise exception 'Không có quyền in bài tập môn % của lớp này.', t.mon using errcode = '42501'; end if;
    if t.dong_kieu in ('test', 'huy') then
      v_bo := v_bo || jsonb_build_object('id', t.id, 'ten', t.nhom->>'ten', 'ly_do', case t.dong_kieu when 'test' then 'em đã nộp test' else 'đã huỷ' end);
      continue;
    end if;
    v_giay := t.dong_kieu is not distinct from 'giay';
    v_dang := '[]'::jsonb;
    for d in select x.ma, x.o from unnest(t.dang) with ordinality x(ma, o) order by x.o loop
      v_nhanh := public._kho_nhanh_cua_dang(t.mon, d.ma);
      v_cautbl := public._kho_cau_tbl(t.mon, v_nhanh); v_lttbl := public._kho_lt_tbl(t.mon, v_nhanh);
      v_bt := null; v_chi_giay := null;
      select b.bai_test_id, b.chi_giay into v_bt, v_chi_giay from bt_nhom_treo_bai b
       where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = d.ma
         and not exists (select 1 from bai_lam bl where bl.bai_test_id = b.bai_test_id
                         and (bl.trang_thai = 'da_nop' or exists (select 1 from bai_lam_cau lc where lc.bai_lam_id = bl.id)))
       order by b.tao_at limit 1;
      if v_bt is null then
        -- né mọi câu em đã gặp ở nhóm này (mọi lần giao: treo trên app lẫn phiếu giấy)
        select coalesce(array_agg(distinct btc.ma_cau), '{}') into v_tru
          from bt_nhom_treo n2 join bt_nhom_treo_bai b on b.nhom_treo_id = n2.id join bai_test_cau btc on btc.bai_test_id = b.bai_test_id
         where n2.hoc_sinh_id = t.hoc_sinh_id and n2.mon = t.mon and n2.ma_nhom = t.ma_nhom and btc.ma_cau is not null;
        v_caus := '{}'; v_chi_giay := true;
        if not v_giay and v_nhanh is distinct from 'hinh_mo_hinh' then
          v_caus := public._btyeu_chon_cau_khac(v_cautbl, d.ma, null, v_tru, 3, 2); v_chi_giay := false;
        end if;
        if coalesce(array_length(v_caus, 1), 0) = 0 then
          v_caus := public._btyeu_chon_cau_giay(v_cautbl, d.ma, null, v_tru, 3, case when v_giay then 0 else 2 end); v_chi_giay := true;
        end if;
        if coalesce(array_length(v_caus, 1), 0) > 0 then
          insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai, buoi_hoc_id, created_by)
            values (null, t.lop_id, t.hoc_sinh_id, public._btyeu_today(), 'bo_tro', t.mon, 0, 'mo', null, public.jwt_uid()) returning id into v_bt;
          i := 0;
          foreach c in array v_caus loop
            i := i + 1; perform public._kho_snapshot_cau(v_bt, v_cautbl, v_lttbl, c, i, null);
          end loop;
          update bai_test set so_cau = i where id = v_bt;
          insert into bt_nhom_treo_bai (bai_test_id, nhom_treo_id, loai, ma_dang, chi_giay) values (v_bt, t.id, 'luyen', d.ma, v_chi_giay);
        end if;
      end if;
      v_dang := v_dang || jsonb_build_object('ma_dang', d.ma, 'ten', coalesce(public._kho_ten_dang(t.mon, d.ma), d.ma), 'bai_test_id', v_bt, 'chi_giay', v_chi_giay,
        'caus', coalesce((select jsonb_agg(jsonb_build_object('id', k.id, 'thu_tu', k.thu_tu, 'ma_cau', k.ma_cau, 'loai_cau', k.loai_cau,
                    'la_hinh_mh', public._btyeu_la_hinh_mh(k.ma_dang), 'noi_dung', k.noi_dung, 'lua_chon', k.lua_chon, 'anh_de', k.anh_de,
                    'dap_an_key', k.dap_an_key, 'loi_giai', k.loi_giai) order by k.thu_tu)
                  from bai_test_cau k where k.bai_test_id = v_bt), '[]'::jsonb));
    end loop;
    v_nhom := v_nhom || jsonb_build_object('hoc_sinh_id', t.hoc_sinh_id, 'mon', t.mon, 'khoi', t.khoi, 'lop_id', t.lop_id,
      'id', t.id, 'ten', t.nhom->>'ten', 'cha', t.nhom->>'cha', 'giay', v_giay, 'giao_at', t.giao_at, 'dang', v_dang);
  end loop;

  -- gom theo (em × môn): mỗi em một phiếu
  return jsonb_build_object(
    'ngay', public._btyeu_today(),
    'phieu', coalesce((select jsonb_agg(z.p order by z.ten_lop, z.ho_ten, z.mon) from (
        select s.ho_ten, g.mon, l.ten_lop,
               jsonb_build_object('hs', jsonb_build_object('id', s.id, 'ho_ten', s.ho_ten, 'ma_hs', s.ma_hs, 'khoi', g.khoi),
                                  'mon', g.mon, 'ten_lop', l.ten_lop, 'nhom', g.nhom) as p
          from (select (e.v->>'hoc_sinh_id')::uuid as hs, e.v->>'mon' as mon, min(e.v->>'khoi') as khoi, min(e.v->>'lop_id')::uuid as lop_id,
                       jsonb_agg(e.v - 'hoc_sinh_id' - 'mon' - 'khoi' - 'lop_id' order by e.o) as nhom
                  from jsonb_array_elements(v_nhom) with ordinality e(v, o) group by 1, 2) g
          join hoc_sinh s on s.id = g.hs left join lop l on l.id = g.lop_id) z), '[]'::jsonb),
    'bo_qua', v_bo);
end $function$;

-- ── 6. fn_bt_phieu_kho — Kho tài liệu › tab "Bài tập bổ trợ cá nhân": các LẦN GIAO bài tập bổ trợ trong khoảng ngày (mặc định 14 ngày gần nhất) ──
--   Một dòng = một lần giao cho một em (bo_tro_ket_luan hinh_thuc 'tu_lam'), kèm các nhóm của lần đó và trạng thái từng nhóm
--   (treo = đang trên app · giay = chỉ phiếu giấy · test / huy = đã rời). Chỉ đọc; in thì gọi fn_bt_phieu_in với id các nhóm.
create or replace function public.fn_bt_phieu_kho(p_mon text[] default null, p_tu date default null, p_den date default null)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_den date := coalesce(p_den, v_hn); v_tu date := coalesce(p_tu, coalesce(p_den, v_hn) - 13);
  v_a timestamptz; v_b timestamptz; v_mon text[];
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_tu > v_den or v_den - v_tu > 92 then raise exception 'Khoảng ngày không hợp lệ (tối đa 3 tháng).'; end if;
  v_a := v_tu::timestamp at time zone 'Asia/Ho_Chi_Minh'; v_b := (v_den + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh';
  -- môn: chỉ những môn người gọi xem được (và nằm trong p_mon nếu có truyền)
  select coalesce(array_agg(x.mon), '{}') into v_mon
    from (select distinct k.mon from bo_tro_ket_luan k where k.hinh_thuc = 'tu_lam' and k.kieu = 'chot' and k.tao_at >= v_a and k.tao_at < v_b) x
   where (p_mon is null or x.mon = any(p_mon)) and public._mon_duoc_xem(x.mon);
  return jsonb_build_object('tu', v_tu, 'den', v_den, 'giao', coalesce((
    select jsonb_agg(z.r order by z.tao_at desc) from (
      select k.tao_at, jsonb_build_object(
               'ket_luan_id', k.id, 'giao_at', k.tao_at, 'mon', k.mon, 'khoi', k.khoi, 'ghi_chu', k.ghi_chu, 'nguoi_ten', ns.ho_ten,
               'hs', jsonb_build_object('id', s.id, 'ho_ten', s.ho_ten, 'ma_hs', s.ma_hs), 'ten_lop', min(l.ten_lop),
               'nhom', jsonb_agg(jsonb_build_object('id', t.id, 'ten', t.nhom->>'ten', 'lan', g.lan,
                                   'tt', case when t.dong_at is null then 'treo' else t.dong_kieu end) order by t.ma_nhom)) as r
        from bo_tro_ket_luan k join bt_nhom_treo_giao g on g.ket_luan_id = k.id join bt_nhom_treo t on t.id = g.nhom_treo_id
        join hoc_sinh s on s.id = k.hoc_sinh_id left join nhan_su ns on ns.id = k.nguoi left join lop l on l.id = t.lop_id
       where k.hinh_thuc = 'tu_lam' and k.kieu = 'chot' and k.tao_at >= v_a and k.tao_at < v_b and k.mon = any(v_mon)
       group by k.id, s.id, ns.ho_ten
       order by k.tao_at desc limit 300) z), '[]'::jsonb));
end $function$;

-- ════════ HÀM CŨ — thân lấy từ định nghĩa ĐANG CHẠY (pg_get_functiondef 14/12), chỉ đổi đúng đoạn nêu ở từng mục; create or replace giữ nguyên quyền gọi ════════

-- ── A. fn_hs_bt_luyen_sinh — dạng còn lô chưa làm (kể cả lô vừa in giấy) thì trả lại đúng lô đó, không sinh lô mới ──
CREATE OR REPLACE FUNCTION public.fn_hs_bt_luyen_sinh(p_nhom_treo uuid, p_ma_dang text, p_so_cau integer DEFAULT 3)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hs uuid := public.my_hoc_sinh_id(); t bt_nhom_treo; v_nhanh text; v_cautbl text; v_lttbl text;
  v_tru text[]; v_caus text[]; v_bt uuid; i integer := 0; c text; v_n integer := greatest(1, least(coalesce(p_so_cau, 3), 10));
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  select * into t from bt_nhom_treo where id = p_nhom_treo;
  if t.id is null or t.hoc_sinh_id <> v_hs then raise exception 'Không phải bài tập bổ trợ của em.'; end if;
  if t.dong_at is not null then raise exception 'Nhóm này đã xong rồi.'; end if;
  if not (p_ma_dang = any(t.dang)) then raise exception 'Dạng không thuộc nhóm này.'; end if;
  v_nhanh := public._kho_nhanh_cua_dang(t.mon, p_ma_dang);
  if v_nhanh = 'hinh_mo_hinh' then raise exception 'Bài Hình theo mô hình làm trên GIẤY — em mang vở đến buổi bổ trợ của lớp nhé.'; end if;
  -- 14/12 (bước 3): dạng còn một lô em CHƯA trả lời câu nào (em mở rồi bỏ, hoặc thầy cô vừa in ra giấy — fn_bt_phieu_in) ⇒ trả lại ĐÚNG lô đó:
  -- phiếu giấy và app là cùng một lô, không sinh lô trống chồng lên nhau. Lô chỉ in giấy (chi_giay — có câu không làm được trên app) thì bỏ qua.
  select b.bai_test_id into v_bt from bt_nhom_treo_bai b
   where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = p_ma_dang and not b.chi_giay
     and not exists (select 1 from bai_lam bl where bl.bai_test_id = b.bai_test_id
                         and (bl.trang_thai = 'da_nop' or exists (select 1 from bai_lam_cau lc where lc.bai_lam_id = bl.id)))
   order by b.tao_at limit 1;
  if v_bt is not null then
    return jsonb_build_object('bai_test_id', v_bt, 'so_cau', (select bt.so_cau from bai_test bt where bt.id = v_bt), 'da_co', true);
  end if;
  v_cautbl := public._kho_cau_tbl(t.mon, v_nhanh); v_lttbl := public._kho_lt_tbl(t.mon, v_nhanh);
  -- câu đã gặp trong MỌI bài của nhóm (luyện + test) — né trước; CHỪA 2 câu của dạng cho test
  select coalesce(array_agg(distinct btc.ma_cau), '{}') into v_tru
    from bt_nhom_treo_bai b join bai_test_cau btc on btc.bai_test_id = b.bai_test_id where b.nhom_treo_id = t.id and btc.ma_cau is not null;
  v_caus := public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, null, v_tru, v_n, 2);
  if coalesce(array_length(v_caus, 1), 0) = 0 then   -- hết câu mới ⇒ ôn lại câu đã luyện của dạng (không lấy câu chừa)
    select coalesce(array_agg(s.ma_cau), '{}') into v_caus from (
      select btc.ma_cau from bt_nhom_treo_bai b join bai_test_cau btc on btc.bai_test_id = b.bai_test_id
       where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = p_ma_dang and btc.ma_cau is not null
       group by btc.ma_cau order by random() limit v_n) s;
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 and coalesce(array_length(public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, null, v_tru, 1, 0), 1), 0) > 0 then
    raise exception 'Dạng này còn quá ít câu trong kho để tách bài luyện và bài test — em bấm Test luôn nhé.';
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 then raise exception 'Dạng này chưa có câu làm được trên app — em hỏi thầy cô ở buổi bổ trợ của lớp nhé.'; end if;

  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai, buoi_hoc_id)
    values (null, t.lop_id, v_hs, public._btyeu_today(), 'bo_tro', t.mon, 0, 'mo', null) returning id into v_bt;
  foreach c in array v_caus loop
    i := i + 1; perform public._kho_snapshot_cau(v_bt, v_cautbl, v_lttbl, c, i, null);
  end loop;
  update bai_test set so_cau = i where id = v_bt;
  insert into bt_nhom_treo_bai (bai_test_id, nhom_treo_id, loai, ma_dang) values (v_bt, t.id, 'luyen', p_ma_dang);
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', i);
end $function$;

-- ── B. _bt_nhom_treo_ds — so_lo của dạng = số lô em CÓ trả lời (lô in sẵn chưa làm không tính là đã luyện) ──
CREATE OR REPLACE FUNCTION public._bt_nhom_treo_ds(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with hn as (select (now() at time zone 'Asia/Ho_Chi_Minh')::date as d),
  nt as (
    select t.* from bt_nhom_treo t
     where t.hoc_sinh_id = p_hs and (p_mon is null or t.mon = p_mon)
       and (t.dong_at is null or t.dong_at >= now() - interval '14 days')
  ),
  -- bài em đã làm cho nhóm: số câu đã trả lời / đúng
  bai as (
    select b.nhom_treo_id, b.loai, b.ma_dang, b.bai_test_id, bt.created_at, bl.trang_thai, bl.nop_at,
           (select count(*) from bai_lam_cau c where c.bai_lam_id = bl.id)::int as tra_loi,
           (select count(*) from bai_lam_cau c where c.bai_lam_id = bl.id and c.verdict = 'correct')::int as dung,
           bt.so_cau
      from bt_nhom_treo_bai b join nt on nt.id = b.nhom_treo_id
      join bai_test bt on bt.id = b.bai_test_id
      left join bai_lam bl on bl.bai_test_id = b.bai_test_id and bl.hoc_sinh_id = p_hs
  ),
  the as (
    select nt.*, (select coalesce(max(g.lan), 1) from bt_nhom_treo_giao g where g.nhom_treo_id = nt.id) as lan,
           (select max(g.tao_at) from bt_nhom_treo_giao g where g.nhom_treo_id = nt.id) as nhac_at
      from nt
  )
  select jsonb_build_object(
    'treo', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'mon', t.mon, 'ma', t.ma_nhom, 'ten', t.nhom->>'ten', 'cha', t.nhom->>'cha',
        'giao_at', t.giao_at, 'so_ngay', (select d from hn) - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
        'lan', t.lan, 'nhac_at', t.nhac_at, 'giao_ten', (select n.ho_ten from nhan_su n where n.id = t.giao_boi),
        'dang', coalesce((select jsonb_agg(jsonb_build_object(
                   'ma_dang', d.ma, 'ten', public._kho_ten_dang(t.mon, d.ma),
                   'so_lo', (select count(*) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma and x.tra_loi > 0)::int,   -- 14/12: lô in sẵn / mở rồi bỏ không tính là "đã luyện"
                   'tra_loi', (select coalesce(sum(x.tra_loi), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma)::int,
                   'dung', (select coalesce(sum(x.dung), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma)::int)
                 order by d.o) from unnest(t.dang) with ordinality d(ma, o)), '[]'::jsonb),
        'luyen_gan_nhat', (select max(x.created_at) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.tra_loi > 0),
        'so_dang_da_luyen', (select count(distinct x.ma_dang) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.tra_loi > 0)::int,
        'luyen_tra_loi', (select coalesce(sum(x.tra_loi), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen')::int,
        'luyen_dung', (select coalesce(sum(x.dung), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen')::int,
        'test', (select jsonb_build_object('bai_test_id', x.bai_test_id, 'so_cau', x.so_cau, 'tra_loi', x.tra_loi)
                   from bai x where x.nhom_treo_id = t.id and x.loai = 'test' and x.trang_thai is distinct from 'da_nop' order by x.created_at desc limit 1),
        -- VÌ SAO có bài: câu SAI của dạng trong nhóm, ở bài có tính đo, 30 ngày trước lần giao đầu (mỗi bài một dòng)
        'vi_sao', coalesce((select jsonb_agg(v order by v->>'ngay' desc) from (
            select jsonb_build_object('bai_test_id', bt.id, 'ngay', bt.ngay, 'loai', bt.loai, 'luyen_de', bt.luyen_de,
                     'ten', coalesce(tl.ten, case bt.loai when 'et' then 'ET' when 'btvn' then 'BTVN' when 'giao_trinh' then 'Bài trên lớp' when 'de_thi' then 'Đề' else bt.loai end),
                     'so_sai', count(*), 'cau', array_agg(btc.thu_tu order by btc.thu_tu)) as v
              from bai_lam bl join bai_test bt on bt.id = bl.bai_test_id
              join bai_lam_cau c on c.bai_lam_id = bl.id and c.verdict in ('wrong', 'partial')
              join bai_test_cau btc on btc.id = c.bai_test_cau_id and btc.ma_dang = any(t.dang)
              left join tai_lieu tl on tl.id = bt.nguon_tai_lieu_id
             where bl.hoc_sinh_id = p_hs and bt.mon = t.mon
               and bt.loai in ('et', 'de_thi', 'btvn', 'giao_trinh', 'bo_tro_test', 'retest', 'bu_test', 'htd_test')
               and coalesce(bl.nop_at, bl.bat_dau_at) between t.giao_at - interval '30 days' and t.giao_at
             group by bt.id, bt.ngay, bt.loai, bt.luyen_de, tl.ten
             order by bt.ngay desc limit 5) z), '[]'::jsonb))
      order by t.giao_at, t.ma_nhom) from the t where t.dong_at is null), '[]'::jsonb),
    'xong', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'mon', t.mon, 'ten', t.nhom->>'ten', 'giao_at', t.giao_at, 'dong_at', t.dong_at, 'dong_kieu', t.dong_kieu,
        'dong_ly_do', t.dong_ly_do, 'lan', t.lan,
        'so_ngay', (t.dong_at at time zone 'Asia/Ho_Chi_Minh')::date - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
        'test_dung', (select x.dung from bai x where x.bai_test_id = t.dong_bai_test_id),
        'test_tong', (select x.so_cau from bai x where x.bai_test_id = t.dong_bai_test_id))
      order by t.dong_at desc) from the t where t.dong_at is not null), '[]'::jsonb))
$function$;

-- ── C. fn_hs_bai_tap_bo_tro — bỏ nhóm phiếu giấy khỏi danh sách trả cho em (phần buổi bổ trợ của lớp giữ nguyên, chờ bước 5) ──
CREATE OR REPLACE FUNCTION public.fn_hs_bai_tap_bo_tro()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_hs uuid := public.my_hoc_sinh_id(); v_ds jsonb;
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  -- + buổi bổ trợ của lớp (tự nguyện, spec §7): khung hằng tuần của lớp luyện đề em đang học — chỉ để em biết lịch
  -- 14/12 (bước 3): nhóm chỉ phát PHIẾU GIẤY (dong_kieu = 'giay' — trưởng khối tắt "hiện trên app học sinh") KHÔNG trả về cho em
  v_ds := public._bt_nhom_treo_ds(v_hs, null);
  v_ds := jsonb_set(v_ds, '{xong}', coalesce((select jsonb_agg(x.e order by x.o) from jsonb_array_elements(v_ds->'xong') with ordinality x(e, o)
                                               where x.e->>'dong_kieu' <> 'giay'), '[]'::jsonb));
  return v_ds || jsonb_build_object('buoi', coalesce((
    select jsonb_agg(public._lop_bo_tro_lich_json(l.id) || jsonb_build_object('ten_lop', l.ten_lop, 'mon', l.mon) order by l.mon)
      from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
     where hl.hoc_sinh_id = v_hs and hl.trang_thai = 'dang_hoc' and l.giai_doan = 'luyen_de'
       and exists (select 1 from lop_bo_tro_lich k where k.lop_id = l.id and k.hieu_luc_den is null)), '[]'::jsonb));
end $function$;

-- ── D. fn_bt_nhom_treo_lop — nhóm phiếu giấy đứng ngoài mọi số "treo / mới giao" của lớp; luyện gần nhất chỉ tính bài em có trả lời ──
CREATE OR REPLACE FUNCTION public.fn_bt_nhom_treo_lop(p_mon text, p_lop uuid DEFAULT NULL::uuid, p_cua_toi boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_t2 timestamptz := ((v_hn - (extract(isodow from v_hn)::int - 1))::timestamp at time zone 'Asia/Ho_Chi_Minh');   -- 00:00 thứ Hai tuần này
  v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not coalesce(p_cua_toi, false) and not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  with lp as (select l.id, l.ten_lop, l.khoi, l.mon from lop l
               where l.trang_thai = 'dang_hoc' and (p_mon is null or l.mon = p_mon) and (p_lop is null or l.id = p_lop)
                 -- 14/12: không còn "lớp luyện đề" — lớp hiện ở đây khi CÓ bài tập bổ trợ (đang treo, hoặc giao / rời trong tuần) hoặc có khung buổi bổ trợ
                 and (l.id = p_lop
                      or exists (select 1 from bt_nhom_treo t where t.lop_id = l.id and t.mon = l.mon and t.dong_kieu is distinct from 'giay' and (t.dong_at is null or t.dong_at >= v_t2 or t.giao_at >= v_t2))
                      or exists (select 1 from lop_bo_tro_lich k where k.lop_id = l.id and k.hieu_luc_den is null))
                 and (p_mon is not null or coalesce(p_cua_toi, false))
                 and (not coalesce(p_cua_toi, false)
                      or exists (select 1 from phan_cong_lop pc where pc.lop_id = l.id and pc.nhan_su_id = public.current_nhan_su_id()))),
  nt as (select t.*, lp.ten_lop from bt_nhom_treo t join lp on lp.id = t.lop_id and lp.mon = t.mon where t.dong_kieu is distinct from 'giay' and (t.dong_at is null or t.dong_at >= v_t2 or t.giao_at >= v_t2)),
  mo as (select * from nt where dong_at is null),
  em as (
    select m.hoc_sinh_id, m.mon, m.lop_id, m.ten_lop, count(*) as so_treo, max(v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) as lau_nhat,
           jsonb_agg(jsonb_build_object('id', m.id, 'ten', m.nhom->>'ten', 'ngay', v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
                      'lan', (select max(g.lan) from bt_nhom_treo_giao g where g.nhom_treo_id = m.id))
                     order by m.giao_at) as nhom,
           (select max(bt.created_at) from bt_nhom_treo_bai b join bai_test bt on bt.id = b.bai_test_id
              where b.nhom_treo_id in (select m2.id from mo m2 where m2.hoc_sinh_id = m.hoc_sinh_id and m2.mon = m.mon)
                -- 14/12 (bước 3): chỉ bài em CÓ trả lời — lô thầy cô in sẵn ra giấy không phải "em vừa luyện"
                and exists (select 1 from bai_lam bl join bai_lam_cau lc on lc.bai_lam_id = bl.id where bl.bai_test_id = b.bai_test_id)) as luyen_gan_nhat
      from mo m group by m.hoc_sinh_id, m.mon, m.lop_id, m.ten_lop
  ),
  go as (select hoc_sinh_id, mon, count(*) as n from nt where dong_kieu = 'test' and dong_at >= v_t2 group by 1, 2)
  select jsonb_build_object(
    'tinh_at', now(), 'tuan_tu', (v_t2 at time zone 'Asia/Ho_Chi_Minh')::date,
    'lop', coalesce((select jsonb_agg(jsonb_build_object(
        'lop_id', lp.id, 'ten_lop', lp.ten_lop, 'khoi', lp.khoi, 'mon', lp.mon,
        'dang_treo', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_at is null),
        'dau_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.giao_at < v_t2 and (t.dong_at is null or t.dong_at >= v_t2)),
        'go_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_kieu = 'test' and t.dong_at >= v_t2),
        'huy_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_kieu = 'huy' and t.dong_at >= v_t2),
        'moi_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.giao_at >= v_t2 and t.dong_kieu is distinct from 'giay'),
        'lau_nhat', (select max(v_hn - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_at is null),
        'lich', public._lop_bo_tro_lich_json(lp.id))   -- buổi bổ trợ hằng tuần của lớp (mig 202612042140), null = chưa đặt
      order by lp.ten_lop) from lp), '[]'::jsonb),
    'em', coalesce((select jsonb_agg(jsonb_build_object(
        'hoc_sinh_id', e.hoc_sinh_id, 'mon', e.mon, 'ho_ten', s.ho_ten, 'ma_hs', s.ma_hs, 'lop_id', e.lop_id, 'ten_lop', e.ten_lop,
        'so_treo', e.so_treo, 'lau_nhat', e.lau_nhat, 'nhom', e.nhom, 'luyen_gan_nhat', e.luyen_gan_nhat, 'go_tuan', coalesce(g.n, 0))
      order by e.so_treo desc, e.lau_nhat desc, s.ho_ten) from em e join hoc_sinh s on s.id = e.hoc_sinh_id left join go g on g.hoc_sinh_id = e.hoc_sinh_id and g.mon = e.mon), '[]'::jsonb),
    'nhom', coalesce((select jsonb_agg(jsonb_build_object('ma', x.ma_nhom, 'mon', x.mon, 'ten', x.ten, 'so_em', x.n, 'lau_nhat', x.lau, 'lop', x.lops) order by x.n desc, x.lau desc)
        from (select m.ma_nhom, m.mon, min(m.nhom->>'ten') as ten, count(*) as n, max(v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) as lau,
                     array_agg(distinct m.ten_lop) as lops from mo m group by m.ma_nhom, m.mon) x), '[]'::jsonb)
  ) into v;
  return v;
end $function$;

-- ── E. fn_bt_huy_nhom — câu báo riêng cho nhóm phiếu giấy (vốn không treo nên không có gì để huỷ) ──
CREATE OR REPLACE FUNCTION public.fn_bt_huy_nhom(p_id uuid, p_ly_do text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t bt_nhom_treo; v_ly text := nullif(btrim(coalesce(p_ly_do, '')), ''); v_me uuid := public.current_nhan_su_id(); v_kl uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_ly is null then raise exception 'Phải ghi lý do huỷ.'; end if;
  select * into t from bt_nhom_treo where id = p_id for update;
  if t.id is null then raise exception 'Không thấy nhóm bài tập bổ trợ.'; end if;
  if not public._bt_duoc_chot(t.mon, t.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) huỷ bài tập bổ trợ.', t.khoi, t.mon using errcode = '42501'; end if;
  if t.dong_at is not null then raise exception 'Nhóm này đã rời danh sách (%).', case t.dong_kieu when 'test' then 'em đã nộp test' when 'giay' then 'chỉ phát phiếu giấy, không treo' else 'đã huỷ' end; end if;
  update bt_nhom_treo set dong_at = now(), dong_kieu = 'huy', dong_boi = v_me, dong_ly_do = v_ly where id = p_id;
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
  values (t.hoc_sinh_id, t.mon, t.khoi, 'huy', null, (t.nhom->>'ten') || ' — ' || v_ly, v_me, 'tu_lam') returning id into v_kl;
  return jsonb_build_object('id', p_id, 'ket_luan_id', v_kl);
end $function$;
