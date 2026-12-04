-- ============================================================================
-- 202612041953 — luyen_de_btvn_ca_de_nhap_thay  (spec-luyen-de.md §2, §3, §4 — đợt 1 việc 3 và 6)
-- ----------------------------------------------------------------------------
-- VÌ SAO:
--   (A) BTVN từ đề của lớp luyện đề phải làm kiểu "cả đề rồi nộp" (đáp án lộ SAU khi nộp, một lần nộp, máy chủ chấm) nhưng vẫn
--       LÀ BTVN khi tính đo / hạn nộp / đóng việc. Trước migration này "làm kiểu thi" được nhận ra bằng LOẠI bài
--       (et · de_thi · bo_tro_test · retest · thi_thu) nên BTVN chỉ đi được màn chấm-từng-câu, đáp án lộ ngay từng câu.
--       ⇒ Tách CÁCH LÀM khỏi LOẠI BÀI: bài có nhãn `bai_test.luyen_de` thì làm kiểu thi, loại vẫn là `btvn`.
--   (B) Em không có máy trong buổi ⇒ trợ giảng nhập thay theo bài giấy, bài ghi rõ người nhập (cột ở mig 202612041951).
--
-- LÀM GÌ:
--   1. Năm hàm ĐANG CHẠY được thay bằng bản sinh từ chính thân hàm đang chạy, chỉ thêm đúng các chỗ sau (không đổi gì khác):
--      · `_trg_bai_lam_thi` · `_trg_bai_lam_cau_thi`: bài có nhãn luyen_de ⇒ luật bài thi (nộp chỉ qua et_nop, nộp rồi không sửa,
--        điểm do máy chủ chấm).
--      · `et_de`: bài có nhãn luyen_de của lớp em ⇒ trả đề đã lọc đáp án.
--      · `_btvn_app_tu_dong` (tự đóng BTVN app đúng giờ hết hạn, Thùy 04/11): nhận thêm BTVN là đề của lớp luyện đề ở MỌI khối
--        (trước chỉ cấp 3) — đây là chỗ "BTVN là đề ⇒ không sinh việc chấm" của spec §4; với bài làm kiểu thi, "có làm" = ĐÃ NỘP;
--        không tự gán thái độ "Chưa nghiêm túc" khi em để trống câu (chờ Thùy quyết, spec §13).
--      · `fn_de_thi_ket_qua`: trả thêm `luyen_de`, `deadline` và người nhập thay của từng em.
--   2. `fn_luyen_de_giao(…, 'btvn')`: một lượt gọi = bản gán BTVN của buổi (in được) + bài làm cả đề trên app, không khoá giờ,
--      hạn = luật hạn BTVN đang chạy (`han_nop_bai_test`), nhãn `luyen_de = 'btvn'`. Dùng lại `fn_de_thi_gan` + `fn_de_thi_mo`.
--   3. `fn_luyen_de_luot(đề)`: các lượt luyện đề của một đề (trên lớp + BTVN) kèm số em đã nộp — một lượt gọi cho màn đề.
--   4. `fn_luyen_de_phieu(bài, em)` + `fn_luyen_de_nhap_thay(bài, em, đáp án)`: phiếu nhập thay (khung câu + phần em đã tô dở) và
--      ghi thay: kiểm dạng từng đáp án, nộp + chấm trong CÙNG giao dịch, ghi người nhập. Chỉ cho đề làm TRÊN LỚP.
--
-- QUYỀN: hàm thay bằng `create or replace` giữ nguyên chủ + quyền đang có. Hàm mới: revoke public/anon, grant authenticated.
-- MẤT GÌ: không xoá gì. Thu hẹp duy nhất: học sinh không tự chấm / tự nộp thẳng được bài có nhãn luyen_de (cố ý).
-- ============================================================================

-- ── 1) Hàm đang chạy — bản sinh từ thân hàm hiện hành + chỗ thêm cho "làm kiểu thi" ──────────────────────────
CREATE OR REPLACE FUNCTION public._trg_bai_lam_thi()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare v_loai text; v_ld text; v_thi boolean;
begin
  if current_user not in ('authenticated', 'anon') or public.la_thanh_vien() then return new; end if;
  select loai, luyen_de into v_loai, v_ld from bai_test where id = new.bai_test_id;
  v_thi := v_loai in ('et', 'de_thi', 'bo_tro_test', 'retest', 'thi_thu') or v_ld is not null;   -- luyện đề: BTVN từ đề cũng làm kiểu thi (cả đề rồi nộp)
  if tg_op = 'INSERT' then
    new.bat_dau_at := now();                                   -- giờ bắt đầu do server đóng, HS không tự đặt
    if v_thi then new.trang_thai := 'dang_lam'; new.nop_at := null; end if;
    return new;
  end if;
  new.bat_dau_at := old.bat_dau_at; new.bai_test_id := old.bai_test_id;
  new.hoc_sinh_id := old.hoc_sinh_id; new.bien_the := old.bien_the;
  if v_thi then     -- nộp bài THI chỉ qua et_nop
    new.trang_thai := old.trang_thai; new.nop_at := old.nop_at;
  end if;
  return new;
