-- ============================================================================
-- 202612091536 — de_thi_tag_standard  (spec-kho-cau-hoi.md §19)
-- Thùy 09/12 duyệt mockup mockups/kho-de-thi-de-standard.html ("ok"); chạy thử trong giao dịch rồi ROLLBACK trước khi áp
-- (scripts/_test_de_thi_tag_standard.mjs).
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 09/12: "Trong kho có rất nhiều đề, nhưng t chỉ muốn sử dụng và thao tác trên 1 số đề. Cần tính năng highlight / standard để
--   biết được đề nào được ưu tiên sử dụng. … t muốn Claude phân dạng đề xuất cho các đề thi theo spec mới, nhưng quá nhiều đề."
--   Đo 09/12: Toán 2.256 đề; 16.163 câu thường chưa có dạng và chưa có đề xuất ⇒ không chạy đề xuất dạng cho cả kho được.
--   ⇒ dấu ⭐ Standard trên ĐỀ (cùng tên, cùng kiểu dấu với ⭐ của câu — kho_cau_tag, §17): một dòng = đề đang có dấu, gỡ = xoá dòng.
--   Danh sách Kho đề thi: lọc "chỉ đề ⭐", đề ⭐ ghim trên đầu trang đầu (tối đa 50 đề, quá thì trôi theo dòng thường — hàm vẫn có trần).
--   Lượt đề xuất dạng của Claude chỉ lấy câu của đề ⭐ ⇒ danh sách cần biết mỗi đề còn bao nhiêu câu "chưa có dạng VÀ chưa có đề xuất"
--   (so_cho_de_xuat) — đếm ngay trong fn_de_thi_thieu, nơi đã duyệt từng câu của đề (một nguồn cho "đề còn thiếu gì").
--   Quyền gắn / gỡ: trưởng khối đúng (môn × khối của đề) trở lên — cùng cổng với ⭐ của câu (_truong_khoi_tro_len).
--   Không có sổ lịch sử riêng (như kho_cau_tag): dấu chỉ để ưu tiên việc, không phải trạng thái nghiệp vụ; dòng giữ người gắn + giờ gắn.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không xoá / sửa dữ liệu nào. Hai hàm bị DROP rồi TẠO LẠI CÙNG TÊN để thêm tham số có mặc định + cột trả về (Postgres không cho
--   đổi kiểu trả về bằng create or replace; để hai bản trùng tên thì PostgREST không chọn được bản nào):
--     fn_de_thi_ds(text, text, text, text, integer, timestamptz, text, text)  → thêm p_standard, thêm cột sao · ghim · so_cho_de_xuat
--     fn_de_thi_dem(text, text, text, text)                                   → thêm p_standard, thêm khoá 'sao'
--   Bản app đang chạy (gọi 8 / 4 tham số có tên) vẫn gọi được hàm mới; cột / khoá thừa nó bỏ qua.
--   fn_de_thi_thieu: create or replace, chỉ THÊM khoá 'so_cho_de_xuat' vào jsonb trả về.
--   Khi fn_tai_lieu_tag_gan được gọi với p_bat = false: xoá dòng DẤU của đề đó (đúng thiết kế "gỡ = không còn dòng"); đề không bị đụng.
-- ============================================================================

do $chot$ begin
  if (select md5(prosrc) from pg_proc where oid = 'public.fn_de_thi_ds(text, text, text, text, integer, timestamp with time zone, text, text)'::regprocedure) <> 'bcd94a25bb7358334849c4124560f419'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_de_thi_thieu(uuid)'::regprocedure) <> '5a8f28d869c4defae7132045dc34590e'
     or (select md5(prosrc) from pg_proc where oid = 'public.fn_de_thi_dem(text, text, text, text)'::regprocedure) <> '9ce33184df66bb738423fd82cb457d9f' then
    raise exception 'Thân fn_de_thi_ds / fn_de_thi_thieu / fn_de_thi_dem đã đổi so với lúc viết migration — đọc lại thân mới rồi sinh lại.';
  end if;
end $chot$;

