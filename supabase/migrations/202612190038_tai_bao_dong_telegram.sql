-- ============================================================================
-- SỔ ĐO TẢI — đường báo tới NGƯỜI qua Telegram (Thùy 19/12: "Làm Telegram"; spec-kien-truc.md §15.1 + §15.6).
-- Khi sổ có cảnh báo đủ mức mà chưa gửi: DB gọi (pg_net) đường nhận sẵn có của project app TA — nơi duy nhất có khoá bot —
-- đường đó hỏi lại DB "tin nào chưa gửi, gửi cho ai", gửi MỘT tin gom cho mỗi người, rồi báo DB ghi "đã gửi".
-- Khuôn y hệt push realtime (mig 202609101152): bí mật `push_cron` đi trong thân request, hàm DB tự kiểm lại.
-- Người nhận = nhân sự là quản trị hệ thống, đang làm, đã nối Telegram với bot (bảng tg_lien_ket) — không gõ cứng ai.
-- Chỉ THÊM: 1 cột + 1 bảng + 5 hàm; thay `_tai_chup` (thêm đúng một dòng gọi `_tai_bao_tin()` trước `return`).
-- ============================================================================

-- Mức thấp nhất được báo tin của từng chỉ số. Mặc định chỉ BÁO ĐỘNG; riêng mốc tách DB game báo từ mức cảnh báo (25 % = bắt đầu chuẩn bị).
alter table public.tai_nguong add column if not exists bao_tin_tu text not null default 'bao_dong' check (bao_tin_tu in ('canh_bao', 'bao_dong'));
update public.tai_nguong set bao_tin_tu = 'canh_bao' where ma = 'game_ti_trong' and bao_tin_tu <> 'canh_bao';

-- Một dòng = một cảnh báo ĐÃ gửi tới một người (có mã tin Telegram trả về). Chưa gửi = không có dòng.
create table if not exists public.tai_canh_bao_gui (
  canh_bao_id  bigint not null references public.tai_canh_bao (id) on delete cascade,
  chat_id      bigint not null,
  message_id   bigint not null,
  gui_at       timestamptz not null default now(),
  primary key (canh_bao_id, chat_id)
);
alter table public.tai_canh_bao_gui enable row level security;
revoke all on public.tai_canh_bao_gui from anon, authenticated;

create or replace function public._tai_nguoi_nhan() returns table(chat_id bigint, ho_ten text)
language sql stable set search_path = public as $$
  select distinct l.tg_user_id, n.ho_ten
    from public.nhan_su n join public.tg_lien_ket l on l.nhan_su_id = n.id and l.den_at is null
   where n.la_admin_he_thong and n.trang_thai = 'dang_lam'
$$;

-- Cảnh báo đủ mức, trong p_gio giờ gần nhất, CHƯA gửi tới từng người nhận.
create or replace function public._tai_tin_chua_gui(p_gio int)
returns table(chat_id bigint, id bigint, luc timestamptz, ma text, ten text, muc text, gia_tri numeric, don_vi text, canh_bao numeric, bao_dong numeric, chi_tiet text)
language sql stable set search_path = public as $$
  select r.chat_id, c.id, c.luc, c.ma, n.ten, c.muc, c.gia_tri, n.don_vi, n.canh_bao, n.bao_dong, c.chi_tiet
    from public.tai_canh_bao c join public.tai_nguong n on n.ma = c.ma cross join public._tai_nguoi_nhan() r
   where c.luc > now() - make_interval(hours => p_gio)
     and (c.muc = 'bao_dong' or n.bao_tin_tu = 'canh_bao')
     and not exists (select 1 from public.tai_canh_bao_gui g where g.canh_bao_id = c.id and g.chat_id = r.chat_id)
$$;