end $function$;

CREATE OR REPLACE FUNCTION public._trg_bai_lam_cau_thi()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare v_loai text; v_ld text; v_tt text; v_bd timestamptz; v_phut int;
begin
  if current_user not in ('authenticated', 'anon') or public.la_thanh_vien() then return new; end if;
  select bt.loai, bt.luyen_de, bl.trang_thai, bl.bat_dau_at, bt.thoi_gian_phut into v_loai, v_ld, v_tt, v_bd, v_phut
  from bai_lam bl join bai_test bt on bt.id = bl.bai_test_id where bl.id = new.bai_lam_id;
  if v_loai is null or (v_loai not in ('et', 'de_thi', 'bo_tro_test', 'retest', 'thi_thu') and v_ld is null) then return new; end if;   -- v_ld: bài luyện đề làm kiểu thi
  if v_tt <> 'dang_lam' then raise exception 'Bài đã nộp — không sửa được nữa' using errcode = 'check_violation'; end if;
  if v_phut is not null and now() > v_bd + make_interval(mins => v_phut + 2) then  -- ân hạn 2' cho mạng chậm
    raise exception 'Hết giờ làm bài' using errcode = 'check_violation';
  end if;
  if tg_op = 'INSERT' then new.verdict := null; new.diem := null; new.cham_boi := null;
  else new.verdict := old.verdict; new.diem := old.diem; new.cham_boi := old.cham_boi; end if;  -- chấm là việc của server
  return new;
end $function$;

CREATE OR REPLACE FUNCTION public.et_de(p_bai_test uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_bien_the smallint;
begin
  select bl.bien_the into v_bien_the from bai_lam bl
  where bl.bai_test_id = p_bai_test and bl.hoc_sinh_id = public.my_hoc_sinh_id();
  v_bien_the := coalesce(v_bien_the, 1);

  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', bc.id, 'thu_tu', bc.thu_tu, 'loai_cau', bc.loai_cau,
      'noi_dung', bc.noi_dung, 'lua_chon', bc.lua_chon, 'anh_de', bc.anh_de,
      'menh_de', (select jsonb_agg(jsonb_build_object('noi_dung', m->>'noi_dung'))
                  from jsonb_array_elements(coalesce(bc.menh_de, '[]'::jsonb)) m),
      'ma_dang', bc.ma_dang, 'ly_thuyet', bc.ly_thuyet, 'diem', bc.diem,
      'phan', bc.phan, 'kieu_nhap', bc.kieu_nhap, 'ngu_lieu', bc.ngu_lieu
    ) order by bc.thu_tu)
    from bai_test_cau bc join bai_test bt on bt.id = bc.bai_test_id
    where bc.bai_test_id = p_bai_test and bc.bien_the = v_bien_the
      and (((bt.loai in ('et', 'de_thi') or bt.luyen_de is not null) and public.hs_o_lop(bt.lop_id))
           or (bt.loai in ('bo_tro_test', 'retest', 'thi_thu') and bt.hoc_sinh_id = public.my_hoc_sinh_id()))
  ), '[]'::jsonb);
end $function$;

CREATE OR REPLACE FUNCTION public._btvn_app_tu_dong()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  r record; h record;
  v_dong int := 0; v_tre int := 0; v_hs int := 0; v_rut int := 0; v_n int; v_doi boolean;
  v_ly_do constant text := 'Máy tự rút (Thùy 04/11): BTVN app cấp 3 tự đóng đúng giờ hết hạn — TA không cần đóng';