-- ── 1. Bảng dấu trên tài liệu ──────────────────────────────────────────────────────────────────────────────────
create table public.tai_lieu_tag (
  tai_lieu_id uuid not null references public.tai_lieu(id) on delete cascade,
  tag  text not null check (tag in ('standard')),       -- thêm tag sau này = nới CHECK, không đẻ bảng
  mon  text not null check (mon <> ''),                 -- nhãn môn của đề lúc gắn (CLAUDE.md §1.6)
  boi  uuid not null,                                   -- nhan_su.id người gắn (không FK: chỉ để hiện / truy vết — như kho_cau_tag)
  at   timestamptz not null default now(),
  primary key (tai_lieu_id, tag)
);
comment on table public.tai_lieu_tag is 'Dấu trên đề ở Kho đề thi (spec-kho-cau-hoi §19). standard = đề ưu tiên dùng: ghim đầu danh sách, Claude chỉ chạy đề xuất dạng cho đề có dấu. Gỡ = xoá dòng. Ghi chỉ qua fn_tai_lieu_tag_gan (Thùy 09/12).';
alter table public.tai_lieu_tag enable row level security;
create policy tai_lieu_tag_nhan_su_doc on public.tai_lieu_tag for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.tai_lieu_tag from anon;
revoke insert, update, delete, truncate on public.tai_lieu_tag from authenticated;
grant select on public.tai_lieu_tag to authenticated;

-- ── 2. Đọc dấu của MỘT đề (màn đề) ────────────────────────────────────────────────────────────────────────────
create function public.fn_tai_lieu_tag(p_de uuid) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  -- secdef: tên người gắn lấy ở nhan_su; cổng = nhân sự (dòng dưới), không nhân sự ⇒ NULL
  select jsonb_build_object(
           'standard', g.tai_lieu_id is not null,
           'boi_ten', ns.ho_ten,
           'at', g.at,
           'duoc_gan', coalesce(public._truong_khoi_tro_len(t.mon, t.khoi), false))
    from tai_lieu t
    left join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
    left join nhan_su ns on ns.id = g.boi
   where t.id = p_de and t.loai = 'de_thi' and public.la_thanh_vien()
$$;
comment on function public.fn_tai_lieu_tag(uuid) is 'Dấu ⭐ Standard của một đề: {standard, boi_ten, at, duoc_gan} (spec-kho-cau-hoi §19). Một đề, một lượt.';

-- ── 3. Gắn / gỡ dấu (danh sách + màn đề gọi). Trả trạng thái MỚI của đúng đề đó để màn vá tại chỗ. ─────────────
create function public.fn_tai_lieu_tag_gan(p_de uuid, p_tag text, p_bat boolean) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare v_nguoi uuid := public.current_nhan_su_id(); t record;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if p_tag is distinct from 'standard' then raise exception 'Tag % không có (chỉ có standard).', p_tag; end if;
  if p_bat is null then raise exception 'Thiếu lệnh: gắn hay gỡ.'; end if;
  select x.id, x.mon, x.khoi into t from tai_lieu x where x.id = p_de and x.loai = 'de_thi';
  if t.id is null then raise exception 'Không thấy đề này trong Kho đề thi.'; end if;
  if not coalesce(public._truong_khoi_tro_len(t.mon, t.khoi), false) then
    raise exception 'Chỉ trưởng khối % môn % trở lên được gắn / gỡ ⭐ Standard cho đề này.', t.khoi, t.mon;
  end if;
  if p_bat then
    insert into tai_lieu_tag (tai_lieu_id, tag, mon, boi) values (p_de, p_tag, t.mon, v_nguoi) on conflict (tai_lieu_id, tag) do nothing;
  else
    delete from tai_lieu_tag g where g.tai_lieu_id = p_de and g.tag = p_tag;
  end if;
  return public.fn_tai_lieu_tag(p_de);
end $$;
comment on function public.fn_tai_lieu_tag_gan(uuid, text, boolean) is 'Gắn / gỡ ⭐ Standard cho một đề ở Kho đề thi. Cổng: trưởng khối đúng (môn × khối của đề) trở lên. Trả như fn_tai_lieu_tag (spec-kho-cau-hoi §19).';

