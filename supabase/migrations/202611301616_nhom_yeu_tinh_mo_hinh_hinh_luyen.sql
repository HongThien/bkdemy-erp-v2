-- 30/11/2026 · Thùy: mô hình Hình–Luyện "tính như nhóm" — KPI / Báo cáo tuần / ảnh chụp tính NGAY TUẦN NÀY (spec-mastery.md §5, §6.3).
-- VÌ SAO: _nhom_yeu_tai_lo chỉ nhận nhóm có tên (bản đồ môn một vùng hoặc _kho_ten_dang) ⇒ bỏ qua nút mô hình mà lõi mastery đã có từ mig 202611300830
--   ⇒ dang_yeu_hien_tai / dang_yeu_dau_tuan / fn_bctk_so / QLCL lệch với cột "Nhóm yếu" trên Dashboard học tập.
-- LÀM GÌ: thêm tên cho nút mô hình ("Mô hình · <tên>") ⇒ mô hình yếu được đếm là nhóm yếu ở mọi nơi đọc hàm này. Không đổi chữ ký, không đổi quyền.
-- MẤT GÌ: không xoá gì. Ảnh hiện tại tự làm mới (5 phút/lần); ảnh đầu tuần chụp lại bằng lượt riêng có sao lưu (DEVLOG 30/11).
do $chk$ begin
  if md5(pg_get_functiondef('public._nhom_yeu_tai_lo'::regproc)) <> '3546146a8942260ebbbf6429e50d179e' then
    raise exception '_nhom_yeu_tai_lo đã bị đổi sau lúc sinh migration — sinh lại từ bản đang chạy';
  end if;
end $chk$;

CREATE OR REPLACE FUNCTION public._nhom_yeu_tai_lo(p_hs uuid[], p_mon text, p_moc timestamp with time zone)
 RETURNS TABLE(hoc_sinh_id uuid, nhom text, ten_nhom text, score numeric, n integer)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
-- 17/11: NHÓM YẾU của (HS × môn) tại mốc (null = bây giờ, đọc bản lưu sẵn). Một nguồn cho ảnh chụp hiện tại + đầu tuần (spec-mastery.md §5).
begin
  if cardinality(coalesce(p_hs, '{}')) = 0 then return; end if;
  if p_mon = any(public._mastery_mon_ds()) then
    if p_moc is null then
      return query select x.hoc_sinh_id, x.nut, v.ten::text, x.score, x.n::int
        from public._mastery_mon_doc(p_mon, p_hs, true, array['nhom']) x
        join tl_bdm_nhom_v v on v.mon = p_mon and v.id = x.nut
       where x.cap = 'nhom' and x.muc = 'yeu';
    else
      return query select x.hoc_sinh_id, x.nut, v.ten::text, x.score, x.n::int
        from public._mastery_mon_cap(p_hs, true, null, p_moc, array['nhom'], 5, 5, 3) x
        join tl_bdm_nhom_v v on v.mon = p_mon and v.id = x.nut
       where x.mon = p_mon and x.cap = 'nhom' and x.muc = 'yeu';
    end if;
  else
    return query select x.hoc_sinh_id, x.nut, t.ten, x.score, x.n::int
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), p_hs, true, null, p_moc, array['nhom'], 5, 5, 3) x
      cross join lateral (select coalesce((select v.ten::text from tl_bdm_nhom_v v where v.mon = p_mon and v.id = x.nut limit 1),
                                          public._kho_ten_dang(p_mon, x.nut),
                                          /* 30/11 Thùy "tính như nhóm": mô hình Hình–Luyện (nút = mã mô hình gốc MH.nnn) là nhóm */
                                          (select 'Mô hình · ' || mh.ten from hinh_mo_hinh mh where mh.ma = x.nut and mh.mon = p_mon)) as ten) t
     where x.cap = 'nhom' and x.muc = 'yeu' and t.ten is not null;
  end if;
end $function$;

