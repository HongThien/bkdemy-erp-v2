-- GỠ CÂU KHỎI KHO · XOÁ CÂU VÀO KHO RÁC · CỔNG DUYỆT ĐỀ (Cường phản ánh 12/12 — spec-kho-cau-hoi.md §18.7)
--
-- Luật (CEO 12/12):
--   1. Câu chưa được duyệt thì không vào kho.
--   2. Đề không duyệt hết các câu thì không duyệt được đề.
--   3. Câu xoá được khỏi KHO, nhưng không xoá được khỏi ĐỀ GỐC (đề vẫn giữ dòng `tai_lieu_cau`, báo "câu đã vào kho rác").
--
-- Chỗ rò đã đo (đọc mã, chưa chạy trên DB):
--   · `fn_de_thi_duyet` (✅ Duyệt đề) đặt `da_duyet = true` cho MỌI câu của đề — kể cả câu người chưa duyệt vào kho. Mà
--     "đã vào kho" suy từ `da_duyet` + có dòng gán dạng ⇒ câu Claude đã gán dạng (trước 08/12 / trigger `_bdm_tu_duyet_sau_gan`)
--     tự hiện "Claude tự duyệt" mà người không có đường gỡ (ô xanh chỉ có "Duyệt lại").
--   · Màn đề chỉ có "Bỏ khỏi đề" (gỡ dòng `tai_lieu_cau`), câu vẫn nằm trong kho.
--
-- Việc làm:
--   A. `fn_de_thi_go_khoi_kho(p_de, p_ma_cau)`    — "bỏ tick": câu ra khỏi kho (da_duyet = false), GIỮ dòng gán dạng (bỏ gán là mất đường
--      tính mastery của các lần đo cũ — spec §18.4b), bỏ dấu Kho Test, bản chép Trên lớp vào kho rác. Câu vẫn ở trong đề.
--   B. `fn_de_thi_xoa_cau_vao_rac(p_de, p_ma_cau, p_ly_do)` — xoá câu: câu vào KHO RÁC (xoa_at), lý do bắt buộc; đề giữ dòng.
--   C. `fn_de_thi_duyet(p_de)` — cổng: còn câu chưa vào kho (và chưa phải bản trùng "đã có trong kho") ⇒ từ chối. Không còn đặt
--      `da_duyet` hàng loạt: duyệt đề chỉ ký đề, câu vào kho chỉ qua tay người ở bảng duyệt.
-- Quyền: trưởng khối đúng (môn × khối) của đề trở lên — cùng cổng `fn_de_thi_duyet_vao_kho`.
-- Hình luyện: gỡ / xoá cũng bỏ duyệt bản luyện + gỡ mô hình; chỉ từ chối khi ý của bản luyện đã xếp vào cây mô hình (như lúc chuyển đường).

-- ── 0. cổng chung: người gọi + câu thuộc đề → trả kho của câu ──
create or replace function public._de_thi_kiem_cau_de(p_de uuid, p_ma_cau text)
 returns text
 language plpgsql
 stable
 security definer
 set search_path to 'public'
as $function$
declare tl record; v_kho text;
begin
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if public.current_nhan_su_id() is null then raise exception 'Không xác định được nhân sự'; end if;
  select t.cau_hinh, t.nhanh, t.mon, t.khoi into tl from tai_lieu t where t.id = p_de and t.loai = 'de_thi';
  if not found then raise exception 'Không phải đề thi: %', p_de; end if;
  if not public._truong_khoi_tro_len(tl.mon, tl.khoi) then
    raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được gỡ / xoá câu khỏi kho', tl.mon, tl.khoi;
  end if;
  if not exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_de and c.ma_cau = p_ma_cau) then
    raise exception 'Câu % không nằm trong đề này', p_ma_cau;
  end if;
  v_kho := public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, p_ma_cau);
  if v_kho is null or v_kho not in ('dai', 'hgt', 'hinh_hoc') then
    raise exception 'Câu kho % chưa gỡ / xoá được ở màn đề — làm ở màn Duyệt kho', coalesce(v_kho, '∅');
  end if;
  return v_kho;
end $function$;
revoke all on function public._de_thi_kiem_cau_de(uuid, text) from public, anon;
grant execute on function public._de_thi_kiem_cau_de(uuid, text) to authenticated, service_role;

