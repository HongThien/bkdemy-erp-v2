-- SỔ ĐO TẢI — sửa hàm chụp sau lượt chạy thật đầu tiên (19/12 00:30): ngưỡng "một hàm bị gọi quá nhiều" bỏ qua đối tượng '(khác)'.
-- '(khác)' là gom của mọi câu lệnh không gọi tên bảng / hàm nào (lệnh điều khiển con trỏ của đường FDW app phụ huynh: FETCH / CLOSE / START TRANSACTION…),
-- không phải MỘT hàm ⇒ so với ngưỡng theo hàm là báo nhầm (đo: 1.463 lượt / 5 phút lúc nửa đêm). Tải của nó vẫn nằm đủ trong sổ theo mảng.
-- Thân hàm lấy từ mig 202612190022 (áp 00:25 cùng đêm, chưa ai sửa), chỉ thêm điều kiện `h.doi_tuong <> '(khác)'` ở hai câu chọn hàm nóng.
create or replace function public._tai_chup() returns jsonb
language plpgsql set search_path = public as $$
declare
  v_bd      timestamptz := clock_timestamp();
  v_luc     timestamptz := date_trunc('minute', now());
  v_truoc   public.tai_mau_may%rowtype;
  v_co_moc  boolean;
  v_khoang  int;
  v_db      oid;
  v_tran    int;
  v_kn int; v_ban int; v_treo int; v_gd int;
  v_d       record;
  v_moc int; v_xoa int; v_ham int; v_mau int;
  v_quy     numeric;   -- hệ số quy về 10 phút
  v_r       record;
  v_homqua  date := (now() at time zone 'Asia/Ho_Chi_Minh')::date - 1;
