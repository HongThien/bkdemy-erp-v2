-- ============================================================================
-- zl_nghe_nhom_phu_huynh — bản thử CHỈ ĐỌC nhóm Zalo phụ huynh (spec-cham-soc-ph.md, phiếu 10 câu ở §5)
-- ----------------------------------------------------------------------------
-- VÌ SAO: Zalo không cho đọc lại lịch sử nhóm một cách chắc chắn ⇒ tin phải vào DB ngay lúc đến. Tin thô bất biến.
--   "Chưa trả lời" là invariant (cảnh báo cần trả lời TRỪ bằng chứng ở zl_tra_loi), không có cột trạng thái.
--   Danh tính uid ↔ phụ huynh chỉ có dòng khi NGƯỜI xác nhận (CLAUDE §1.5).
--   Giai đoạn thử: chỉ service_role (máy nghe) chạm được. authenticated / anon bị thu hết quyền.
-- MẤT GÌ: không. Chỉ tạo bảng / hàm mới.
-- ============================================================================

create table public.zl_nhom (
  group_id    text primary key,
  ten         text not null,
  so_thanh_vien int,
  theo_doi    boolean not null default false,        -- nhóm mới mặc định KHÔNG ghi tin
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create table public.zl_nguoi (                        -- người từng nhắn trong nhóm theo dõi
  uid          text primary key,
  ten_hien_thi text not null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create table public.zl_danh_tinh (                    -- có dòng = người đã xác nhận
  uid           text primary key references public.zl_nguoi(uid),
  vai           text not null check (vai in ('phu_huynh', 'nhan_su', 'hoc_sinh', 'khac')),
  phu_huynh_id  uuid references public.phu_huynh(id),
  nhan_su_id    uuid references public.nhan_su(id),
  xac_nhan_at   timestamptz not null default now(),
  check (phu_huynh_id is null or vai = 'phu_huynh'),
  check (nhan_su_id is null or vai = 'nhan_su')
);
create index zl_danh_tinh_ph_idx on public.zl_danh_tinh (phu_huynh_id);
create index zl_danh_tinh_ns_idx on public.zl_danh_tinh (nhan_su_id);

create table public.zl_tin (
  group_id    text not null references public.zl_nhom(group_id),
  msg_id      text not null,
  stt         bigint generated always as identity,    -- thứ tự VÀO DB; mốc đã đọc bám cột này (tin cũ tải bù vẫn được đọc)
  uid         text not null references public.zl_nguoi(uid),
  loai        text not null,                          -- msgType của Zalo
  noi_dung    text,                                   -- null = tin không có chữ (ảnh, sticker…)
  co_tep      boolean not null default false,
  tra_loi_msg text,                                   -- msg_id được trích dẫn
  gui_at      timestamptz not null,
  ghi_at      timestamptz not null default now(),
  primary key (group_id, msg_id)
);
create unique index zl_tin_stt_idx on public.zl_tin (group_id, stt);
create index zl_tin_uid_idx on public.zl_tin (uid);
create or replace function public._zl_tin_bat_bien() returns trigger language plpgsql set search_path = public as $$
begin raise exception 'zl_tin là nhật ký bất biến — không sửa / xoá'; end $$;   -- service_role thừa quyền claude_build (chủ bảng) nên revoke vô hiệu, phải chặn bằng trigger
create trigger zl_tin_bat_bien before update or delete on public.zl_tin for each row execute function public._zl_tin_bat_bien();

create table public.zl_tin_thu_hoi (
  group_id text not null, msg_id text not null, at timestamptz not null default now(),
  primary key (group_id, msg_id)
);

create table public.zl_luot_doc (                     -- một lượt Claude đọc một nhóm
  id        uuid primary key default gen_random_uuid(),
  group_id  text not null references public.zl_nhom(group_id),
  tu_stt    bigint not null,
  den_stt   bigint not null,
  model     text not null,
  at        timestamptz not null default now(),
  check (den_stt > tu_stt),
  unique (group_id, tu_stt)                           -- hai máy cùng đọc một đoạn ⇒ lượt thứ hai bị chặn
);
create table public.zl_canh_bao (
  id            uuid primary key default gen_random_uuid(),
  luot_id       uuid not null references public.zl_luot_doc(id),
  group_id      text not null,
  msg_id        text not null,                        -- tin làm bằng chứng
  loai          text not null check (loai in ('hoi_chung', 'phan_nan', 'muon_nghi', 'hoc_phi', 'xin_nghi', 'doi_lich', 'khac')),
  muc           text not null check (muc in ('cao', 'vua', 'thap')),
  can_tra_loi   boolean not null,
  tom_tat       text not null,
  goi_y         text,                                 -- null = không cần trả lời
  at            timestamptz not null default now(),
  foreign key (group_id, msg_id) references public.zl_tin (group_id, msg_id),
  unique (group_id, msg_id, loai)
);
create index zl_canh_bao_luot_idx on public.zl_canh_bao (luot_id);
create table public.zl_tra_loi (                      -- bằng chứng: cảnh báo này đã có người của BK trả lời bằng tin nào
  canh_bao_id uuid primary key references public.zl_canh_bao(id),
  group_id    text not null,
  msg_id      text not null,
  at          timestamptz not null default now(),
  foreign key (group_id, msg_id) references public.zl_tin (group_id, msg_id)
);
create index zl_tra_loi_tin_idx on public.zl_tra_loi (group_id, msg_id);
create table public.zl_danh_gia (                     -- người chấm cảnh báo
  canh_bao_id uuid primary key references public.zl_canh_bao(id),
  dung        boolean not null,
  at          timestamptz not null default now()
);
create table public.zl_bo_sot (                       -- tin đáng lẽ phải cảnh báo
  group_id text not null, msg_id text not null, at timestamptz not null default now(),
  primary key (group_id, msg_id),
  foreign key (group_id, msg_id) references public.zl_tin (group_id, msg_id)
);
create table public.zl_may (                          -- nhịp sống của từng tiến trình
  ma text primary key check (ma in ('nghe', 'doc')),
  trang_thai text not null check (trang_thai in ('chay', 'mat_ket_noi', 'can_dang_nhap', 'loi')),
  ghi_chu text, alive_at timestamptz not null default now()
);
create table public.zl_su_co (
  id bigint generated always as identity primary key,
  ma text not null check (ma in ('nghe', 'doc')),
  trang_thai text not null, ghi_chu text, at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['zl_nhom','zl_nguoi','zl_danh_tinh','zl_tin','zl_tin_thu_hoi','zl_luot_doc','zl_canh_bao','zl_tra_loi','zl_danh_gia','zl_bo_sot','zl_may','zl_su_co'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update on public.%I to service_role', t);
  end loop;
end $$;

-- ── Máy nghe ────────────────────────────────────────────────────────────────
create or replace function public.fn_zl_ghi_nhom(p_nhom jsonb) returns void language sql set search_path = public as $$
  insert into zl_nhom (group_id, ten, so_thanh_vien)
  select x->>'group_id', coalesce(nullif(x->>'ten', ''), '(không tên)'), (x->>'so_thanh_vien')::int from jsonb_array_elements(p_nhom) x
  on conflict (group_id) do update set ten = excluded.ten, so_thanh_vien = excluded.so_thanh_vien, updated_at = now()
   where (zl_nhom.ten, zl_nhom.so_thanh_vien) is distinct from (excluded.ten, excluded.so_thanh_vien)
$$;

-- Ghi lô tin; tin của nhóm chưa bật theo dõi bị bỏ ngay tại đây. Trả số tin mới.
create or replace function public.fn_zl_ghi(p_tin jsonb) returns int language plpgsql set search_path = public as $$
declare v_n int;
begin
  insert into zl_nguoi (uid, ten_hien_thi)
  select distinct on (x->>'uid') x->>'uid', coalesce(nullif(x->>'ten', ''), '(không tên)')
    from jsonb_array_elements(p_tin) x join zl_nhom n on n.group_id = x->>'group_id' and n.theo_doi
   order by x->>'uid', (x->>'gui_ms')::bigint desc
  on conflict (uid) do update set ten_hien_thi = excluded.ten_hien_thi, updated_at = now()
   where zl_nguoi.ten_hien_thi is distinct from excluded.ten_hien_thi and excluded.ten_hien_thi <> '(không tên)';
  insert into zl_tin (group_id, msg_id, uid, loai, noi_dung, co_tep, tra_loi_msg, gui_at)
  select x->>'group_id', x->>'msg_id', x->>'uid', x->>'loai', nullif(x->>'noi_dung', ''), (x->>'co_tep')::boolean, x->>'tra_loi_msg',
         to_timestamp((x->>'gui_ms')::bigint / 1000.0)
    from jsonb_array_elements(p_tin) x join zl_nhom n on n.group_id = x->>'group_id' and n.theo_doi
   order by (x->>'gui_ms')::bigint
  on conflict (group_id, msg_id) do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

create or replace function public.fn_zl_thu_hoi(p_group text, p_msg text) returns void language sql set search_path = public as $$
  insert into zl_tin_thu_hoi (group_id, msg_id) select p_group, p_msg where exists (select 1 from zl_nhom where group_id = p_group and theo_doi)
  on conflict do nothing
$$;

-- Nhịp sống; đổi trạng thái thì để lại một dòng sự cố.
create or replace function public.fn_zl_nhip(p_ma text, p_trang_thai text, p_ghi_chu text default null) returns void language plpgsql set search_path = public as $$
declare v_cu text;
begin
  select trang_thai into v_cu from zl_may where ma = p_ma for update;
  insert into zl_may (ma, trang_thai, ghi_chu) values (p_ma, p_trang_thai, p_ghi_chu)
  on conflict (ma) do update set trang_thai = excluded.trang_thai, ghi_chu = excluded.ghi_chu, alive_at = now();
  if v_cu is distinct from p_trang_thai then insert into zl_su_co (ma, trang_thai, ghi_chu) values (p_ma, p_trang_thai, p_ghi_chu); end if;
end $$;

-- ── Máy đọc ─────────────────────────────────────────────────────────────────
-- Nhóm có tin chưa đọc VÀ (đã lặng p_lang phút, hoặc tin chờ lâu nhất đã p_cho phút)
create or replace function public.fn_zl_viec_doc(p_lang int default 3, p_cho int default 15) returns table (group_id text, so_tin bigint)
language sql stable set search_path = public as $$
  select n.group_id, count(*)
    from zl_nhom n
    cross join lateral (select coalesce(max(l.den_stt), 0) moc from zl_luot_doc l where l.group_id = n.group_id) m
    join zl_tin t on t.group_id = n.group_id and t.stt > m.moc
   where n.theo_doi group by n.group_id
  having max(t.ghi_at) < now() - make_interval(mins => p_lang) or min(t.ghi_at) < now() - make_interval(mins => p_cho)
$$;

-- Gói đưa Claude: 20 tin ngữ cảnh + tối đa 80 tin mới + cảnh báo còn chờ trả lời. KHÔNG có tên hiển thị, KHÔNG có uid.
create or replace function public.fn_zl_goi_doc(p_group text) returns jsonb language sql stable set search_path = public as $$
  with m as (select coalesce(max(den_stt), 0) moc from zl_luot_doc where group_id = p_group),
  moi as (select t.* from zl_tin t, m where t.group_id = p_group and t.stt > m.moc order by t.stt limit 80),
  cu as (select t.* from zl_tin t, m where t.group_id = p_group and t.stt <= m.moc order by t.stt desc limit 20),
  tat as (select *, true la_moi from moi union all select *, false from cu),
  so as (select uid, 'N' || row_number() over (order by min(stt)) nguoi from tat group by uid),
  dong as (
    select t.stt, t.la_moi, jsonb_build_object('msg_id', t.msg_id, 'moi', t.la_moi, 'nguoi', so.nguoi,
             'vai', coalesce(d.vai, 'chua_ro'), 'luc', to_char(t.gui_at at time zone 'Asia/Ho_Chi_Minh', 'DD/MM HH24:MI'),
             'tra_loi_tin', t.tra_loi_msg,
             'noi_dung', case when h.msg_id is not null then '[tin đã thu hồi]' else coalesce(left(t.noi_dung, 2000), '[ảnh / tệp / sticker]') end) j
      from tat t join so using (uid) left join zl_danh_tinh d using (uid) left join zl_tin_thu_hoi h on h.group_id = t.group_id and h.msg_id = t.msg_id)
  select jsonb_build_object(
    'tu_stt', (select moc from m), 'den_stt', (select max(stt) from moi),
    'tin', (select jsonb_agg(j order by stt) from dong),
    'dang_cho', coalesce((select jsonb_agg(jsonb_build_object('canh_bao_id', c.id, 'msg_id', c.msg_id, 'tom_tat', c.tom_tat) order by c.at)
        from zl_canh_bao c where c.group_id = p_group and c.can_tra_loi and not exists (select 1 from zl_tra_loi r where r.canh_bao_id = c.id)), '[]'::jsonb))
$$;

-- Lưu kết quả một lượt. Mọi msg_id phải là tin thật của đúng nhóm, trong đoạn vừa đọc; sai ⇒ bỏ cả lượt.
create or replace function public.fn_zl_luu_luot(p_group text, p_tu bigint, p_den bigint, p_model text, p_kq jsonb) returns int
language plpgsql set search_path = public as $$
declare v_luot uuid; v_moc bigint; v_n int; v_hop int;
begin
  perform 1 from zl_nhom where group_id = p_group for update;
  select coalesce(max(den_stt), 0) into v_moc from zl_luot_doc where group_id = p_group;
  if v_moc <> p_tu then raise exception 'Đoạn này đã có lượt khác đọc (mốc % ≠ %)', v_moc, p_tu; end if;
  insert into zl_luot_doc (group_id, tu_stt, den_stt, model) values (p_group, p_tu, p_den, p_model) returning id into v_luot;

  select count(*) into v_n from jsonb_array_elements(p_kq->'canh_bao');
  select count(*) into v_hop from jsonb_array_elements(p_kq->'canh_bao') x
    join zl_tin t on t.group_id = p_group and t.msg_id = x->>'msg_id' and t.stt > p_tu and t.stt <= p_den;
  if v_hop <> v_n then raise exception 'Claude trỏ vào tin không có trong đoạn vừa đọc (% / %)', v_hop, v_n; end if;
  insert into zl_canh_bao (luot_id, group_id, msg_id, loai, muc, can_tra_loi, tom_tat, goi_y)
  select v_luot, p_group, x->>'msg_id', x->>'loai', x->>'muc', (x->>'can_tra_loi')::boolean, left(x->>'tom_tat', 500),
         case when (x->>'can_tra_loi')::boolean then nullif(left(x->>'goi_y', 1500), '') end
    from jsonb_array_elements(p_kq->'canh_bao') x
  on conflict (group_id, msg_id, loai) do nothing;
  get diagnostics v_n = row_count;

  -- Bằng chứng trả lời: tin phải đến SAU tin gốc và không do chính người hỏi gửi. Không khớp ⇒ bỏ dòng đó (cảnh báo vẫn mở — an toàn hơn đóng nhầm).
  insert into zl_tra_loi (canh_bao_id, group_id, msg_id)
  select distinct on (c.id) c.id, p_group, t.msg_id
    from jsonb_array_elements(coalesce(p_kq->'da_tra_loi', '[]'::jsonb)) x
    join zl_canh_bao c on c.group_id = p_group and c.can_tra_loi and c.msg_id = x->>'msg_goc'
    join zl_tin g on g.group_id = p_group and g.msg_id = c.msg_id
    join zl_tin t on t.group_id = p_group and t.msg_id = x->>'msg_tra_loi' and t.stt <= p_den and t.gui_at >= g.gui_at and t.uid <> g.uid
   order by c.id, t.stt
  on conflict (canh_bao_id) do nothing;
  return v_n;
end $$;

-- ── Trang xem (chạy trên máy nghe) ──────────────────────────────────────────
create or replace function public.fn_zl_bang(p_ngay int default 14) returns jsonb language sql stable set search_path = public as $$
  with c as (
    select c.id, c.loai, c.muc, c.can_tra_loi, c.tom_tat, c.goi_y, n.ten nhom, p.ten_hien_thi nguoi, t.gui_at,
           case when h.msg_id is not null then '[tin đã thu hồi]' else coalesce(t.noi_dung, '[ảnh / tệp / sticker]') end tin,
           r.canh_bao_id is not null da_tra_loi, round(extract(epoch from rt.gui_at - t.gui_at) / 60) phut_tra_loi,
           round(extract(epoch from now() - t.gui_at) / 60) phut_cho, g.dung
      from zl_canh_bao c join zl_nhom n using (group_id) join zl_tin t on t.group_id = c.group_id and t.msg_id = c.msg_id join zl_nguoi p on p.uid = t.uid
      left join zl_tin_thu_hoi h on h.group_id = t.group_id and h.msg_id = t.msg_id
      left join zl_tra_loi r on r.canh_bao_id = c.id left join zl_tin rt on rt.group_id = r.group_id and rt.msg_id = r.msg_id
      left join zl_danh_gia g on g.canh_bao_id = c.id
     where t.gui_at > now() - make_interval(days => p_ngay))
  select jsonb_build_object(
    'canh_bao', coalesce((select jsonb_agg(to_jsonb(c) order by (can_tra_loi and not da_tra_loi) desc, array_position(array['cao','vua','thap'], muc), gui_at desc) from c), '[]'::jsonb),
    'so', (select jsonb_build_object('dung', count(*) filter (where dung), 'sai', count(*) filter (where not dung),
             'cho', count(*) filter (where can_tra_loi and not da_tra_loi), 'bo_sot', (select count(*) from zl_bo_sot),
             'rot', (select count(*) from zl_su_co where ma = 'nghe' and trang_thai <> 'chay' and at > now() - make_interval(days => p_ngay))) from c),
    'may', coalesce((select jsonb_agg(jsonb_build_object('ma', ma, 'trang_thai', trang_thai, 'ghi_chu', ghi_chu, 'giay', round(extract(epoch from now() - alive_at))) order by ma) from zl_may), '[]'::jsonb),
    'nhom', coalesce((select jsonb_agg(to_jsonb(x) order by x.theo_doi desc, x.ten) from (select n.group_id, n.ten, n.so_thanh_vien, n.theo_doi,
             (select count(*) from zl_tin t where t.group_id = n.group_id) so_tin from zl_nhom n) x), '[]'::jsonb),
    'nguoi', coalesce((select jsonb_agg(to_jsonb(x) order by x.vai nulls first, x.ten) from (select p.uid, p.ten_hien_thi ten, d.vai from zl_nguoi p left join zl_danh_tinh d using (uid)) x), '[]'::jsonb))
$$;

create or replace function public.fn_zl_tin_nhom(p_group text, p_gioi_han int default 100) returns jsonb language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(to_jsonb(x) order by x.gui_at), '[]'::jsonb) from (
    select t.msg_id, p.ten_hien_thi nguoi, d.vai, t.gui_at, case when h.msg_id is not null then '[tin đã thu hồi]' else coalesce(t.noi_dung, '[ảnh / tệp / sticker]') end tin,
           b.msg_id is not null bo_sot, exists (select 1 from zl_canh_bao c where c.group_id = t.group_id and c.msg_id = t.msg_id) co_canh_bao
      from zl_tin t join zl_nguoi p using (uid) left join zl_danh_tinh d using (uid)
      left join zl_tin_thu_hoi h on h.group_id = t.group_id and h.msg_id = t.msg_id left join zl_bo_sot b on b.group_id = t.group_id and b.msg_id = t.msg_id
     where t.group_id = p_group order by t.gui_at desc limit least(p_gioi_han, 300)) x
$$;

create or replace function public.fn_zl_dat_theo_doi(p_group text, p_bat boolean) returns void language sql set search_path = public as $$
  update zl_nhom set theo_doi = p_bat, updated_at = now() where group_id = p_group $$;
create or replace function public.fn_zl_dat_vai(p_uid text, p_vai text) returns void language sql set search_path = public as $$
  insert into zl_danh_tinh (uid, vai) values (p_uid, p_vai)
  on conflict (uid) do update set vai = excluded.vai, phu_huynh_id = null, nhan_su_id = null, xac_nhan_at = now() where zl_danh_tinh.vai <> excluded.vai $$;
create or replace function public.fn_zl_cham(p_id uuid, p_dung boolean) returns void language sql set search_path = public as $$
  insert into zl_danh_gia (canh_bao_id, dung) values (p_id, p_dung) on conflict (canh_bao_id) do update set dung = excluded.dung, at = now() $$;
create or replace function public.fn_zl_bo_sot(p_group text, p_msg text) returns void language sql set search_path = public as $$
  insert into zl_bo_sot (group_id, msg_id) values (p_group, p_msg) on conflict do nothing $$;

do $$ declare f record; begin
  for f in select oid::regprocedure sig from pg_proc where pronamespace = 'public'::regnamespace and proname ~ '^_?(fn_)?zl_' loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    execute format('grant execute on function %s to service_role', f.sig);
  end loop;
end $$;
