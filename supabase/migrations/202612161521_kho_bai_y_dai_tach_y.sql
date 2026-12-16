-- Tách bài nhiều ý cho kho Đại — KHUÔN HÌNH (Thùy chốt 16/12: "Làm theo khuôn Hình").
-- Thiết kế: kho-rules/dai/lo/k9-tach-y-rut-gon/THIET-KE.md · khuôn gốc: hinh_hoc_bai_y + _trg_hh_y_ghep (mig 202611091550, 202611281536, 202611281556).
--
-- • BÀI = dòng của bảng CHUNG khuôn dạng – câu `kho_bai_y` (cột `kho`, luật 13/11: không tạo bảng dai_<tên>). Mã gốc KBY…, cấp ở INSERT, không mã hoá kho.
-- • Ý = một câu thường của dai_cau_hoi, có bai_y · nhan_y · cau_hoi_y (đủ cả ba hoặc trống cả ba) · da_biet · gia_thiet_them (DB tự tách) · ket_qua.
--   Khác Hình DUY NHẤT: ô KẾT QUẢ (`ket_qua`, vd "$B=\dfrac{3}{\sqrt x+2}$") — đề của ý sau in "Biết <kết quả>." (kết quả Đại không nằm sẵn trong đề như mệnh đề Hình).
-- • noi_dung của ý = lời dẫn bài + (da_biet · gia_thiet_them · "Biết ket_qua." của MỌI ý trước theo nhãn, bỏ trùng) + da_biet của ý + câu hỏi ý.
--   Sửa thẳng noi_dung của ý bị từ chối (sửa lời dẫn ở bài, câu hỏi / kết quả ở ý). Mỗi ý gán dạng RIÊNG (không ép dạng theo bài như Hình).
-- • Câu cả bài cũ KHÔNG đụng ở đây (giữ mã, nội dung, gán dạng, điểm). Rút khỏi kho: chưa làm — xem THIET-KE.md (cần đổi kho_chuan = viết lại bảng).
-- • Thêm cột: nullable, không default ⇒ chỉ đổi catalog, không viết lại bảng. Khoá ngoại + CHECK thêm NOT VALID; VALIDATE ở migration sau (khoá nhẹ).
--   Index dai_cau_hoi(bai_y) tạo CONCURRENTLY ngoài migrate, migration sau ghi sổ bằng if not exists (K24).

set local lock_timeout = '5s';

create sequence if not exists public.kho_bai_y_seq;

