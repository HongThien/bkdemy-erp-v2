-- ============================================================================
-- SỔ ĐO TẢI (Thùy 19/12: "setup sẵn luồng đo và tracking và plan khi có dấu hiệu quá tải" — spec-kien-truc.md §15)
-- Mỗi 10 phút một job chụp hiệu số pg_stat_statements + kết nối, ghi theo MẢNG (game · thế giới · app HS · ERP · app PH · việc nền…)
-- và theo từng HÀM nóng; so với bảng ngưỡng, vượt thì ghi một dòng cảnh báo. Cuối ngày gom thành sổ ngày (giữ mãi).
-- Chỉ THÊM đối tượng mới: không trigger, không đụng bảng / hàm nào đang có. Job cron bật ở file *_cron_sql_editor.sql kế tiếp.
-- Phiếu 10 câu (§9): 1 miền "kiến trúc – quan sát", sở hữu 7 bảng tai_* · 2 khoá = (luc, …) do hàm chụp cấp · 3 không phải dữ liệu học tập ⇒ không nhãn môn
-- · 4 chỉ claude_ro / claude_build / postgres; anon + authenticated bị thu hết quyền · 5 không màn nào gọi (đọc bằng `npm run do:tai`) · 6 hàm đọc C1 (quét sổ theo khoảng giờ)
-- · 7 chính nó là sổ tính sẵn, đơn vị = 1 mẫu 10 phút · 8 khoá chính đủ cho mọi đường đọc · 9 không polling · 10 hạn giữ: mẫu 90 ngày, hàm nóng 35 ngày, cảnh báo 365 ngày, sổ ngày giữ mãi.
-- Vì sao có cron RIÊNG mà không đăng ký vào _tinh_san_chay (K4): máy đo không được phụ thuộc vào thứ nó đo — bộ điều phối là việc nặng nhất DB (18 giây mỗi lượt).
-- ============================================================================

-- ─── 1. Luật xếp MẢNG: tên đối tượng (hàm / bảng đầu tiên trong câu lệnh) khớp biểu thức nào thì thuộc mảng đó; thứ tự nhỏ xét trước ───
create table if not exists public.tai_mang_luat (
  thu_tu   int primary key,
  mau      text not null,
  mang     text not null,
  ghi_chu  text
);
insert into public.tai_mang_luat (thu_tu, mau, mang, ghi_chu) values
  (10, '^(fn_)?game_',                                   'game',     'GAME MỚI (nuôi thú · bắt thú · đua): mọi bảng / hàm đặt tiền tố game_ / fn_game_'),
  (20, '^(fn_)?nt_|nong_trai',                           'game',     'Nông trại'),
  (30, '^(fn_)?may_man|^fn_buoi_game',                   'game',     'Vòng quay may mắn · game trong buổi'),
  (40, '^(fn_|_)?the_gioi',                              'the_gioi', 'Thế giới BK (bảng tin app HS)'),
  (50, '^fn_hs_|^(fn_)?tu_luyen|^fn_luot_hoc|^fn_thanh_tuu|^fn_dtv|^fn_ban_do_phieu', 'app_hs', 'App học sinh: màn chính, tự luyện, thành tựu, Đấu Từ, bản đồ phiêu lưu')
on conflict (thu_tu) do nothing;

-- Vai DB quyết định mảng trước; chỉ lượt gọi của người dùng app (authenticated / anon) mới xét theo tên đối tượng.
create or replace function public._tai_mang(p_vai text, p_doi_tuong text) returns text
language sql stable set search_path = public as $$
  select case
    when p_vai = 'postgres'                                       then 'viec_nen'
    when p_vai = 'fdw_bkdemy_web'                                 then 'app_ph'
    when p_vai in ('claude_build', 'claude_ro')                   then 'claude'
    when p_vai not in ('authenticated', 'anon', 'service_role')   then 'he_thong'
    else coalesce((select l.mang from public.tai_mang_luat l where p_doi_tuong ~ l.mau order by l.thu_tu limit 1),
                  case when p_vai = 'service_role' then 'he_thong' else 'erp_khac' end)
  end