-- ── 0b. dọn phần phụ của một câu rời kho (dùng chung A + B): bản chép Trên lớp · dấu Kho Test · mệnh đề Đ/S ──
create or replace function public._de_thi_don_khi_roi_kho(p_kho text, p_ma_cau text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if p_kho = 'hinh_hoc' then
    update hinh_hoc_cau_lop set xoa_at = now() where nguon_ma_cau = p_ma_cau and xoa_at is null;
  else
    update dai_cau_lop set xoa_at = now() where nguon_ma_cau = p_ma_cau and xoa_at is null;   -- Kho trên lớp là MỘT bảng cho cả Đại + Hình giải tích
    if to_regclass('public.' || p_kho || '_cau_menh_de') is not null then
      execute format('update %I set da_duyet = false, duyet_boi = null, duyet_at = null, duyet_nguon = null
                      where ma_cau_cha = $1 and xoa_at is null and da_duyet', p_kho || '_cau_menh_de') using p_ma_cau;
    end if;
  end if;
  perform public.fn_kho_test_gan(p_kho, array[p_ma_cau], false);   -- bỏ dấu Test người chọn (dấu "bài test thật" do hệ ghi thì giữ — hàm tự phân)
end $function$;
revoke all on function public._de_thi_don_khi_roi_kho(text, text) from public, anon, authenticated;
grant execute on function public._de_thi_don_khi_roi_kho(text, text) to service_role;

-- ── 0c. gỡ BẢN LUYỆN (đường Hình luyện) của câu Hình: bỏ dấu Test, bỏ duyệt, gỡ mô hình — cùng cách `fn_de_thi_duyet_hinh_vao_kho` làm khi chuyển đường ──
create or replace function public._de_thi_go_ban_luyen(p_ma_cau text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare lb record; v_ma_bai text;
begin
  select b.ma_bai into v_ma_bai from hinh_bai b join hinh_y y on y.bai_id = b.id
   where b.nguon_ma_cau = p_ma_cau and b.bo_qua_at is null and y.baitoan_id is not null limit 1;
  if v_ma_bai is not null then
    raise exception 'Bản luyện % của câu này đã được xếp vào cây mô hình ở kho Hình–Luyện — gỡ các ý khỏi cây trước', v_ma_bai;
  end if;
  for lb in select b.id, b.ma_bai from hinh_bai b where b.nguon_ma_cau = p_ma_cau and b.bo_qua_at is null and (b.da_duyet or b.mo_hinh_id is not null) loop
    if exists (select 1 from kho_test_cau t where t.kho = 'hinh_luyen' and t.ma = lb.ma_bai) then
      perform public.fn_kho_test_gan('hinh_luyen', array[lb.ma_bai], false);
    end if;
    perform public.fn_hl_duyet_bai(lb.id, false);
    perform public.fn_hl_gan_bai_mo_hinh(lb.id, null);
  end loop;
end $function$;
revoke all on function public._de_thi_go_ban_luyen(text) from public, anon, authenticated;
grant execute on function public._de_thi_go_ban_luyen(text) to service_role;

-- ── A. GỠ KHỎI KHO ("bỏ tick") — câu ở lại đề, về trạng thái chưa duyệt ──
create or replace function public.fn_de_thi_go_khoi_kho(p_de uuid, p_ma_cau text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v_kho text; v jsonb;
begin
  v_kho := public._de_thi_kiem_cau_de(p_de, p_ma_cau);
  if v_kho = 'hinh_hoc' then perform public._de_thi_go_ban_luyen(p_ma_cau); end if;   -- đường Hình luyện: bỏ duyệt + gỡ mô hình (như lúc chuyển đường, mig 202612111601)
  execute format('update %I set da_duyet = false, duyet_boi = null, duyet_at = null, duyet_nguon = null
                  where ma_cau = $1 and xoa_at is null', v_kho || '_cau_hoi') using p_ma_cau;
  perform public._de_thi_don_khi_roi_kho(v_kho, p_ma_cau);
  if v_kho = 'hinh_hoc' then
    select to_jsonb(x) into v from public.fn_de_thi_duyet_hinh(p_de, p_ma_cau) x;
  else
    select to_jsonb(x) into v from public.fn_de_thi_duyet_kho(p_de, p_ma_cau) x;
  end if;
  return v;
end $function$;
revoke all on function public.fn_de_thi_go_khoi_kho(uuid, text) from public, anon;
grant execute on function public.fn_de_thi_go_khoi_kho(uuid, text) to authenticated, service_role;

-- ── B. XOÁ CÂU = VÀO KHO RÁC; đề gốc giữ nguyên dòng câu ──
create or replace function public.fn_de_thi_xoa_cau_vao_rac(p_de uuid, p_ma_cau text, p_ly_do text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v_kho text; n int;
begin
  if coalesce(btrim(p_ly_do), '') = '' then raise exception 'Xoá câu phải có lý do'; end if;
  v_kho := public._de_thi_kiem_cau_de(p_de, p_ma_cau);
  if v_kho = 'hinh_hoc' then perform public._de_thi_go_ban_luyen(p_ma_cau); end if;   -- đường Hình luyện: bỏ duyệt + gỡ mô hình (như lúc chuyển đường, mig 202612111601)
  execute format($q$update %I set xoa_at = now(), da_duyet = false, duyet_boi = null, duyet_at = null, duyet_nguon = null,
                    kiem_may_ghi = concat_ws(' · ', 'xoá từ đề: ' || btrim($2), kiem_may_ghi)
                  where ma_cau = $1 and xoa_at is null$q$, v_kho || '_cau_hoi') using p_ma_cau, p_ly_do;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'Câu % không tồn tại hoặc đã vào kho rác', p_ma_cau; end if;
  perform public._de_thi_don_khi_roi_kho(v_kho, p_ma_cau);
  return jsonb_build_object('ma_cau', p_ma_cau, 'kho', v_kho, 'xoa', true);   -- dòng của đề (tai_lieu_cau) KHÔNG đụng tới
end $function$;
revoke all on function public.fn_de_thi_xoa_cau_vao_rac(uuid, text, text) from public, anon;
grant execute on function public.fn_de_thi_xoa_cau_vao_rac(uuid, text, text) to authenticated, service_role;

-- ── C. CỔNG DUYỆT ĐỀ: còn câu chưa vào kho ⇒ không duyệt được; duyệt đề không còn đặt da_duyet hàng loạt ──
create or replace function public.fn_de_thi_duyet(p_de uuid)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v jsonb; nsu uuid := public.current_nhan_su_id(); n_cau int; n_chua int;
begin
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if nsu is null then raise exception 'Không xác định được nhân sự duyệt'; end if;
  v := public.fn_de_thi_thieu(p_de);
  if (v ->> 'so_chan')::int > 0 then
    raise exception 'Đề còn % câu thiếu đáp án / phương án / câu đã xoá — xử lý hết rồi mới duyệt được', v ->> 'so_chan' using errcode = 'check_violation';
  end if;
  with kd as (select k.ma_cau from public.fn_de_thi_duyet_kho(p_de) k where k.o_kho is not null),
       hd as (select h.ma_cau from public.fn_de_thi_duyet_hinh(p_de) h where h.hoc_kho is not null or (h.luyen ->> 'o_kho') is not null),
       c as (select * from public.fn_de_thi_cau(p_de))
  select count(*), count(*) filter (where not (
            c.ma_cau in (select ma_cau from kd)
         or c.ma_cau in (select ma_cau from hd)
         or exists (select 1 from public.kho_cau_trung_v t where t.kho = c.kho and t.ma_cau = c.ma_cau and t.da_co)   -- bản trùng của câu kho đã có (§20): coi như xong
         or (c.kho not in ('dai', 'hgt', 'hinh_hoc') and c.da_duyet)))                                                -- kho chưa có bảng duyệt ở màn đề: theo cờ da_duyet như cũ
    into n_cau, n_chua
    from c where not c.xoa;
  if n_chua > 0 then
    raise exception 'Còn % / % câu chưa duyệt vào kho — duyệt (hoặc gỡ / xoá) từng câu rồi mới duyệt được đề', n_chua, n_cau using errcode = 'check_violation';
  end if;
  update tai_lieu set duyet_at = now(), duyet_boi = nsu, updated_at = now() where id = p_de;
  return jsonb_build_object('so_cau', n_cau, 'so_cau_cho_dang', 0);
end $function$;
