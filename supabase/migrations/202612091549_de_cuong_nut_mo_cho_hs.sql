-- ============================================================================
-- Nút "📱 Mở cho HS" trên màn đề ở Kho đề thi (Thùy 09/12 "Thêm nút đi").
-- Bật / tắt dấu tai_lieu.hs_mo_at (mig 202612091542) cho MỘT đề cương: HS đúng khối thấy đề ở ô "Ôn thi học kì I"
-- (xem + luyện). KHÔNG duyệt câu, KHÔNG đụng kho — khác hẳn nút Duyệt đề.
-- Cổng: trưởng khối đúng (môn × khối của đề) trở lên — cùng cổng với ⭐ Standard (_truong_khoi_tro_len).
-- Ghi vết: hs_mo_boi = người đang giữ dấu; mọi lần bật / tắt do TRIGGER đẻ dòng tai_lieu_mo_hs_log (CLAUDE §4).
-- ============================================================================

alter table public.tai_lieu add column if not exists hs_mo_boi uuid;
comment on column public.tai_lieu.hs_mo_boi is 'Nhân sự bật dấu hs_mo_at (NULL khi chưa mở, hoặc dấu do migration đặt).';

-- ── Sổ vết bật / tắt ──────────────────────────────────────────────────────────
create table if not exists public.tai_lieu_mo_hs_log (
  id uuid primary key default gen_random_uuid(),
  tai_lieu_id uuid not null references public.tai_lieu(id) on delete cascade,
  mo_cu timestamptz,          -- NULL = trước đó chưa mở (không áp dụng), không phải "chưa đo"
  mo_moi timestamptz,         -- NULL = vừa tắt
  nhan_su_id uuid,            -- NULL khi đổi bằng migration / máy
  at timestamptz not null default now()
);
create index if not exists tai_lieu_mo_hs_log_tai_lieu_idx on public.tai_lieu_mo_hs_log (tai_lieu_id, at desc);
alter table public.tai_lieu_mo_hs_log enable row level security;
drop policy if exists tai_lieu_mo_hs_log_staff on public.tai_lieu_mo_hs_log;
create policy tai_lieu_mo_hs_log_staff on public.tai_lieu_mo_hs_log for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.tai_lieu_mo_hs_log from anon;
revoke insert, update, delete, truncate on public.tai_lieu_mo_hs_log from authenticated;

create or replace function public._trg_tai_lieu_mo_hs_log()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public'
as $$
begin
  if new.hs_mo_at is distinct from old.hs_mo_at then
    insert into tai_lieu_mo_hs_log (tai_lieu_id, mo_cu, mo_moi, nhan_su_id)
    values (new.id, old.hs_mo_at, new.hs_mo_at, public.current_nhan_su_id());
  end if;
  return new;
end $$;
revoke execute on function public._trg_tai_lieu_mo_hs_log() from public, anon, authenticated;

drop trigger if exists trg_tai_lieu_mo_hs_log on public.tai_lieu;
create trigger trg_tai_lieu_mo_hs_log after update of hs_mo_at on public.tai_lieu
  for each row execute function public._trg_tai_lieu_mo_hs_log();

-- ── Đọc: trạng thái dấu của MỘT đề (màn đề gọi khi mở) ────────────────────────
create or replace function public.fn_de_thi_mo_hs(p_de uuid)
 returns jsonb
 language plpgsql
 stable security definer
 set search_path to 'public'
as $$
declare t record;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  select x.id, x.mon, x.khoi, x.hs_mo_at, x.hs_mo_boi, coalesce(x.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong' la_dc
    into t from tai_lieu x where x.id = p_de and x.loai = 'de_thi';
  if t.id is null or not t.la_dc then return jsonb_build_object('ap_dung', false); end if;
  return jsonb_build_object(
    'ap_dung', true,
    'mo', t.hs_mo_at is not null,
    'at', t.hs_mo_at,
    'boi_ten', (select n.ho_ten from nhan_su n where n.id = t.hs_mo_boi),
    'duoc_mo', coalesce(public._truong_khoi_tro_len(t.mon, t.khoi), false));
end $$;
comment on function public.fn_de_thi_mo_hs(uuid) is
  'Dấu "mở cho HS" của một đề cương: {ap_dung, mo, at, boi_ten, duoc_mo}. Đề không phải đề cương ⇒ {ap_dung:false}.';

-- ── Ghi: bật / tắt. Trả trạng thái MỚI của đúng đề đó để màn vá tại chỗ. ─────────
create or replace function public.fn_de_thi_mo_hs_dat(p_de uuid, p_mo boolean)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $$
declare v_nguoi uuid := public.current_nhan_su_id(); t record;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if p_mo is null then raise exception 'Thiếu lệnh: mở hay tắt.'; end if;
  select x.id, x.mon, x.khoi, x.hs_mo_at, coalesce(x.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong' la_dc
    into t from tai_lieu x where x.id = p_de and x.loai = 'de_thi';
  if t.id is null then raise exception 'Không thấy đề này trong Kho đề thi.'; end if;
  if not t.la_dc then raise exception 'Chỉ đề cương mới mở cho HS ở đây (đề thi các trường đi đường thi thử).'; end if;
  if not coalesce(public._truong_khoi_tro_len(t.mon, t.khoi), false) then
    raise exception 'Chỉ trưởng khối % môn % trở lên được mở / tắt đề cương này cho HS.', t.khoi, t.mon;
  end if;
  if p_mo and t.hs_mo_at is null then
    update tai_lieu set hs_mo_at = now(), hs_mo_boi = v_nguoi where id = p_de;
  elsif not p_mo and t.hs_mo_at is not null then
    update tai_lieu set hs_mo_at = null, hs_mo_boi = null where id = p_de;
  end if;
  return public.fn_de_thi_mo_hs(p_de);
end $$;
comment on function public.fn_de_thi_mo_hs_dat(uuid, boolean) is
  'Mở / tắt một đề cương cho HS (ô Ôn thi học kì I). Không duyệt câu, không đụng kho. Cổng: trưởng khối đúng trở lên. Vết: tai_lieu_mo_hs_log.';