begin
  if exists (select 1 from public.tai_mau_may where luc = v_luc) then return jsonb_build_object('bo_qua', 'phút này đã chụp'); end if;
  select * into v_truoc from public.tai_mau_may order by luc desc limit 1;
  v_co_moc := found;
  v_khoang := case when v_co_moc then greatest(1, round(extract(epoch from v_luc - v_truoc.luc)))::int else 0 end;
  select oid into v_db from pg_database where datname = current_database();
  select setting::int into v_tran from pg_settings where name = 'max_connections';

  with cur as materialized (
    select s.userid, s.dbid, s.queryid, coalesce(s.toplevel, true) as toplevel, s.calls, s.total_exec_time as ms, s.shared_blks_read as bl, s.query
      from public._audit_pss() s where s.queryid is not null and s.dbid = v_db
  ), d as materialized (
    select c.userid, c.dbid, c.queryid, c.toplevel, c.calls, c.ms, c.bl,
           coalesce(m.vai, (select r.rolname::text from pg_roles r where r.oid = c.userid), '(vai đã xoá)') as vai,
           coalesce(m.doi_tuong, substring(c.query from '"?public"?\."?([a-z0-9_]+)'), '(khác)') as doi_tuong,
           (m.luot is null) as moi,
           case when m.luot is null then (case when v_co_moc then c.calls else 0 end) when c.calls >= m.luot then c.calls - m.luot else c.calls end as d_luot,
           case when m.luot is null then (case when v_co_moc then c.ms    else 0 end) when c.calls >= m.luot then greatest(c.ms - m.ms, 0) else c.ms end as d_ms,
           case when m.luot is null then (case when v_co_moc then c.bl    else 0 end) when c.calls >= m.luot then greatest(c.bl - m.trang_dia, 0) else c.bl end as d_bl
      from cur c left join public.tai_pss_moc m on m.userid = c.userid and m.dbid = c.dbid and m.queryid = c.queryid and m.toplevel = c.toplevel
  ), ghi_moc as (
    insert into public.tai_pss_moc (userid, dbid, queryid, toplevel, vai, doi_tuong, luot, ms, trang_dia)
    select userid, dbid, queryid, toplevel, vai, doi_tuong, calls, ms, bl from d where moi or d_luot <> 0
    on conflict (userid, dbid, queryid, toplevel) do update set luot = excluded.luot, ms = excluded.ms, trang_dia = excluded.trang_dia
    returning 1
  ), xoa_moc as (
    delete from public.tai_pss_moc m
     where not exists (select 1 from cur c where c.userid = m.userid and c.dbid = m.dbid and c.queryid = m.queryid and c.toplevel = m.toplevel)
    returning 1
  ), g as materialized (
    select d.vai, d.doi_tuong, public._tai_mang(d.vai, d.doi_tuong) as mang, sum(d.d_luot)::bigint as luot, sum(d.d_ms) as ms, sum(d.d_bl)::bigint as bl
      from d where d.d_luot > 0 group by d.vai, d.doi_tuong
  ), ghi_ham as (
    insert into public.tai_mau_ham (luc, doi_tuong, vai, mang, luot, ms, trang_dia)
    select v_luc, doi_tuong, vai, mang, luot, ms, bl from g where ms >= 500 or luot >= 100
    returning 1
  ), ghi_mau as (
    insert into public.tai_mau (luc, mang, vai, luot, ms, trang_dia)
    select v_luc, mang, vai, sum(luot)::bigint, sum(ms), sum(bl)::bigint from g group by mang, vai
    returning 1
  )
  select (select count(*) from ghi_moc), (select count(*) from xoa_moc), (select count(*) from ghi_ham), (select count(*) from ghi_mau)
    into v_moc, v_xoa, v_ham, v_mau;

  select coalesce(sum(k.so) filter (where k.loai = 'client backend'), 0),
         coalesce(sum(k.so) filter (where k.loai = 'client backend' and k.trang_thai = 'active'), 0),
         coalesce(sum(k.so) filter (where k.loai = 'client backend' and k.trang_thai like 'idle in transaction%'), 0),
         coalesce(max(k.gd_lau_nhat_s) filter (where k.loai = 'client backend'), 0)
    into v_kn, v_ban, v_treo, v_gd from public._audit_ket_noi() k;
  select xact_rollback, deadlocks, blks_read, temp_files into v_d from pg_stat_database where datname = current_database();

  insert into public.tai_mau_may (luc, khoang_s, ket_noi, ket_noi_ban, ket_noi_treo_gd, ket_noi_tran, gd_dai_nhat_s, co_db_mb,
                                  d_rollback, d_deadlock, d_trang_dia, d_file_tam, tl_rollback, tl_deadlock, tl_trang_dia, tl_file_tam, chup_ms)
  values (v_luc, v_khoang, v_kn, v_ban, v_treo, v_tran, v_gd, (pg_database_size(v_db) / 1048576)::int,
          case when v_co_moc and v_d.xact_rollback >= v_truoc.tl_rollback  then v_d.xact_rollback - v_truoc.tl_rollback  else 0 end,
          case when v_co_moc and v_d.deadlocks     >= v_truoc.tl_deadlock  then v_d.deadlocks     - v_truoc.tl_deadlock  else 0 end,
          case when v_co_moc and v_d.blks_read     >= v_truoc.tl_trang_dia then v_d.blks_read     - v_truoc.tl_trang_dia else 0 end,
          case when v_co_moc and v_d.temp_files    >= v_truoc.tl_file_tam  then v_d.temp_files    - v_truoc.tl_file_tam  else 0 end,
          v_d.xact_rollback, v_d.deadlocks, v_d.blks_read, v_d.temp_files,
          round(extract(epoch from clock_timestamp() - v_bd) * 1000)::int);

  -- Xét ngưỡng theo mẫu. Lượt đầu (chưa có mốc) và mẫu cách quá xa (> 30 phút: job từng dừng) thì chỉ xét kết nối + giao dịch dài.
  perform public._tai_xet_nguong('ket_noi_pt', round(100.0 * v_kn / greatest(v_tran, 1), 1), v_kn || ' / ' || v_tran || ' kết nối (đang chạy ' || v_ban || ', treo giữa giao dịch ' || v_treo || ')');
  perform public._tai_xet_nguong('gd_dai_s', v_gd, null);
  perform public._tai_xet_nguong('co_db_mb', (pg_database_size(v_db) / 1048576)::numeric, null);
  if v_co_moc and v_khoang between 60 and 1800 then
    v_quy := 600.0 / v_khoang;
    perform public._tai_xet_nguong('deadlock', (select d_deadlock * v_quy from public.tai_mau_may where luc = v_luc), null);
    perform public._tai_xet_nguong('tai_tong', (select sum(ms) / 1000 / v_khoang from public.tai_mau where luc = v_luc), null);
    perform public._tai_xet_nguong('tai_nguoi_dung', (select sum(ms) / 1000 / v_khoang from public.tai_mau where luc = v_luc and mang not in ('viec_nen', 'claude', 'he_thong')),
              (select string_agg(mang || ' ' || round((ms / 1000)::numeric) || 's', ' · ' order by ms desc) from public.tai_mau where luc = v_luc and mang not in ('viec_nen', 'claude', 'he_thong')));
    select h.doi_tuong, h.luot * v_quy as gt into v_r from public.tai_mau_ham h where h.luc = v_luc and h.doi_tuong <> '(khác)' and h.mang not in ('viec_nen', 'claude', 'he_thong') order by h.luot desc limit 1;
    if found then perform public._tai_xet_nguong('ham_nong_luot', v_r.gt, v_r.doi_tuong); end if;
    select h.doi_tuong, h.ms / 1000 * v_quy as gt into v_r from public.tai_mau_ham h where h.luc = v_luc and h.doi_tuong <> '(khác)' and h.mang not in ('claude', 'he_thong') order by h.ms desc limit 1;
    if found then perform public._tai_xet_nguong('ham_nong_giay', v_r.gt, v_r.doi_tuong); end if;
  end if;

  -- Sang ngày mới (giờ VN) mà hôm qua chưa gom thì gom + dọn mẫu quá hạn.
  if not exists (select 1 from public.tai_ngay where ngay = v_homqua)
     and exists (select 1 from public.tai_mau where luc >= (v_homqua::timestamp at time zone 'Asia/Ho_Chi_Minh') and luc < ((v_homqua + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh')) then
    perform public._tai_gom_ngay(v_homqua);
  end if;

  return jsonb_build_object('luc', v_luc, 'khoang_s', v_khoang, 'moc_ghi', v_moc, 'moc_xoa', v_xoa, 'ham_nong', v_ham, 'dong_mau', v_mau,
                            'ket_noi', v_kn, 'ms', round(extract(epoch from clock_timestamp() - v_bd) * 1000));
end $$;
revoke all on function public._tai_chup() from public, anon, authenticated;