begin
  for r in
    select b.id, b.lop_id, b.ngay, b.btvn_dong_at, t.id as test_id, t.deadline, t.luyen_de,
           greatest(t.so_cau, (select count(distinct c.thu_tu) from bai_test_cau c where c.bai_test_id = t.id))::int as so_cau
      from buoi_hoc b
      join lop l on l.id = b.lop_id
      join lateral (select bt.* from bai_test bt
                     where bt.lop_id = b.lop_id and bt.ngay = b.ngay and bt.loai = 'btvn' and bt.hoc_sinh_id is null
                     order by bt.created_at desc limit 1) t on true
     where b.loai = 'thuong' and b.trang_thai <> 'huy'
       and (l.khoi in ('10', '11', '12') or t.luyen_de is not null)   -- cấp 3 · hoặc BTVN là ĐỀ của lớp luyện đề (mọi khối, spec-luyen-de §4)
       and t.deadline is not null and t.deadline <= now()
       -- chưa đóng · hoặc MÁY đã đóng (giờ đóng = đúng giờ hạn). Buổi TA tự đóng ⇒ giữ nguyên quyết định của TA, không nhận bài muộn tự động.
       and (b.btvn_dong_at is null or b.btvn_dong_at = t.deadline)
       and b.ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date - 30
       -- có bài nộp ẢNH ⇒ TA phải chấm ảnh, để TA đóng như cũ
       and not exists (select 1 from btvn_nop n where n.buoi_hoc_id = b.id)
       -- chưa em nào làm trên app ⇒ nhiều khả năng lớp làm GIẤY, không tự gán "Không làm bài" cho cả lớp
       and exists (select 1 from bai_lam bl join bai_lam_cau x on x.bai_lam_id = bl.id
                    where bl.bai_test_id = t.id and x.dap_an_hs is not null)
  loop
    -- ⓪ Buổi CHƯA có lưới chấm BTVN (lưới vốn chỉ dựng khi TA mở tab chấm) ⇒ dựng như màn chấm (syncDocProblems: chưa có ô nào ⇒
    --    mỗi câu 1 ô, gắn ma_cau + dạng = dạng bài bản đồ mới nếu có, không thì dang_chinh). Câu lấy từ BÀI APP (biến thể 1 theo thứ tự),
    --    vốn sinh từ phiếu BTVN của buổi. Đã có ô ⇒ không đụng (lưới bám phiếu là việc của màn chấm).
    if not exists (select 1 from gami_session_problems sp where sp.buoi_hoc_id = r.id and sp.phase = 'btvn') then
      insert into gami_session_problems (buoi_hoc_id, phase, problem_no, ma_cau, ma_dang)
      select r.id, 'btvn', (row_number() over (order by x.thu_tu))::int, x.ma_cau,
             coalesce((select d.ma_dang from fn_bdm_dang_cua_cau(array[x.ma_cau]) d limit 1),
                      (select k.dang_chinh from (select q.dang_chinh from dai_cau_hoi q where q.ma_cau = x.ma_cau union all
                                                 select q.dang_chinh from hgt_cau_hoi q where q.ma_cau = x.ma_cau union all
                                                 select q.dang_chinh from khtn_cau_hoi q where q.ma_cau = x.ma_cau union all
                                                 select q.dang_chinh from vatly_cau_hoi q where q.ma_cau = x.ma_cau union all
                                                 select q.dang_chinh from hoahoc_cau_hoi q where q.ma_cau = x.ma_cau union all
                                                 select q.dang_chinh from hinh_hoc_cau_hoi q where q.ma_cau = x.ma_cau) k limit 1))
        from (select distinct on (bc.thu_tu) bc.thu_tu, bc.ma_cau from bai_test_cau bc
               where bc.bai_test_id = r.test_id and bc.bien_the = 1 and bc.ma_cau is not null order by bc.thu_tu) x
      on conflict (buoi_hoc_id, phase, problem_no) do nothing;
    end if;

    -- ① Đổ kết quả app vào lưới (kể cả khi đã đóng — bài làm sau hạn vẫn vào, tính nộp muộn) + trạng thái của em làm HẾT
    perform public._btvn_online_dong_bo_core(r.id, true);
    v_doi := false;

    -- ② Trạng thái nộp + thái độ của em CÓ MẶT (hoặc có bài làm) theo bài làm app — chỉ điền chỗ còn TRỐNG,
    --    và nâng "Không làm bài" → nộp khi em làm sau đó (Thùy 04/11: "vẫn cho làm, nhưng tính là nộp muộn").
    for h in
      with hs as (
        select x.hoc_sinh_id from buoi_hoc_hs x where x.buoi_hoc_id = r.id and x.diem_danh = 'co_mat'
        union
        select bl.hoc_sinh_id from bai_lam bl
         where bl.bai_test_id = r.test_id
           and exists (select 1 from buoi_hoc_hs x where x.buoi_hoc_id = r.id and x.hoc_sinh_id = bl.hoc_sinh_id)
      ),
      lam as (
        select bl.hoc_sinh_id,
               count(distinct bc.thu_tu) filter (where x.dap_an_hs is not null) as da_tra_loi,
               min(x.cham_at) filter (where x.dap_an_hs is not null) as luc_dau
          from bai_lam bl
          join bai_lam_cau x on x.bai_lam_id = bl.id
          join bai_test_cau bc on bc.id = x.bai_test_cau_id
         where bl.bai_test_id = r.test_id
           and (r.luyen_de is null or bl.trang_thai = 'da_nop')   -- làm kiểu thi (cả đề rồi nộp): "có làm" = ĐÃ NỘP; bài dở chưa nộp chưa có kết quả
         group by bl.hoc_sinh_id
      )
      select hs.hoc_sinh_id, coalesce(lam.da_tra_loi, 0)::int as da_tra_loi, lam.luc_dau,
             k.trang_thai_nop, k.thai_do
        from hs
        left join lam on lam.hoc_sinh_id = hs.hoc_sinh_id
        left join btvn_ket_qua k on k.buoi_hoc_id = r.id and k.hoc_sinh_id = hs.hoc_sinh_id
    loop
      if h.da_tra_loi = 0 then
        -- bỏ trống ⇒ Không làm bài (chỉ khi BTVN chưa đóng — sau khi đóng, ô trống đã được chốt lúc hết hạn)
        if r.btvn_dong_at is null and h.trang_thai_nop is null then
          insert into btvn_ket_qua (buoi_hoc_id, hoc_sinh_id, trang_thai_nop, updated_at)
          values (r.id, h.hoc_sinh_id, 'khong_lam', now())
          on conflict (hoc_sinh_id, buoi_hoc_id) do update set trang_thai_nop = 'khong_lam', updated_at = now()
            where btvn_ket_qua.trang_thai_nop is null;
          v_hs := v_hs + 1; v_doi := true;
        end if;
      else
        -- có trả lời ⇒ có làm: trước hạn = đúng hạn · sau hạn = nộp muộn. Đè được ô trống hoặc "Không làm bài".
        if h.trang_thai_nop is null or (h.trang_thai_nop = 'khong_lam' and r.btvn_dong_at is not null) then   -- 'Không làm bài' chỉ do máy chốt lúc hết hạn mới được nâng
          insert into btvn_ket_qua (buoi_hoc_id, hoc_sinh_id, trang_thai_nop, updated_at)
          values (r.id, h.hoc_sinh_id, case when h.luc_dau > r.deadline then 'nop_muon' else 'nop_dung_han' end, now())
          on conflict (hoc_sinh_id, buoi_hoc_id) do update
            set trang_thai_nop = excluded.trang_thai_nop, updated_at = now()
            where btvn_ket_qua.trang_thai_nop is null or (btvn_ket_qua.trang_thai_nop = 'khong_lam' and r.btvn_dong_at is not null);
          v_hs := v_hs + 1; v_doi := true;
          if r.btvn_dong_at is not null then v_tre := v_tre + 1; end if;
        end if;
        -- không điền đủ đáp án ⇒ thái độ "Chưa nghiêm túc" (chỉ khi thái độ còn trống — không đè TA)
        -- Đề làm kiểu thi: bỏ trống câu khó là chuyện thường ⇒ KHÔNG tự gán thái độ (thà bỏ trống còn hơn đánh sai — chờ Thùy, spec-luyen-de §13).
        if r.luyen_de is null and h.da_tra_loi < r.so_cau and h.thai_do is null then
          insert into btvn_ket_qua (buoi_hoc_id, hoc_sinh_id, thai_do, updated_at)
          values (r.id, h.hoc_sinh_id, 'chua_nghiem_tuc', now())
          on conflict (hoc_sinh_id, buoi_hoc_id) do update set thai_do = 'chua_nghiem_tuc', updated_at = now()
            where btvn_ket_qua.thai_do is null;
          v_doi := true;
        end if;
      end if;
    end loop;

    if r.btvn_dong_at is null then
      -- ③ Đóng y đường TA bấm (EXP tháng + hoàn tất + trả bài), rồi ghi giờ đóng = ĐÚNG giờ hết hạn (không ai bị tính trễ).
      perform public.fn_dong_btvn(r.id);
      update buoi_hoc set btvn_dong_at = r.deadline where id = r.id and btvn_dong_at is distinct from r.deadline;
      v_dong := v_dong + 1;
      update gay_de_xuat set trang_thai = 'bo_qua', quyet_at = now(), nguoi_quyet = null, ly_do_bo_qua = v_ly_do
       where trang_thai = 'cho' and nguon = 'vanhanh' and ref_key like 'vh:' || r.id::text || '|btvn|%';
      get diagnostics v_n = row_count; v_rut := v_rut + v_n;
    elsif v_doi then
      -- đã đóng mà trạng thái đổi (bài nộp muộn) ⇒ EXP tháng tính lại (EXP BTVN đọc trạng thái nộp)
      perform public.fn_recompute_exp_thang(r.lop_id, to_char(r.ngay, 'YYYY-MM'));
    end if;
  end loop;
  return jsonb_build_object('dong', v_dong, 'hs_ghi', v_hs, 'nop_muon_sau_dong', v_tre, 'rut_gay', v_rut);