-- ── 4. fn_de_thi_thieu: thêm 'so_cho_de_xuat' = câu kho bản đồ mới chưa có dạng / chủ đề VÀ chưa có đề xuất của Claude ──
-- (việc của lượt đề xuất dạng). Mọi khoá cũ giữ nguyên từng chữ; chỉ thêm cột cho_dx đi qua l → l2.
create or replace function public.fn_de_thi_thieu(p_de uuid)
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  with c as (
    select c.*, m.he, m.id moi_id
      from public.fn_de_thi_cau(p_de) c cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
  ),
  l as (
    select c.stt, c.ma_cau, c.kho, c.loai_cau, c.phan_tieu_de,
      array_remove(array[
        case when c.xoa then 'cau_da_xoa' end,
        case when not c.xoa and c.he = 'cu' and (c.dang_chinh is null or public._kho_la_dang_cho(c.dang_chinh)) then 'dang_cho'
             when not c.xoa and c.he = 'moi' and c.loai_cau is distinct from 'dung_sai' and c.moi_id is null then 'dang_cho' end,
        case when not c.xoa and c.he = 'moi' and c.loai_cau = 'dung_sai' and c.moi_id is null then 'chua_chu_de' end,
        case when not c.xoa and c.loai_cau = 'trac_nghiem'
                  and (upper(trim(coalesce(c.dap_an, ''))) not in ('A', 'B', 'C', 'D')) then 'thieu_dap_an' end,
        case when not c.xoa and c.loai_cau = 'trac_nghiem'
                  and coalesce(jsonb_array_length(case when jsonb_typeof(c.lua_chon) = 'array' then c.lua_chon end), 0) < 2 then 'thieu_phuong_an' end,
        case when not c.xoa and c.loai_cau = 'tra_loi_ngan' and trim(coalesce(c.dap_an, '')) = '' then 'thieu_dap_an' end,
        case when not c.xoa and c.loai_cau = 'dung_sai'
                  and coalesce(jsonb_array_length(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de end), 0) < 2 then 'thieu_menh_de' end,
        case when not c.xoa and c.loai_cau = 'dung_sai' and exists (
                  select 1 from jsonb_array_elements(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de else '[]'::jsonb end) m
                  where upper(left(trim(coalesce(m ->> 'dap_an', '')), 1)) not in ('D', 'S')) then 'md_thieu_dap_an' end,
        case when not c.xoa and c.he = 'cu' and c.loai_cau = 'dung_sai' and exists (
                  select 1 from jsonb_array_elements(case when jsonb_typeof(c.menh_de) = 'array' then c.menh_de else '[]'::jsonb end) m
                  where m ->> 'ma_dang' is null or public._kho_la_dang_cho(m ->> 'ma_dang')) then 'md_dang_cho' end,
        case when not c.xoa and c.loai_cau not in ('trac_nghiem', 'dung_sai', 'tra_loi_ngan') then 'tu_luan_chi_in' end
      ], null) loi,
      -- chờ Claude đề xuất: kho đã có bản đồ mới (Đại, Hình giải tích), chưa có dạng / chủ đề, và chưa có dòng đề xuất nào
      (not c.xoa and c.he = 'moi' and c.moi_id is null and case
         when c.loai_cau = 'dung_sai' then not exists (select 1 from bdm_ds_de_xuat x where x.kho = c.kho and x.ma_cau = c.ma_cau)
         when c.kho = 'dai' then not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = c.ma_cau)
         else not exists (select 1 from hgt_bdm_de_xuat x where x.ma_cau = c.ma_cau) end) cho_dx
    from c
  ),
  -- CẢNH BÁO (không chặn): chưa có dạng · chưa có chủ đề · tự luận chỉ in. Mọi lỗi khác = CHẶN.
  l2 as (select l.*, cardinality(array_remove(array_remove(array_remove(array_remove(l.loi, 'tu_luan_chi_in'), 'dang_cho'), 'md_dang_cho'), 'chua_chu_de')) > 0 chan from l)
  select jsonb_build_object(
    'tong', (select count(*) from c),
    'so_chan', count(*) filter (where l2.chan),
    'so_canh', count(*) filter (where 'tu_luan_chi_in' = any (l2.loi)),
    'so_chua_dang', count(*) filter (where 'dang_cho' = any (l2.loi) or 'md_dang_cho' = any (l2.loi) or 'chua_chu_de' = any (l2.loi)),
    'so_cho_de_xuat', count(*) filter (where l2.cho_dx),
    'cau', coalesce(jsonb_agg(jsonb_build_object(
             'stt', l2.stt, 'ma_cau', l2.ma_cau, 'kho', l2.kho, 'loai_cau', l2.loai_cau, 'phan', l2.phan_tieu_de,
             'loi', to_jsonb(l2.loi), 'chan', l2.chan
           ) order by l2.stt) filter (where cardinality(l2.loi) > 0), '[]'::jsonb))
  from l2