create table public.kho_bai_y (
  ma_bai_y text primary key default ('KBY' || lpad(nextval('public.kho_bai_y_seq')::text, 6, '0')),
  kho text not null check (kho in ('dai')),          -- nới khi mở cho hgt / KHTN… (cột ý phải thêm vào bảng câu nhánh đó trước)
  mon text not null check (btrim(mon) <> ''),
  loi_dan text not null,
  anh_de text,
  ma_cau_goc text,                                   -- câu cả bài cũ (giữ cho tài liệu / điểm cũ); NULL = bài soạn mới, không có câu gốc
  thu_tu integer not null default 0,
  xoa_at timestamptz,
  created_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter sequence public.kho_bai_y_seq owned by public.kho_bai_y.ma_bai_y;
comment on table public.kho_bai_y is 'Bài nhiều ý của khuôn dạng – câu (Đại …): lời dẫn chung; mỗi ý là một câu của bảng câu nhánh có bai_y. Khuôn Hình (hinh_hoc_bai_y), Thùy 16/12.';
create unique index kho_bai_y_cau_goc_uq on public.kho_bai_y (kho, ma_cau_goc) where ma_cau_goc is not null and xoa_at is null;

alter table public.kho_bai_y enable row level security;
create policy kho_bai_y_member_all on public.kho_bai_y for all to authenticated
  using ((select public.la_thanh_vien())) with check ((select public.la_thanh_vien()));
revoke all on public.kho_bai_y from anon;
revoke all on sequence public.kho_bai_y_seq from anon;

create trigger trg_kho_bai_y_moc before update on public.kho_bai_y
  for each row execute function public._trg_hh_bai_y_moc();

-- Cột ý trên dai_cau_hoi (đúng tên cột của hinh_hoc_cau_hoi + ket_qua)
alter table public.dai_cau_hoi
  add column bai_y text,
  add column nhan_y text,
  add column cau_hoi_y text,
  add column da_biet text,
  add column gia_thiet_them text,
  add column ket_qua text;
alter table public.dai_cau_hoi
  add constraint dai_cau_hoi_bai_y_fkey foreign key (bai_y) references public.kho_bai_y (ma_bai_y) not valid,
  add constraint dai_cau_hoi_y_du_bo check ((bai_y is null) = (nhan_y is null) and (bai_y is null) = (cau_hoi_y is null)) not valid;
comment on column public.dai_cau_hoi.ket_qua is 'Ý của bài nhiều ý: kết quả của ý (vd $B=…$) — ý sau in "Biết <ket_qua>." trong đề. NULL = ý không có kết quả cho ý sau dùng.';

-- Một chỗ quy kho → bảng câu (registry của khuôn bài–ý dạng–câu)
create or replace function public._kho_y_bang(p_kho text) returns text
language sql immutable as $$
  select case p_kho when 'dai' then 'dai_cau_hoi' end
$$;

-- Ghép đề của ý (BEFORE INSERT/UPDATE trên bảng câu nhánh) — cùng luật _trg_hh_y_ghep, thêm "Biết <ket_qua>."
create or replace function public._trg_kho_y_ghep() returns trigger
language plpgsql set search_path to 'public' as $$
declare b record; v_truoc text; v_own text;
begin
  if new.bai_y is null then return new; end if;
  select * into b from kho_bai_y where ma_bai_y = new.bai_y;
  if not found then raise exception 'Không thấy bài nhiều ý %', new.bai_y; end if;
  if public._kho_y_bang(b.kho) is distinct from tg_table_name then
    raise exception 'Bài % thuộc kho %, không gắn được câu của bảng %', new.bai_y, b.kho, tg_table_name;
  end if;
  if tg_op = 'UPDATE' and new.noi_dung is distinct from old.noi_dung
     and new.cau_hoi_y is not distinct from old.cau_hoi_y and new.da_biet is not distinct from old.da_biet then
    raise exception 'Câu % là ý %) của bài % — sửa lời dẫn ở bài, sửa câu hỏi / kết quả ở ý (không sửa thẳng đề ghép).', new.ma_cau, new.nhan_y, new.bai_y
      using errcode = 'P0001';
  end if;
  new.gia_thiet_them := public._hh_tach_gia_thiet(new.cau_hoi_y);
  v_own := coalesce(new.da_biet, '') || E'\n' || new.cau_hoi_y;
  execute format($q$
    select string_agg(x.d, E'\n' order by x.nhan_y, x.k)
      from (select distinct on (p.d) p.d, p.nhan_y, p.k
              from (select btrim(s.da_biet) d, s.nhan_y, 1 k from %1$I s
                     where s.bai_y = $1 and s.xoa_at is null and s.ma_cau is distinct from $2 and s.nhan_y < $3
                    union all
                    select btrim(s.gia_thiet_them), s.nhan_y, 2 from %1$I s
                     where s.bai_y = $1 and s.xoa_at is null and s.ma_cau is distinct from $2 and s.nhan_y < $3
                    union all
                    select 'Biết ' || regexp_replace(btrim(s.ket_qua), '\.$', '') || '.', s.nhan_y, 3 from %1$I s
                     where s.bai_y = $1 and s.xoa_at is null and s.ma_cau is distinct from $2 and s.nhan_y < $3
                       and coalesce(btrim(s.ket_qua), '') <> '') p
             where coalesce(p.d, '') <> '' and position(p.d in $4) = 0
             order by p.d, p.nhan_y, p.k) x$q$, tg_table_name)
    into v_truoc using new.bai_y, new.ma_cau, new.nhan_y, v_own;
  new.noi_dung := b.loi_dan || E'\n' || coalesce(v_truoc || E'\n', '') || coalesce(nullif(btrim(new.da_biet), '') || E'\n', '') || new.cau_hoi_y;
  if b.anh_de is not null then new.anh_de := b.anh_de; end if;
  return new;
end $$;

-- Đổi một ý ⇒ ghép lại các ý khác cùng bài (set cau_hoi_y = cau_hoi_y không làm trigger này chạy lại)
create or replace function public._trg_kho_y_lan_y_khac() returns trigger
language plpgsql set search_path to 'public' as $$
begin
  if new.bai_y is not null then
    execute format('update %I set cau_hoi_y = cau_hoi_y where bai_y = $1 and xoa_at is null and ma_cau <> $2', tg_table_name)
      using new.bai_y, new.ma_cau;
  end if;
  return null;
end $$;

-- Đổi lời dẫn / hình của bài ⇒ ghép lại mọi ý
create or replace function public._trg_kho_bai_y_lan() returns trigger
language plpgsql set search_path to 'public' as $$
begin
  execute format('update %I set cau_hoi_y = cau_hoi_y where bai_y = $1', public._kho_y_bang(new.kho)) using new.ma_bai_y;
  return null;
end $$;

revoke execute on function public._kho_y_bang(text), public._trg_kho_y_ghep(), public._trg_kho_y_lan_y_khac(), public._trg_kho_bai_y_lan() from public, anon;

create trigger trg_a_kho_y_ghep before insert or update on public.dai_cau_hoi
  for each row execute function public._trg_kho_y_ghep();
create trigger trg_kho_y_lan_y_khac_ins after insert on public.dai_cau_hoi
  for each row when (new.bai_y is not null) execute function public._trg_kho_y_lan_y_khac();
create trigger trg_kho_y_lan_y_khac_upd after update on public.dai_cau_hoi
  for each row when (new.bai_y is not null and (old.da_biet is distinct from new.da_biet or old.nhan_y is distinct from new.nhan_y
    or old.xoa_at is distinct from new.xoa_at or old.cau_hoi_y is distinct from new.cau_hoi_y or old.ket_qua is distinct from new.ket_qua))
  execute function public._trg_kho_y_lan_y_khac();
create trigger trg_kho_bai_y_lan after update of loi_dan, anh_de on public.kho_bai_y
  for each row when (old.loi_dan is distinct from new.loi_dan or old.anh_de is distinct from new.anh_de)
  execute function public._trg_kho_bai_y_lan();