$$;

-- ─── 2. Mốc cộng dồn của lượt chụp trước (để lấy hiệu số). Ghi phần KHÁC BIỆT, không xoá hết chèn lại ───
create table if not exists public.tai_pss_moc (
  userid     oid     not null,
  dbid       oid     not null,
  queryid    bigint  not null,
  toplevel   boolean not null,
  vai        text    not null,
  doi_tuong  text    not null,
  luot       bigint  not null,
  ms         double precision not null,
  trang_dia  bigint  not null,
  primary key (userid, dbid, queryid, toplevel)
);

-- ─── 3. Sổ mẫu 10 phút ───
create table if not exists public.tai_mau (            -- theo mảng × vai
  luc        timestamptz not null,
  mang       text   not null,
  vai        text   not null,
  luot       bigint not null,
  ms         double precision not null,
  trang_dia  bigint not null,
  primary key (luc, mang, vai)
);
create table if not exists public.tai_mau_ham (        -- chỉ đối tượng NÓNG trong mẫu (≥ 0,5 giây DB hoặc ≥ 100 lượt)
  luc        timestamptz not null,
  doi_tuong  text   not null,
  vai        text   not null,
  mang       text   not null,
  luot       bigint not null,
  ms         double precision not null,
  trang_dia  bigint not null,
  primary key (luc, doi_tuong, vai)
);
create table if not exists public.tai_mau_may (        -- sức khoẻ máy; cột tl_* = số cộng dồn lúc chụp (để lấy hiệu số lượt sau)
  luc              timestamptz primary key,
  khoang_s         int not null,
  ket_noi          int not null,
  ket_noi_ban      int not null,
  ket_noi_treo_gd  int not null,
  ket_noi_tran     int not null,
  gd_dai_nhat_s    int not null,
  co_db_mb         int not null,
  d_rollback       bigint not null,
  d_deadlock       bigint not null,
  d_trang_dia      bigint not null,
  d_file_tam       bigint not null,
  tl_rollback      bigint not null,
  tl_deadlock      bigint not null,
  tl_trang_dia     bigint not null,
  tl_file_tam      bigint not null,
  chup_ms          int
);

-- ─── 4. Sổ ngày (giữ mãi) ───
create table if not exists public.tai_ngay (
  ngay           date   not null,
  mang           text   not null,
  vai            text   not null,
  luot           bigint  not null,
  giay           numeric not null,
  luot_cao_diem  bigint  not null,      -- 17:00–22:00 giờ VN
  giay_cao_diem  numeric not null,
  dinh_10p_giay  numeric not null,      -- mẫu nặng nhất trong ngày, đã quy về 10 phút
  primary key (ngay, mang, vai)
);

-- ─── 5. Ngưỡng + nhật ký cảnh báo ───
create table if not exists public.tai_nguong (
  ma        text primary key,
  ten       text    not null,
  canh_bao  numeric not null,
  bao_dong  numeric not null,
  don_vi    text    not null,
  ghi_chu   text
);
insert into public.tai_nguong (ma, ten, canh_bao, bao_dong, don_vi, ghi_chu) values
  ('ket_noi_pt',      'Kết nối đang mở so với trần',                       60,   80,   '%',            'Trần = max_connections. Tối 11/11 từng chạm 58 / 60.'),
  ('tai_tong',        'Tải cả DB (giây DB mỗi giây thật = số nhân đang bận)', 1.0,  1.6,  'nhân',         'TẠM: giả định máy 2 nhân — xem lại khi đổi cỡ máy.'),
  ('tai_nguoi_dung',  'Tải do người dùng các app gây ra',                  0.5,  1.0,  'nhân',         'Không tính việc nền, Claude, hệ thống.'),
  ('ham_nong_luot',   'Một hàm bị gọi quá nhiều trong 10 phút',            3000, 8000, 'lượt / 10 phút', 'Bắt kiểu "bắn request ngu": polling, vòng lặp gọi, màn gọi lại liên tục.'),
  ('ham_nong_giay',   'Một hàm ngốn quá nhiều giây DB trong 10 phút',      120,  300,  'giây / 10 phút', '120 giây = 20 % một nhân chỉ cho một hàm.'),
  ('gd_dai_s',        'Giao dịch đang mở lâu nhất',                        180,  600,  'giây',         'Giao dịch dài giữ khoá, chặn người khác.'),
  ('deadlock',        'Số lần khoá chéo trong 10 phút',                    3,    10,   'lần / 10 phút', null),
  ('game_ti_trong',   'Phần của GAME trong tải người dùng giờ cao điểm, 7 ngày', 25, 40, '%',            'Mốc quyết định tách DB game: 25 % = chuẩn bị, 40 % = tách (spec-kien-truc §15.4).'),
  ('co_db_mb',        'Dung lượng DB',                                     5000, 7000, 'MB',           'TẠM: gói đang dùng kèm 8 GB đĩa — Thùy xác nhận lại.')