end $function$;

CREATE OR REPLACE FUNCTION public.fn_de_thi_ket_qua(p_bai_test uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with bt as (select * from bai_test where id = p_bai_test and public.la_thanh_vien()),
  cau as (select bc.id, bc.phan, bc.diem, bc.thu_tu from bai_test_cau bc, bt where bc.bai_test_id = bt.id and bc.bien_the = 1),
  phan as (select coalesce(phan, '') phan, sum(diem) toi_da, min(thu_tu) tt from cau group by coalesce(phan, '')),
  hs as (
    select hl.hoc_sinh_id from hoc_sinh_lop hl, bt where hl.lop_id = bt.lop_id and hl.trang_thai = 'dang_hoc'
    union
    select bl.hoc_sinh_id from bai_lam bl, bt where bl.bai_test_id = bt.id
  ),
  dong as (
    select h.hoc_sinh_id, s.ho_ten, s.ma_hs, bl.trang_thai, bl.bat_dau_at, bl.nop_at, bl.nhap_thay_at,
      (select n.ho_ten from tai_khoan tk join nhan_su n on n.id = tk.nhan_su_id where tk.id = bl.nhap_thay_boi) nhap_thay_ten,
      (select coalesce(sum(blc.diem), 0) from bai_lam_cau blc where blc.bai_lam_id = bl.id) diem,
      (select coalesce(jsonb_object_agg(p.phan, coalesce((select sum(blc.diem) from bai_lam_cau blc join cau c2 on c2.id = blc.bai_test_cau_id
                                                           where blc.bai_lam_id = bl.id and coalesce(c2.phan, '') = p.phan), 0)), '{}'::jsonb)
       from phan p) theo_phan
    from hs h join hoc_sinh s on s.id = h.hoc_sinh_id
    left join bai_lam bl on bl.bai_test_id = p_bai_test and bl.hoc_sinh_id = h.hoc_sinh_id
  )
  select case when not exists (select 1 from bt) then null else jsonb_build_object(
    'toi_da', (select coalesce(sum(diem), 0) from cau),
    'thoi_gian_phut', (select thoi_gian_phut from bt),
    'khoa_reveal', (select khoa_reveal from bt),
    'luyen_de', (select luyen_de from bt),
    'deadline', (select deadline from bt),
    'phan', (select coalesce(jsonb_agg(jsonb_build_object('phan', phan, 'toi_da', toi_da) order by tt), '[]'::jsonb) from phan),
    'hs', (select coalesce(jsonb_agg(jsonb_build_object(
              'hoc_sinh_id', d.hoc_sinh_id, 'ho_ten', d.ho_ten, 'ma_hs', d.ma_hs,
              'trang_thai', coalesce(d.trang_thai, 'chua_lam'), 'bat_dau_at', d.bat_dau_at, 'nop_at', d.nop_at,
              'nhap_thay', d.nhap_thay_ten, 'nhap_thay_at', d.nhap_thay_at,
              'diem', case when d.trang_thai = 'da_nop' then d.diem end,
              'diem_10', case when d.trang_thai = 'da_nop' and (select sum(diem) from cau) > 0
                              then round(d.diem / (select sum(diem) from cau) * 10, 2) end,
              'theo_phan', case when d.trang_thai = 'da_nop' then d.theo_phan end
            ) order by d.ho_ten), '[]'::jsonb) from dong d)
  ) end
$function$;

-- ── 2) Giao đề cho lớp luyện đề: thêm đường BTVN ─────────────────────────────────────────────────────────────
create or replace function public.fn_luyen_de_giao(p_de uuid, p_lop uuid, p_ngay date, p_duong text default 'tren_lop')
returns jsonb language plpgsql security definer set search_path = public as $$
declare lp record; k jsonb; v_so jsonb; v_ly_do text[] := '{}'; v_phut int; v_tl uuid; v_bt uuid; v_han timestamptz;
begin
  if not public.la_thanh_vien() then raise exception 'not a member' using errcode = '42501'; end if;
  if p_duong is null or p_duong not in ('tren_lop', 'btvn') then
    raise exception 'Đường giao luyện đề không hợp lệ: %', p_duong using errcode = 'check_violation';
  end if;
  if p_lop is null or p_ngay is null then raise exception 'Thiếu lớp hoặc ngày'; end if;
  select id, ten_lop, giai_doan into lp from lop where id = p_lop;
  if lp.id is null then raise exception 'Không thấy lớp'; end if;
  if lp.giai_doan <> 'luyen_de' then
    raise exception 'Lớp % chưa ở giai đoạn luyện đề — trưởng khối bật giai đoạn luyện đề cho lớp trước', lp.ten_lop using errcode = 'check_violation';
  end if;

  k := public.fn_luyen_de_kiem_de(p_de);
  if not (k ->> 'hop_le')::boolean then
    v_so := k -> 'so';
    if k -> 'loi' ? 'chua_duyet' then v_ly_do := v_ly_do || 'đề chưa duyệt'; end if;
    if k -> 'loi' ? 'thieu_du_lieu' then v_ly_do := v_ly_do || 'đề đang thiếu đáp án / phương án'; end if;
    if k -> 'loi' ? 'sai_khuon' then
      v_ly_do := v_ly_do || format('không đúng khuôn 12 – 4 – 6 (đề có %s trắc nghiệm · %s đúng/sai · %s trả lời ngắn · %s câu loại khác · %s câu đúng/sai không đủ 4 ý)',
                                   v_so ->> 'trac_nghiem', v_so ->> 'dung_sai', v_so ->> 'tra_loi_ngan', v_so ->> 'khac', v_so ->> 'dung_sai_khong_du_4_y');
    end if;
    if k -> 'loi' ? 'dap_so_khong_to_duoc' then
      v_ly_do := v_ly_do || ('đáp số không tô được trên 4 ô ở câu số '
        || (select string_agg(x ->> 'stt', ', ') from jsonb_array_elements(k -> 'khong_to_duoc') x));
    end if;
    raise exception 'Đề chưa giao luyện đề được: %', array_to_string(v_ly_do, '; ') using errcode = 'check_violation';
  end if;

  if p_duong = 'tren_lop' then
    -- Cùng một đề không vừa là BTVN vừa là bài trên lớp của CHÍNH buổi đó.
    if exists (select 1 from bai_test b join tai_lieu t on t.id = b.nguon_tai_lieu_id
                where b.lop_id = p_lop and b.ngay = p_ngay and b.luyen_de = 'btvn' and t.nguon_id = p_de) then
      raise exception 'Đề này đang là BTVN của chính buổi % — bài trên lớp của buổi phải là đề khác', to_char(p_ngay, 'DD/MM') using errcode = 'unique_violation';
    end if;
    select coalesce(nullif(t.cau_hinh -> 'deThi' ->> 'thoiGianPhut', '')::int, 90) into v_phut from tai_lieu t where t.id = p_de;
    v_tl := public.fn_de_thi_gan(p_de, p_lop, p_ngay, 'giao_trinh_buoi');       -- tài liệu của buổi (in đề)
    v_bt := public.fn_de_thi_mo(p_de, p_lop, p_ngay, v_phut, false);            -- lượt làm đề: có đồng hồ, không khoá đáp án
    update bai_test set luyen_de = 'tren_lop' where id = v_bt;
    return jsonb_build_object('tai_lieu_id', v_tl, 'bai_test_id', v_bt, 'thoi_gian_phut', v_phut);
  end if;

  -- BTVN: cùng một đề không vừa là bài trên lớp vừa là BTVN của CHÍNH buổi đó.
  if exists (select 1 from bai_test b where b.nguon_tai_lieu_id = p_de and b.lop_id = p_lop and b.ngay = p_ngay and b.loai = 'de_thi') then
    raise exception 'Đề này đang là bài trên lớp của chính buổi % — BTVN của buổi phải là đề khác', to_char(p_ngay, 'DD/MM') using errcode = 'unique_violation';
  end if;
  v_han := public.han_nop_bai_test(p_lop, p_ngay, 'btvn');                      -- luật hạn BTVN đang chạy (trước buổi kế); NULL = không tìm ra buổi kế
  v_tl := public.fn_de_thi_gan(p_de, p_lop, p_ngay, 'btvn');                    -- tài liệu BTVN của buổi (in đề); đã có BTVN thì hàm này chặn
  v_bt := public.fn_de_thi_mo(p_de, p_lop, p_ngay, null, false);                -- chụp câu như lượt thi: không khoá giờ, không khoá đáp án
  -- Loại bài là BTVN (đo, hạn, đóng việc đi đường BTVN); nối với bản gán BTVN như mọi bài BTVN; nhãn luyen_de = cách làm kiểu thi.
  update bai_test set loai = 'btvn', luyen_de = 'btvn', nguon_tai_lieu_id = v_tl, deadline = v_han where id = v_bt;
  return jsonb_build_object('tai_lieu_id', v_tl, 'bai_test_id', v_bt, 'thoi_gian_phut', null, 'han_nop', v_han);