$function$;

-- ── 5. fn_de_thi_dem: thêm p_standard (true ⇒ 4 số chỉ đếm đề ⭐) + khoá 'sao' (số đề ⭐ của từng tab, luôn có) ──
drop function public.fn_de_thi_dem(text, text, text, text);
create function public.fn_de_thi_dem(p_mon text, p_khoi text default null, p_ky text default null, p_nam_hoc text default null, p_standard boolean default false)
 returns jsonb
 language sql
 stable
 set search_path to 'public'
as $function$
  with d as (
    select coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong' as de_cuong, t.duyet_at is not null as da_duyet,
           public._de_thi_da_giao(t.id) as da_giao, g.tai_lieu_id is not null as sao
      from tai_lieu t
      left join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
     where t.loai = 'de_thi' and t.mon = p_mon and (p_khoi is null or t.khoi = p_khoi)
       and (p_ky is null or public._de_thi_ky(t.cau_hinh, t.ten) = p_ky)
       and public._de_thi_khop_nam_hoc(t.cau_hinh, t.ten, p_nam_hoc)
  )
  select jsonb_build_object(
    'cho_duyet', count(*) filter (where not de_cuong and not da_duyet and (sao or not coalesce(p_standard, false))),
    'san_sang',  count(*) filter (where not de_cuong and da_duyet and (sao or not coalesce(p_standard, false))),
    'da_giao',   count(*) filter (where not de_cuong and da_giao and (sao or not coalesce(p_standard, false))),
    'de_cuong',  count(*) filter (where de_cuong and (sao or not coalesce(p_standard, false))),
    'sao', jsonb_build_object(
      'cho_duyet', count(*) filter (where sao and not de_cuong and not da_duyet),
      'san_sang',  count(*) filter (where sao and not de_cuong and da_duyet),
      'da_giao',   count(*) filter (where sao and not de_cuong and da_giao),
      'de_cuong',  count(*) filter (where sao and de_cuong)))
  from d
$function$;

-- ── 6. fn_de_thi_ds: thêm p_standard + cột sao · ghim · so_cho_de_xuat; đề ⭐ ghim đầu TRANG ĐẦU ────────────────
-- ghim = tối đa 50 đề ⭐ mới nhất khớp bộ lọc (chỉ khi KHÔNG lọc ⭐ và là trang đầu). Dòng thường = mọi đề khớp bộ lọc không nằm
-- trong nhóm ghim, phân trang theo created_at như cũ ⇒ p_truoc của màn vẫn là created_at của dòng KHÔNG ghim cuối cùng.
-- p_standard = true ⇒ không ghim, chỉ đề ⭐, phân trang như dòng thường.
drop function public.fn_de_thi_ds(text, text, text, text, integer, timestamptz, text, text);
create function public.fn_de_thi_ds(p_mon text, p_khoi text default null, p_tab text default 'cho_duyet', p_tim text default null, p_gioi_han integer default 25, p_truoc timestamptz default null, p_ky text default null, p_nam_hoc text default null, p_standard boolean default false)
 returns table(id uuid, ten text, khoi text, mon text, created_at timestamptz, updated_at timestamptz, duyet_at timestamptz, nguon text, nam integer, co_de_goc boolean, so_cau integer, so_chan integer, so_chua_dang integer, so_canh_bao_nhap integer, so_luot integer, luot_gan_nhat date, ky text, nam_hoc integer, sao boolean, ghim boolean, so_cho_de_xuat integer)
 language sql
 stable
 set search_path to 'public'