on conflict (ma) do nothing;

create table if not exists public.tai_canh_bao (
  id        bigint generated always as identity primary key,
  luc       timestamptz not null default now(),
  ma        text    not null references public.tai_nguong (ma),
  muc       text    not null check (muc in ('canh_bao', 'bao_dong')),
  gia_tri   numeric not null,
  chi_tiet  text
);
create index if not exists tai_canh_bao_ma_luc on public.tai_canh_bao (ma, luc desc);

alter table public.tai_mang_luat enable row level security;
alter table public.tai_pss_moc   enable row level security;
alter table public.tai_mau       enable row level security;
alter table public.tai_mau_ham   enable row level security;
alter table public.tai_mau_may   enable row level security;
alter table public.tai_ngay      enable row level security;
alter table public.tai_nguong    enable row level security;
alter table public.tai_canh_bao  enable row level security;
revoke all on public.tai_mang_luat, public.tai_pss_moc, public.tai_mau, public.tai_mau_ham, public.tai_mau_may,
              public.tai_ngay, public.tai_nguong, public.tai_canh_bao from anon, authenticated;

-- ─── 6. Ghi một cảnh báo nếu vượt ngưỡng; cùng mã + cùng mức thì 60 phút mới ghi lại một lần ───
create or replace function public._tai_xet_nguong(p_ma text, p_gia_tri double precision, p_chi_tiet text) returns void
language plpgsql set search_path = public as $$
declare v_n public.tai_nguong%rowtype; v_muc text;
begin
  if p_gia_tri is null then return; end if;
  select * into v_n from public.tai_nguong where ma = p_ma;
  if not found then return; end if;
  v_muc := case when p_gia_tri >= v_n.bao_dong then 'bao_dong' when p_gia_tri >= v_n.canh_bao then 'canh_bao' end;
  if v_muc is null then return; end if;
  if exists (select 1 from public.tai_canh_bao c where c.ma = p_ma and c.muc = v_muc and c.luc > now() - interval '60 minutes') then return; end if;
  insert into public.tai_canh_bao (ma, muc, gia_tri, chi_tiet) values (p_ma, v_muc, round(p_gia_tri::numeric, 2), p_chi_tiet);
end $$;