end $$;
comment on function public.fn_luyen_de_giao(uuid, uuid, date, text) is
  'Giao đề cho lớp ở giai đoạn luyện đề, một lượt gọi. tren_lop: Giáo trình buổi (in) + lượt làm cả đề có đồng hồ, tính như bài test. btvn: BTVN của buổi (in) + bài làm cả đề rồi nộp trên app, không khoá giờ, hạn như BTVN, tính như BTVN. Cả hai không khoá đáp án sau nộp.';
revoke all on function public.fn_luyen_de_giao(uuid, uuid, date, text) from public, anon;
grant execute on function public.fn_luyen_de_giao(uuid, uuid, date, text) to authenticated;

-- ── 3) Các lượt luyện đề của một đề (màn đề: bảng "Đã gán", một lượt gọi) ────────────────────────────────────
create or replace function public.fn_luyen_de_luot(p_de uuid)
returns jsonb language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'bai_test_id', b.id, 'luyen_de', b.luyen_de, 'lop_id', b.lop_id, 'ngay', b.ngay, 'deadline', b.deadline,
      'khoa_reveal', b.khoa_reveal, 'thoi_gian_phut', b.thoi_gian_phut, 'so_cau', b.so_cau,
      'tai_lieu_id', case when b.luyen_de = 'btvn' then b.nguon_tai_lieu_id
                          else (select t.id from tai_lieu t
                                 where t.nguon_id = p_de and t.loai = 'giao_trinh_buoi' and t.lop_id = b.lop_id and t.ngay = b.ngay limit 1) end,
      'so_nop', (select count(*) from bai_lam bl where bl.bai_test_id = b.id and bl.trang_thai = 'da_nop'),
      'so_dang_lam', (select count(*) from bai_lam bl where bl.bai_test_id = b.id and bl.trang_thai = 'dang_lam')
    ) order by b.ngay desc, b.created_at desc), '[]'::jsonb)
  from bai_test b
  where b.luyen_de is not null and b.hoc_sinh_id is null
    and (b.nguon_tai_lieu_id = p_de
         or b.nguon_tai_lieu_id in (select t.id from tai_lieu t where t.nguon_id = p_de and t.loai = 'btvn'))