as $function$
  with ung as materialized (   -- mọi đề khớp bộ lọc: chỉ mã + ngày + có dấu (hẹp)
    select t.id, t.created_at, g.tai_lieu_id is not null as sao
      from tai_lieu t
      left join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
     where t.loai = 'de_thi' and t.mon = p_mon and (p_khoi is null or t.khoi = p_khoi)
       and (nullif(btrim(p_tim), '') is null or t.ten ilike '%' || btrim(p_tim) || '%')
       and (p_ky is null or public._de_thi_ky(t.cau_hinh, t.ten) = p_ky)
       and public._de_thi_khop_nam_hoc(t.cau_hinh, t.ten, p_nam_hoc)
       and case p_tab
             when 'de_cuong'  then coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong'
             when 'cho_duyet' then not (coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong') and t.duyet_at is null
             when 'san_sang'  then not (coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong') and t.duyet_at is not null
             when 'da_giao'   then not (coalesce(t.cau_hinh -> 'deThi' ->> 'kieu', '') = 'de_cuong') and public._de_thi_da_giao(t.id)
             else true end
       and (not coalesce(p_standard, false) or g.tai_lieu_id is not null)
  ),
  nhom_ghim as materialized (
    select u.id from ung u where u.sao and not coalesce(p_standard, false) order by u.created_at desc limit 50
  ),
  thuong as (
    select u.id from ung u
     where not exists (select 1 from nhom_ghim n where n.id = u.id) and (p_truoc is null or u.created_at < p_truoc)
     order by u.created_at desc
     limit least(greatest(p_gioi_han, 1), 100)
  ),
  chon as (
    select n.id, true as ghim from nhom_ghim n where p_truoc is null
    union all
    select h.id, false from thuong h
  )
  select t.id, t.ten, t.khoi, t.mon, t.created_at, t.updated_at, t.duyet_at,
         nullif(t.cau_hinh -> 'deThi' ->> 'nguon', ''), nullif(t.cau_hinh -> 'deThi' ->> 'nam', '')::int,
         coalesce(t.cau_hinh -> 'deThi' ->> 'pdfGocUrl', t.file_url) is not null,
         (th.v ->> 'tong')::int, (th.v ->> 'so_chan')::int, (th.v ->> 'so_chua_dang')::int,
         (select count(*)::int from jsonb_object_keys(case when jsonb_typeof(t.cau_hinh -> 'deThi' -> 'canhBaoCau') = 'object'
                                                          then t.cau_hinh -> 'deThi' -> 'canhBaoCau' else '{}'::jsonb end)),
         -- số lần giao = lượt thi + số buổi đã gán (Giáo trình / BTVN)
         (select count(*)::int from bai_test b where b.nguon_tai_lieu_id = t.id)
           + (select count(*)::int from tai_lieu g where g.nguon_id = t.id and g.lop_id is not null and g.loai in ('giao_trinh_buoi', 'btvn')),
         greatest((select max(b.ngay) from bai_test b where b.nguon_tai_lieu_id = t.id),
                  (select max(g.ngay) from tai_lieu g where g.nguon_id = t.id and g.lop_id is not null and g.loai in ('giao_trinh_buoi', 'btvn'))),
         public._de_thi_ky(t.cau_hinh, t.ten),
         public._de_thi_nam_hoc(t.cau_hinh, t.ten),
         exists (select 1 from tai_lieu_tag g where g.tai_lieu_id = t.id and g.tag = 'standard'),
         c.ghim,
         (th.v ->> 'so_cho_de_xuat')::int
    from chon c
    join tai_lieu t on t.id = c.id
    cross join lateral (select public.fn_de_thi_thieu(t.id) v offset 0) th
   order by c.ghim desc, t.created_at desc
$function$;
comment on function public.fn_de_thi_ds(text, text, text, text, integer, timestamptz, text, text, boolean) is
  'Danh sách Kho đề thi. Đề ⭐ Standard ghim đầu trang đầu (tối đa 50); p_standard = true ⇒ chỉ đề ⭐. so_cho_de_xuat = câu chưa có dạng và chưa có đề xuất (spec-kho-cau-hoi §19).';