-- ─── 7. Gom một ngày (giờ VN) từ sổ mẫu vào sổ ngày + xét ngưỡng theo ngày + dọn mẫu quá hạn ───
create or replace function public._tai_gom_ngay(p_ngay date) returns int
language plpgsql set search_path = public as $$
declare v_n int; v_game numeric; v_nd numeric;
begin
  insert into public.tai_ngay (ngay, mang, vai, luot, giay, luot_cao_diem, giay_cao_diem, dinh_10p_giay)
  select p_ngay, m.mang, m.vai, sum(m.luot), round((sum(m.ms) / 1000)::numeric, 1),
         coalesce(sum(m.luot) filter (where extract(hour from m.luc at time zone 'Asia/Ho_Chi_Minh') between 17 and 21), 0),
         round((coalesce(sum(m.ms) filter (where extract(hour from m.luc at time zone 'Asia/Ho_Chi_Minh') between 17 and 21), 0) / 1000)::numeric, 1),
         round(max(m.ms / 1000 * 600.0 / greatest(y.khoang_s, 60))::numeric, 1)
    from public.tai_mau m join public.tai_mau_may y on y.luc = m.luc
   where m.luc >= (p_ngay::timestamp at time zone 'Asia/Ho_Chi_Minh') and m.luc < ((p_ngay + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh')
   group by m.mang, m.vai
  on conflict (ngay, mang, vai) do update set luot = excluded.luot, giay = excluded.giay, luot_cao_diem = excluded.luot_cao_diem,
         giay_cao_diem = excluded.giay_cao_diem, dinh_10p_giay = excluded.dinh_10p_giay;
  get diagnostics v_n = row_count;

  select sum(giay_cao_diem) filter (where mang = 'game'), sum(giay_cao_diem) filter (where mang in ('game', 'the_gioi', 'app_hs', 'erp_khac', 'app_ph'))
    into v_game, v_nd from public.tai_ngay where ngay > p_ngay - 7 and ngay <= p_ngay;
  if coalesce(v_nd, 0) >= 60 then   -- dưới 60 giây DB cao điểm cả tuần thì tỉ trọng chưa có nghĩa
    perform public._tai_xet_nguong('game_ti_trong', round(100 * coalesce(v_game, 0) / v_nd, 1), '7 ngày tới ' || p_ngay || ': game ' || round(coalesce(v_game, 0)) || ' / ' || round(v_nd) || ' giây DB giờ cao điểm');
  end if;

  delete from public.tai_mau      where luc < now() - interval '90 days';
  delete from public.tai_mau_may  where luc < now() - interval '90 days';
  delete from public.tai_mau_ham  where luc < now() - interval '35 days';
  delete from public.tai_canh_bao where luc < now() - interval '365 days';
  return v_n;
end $$;

-- ─── 8. HÀM CHỤP — job cron gọi mỗi 10 phút. Đo 19/12: đọc pg_stat_statements ~90 ms + kết nối ~50 ms ───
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
    select h.doi_tuong, h.luot * v_quy as gt into v_r from public.tai_mau_ham h where h.luc = v_luc and h.mang not in ('viec_nen', 'claude', 'he_thong') order by h.luot desc limit 1;
    if found then perform public._tai_xet_nguong('ham_nong_luot', v_r.gt, v_r.doi_tuong); end if;
    select h.doi_tuong, h.ms / 1000 * v_quy as gt into v_r from public.tai_mau_ham h where h.luc = v_luc and h.mang not in ('claude', 'he_thong') order by h.ms desc limit 1;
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

-- ─── 9. Hàm ĐỌC cho `npm run do:tai` và buổi rà tháng (chỉ quét sổ theo khoảng giờ) ───
create or replace function public.fn_tai_theo_mang(p_gio int default 24)
returns table(mang text, luot bigint, giay numeric, ti_trong_pt numeric, dinh_10p_giay numeric, dinh_luc timestamptz)
language sql stable set search_path = public as $$
  with m as (select t.luc, t.mang, sum(t.luot) luot, sum(t.ms) ms, max(y.khoang_s) kh
               from public.tai_mau t join public.tai_mau_may y on y.luc = t.luc
              where t.luc > now() - make_interval(hours => p_gio) group by t.luc, t.mang)
  select m.mang, sum(m.luot)::bigint, round((sum(m.ms) / 1000)::numeric, 1),
         round((100 * sum(m.ms) / nullif(sum(sum(m.ms)) over (), 0))::numeric, 1),
         round(max(m.ms / 1000 * 600.0 / greatest(m.kh, 60))::numeric, 1),
         (array_agg(m.luc order by m.ms / greatest(m.kh, 60) desc))[1]
    from m group by m.mang order by 3 desc
$$;

create or replace function public.fn_tai_ham_nong(p_gio int default 24, p_gioi_han int default 20)
returns table(doi_tuong text, mang text, vai text, luot bigint, giay numeric, tb_ms numeric, dinh_10p_luot bigint, dinh_luc timestamptz)
language sql stable set search_path = public as $$
  select h.doi_tuong, max(h.mang), h.vai, sum(h.luot)::bigint, round((sum(h.ms) / 1000)::numeric, 1), round((sum(h.ms) / nullif(sum(h.luot), 0))::numeric),
         max(h.luot * 600 / greatest(y.khoang_s, 60))::bigint, (array_agg(h.luc order by h.luot::numeric / greatest(y.khoang_s, 60) desc))[1]
    from public.tai_mau_ham h join public.tai_mau_may y on y.luc = h.luc
   where h.luc > now() - make_interval(hours => p_gio)
   group by h.doi_tuong, h.vai order by 5 desc limit p_gioi_han
$$;

create or replace function public.fn_tai_tinh_trang(p_gio int default 24) returns jsonb
language sql stable set search_path = public as $$
  with y as (select * from public.tai_mau_may where luc > now() - make_interval(hours => p_gio)),
       t as (select m.luc, sum(m.ms) / 1000 / greatest(max(y.khoang_s), 60) tai,
                    sum(m.ms) filter (where m.mang not in ('viec_nen', 'claude', 'he_thong')) / 1000 / greatest(max(y.khoang_s), 60) tai_nd
               from public.tai_mau m join y on y.luc = m.luc where y.khoang_s between 60 and 1800 group by m.luc)
  select jsonb_build_object(
    'so_mau', (select count(*) from y),
    'mau_cuoi', (select to_jsonb(x) from (select luc, khoang_s, ket_noi, ket_noi_tran, ket_noi_ban, ket_noi_treo_gd, gd_dai_nhat_s, co_db_mb, chup_ms from public.tai_mau_may order by luc desc limit 1) x),
    'ket_noi_dinh', (select to_jsonb(x) from (select luc, ket_noi, ket_noi_tran from y order by ket_noi desc, luc desc limit 1) x),
    'tai_dinh', (select to_jsonb(x) from (select luc, round(tai::numeric, 2) nhan from t order by tai desc limit 1) x),
    'tai_nguoi_dung_dinh', (select to_jsonb(x) from (select luc, round(tai_nd::numeric, 2) nhan from t order by tai_nd desc nulls last limit 1) x),
    'deadlock', (select coalesce(sum(d_deadlock), 0) from y),
    'rollback', (select coalesce(sum(d_rollback), 0) from y),
    'canh_bao', (select coalesce(jsonb_agg(to_jsonb(c) order by c.luc desc), '[]'::jsonb) from (select c.luc, c.ma, n.ten, c.muc, c.gia_tri, n.don_vi, c.chi_tiet from public.tai_canh_bao c join public.tai_nguong n on n.ma = c.ma where c.luc > now() - make_interval(hours => p_gio) order by c.luc desc limit 50) c),
    'game_7_ngay', (select to_jsonb(x) from (select round(coalesce(sum(giay_cao_diem) filter (where mang = 'game'), 0), 1) game_giay,
                                                    round(coalesce(sum(giay_cao_diem) filter (where mang in ('game', 'the_gioi', 'app_hs', 'erp_khac', 'app_ph')), 0), 1) nguoi_dung_giay,
                                                    count(distinct ngay) so_ngay from public.tai_ngay where ngay >= (now() at time zone 'Asia/Ho_Chi_Minh')::date - 7) x),
    'nguong', (select jsonb_agg(to_jsonb(n) order by n.ma) from public.tai_nguong n))
$$;

revoke all on function public._tai_mang(text, text), public._tai_xet_nguong(text, double precision, text), public._tai_gom_ngay(date), public._tai_chup(),
              public.fn_tai_theo_mang(int), public.fn_tai_ham_nong(int, int), public.fn_tai_tinh_trang(int) from public, anon, authenticated;
grant execute on function public._tai_mang(text, text), public.fn_tai_theo_mang(int), public.fn_tai_ham_nong(int, int), public.fn_tai_tinh_trang(int) to claude_ro;