$$;
comment on function public.fn_luyen_de_luot(uuid) is
  'Các lượt luyện đề của một đề (trên lớp + BTVN): bài, bản gán của buổi, hạn, số em đã nộp / đang làm. Người gọi đọc theo RLS (nhân sự).';
revoke all on function public.fn_luyen_de_luot(uuid) from public, anon;
grant execute on function public.fn_luyen_de_luot(uuid) to authenticated;

-- ── 4) Trợ giảng nhập thay ───────────────────────────────────────────────────────────────────────────────────
-- Phiếu: khung câu của bài (không kèm đề, không kèm đáp án đúng) + những câu em đã tô dở trên máy.
create or replace function public.fn_luyen_de_phieu(p_bai_test uuid, p_hoc_sinh uuid)
returns jsonb language sql stable set search_path = public as $$
  select case when not public.la_thanh_vien() then null else jsonb_build_object(
    'luyen_de', bt.luyen_de,
    'trang_thai', coalesce(bl.trang_thai, 'chua_lam'),
    'cau', (select coalesce(jsonb_agg(jsonb_build_object(
                'id', bc.id, 'thu_tu', bc.thu_tu, 'loai_cau', bc.loai_cau, 'phan', bc.phan, 'kieu_nhap', bc.kieu_nhap,
                'so_lua_chon', case when jsonb_typeof(bc.lua_chon) = 'array' then jsonb_array_length(bc.lua_chon) end,
                'so_y', case when jsonb_typeof(bc.menh_de) = 'array' then jsonb_array_length(bc.menh_de) end) order by bc.thu_tu), '[]'::jsonb)
              from bai_test_cau bc where bc.bai_test_id = bt.id and bc.bien_the = 1),
    'da_luu', (select coalesce(jsonb_object_agg(x.bai_test_cau_id, x.dap_an_hs), '{}'::jsonb)
                 from bai_lam_cau x where x.bai_lam_id = bl.id and x.dap_an_hs is not null)
  ) end
  from bai_test bt
  left join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = p_hoc_sinh
  where bt.id = p_bai_test