-- ── CỘNG mục mô hình vào ảnh đã chụp (Thùy 30/11 "Ngay tuần này") ─────────────────────────────────────────────────────────────────────────
-- Ảnh đầu tuần 30/11 (đầu của tuần này) chụp 00:02 theo luật cũ ⇒ không cộng thì tuần này báo "nhóm yếu mới" giả. Ảnh 30/11 cũng là CUỐI của tuần
-- 23–29/11 (báo cáo tuần đó chưa khối nào nộp, fn_bctk_lay / fn_bctk_nop tính trực tiếp từ hai ảnh) ⇒ cộng luôn ảnh 23/11 để tuần đó không so hai luật.
-- CHỈ CỘNG THÊM: mọi mục nhóm yếu đã chụp GIỮ NGUYÊN (không tính lại cả ảnh — tính lại sẽ kéo theo điểm chấm muộn: ảnh 30/11 lưu 857, tính lại ra 898).
-- Mục thêm = mô hình mức yếu của em TẠI MỐC của ảnh (00:00 thứ Hai), cùng khuôn {nhom, ten_nhom, score, n}; so_nhom_yeu cộng đúng số mục thêm.
-- Dòng đã có mục mô hình thì bỏ qua (chạy lại không cộng hai lần). Ảnh hiện tại cũng cộng (bộ làm mới 5 phút sẽ tự tính lại trọn về sau).
-- Bản trước khi cộng: _luu-tru/du-lieu/nhom-yeu-truoc-mo-hinh-30-11.json. Ảnh tuần 09/11 · 16/11, sổ bctk_so_tuan_o và báo cáo đã nộp: KHÔNG đụng.
do $anh$
declare
  r record; v_moc timestamptz; v_hs uuid[]; i int; v_k int; v_dong int; v_muc int;
begin
  create temp table _mh_them (hoc_sinh_id uuid, nhom text, ten_nhom text, score numeric, n int) on commit drop;
  for r in select * from (values ('2026-11-23'::date), ('2026-11-30'::date), (null::date)) t(tuan) loop
    truncate _mh_them;
    v_moc := case when r.tuan is not null then (r.tuan::timestamp at time zone 'Asia/Ho_Chi_Minh') end;
    if r.tuan is not null then
      v_hs := array(select distinct d.hoc_sinh_id from dang_yeu_dau_tuan d where d.tuan = r.tuan and d.mon = 'Toán');
    else
      v_hs := array(select d.hoc_sinh_id from dang_yeu_hien_tai d where d.mon = 'Toán');
    end if;
    for i in 1..coalesce(cardinality(v_hs), 0) by 20 loop   -- lô 20 em: cả môn một lệnh chậm phi tuyến (spec-mastery §5)
      insert into _mh_them
      select y.hoc_sinh_id, y.nhom, y.ten_nhom, round(y.score, 2), y.n
        from public._nhom_yeu_tai_lo(v_hs[i:i + 19], 'Toán', v_moc) y
       where exists (select 1 from hinh_mo_hinh mh where mh.ma = y.nhom and mh.mon = 'Toán');
    end loop;
    select count(*) into v_muc from _mh_them;
    if r.tuan is not null then
      update dang_yeu_dau_tuan d
         set so_nhom_yeu = d.so_nhom_yeu + t.so,
             nhom = (select jsonb_agg(e order by (e->>'score')::numeric) from jsonb_array_elements(d.nhom || t.ds) e)
        from (select m.hoc_sinh_id, count(*)::int as so,
                     jsonb_agg(jsonb_build_object('nhom', m.nhom, 'ten_nhom', m.ten_nhom, 'score', m.score, 'n', m.n)) as ds
                from _mh_them m group by m.hoc_sinh_id) t
       where d.tuan = r.tuan and d.mon = 'Toán' and d.hoc_sinh_id = t.hoc_sinh_id
         and not exists (select 1 from jsonb_array_elements(d.nhom) e join hinh_mo_hinh m2 on m2.ma = e->>'nhom');
    else
      update dang_yeu_hien_tai d
         set so_nhom_yeu = d.so_nhom_yeu + t.so,
             nhom = (select jsonb_agg(e order by (e->>'score')::numeric) from jsonb_array_elements(d.nhom || t.ds) e)
        from (select m.hoc_sinh_id, count(*)::int as so,
                     jsonb_agg(jsonb_build_object('nhom', m.nhom, 'ten_nhom', m.ten_nhom, 'score', m.score, 'n', m.n)) as ds
                from _mh_them m group by m.hoc_sinh_id) t
       where d.mon = 'Toán' and d.hoc_sinh_id = t.hoc_sinh_id
         and not exists (select 1 from jsonb_array_elements(d.nhom) e join hinh_mo_hinh m2 on m2.ma = e->>'nhom');
    end if;
    get diagnostics v_dong = row_count;
    raise notice 'ảnh %: % mục mô hình yếu, cộng vào % dòng', coalesce(to_char(r.tuan, 'DD/MM'), 'hiện tại'), v_muc, v_dong;
    -- nhân chứng: số đo thử trong giao dịch rollback lúc 16:10 là 42 (23/11) · 43 (30/11) · 36 (hiện tại); lệch xa ⇒ có gì đó khác, huỷ cả lượt
    if v_muc > 80 then raise exception 'Số mục mô hình yếu bất thường (%) ở ảnh % — huỷ', v_muc, coalesce(to_char(r.tuan, 'DD/MM'), 'hiện tại'); end if;
  end loop;
end $anh$;