-- Gọi đường nhận ở app TA. Chỉ gọi khi có tin chưa gửi trong 2 giờ gần nhất (gửi hỏng thì 10 phút sau thử lại, tối đa ~12 lần rồi thôi).
-- p_thu = true: bảo đường nhận gửi một TIN THỬ cho người nhận, không đụng dòng cảnh báo nào.
create or replace function public._tai_bao_tin(p_thu boolean default false) returns text
language plpgsql set search_path = public as $$
declare v_secret text;
begin
  if not p_thu and not exists (select 1 from public._tai_tin_chua_gui(2)) then return 'không có tin cần gửi'; end if;
  if p_thu and not exists (select 1 from public._tai_nguoi_nhan()) then return 'chưa có người nhận (quản trị hệ thống chưa nối Telegram)'; end if;
  select b.gia_tri into v_secret from public.he_thong_bi_mat b where b.khoa = 'push_cron';
  if v_secret is null then return 'thiếu bí mật push_cron'; end if;
  begin
    perform net.http_post(
      url := 'https://ta.bkacademy.edu.vn/api/push-cap-nhat',
      body := jsonb_build_object('viec', 'tai-bao-dong', 'secret', v_secret, 'thu', p_thu),
      headers := jsonb_build_object('Content-Type', 'application/json'),
      timeout_milliseconds := 8000);
  exception when others then
    return 'gọi đường nhận lỗi: ' || sqlerrm;   -- báo tin hỏng KHÔNG được làm hỏng lượt chụp
  end;
  return 'đã gọi đường nhận';
end $$;

-- ── Hai hàm cho đường nhận (Vercel gọi bằng khoá công khai ⇒ vai anon; hàm tự kiểm p_secret như fn_tg_ban_tin) ──
create or replace function public.fn_tai_tin_cho_gui(p_secret text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if p_secret is null or p_secret <> (select b.gia_tri from public.he_thong_bi_mat b where b.khoa = 'push_cron') then
    raise exception 'sai secret' using errcode = '28000';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('chat_id', r.chat_id, 'ho_ten', r.ho_ten,
             'tin', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'luc', t.luc, 'ma', t.ma, 'ten', t.ten, 'muc', t.muc, 'gia_tri', t.gia_tri,
                                'don_vi', t.don_vi, 'canh_bao', t.canh_bao, 'bao_dong', t.bao_dong, 'chi_tiet', t.chi_tiet) order by (t.muc = 'bao_dong') desc, t.luc)
                              from public._tai_tin_chua_gui(24) t where t.chat_id = r.chat_id), '[]'::jsonb)))
      from public._tai_nguoi_nhan() r), '[]'::jsonb);
end $$;

create or replace function public.fn_tai_tin_da_gui(p_secret text, p_chat bigint, p_ids bigint[], p_message_id bigint) returns int
language plpgsql security definer set search_path = public as $$
declare v_n int;
begin
  if p_secret is null or p_secret <> (select b.gia_tri from public.he_thong_bi_mat b where b.khoa = 'push_cron') then
    raise exception 'sai secret' using errcode = '28000';
  end if;
  insert into public.tai_canh_bao_gui (canh_bao_id, chat_id, message_id)
  select c.id, p_chat, p_message_id from public.tai_canh_bao c
   where c.id = any (p_ids) and exists (select 1 from public._tai_nguoi_nhan() r where r.chat_id = p_chat)
  on conflict (canh_bao_id, chat_id) do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

revoke all on function public._tai_nguoi_nhan(), public._tai_tin_chua_gui(int), public._tai_bao_tin(boolean),
              public.fn_tai_tin_cho_gui(text), public.fn_tai_tin_da_gui(text, bigint, bigint[], bigint) from public, anon, authenticated;
-- anon: đường nhận trên Vercel gọi bằng khoá công khai, không đăng nhập; hai hàm tự kiểm p_secret ở dòng đầu (đã ghi vào scripts/kien-truc/cho-phep.json).
grant execute on function public.fn_tai_tin_cho_gui(text), public.fn_tai_tin_da_gui(text, bigint, bigint[], bigint) to anon;

-- ── Hàm chụp: thân lấy từ mig 202612190032 (bản đang chạy), thêm đúng MỘT dòng gọi _tai_bao_tin() trước return ──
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

  perform public._tai_bao_tin();   -- có cảnh báo đủ mức chưa gửi thì gọi đường nhận Telegram (lỗi không làm hỏng lượt chụp)

  return jsonb_build_object('luc', v_luc, 'khoang_s', v_khoang, 'moc_ghi', v_moc, 'moc_xoa', v_xoa, 'ham_nong', v_ham, 'dong_mau', v_mau,
                            'ket_noi', v_kn, 'ms', round(extract(epoch from clock_timestamp() - v_bd) * 1000));
end $$;
revoke all on function public._tai_chup() from public, anon, authenticated;