$$;
comment on function public.fn_luyen_de_phieu(uuid, uuid) is
  'Phiếu nhập thay của một em trong bài luyện đề: khung câu (không đề, không đáp án đúng) + đáp án em đã lưu dở. Chỉ nhân sự.';
revoke all on function public.fn_luyen_de_phieu(uuid, uuid) from public, anon;
grant execute on function public.fn_luyen_de_phieu(uuid, uuid) to authenticated;

-- Ghi thay: p_dap_an = { "<bai_test_cau_id>": <đáp án, cùng dạng app học sinh lưu> } — trắc nghiệm: số thứ tự lựa chọn 0..n−1 ·
-- đúng/sai: mảng "D" / "S" / null theo từng ý · trả lời ngắn: chuỗi (ô 4 ký tự phải tô được). Câu không có trong p_dap_an giữ nguyên.
create or replace function public.fn_luyen_de_nhap_thay(p_bai_test uuid, p_hoc_sinh uuid, p_dap_an jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare bt record; r record; a jsonb; v_bl uuid; v_tt text; v_bthe int; n int := 0; v_uid uuid := public.jwt_uid();
        v_txt text; v_tong numeric; v_dat numeric;
begin
  if v_uid is null or not public.la_thanh_vien() then raise exception 'not a member' using errcode = '42501'; end if;
  select id, lop_id, luyen_de, trang_thai into bt from bai_test where id = p_bai_test;
  if bt.id is null then raise exception 'Không thấy bài'; end if;
  if bt.luyen_de is distinct from 'tren_lop' then
    raise exception 'Nhập thay chỉ dùng cho đề làm TRÊN LỚP của lớp luyện đề' using errcode = 'check_violation';
  end if;
  if bt.trang_thai <> 'mo' then raise exception 'Bài đã đóng' using errcode = 'check_violation'; end if;
  if not exists (select 1 from hoc_sinh_lop hl where hl.lop_id = bt.lop_id and hl.hoc_sinh_id = p_hoc_sinh and hl.trang_thai = 'dang_hoc') then
    raise exception 'Em này không thuộc lớp của bài' using errcode = 'check_violation';
  end if;
  if p_dap_an is null or jsonb_typeof(p_dap_an) <> 'object' then raise exception 'Thiếu đáp án' using errcode = 'check_violation'; end if;
  if exists (select 1 from jsonb_object_keys(p_dap_an) k
              where not exists (select 1 from bai_test_cau bc where bc.bai_test_id = p_bai_test and bc.bien_the = 1 and bc.id::text = k)) then
    raise exception 'Có câu không thuộc bài này' using errcode = 'check_violation';
  end if;

  insert into bai_lam (bai_test_id, hoc_sinh_id, bien_the) values (p_bai_test, p_hoc_sinh, 1)
  on conflict (bai_test_id, hoc_sinh_id) do nothing;
  select id, trang_thai, bien_the into v_bl, v_tt, v_bthe from bai_lam where bai_test_id = p_bai_test and hoc_sinh_id = p_hoc_sinh for update;
  if v_tt = 'da_nop' then raise exception 'Em đã nộp bài — không nhập thay được nữa' using errcode = 'check_violation'; end if;
  if v_bthe <> 1 then raise exception 'Bài của em thuộc mã đề khác — không nhập thay được' using errcode = 'check_violation'; end if;

  for r in
    select bc.id, bc.thu_tu, bc.loai_cau, bc.kieu_nhap,
           case when jsonb_typeof(bc.lua_chon) = 'array' then jsonb_array_length(bc.lua_chon) else 4 end as n_lc,
           case when jsonb_typeof(bc.menh_de) = 'array' then jsonb_array_length(bc.menh_de) else 0 end as n_y,
           p_dap_an -> bc.id::text as a
      from bai_test_cau bc where bc.bai_test_id = p_bai_test and bc.bien_the = 1 order by bc.thu_tu
  loop
    a := r.a;
    if a is null or jsonb_typeof(a) = 'null' then continue; end if;
    if r.loai_cau = 'trac_nghiem' then
      if jsonb_typeof(a) <> 'number' or (a #>> '{}') !~ '^[0-9]$' or (a #>> '{}')::int >= r.n_lc then
        raise exception 'Câu thứ %: lựa chọn trắc nghiệm không hợp lệ', r.thu_tu using errcode = 'check_violation';
      end if;
    elsif r.loai_cau = 'dung_sai' then
      if jsonb_typeof(a) <> 'array' or jsonb_array_length(a) <> r.n_y
         or exists (select 1 from jsonb_array_elements(a) e where jsonb_typeof(e) <> 'null' and (jsonb_typeof(e) <> 'string' or (e #>> '{}') not in ('D', 'S'))) then
        raise exception 'Câu thứ %: đáp án đúng/sai không hợp lệ', r.thu_tu using errcode = 'check_violation';
      end if;
      if not exists (select 1 from jsonb_array_elements(a) e where jsonb_typeof(e) <> 'null') then continue; end if;
    elsif r.loai_cau = 'tra_loi_ngan' then
      if jsonb_typeof(a) <> 'string' then
        raise exception 'Câu thứ %: đáp số không hợp lệ', r.thu_tu using errcode = 'check_violation';
      end if;
      v_txt := btrim(a #>> '{}');
      if v_txt = '' then continue; end if;
      if r.kieu_nhap = 'phieu_4o' then
        if not public._de_thi_hop_le_4o(v_txt) then
          raise exception 'Câu thứ %: đáp số "%" không tô được trên 4 ô', r.thu_tu, v_txt using errcode = 'check_violation';
        end if;
        v_txt := public._de_thi_key_4o(v_txt);                                  -- cách ghi của phiếu (dấu phẩy)
      end if;
      a := to_jsonb(v_txt);
    else
      continue;                                                                 -- loại khác không có trên đề khuôn 12 – 4 – 6
    end if;
    insert into bai_lam_cau (bai_lam_id, bai_test_cau_id, dap_an_hs, cham_at) values (v_bl, r.id, a, now())
    on conflict (bai_lam_id, bai_test_cau_id) do update set dap_an_hs = excluded.dap_an_hs, cham_at = now();
    n := n + 1;
  end loop;
  if n = 0 then raise exception 'Chưa nhập câu nào' using errcode = 'check_violation'; end if;

  -- Nộp + chấm trong cùng giao dịch (như et_nop), ghi người nhập thay.
  update bai_lam set trang_thai = 'da_nop', nop_at = now(), nhap_thay_boi = v_uid, nhap_thay_at = now() where id = v_bl;
  perform public._et_cham(v_bl);
  select coalesce(sum(bc.diem), 0) into v_tong from bai_test_cau bc where bc.bai_test_id = p_bai_test and bc.bien_the = 1;
  select coalesce(sum(x.diem), 0) into v_dat from bai_lam_cau x where x.bai_lam_id = v_bl;
  return jsonb_build_object('bai_lam_id', v_bl, 'so_cau', n, 'diem', v_dat, 'toi_da', v_tong,
                            'diem_10', case when v_tong > 0 then round(v_dat / v_tong * 10, 2) end);
end $$;
comment on function public.fn_luyen_de_nhap_thay(uuid, uuid, jsonb) is
  'Trợ giảng nhập thay bài luyện đề TRÊN LỚP theo bài giấy của em: kiểm dạng từng đáp án, nộp + chấm trong cùng giao dịch, ghi bai_lam.nhap_thay_boi / nhap_thay_at. Em đã nộp thì từ chối.';
revoke all on function public.fn_luyen_de_nhap_thay(uuid, uuid, jsonb) from public, anon;
grant execute on function public.fn_luyen_de_nhap_thay(uuid, uuid, jsonb) to authenticated;
