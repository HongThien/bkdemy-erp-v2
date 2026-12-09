-- ============================================================================
-- CÂU TRÙNG giữa các đề thi / đề cương (Thùy 09/12): "1 bài có thể thuộc nhiều đề cương - đề thi của nhiều trường nên nó sẽ trùng.
--   Claude sẽ cần check trùng. Câu nào trùng thì claude tự duyệt luôn … hiện thông báo: câu này đã có trong kho". Luật: spec-kho-cau-hoi.md §20.
--
-- Mô hình = NHÓM TRÙNG (không phải "bản sao → bản gốc"): các câu cùng một đề bài (khác lời dẫn / cách gõ / thứ tự hạng tử / tên biến) nằm chung
-- một nhóm. Trạng thái SUY ra lúc đọc (không lưu, không trigger):
--   · câu CHƯA ở kho mà một bản khác của nhóm ĐÃ ở kho ⇒ "đã có trong kho": không cần duyệt, không tính chờ duyệt / chờ Claude, không duyệt được nữa;
--   · chưa bản nào ở kho ⇒ mọi bản vẫn duyệt bình thường; duyệt MỘT bản thì các bản kia tự thành "đã có trong kho".
-- Không xoá câu, không sửa đề: đề vẫn in nguyên văn câu của trường đó. Gỡ nhầm = đặt go_at (giữ dòng để máy không đánh dấu lại).
-- Ghi nhóm: dây chuyền của Claude (scripts/kho/trung/kiem-trung.mjs, role ghi) — client KHÔNG có quyền ghi; gỡ qua fn_kho_cau_trung_go.
-- ============================================================================

do $$
declare h record;
begin
  for h in select * from (values
      ('fn_de_thi_thieu', '9aa11df6910110959ee58a28000ee053'),
      ('fn_de_thi_duyet_kho', 'd5db7b7c60f9c221b6bd0851d1530e96'),
      ('fn_de_thi_duyet_vao_kho', '54522b810cc3230f4748e60ba175d531')) v(ten, m)
  loop
    if (select md5(p.prosrc) from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname = h.ten) is distinct from h.m then
      raise exception 'Hàm % đã đổi so với bản migration này dựa vào — dừng, dựng lại migration từ bản đang chạy', h.ten;
    end if;
  end loop;
end $$;

-- ── 1. Bảng nhóm trùng ──
create table public.kho_cau_trung (
  kho     text not null check (kho in ('dai', 'hgt')),
  mon     text not null,                              -- nhãn môn (CLAUDE.md §1.6)
  ma_cau  text not null,                              -- mã gốc của câu (bất biến)
  nhom    text not null,                              -- nhãn nhóm trùng (= mã câu nhỏ nhất lúc lập nhóm; chỉ là nhãn, KHÔNG phải "câu gốc")
  kieu    text not null check (kieu in ('chu', 'toan', 'claude', 'nguoi')),   -- máy: trùng chữ · trùng toán | Claude đọc cặp nghi | người
  ly_do   text,
  nguon   text not null default 'ai' check (nguon in ('ai', 'nguoi')),
  at      timestamptz not null default now(),
  go_at   timestamptz,                                -- người bảo "không phải trùng": giữ dòng, máy không đánh dấu lại câu này
  go_boi  uuid references public.nhan_su(id),
  primary key (kho, ma_cau)
);
create index kho_cau_trung_nhom_idx on public.kho_cau_trung (kho, nhom) where go_at is null;
create index kho_cau_trung_go_boi_idx on public.kho_cau_trung (go_boi);
comment on table public.kho_cau_trung is 'Nhóm câu trùng đề bài giữa các đề thi / đề cương (spec-kho-cau-hoi §20). Trạng thái "đã có trong kho" suy ở view kho_cau_trung_v.';

alter table public.kho_cau_trung enable row level security;
create policy kho_cau_trung_nhan_su_doc on public.kho_cau_trung for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.kho_cau_trung from anon;
revoke insert, update, delete, truncate on public.kho_cau_trung from authenticated;
grant select on public.kho_cau_trung to authenticated;

-- ── 2. View: trạng thái suy của từng câu có nhóm (đọc theo (kho, ma_cau) — một lượt tra khoá chính + các bản cùng nhóm) ──
create view public.kho_cau_trung_v with (security_invoker = true) as
select g.kho, g.ma_cau, g.nhom, g.kieu, g.ly_do,
       x.so_ban,
       x.ma_trong_kho,
       (x.ma_trong_kho is not null and not tu.o_kho) as da_co,
       x.ban_khac
  from public.kho_cau_trung g
  cross join lateral (
    select exists (select 1 from public.dai_cau_hoi q where g.kho = 'dai' and q.ma_cau = g.ma_cau and q.xoa_at is null and q.da_duyet)
        or exists (select 1 from public.hgt_cau_hoi q where g.kho = 'hgt' and q.ma_cau = g.ma_cau and q.xoa_at is null and q.da_duyet)
        or exists (select 1 from public.dai_cau_lop l where l.nguon_ma_cau = g.ma_cau and l.xoa_at is null and l.da_duyet) as o_kho
  ) tu
  cross join lateral (
    select count(*)::int + 1 as so_ban,
           min(o.ma_cau) filter (where
                exists (select 1 from public.dai_cau_hoi q where o.kho = 'dai' and q.ma_cau = o.ma_cau and q.xoa_at is null and q.da_duyet)
             or exists (select 1 from public.hgt_cau_hoi q where o.kho = 'hgt' and q.ma_cau = o.ma_cau and q.xoa_at is null and q.da_duyet)
             or exists (select 1 from public.dai_cau_lop l where l.nguon_ma_cau = o.ma_cau and l.xoa_at is null and l.da_duyet)) as ma_trong_kho,
           coalesce(array_agg(o.ma_cau order by o.ma_cau), '{}'::text[]) as ban_khac
      from public.kho_cau_trung o
     where o.kho = g.kho and o.nhom = g.nhom and o.go_at is null and o.ma_cau <> g.ma_cau
  ) x
 where g.go_at is null;
revoke all on public.kho_cau_trung_v from anon;
revoke insert, update, delete, truncate on public.kho_cau_trung_v from authenticated;
grant select on public.kho_cau_trung_v to authenticated;

-- ── 3. fn_de_thi_thieu: câu "đã có trong kho" không còn là câu chưa có dạng / chờ Claude; thêm khoá so_trung ──
CREATE OR REPLACE FUNCTION public.fn_de_thi_thieu(p_de uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with c as (
    select c.*, m.he, m.id moi_id,
           coalesce(tr.da_co, false) trung_kho   -- bản trùng của một câu kho ĐÃ CÓ (spec-kho-cau-hoi §20): không còn việc gì cho người / Claude
      from public.fn_de_thi_cau(p_de) c cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
      left join lateral (select v.da_co from public.kho_cau_trung_v v where v.kho = c.kho and v.ma_cau = c.ma_cau) tr on true
  ),
  l as (
    select c.stt, c.ma_cau, c.kho, c.loai_cau, c.phan_tieu_de, c.trung_kho,
      array_remove(array[
        case when c.xoa then 'cau_da_xoa' end,
        case when not c.xoa and c.he = 'cu' and (c.dang_chinh is null or public._kho_la_dang_cho(c.dang_chinh)) then 'dang_cho'
             when not c.xoa and c.he = 'moi' and c.loai_cau is distinct from 'dung_sai' and c.moi_id is null and not c.trung_kho then 'dang_cho' end,
        case when not c.xoa and c.he = 'moi' and c.loai_cau = 'dung_sai' and c.moi_id is null and not c.trung_kho then 'chua_chu_de' end,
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
      -- chờ Claude đề xuất: kho đã có bản đồ mới (Đại, Hình giải tích), chưa có dạng / chủ đề, chưa có dòng đề xuất nào,
      -- và chưa nằm ở bảng "thiếu dạng" (máy / người đã xem mà để trống — ca thứ ba của spec-giai-bai §A3)
      (not c.xoa and c.he = 'moi' and c.moi_id is null and not c.trung_kho and case
         when c.loai_cau = 'dung_sai' then not exists (select 1 from bdm_ds_de_xuat x where x.kho = c.kho and x.ma_cau = c.ma_cau)
         when c.kho = 'dai' then not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = c.ma_cau)
                             and not exists (select 1 from dai_bdm_cau_thieu_dang x where x.ma_cau = c.ma_cau)
         else not exists (select 1 from hgt_bdm_de_xuat x where x.ma_cau = c.ma_cau)
          and not exists (select 1 from hgt_bdm_cau_thieu_dang x where x.ma_cau = c.ma_cau) end) cho_dx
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
    'so_trung', count(*) filter (where l2.trung_kho),
    'cau', coalesce(jsonb_agg(jsonb_build_object(
             'stt', l2.stt, 'ma_cau', l2.ma_cau, 'kho', l2.kho, 'loai_cau', l2.loai_cau, 'phan', l2.phan_tieu_de,
             'loi', to_jsonb(l2.loi), 'chan', l2.chan
           ) order by l2.stt) filter (where cardinality(l2.loi) > 0), '[]'::jsonb))
  from l2
$function$;

-- ── 4. fn_de_thi_duyet_kho: thêm cột trung (đổi kiểu trả ⇒ bỏ rồi tạo lại trong cùng transaction) ──
drop function public.fn_de_thi_duyet_kho(uuid, text);
CREATE FUNCTION public.fn_de_thi_duyet_kho(p_de uuid, p_ma_cau text DEFAULT NULL::text)
 RETURNS TABLE(ma_cau text, kho text, he text, loai text, id text, ten text, chu_de_id text, chu_de text, co_gan boolean, dang_nguon text, de_xuat jsonb, o_kho text, lop_ma text[], duyet_nguon text, duyet_at timestamp with time zone, duyet_boi_ten text, duoc_duyet boolean, trung jsonb)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with de as materialized (   -- một dòng: quyền của người xem tính MỘT lần cho cả đề (không tính lại theo từng câu)
    select t.mon, t.khoi, public._truong_khoi_tro_len(t.mon, t.khoi) as duoc
      from tai_lieu t where t.id = p_de
  )
  select c.ma_cau, c.kho, m.he, m.loai, m.id, m.ten, m.chu_de_id, m.chu_de,
         g.co_gan, g.nguon,
         coalesce(dx.ds, '[]'::jsonb),
         case when m.he <> 'moi' or c.xoa then null
              when g.co_gan and coalesce(q.kho_chuan, false) then case when ts.co then 'test' else 'bai_tap' end
              when cardinality(lp.ma) > 0 then 'lop' end,
         lp.ma,
         q.duyet_nguon, q.duyet_at, ns.ho_ten,
         de.duoc,
         -- nhóm trùng của câu (spec-kho-cau-hoi §20): da_co = câu này CHƯA ở kho mà một bản khác của nhóm ĐÃ ở kho
         case when tr.ma_cau is null then null else jsonb_build_object(
           'nhom', tr.nhom, 'kieu', tr.kieu, 'so_ban', tr.so_ban, 'da_co', tr.da_co,
           'ma_trong_kho', tr.ma_trong_kho,
           'dang_trong_kho', (select mm.ten from public._de_thi_dang_moi(c.kho, tr.ma_trong_kho) mm where tr.ma_trong_kho is not null),
           'ban_khac', to_jsonb(tr.ban_khac)) end
    from de
    cross join public.fn_de_thi_cau(p_de) c
    cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
    -- câu trong kho: nguồn duyệt + mã gốc họ
    left join lateral (
      select x.kho_chuan, x.duyet_nguon, x.duyet_at, x.duyet_boi, coalesce(x.parent_ma_cau, x.ma_cau) as goc
        from dai_cau_hoi x where c.kho = 'dai' and x.ma_cau = c.ma_cau
      union all
      select x.kho_chuan, x.duyet_nguon, x.duyet_at, x.duyet_boi, coalesce(x.parent_ma_cau, x.ma_cau)
        from hgt_cau_hoi x where c.kho = 'hgt' and x.ma_cau = c.ma_cau
    ) q on true
    left join nhan_su ns on ns.id = q.duyet_boi
    -- đang có GÁN thật (người / Claude) hay chỉ suy từ dạng cũ: câu thường = dòng gán dạng bài · Đúng/Sai = dòng kho Đ/S của chủ đề
    cross join lateral (
      select coalesce(bool_or(true), false) as co_gan, (array_agg(u.nguon order by u.uu))[1] as nguon
        from (
          select a.nguon, case when a.ma_cau = c.ma_cau then 1 else 2 end as uu from dai_bdm_gan_cau a
           where c.kho = 'dai' and m.loai = 'dang_bai' and a.ma_cau in (c.ma_cau, q.goc)
          union all
          select a.nguon, case when a.ma_cau = c.ma_cau then 1 else 2 end from hgt_bdm_gan_cau a
           where c.kho = 'hgt' and m.loai = 'dang_bai' and a.ma_cau in (c.ma_cau, q.goc)
          union all
          select a.nguon, 1 from dai_bdm_kho_ds a where c.kho = 'dai' and m.loai = 'chu_de' and a.ma_cau in (c.ma_cau, q.goc)
          union all
          select a.nguon, 1 from hgt_bdm_kho_ds a where c.kho = 'hgt' and m.loai = 'chu_de' and a.ma_cau in (c.ma_cau, q.goc)
        ) u
    ) g
    -- đề xuất của Claude: tối đa 2 ứng viên (thứ tự: chính, phụ). Câu thường = DẠNG BÀI · câu Đúng/Sai = CHỦ ĐỀ (nhom, chu_de để rỗng).
    left join lateral (
      select jsonb_agg(u.o order by u.tt) as ds
        from (
          select jsonb_build_object('id', d.id, 'ten', d.ten, 'nhom', n.ten, 'chu_de', cd.ten, 'chac', e.chac, 'ly_do', e.ly_do) as o, e.tt
            from (
              select x.dang_bai_id as dang, x.chac, x.ly_do, 1 as tt from dai_bdm_de_xuat x where c.kho = 'dai' and x.ma_cau = c.ma_cau
              union all
              select x.dang_bai_id_2, x.chac, coalesce(x.ly_do_2, ''), 2 from dai_bdm_de_xuat x where c.kho = 'dai' and x.ma_cau = c.ma_cau and x.dang_bai_id_2 is not null
              union all
              select x.dang_bai_id, x.chac, x.ly_do, 1 from hgt_bdm_de_xuat x where c.kho = 'hgt' and x.ma_cau = c.ma_cau
              union all
              select x.dang_bai_id_2, x.chac, coalesce(x.ly_do_2, ''), 2 from hgt_bdm_de_xuat x where c.kho = 'hgt' and x.ma_cau = c.ma_cau and x.dang_bai_id_2 is not null
            ) e
            join dai_bdm_dang_bai d on d.id = e.dang
            join dai_bdm_nhom n on n.id = d.nhom_id
            join dai_bdm_chu_de cd on cd.id = n.chu_de_id
           where m.loai = 'dang_bai'
          union all
          select jsonb_build_object('id', cd.id, 'ten', cd.ten, 'nhom', '', 'chu_de', '', 'chac', e.chac, 'ly_do', e.ly_do), e.tt
            from (
              select x.chu_de_id as cd, x.chac, x.ly_do, 1 as tt from bdm_ds_de_xuat x where x.kho = c.kho and x.ma_cau = c.ma_cau
              union all
              select x.chu_de_id_2, x.chac, coalesce(x.ly_do_2, ''), 2 from bdm_ds_de_xuat x where x.kho = c.kho and x.ma_cau = c.ma_cau and x.chu_de_id_2 is not null
            ) e
            join dai_bdm_chu_de cd on cd.id = e.cd
           where m.loai = 'chu_de'
        ) u
    ) dx on true
    -- dấu Kho Test: người chọn (cả họ) hoặc tự rơi vì đã thi (đúng câu này)
    cross join lateral (
      select exists (select 1 from kho_test_cau t
                      where t.kho = c.kho and ((t.nguon = 'chon' and t.ma = q.goc) or (t.nguon = 'bai_test' and t.ma = c.ma_cau))) as co
    ) ts
    -- bản chép còn sống ở Kho trên lớp (câu Đại và câu Hình giải tích chung MỘT bảng; mã câu nguồn T1… / T3… không trùng nhau)
    cross join lateral (
      select coalesce(array_agg(l.ma_cau order by l.created_at), '{}'::text[]) as ma
        from dai_cau_lop l where c.kho in ('dai', 'hgt') and l.nguon_ma_cau = c.ma_cau and l.xoa_at is null
    ) lp
    left join lateral (select v.* from public.kho_cau_trung_v v where v.kho = c.kho and v.ma_cau = c.ma_cau) tr on true
   where p_ma_cau is null or c.ma_cau = p_ma_cau
   order by c.stt
$function$;

-- ── 5. fn_de_thi_duyet_vao_kho: chặn duyệt bản lặp của câu kho đã có ──
CREATE OR REPLACE FUNCTION public.fn_de_thi_duyet_vao_kho(p_de uuid, p_ma_cau text, p_dang text, p_dich text, p_vai text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  tl record; nsu uuid := public.current_nhan_su_id();
  v_kho text; v_mon_kho text; v_loai text; v_khoi_dang text; v_lop text; r jsonb; v jsonb; v_trung text;
begin
  -- cổng: nhân sự đang đăng nhập + trưởng khối đúng (môn × khối) của đề trở lên; các lõi bên dưới kiểm lại theo khối của từng câu
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if nsu is null then raise exception 'Không xác định được nhân sự duyệt'; end if;
  if p_dich is null or p_dich not in ('bai_tap', 'test', 'lop') then raise exception 'Kho đích không hợp lệ: %', coalesce(p_dich, '∅'); end if;
  if nullif(btrim(coalesce(p_dang, '')), '') is null then raise exception 'Chưa chọn dạng bài'; end if;
  select t.cau_hinh, t.nhanh, t.mon, t.khoi into tl from tai_lieu t where t.id = p_de and t.loai = 'de_thi';
  if not found then raise exception 'Không phải đề thi: %', p_de; end if;
  if not public._truong_khoi_tro_len(tl.mon, tl.khoi) then
    raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt câu vào kho', tl.mon, tl.khoi;
  end if;
  if not exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_de and c.ma_cau = p_ma_cau) then
    raise exception 'Câu % không nằm trong đề này', p_ma_cau;
  end if;
  v_kho := public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, p_ma_cau);
  if v_kho is null or v_kho not in ('dai', 'hgt') then
    raise exception 'Câu kho % chưa duyệt được ở màn đề — duyệt ở màn Duyệt kho', coalesce(v_kho, '∅');
  end if;
  v_mon_kho := case v_kho when 'dai' then 'toan' else 'hgt' end;
  execute format('select loai_cau from %I where ma_cau = $1 and xoa_at is null', v_kho || '_cau_hoi') into v_loai using p_ma_cau;
  if v_loai is null then raise exception 'Câu % không còn trong kho', p_ma_cau; end if;
  -- bản trùng của một câu kho đã có (spec-kho-cau-hoi §20): không duyệt thêm bản lặp
  select tr.ma_trong_kho into v_trung from kho_cau_trung_v tr where tr.kho = v_kho and tr.ma_cau = p_ma_cau and tr.da_co;
  if v_trung is not null then
    raise exception 'Câu này đã có trong kho (câu %) — không duyệt thêm bản trùng. Không phải trùng thì bấm "Không phải trùng" rồi duyệt lại.', v_trung;
  end if;

  if p_dich = 'lop' then
    -- 🏫 Trên lớp: CHÉP lên Kho trên lớp của dạng đã chọn; câu gốc ở lại đề, không đổi gì ở kho bài tập.
    -- Câu Hình giải tích cũng chép được (Thùy 08/12): Kho trên lớp là MỘT bảng `dai_cau_lop` khoá theo dạng bài của bản đồ chung, không tách theo nhánh.
    if v_loai = 'dung_sai' then raise exception 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được'; end if;
    if p_vai is null or p_vai not in ('giang', 'luyen') then raise exception 'Chọn vai: bài Giảng hoặc bài Luyện trên lớp'; end if;
    select cd.khoi into v_khoi_dang
      from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where d.id = p_dang and cd.nhanh = v_mon_kho;   -- câu Đại ⇒ dạng nhánh 'toan' · câu Hình giải tích ⇒ dạng nhánh 'hgt'
    if v_khoi_dang is null then
      raise exception 'Dạng bài % không thuộc bản đồ mới (%)', p_dang, case v_kho when 'dai' then 'Đại số' else 'Hình giải tích' end;
    end if;
    if not public._truong_khoi_tro_len(tl.mon, v_khoi_dang) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được đưa câu lên Kho trên lớp của dạng này', tl.mon, v_khoi_dang;
    end if;
    -- khoá 'toan' của hàm tag phủ CẢ câu Đại lẫn câu Hình giải tích (hàm tự tìm bảng)
    if exists (select 1 from public.fn_kho_tag_cua_ma('toan', array[p_ma_cau]) g
                where jsonb_array_length(coalesce(g.giai_lai -> 'cho', '[]'::jsonb)) > 0
                   or jsonb_array_length(coalesce(g.ve_lai -> 'cho', '[]'::jsonb)) > 0) then
      raise exception 'Câu đang chờ Claude giải lại / vẽ lại hình — xử lý xong mới chép lên Kho trên lớp';
    end if;
    select l.ma_cau into v_lop from dai_cau_lop l
     where l.nguon_ma_cau = p_ma_cau and l.dang_bai_id = p_dang and l.xoa_at is null order by l.created_at limit 1;
    if v_lop is null then
      select x.ma_cau into v_lop from public.fn_dai_lop_chep_tu_kho(p_dang, p_vai, array[p_ma_cau]) x limit 1;
    end if;
    update dai_cau_lop set da_duyet = true, duyet_boi = nsu, duyet_at = now() where ma_cau = v_lop and not da_duyet;

  else
    -- 📚 Bài tập / 🎯 Test: gán dạng (nguồn 'nguoi') + ký duyệt bằng lõi duyệt kho (kiểm quyền theo khối của câu, ghi nhân chứng đáp số).
    if v_loai = 'dung_sai' then
      perform public.fn_de_thi_gan_dang_moi(p_de, p_ma_cau, p_dang);            -- Đúng/Sai gắn CHỦ ĐỀ
      perform public.fn_kho_duyet_cau(v_mon_kho, p_ma_cau, nsu, '{}'::jsonb);
      if to_regclass('public.' || v_kho || '_cau_menh_de') is not null then
        execute format('update %I set da_duyet = true, duyet_boi = $2, duyet_at = now(), duyet_nguon = ''nguoi''
                        where ma_cau_cha = $1 and xoa_at is null and not da_duyet', v_kho || '_cau_menh_de') using p_ma_cau, nsu;
      end if;
    else
      perform public.fn_kho_duyet_cau(v_mon_kho, p_ma_cau, nsu, jsonb_build_object('dang_bai', p_dang));
    end if;
    -- Test: gắn dấu người chọn · Bài tập: bỏ dấu Kho Test nếu đang có (người chủ động chọn lại kho)
    r := public.fn_kho_test_gan(v_kho, array[p_ma_cau], p_dich = 'test');
    if p_dich = 'test' and jsonb_array_length(coalesce(r -> 'loi', '[]'::jsonb)) > 0 then
      raise exception 'Chưa cho vào Kho Test được: %', r -> 'loi' -> 0 ->> 'loi';
    end if;
  end if;

  select to_jsonb(x) into v from public.fn_de_thi_duyet_kho(p_de, p_ma_cau) x;
  return v;
end $function$;

-- ── 6. Gỡ đánh dấu trùng (máy đánh dấu nhầm): trưởng khối đúng (môn × khối) của đề trở lên ──
create function public.fn_kho_cau_trung_go(p_de uuid, p_ma_cau text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare tl record; nsu uuid := public.current_nhan_su_id(); v_kho text; v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if nsu is null then raise exception 'Không xác định được nhân sự'; end if;
  select t.cau_hinh, t.nhanh, t.mon, t.khoi into tl from tai_lieu t where t.id = p_de and t.loai = 'de_thi';
  if not found then raise exception 'Không phải đề thi: %', p_de; end if;
  if not public._truong_khoi_tro_len(tl.mon, tl.khoi) then
    raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được gỡ đánh dấu trùng', tl.mon, tl.khoi;
  end if;
  if not exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_de and c.ma_cau = p_ma_cau) then
    raise exception 'Câu % không nằm trong đề này', p_ma_cau;
  end if;
  v_kho := public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, p_ma_cau);
  update kho_cau_trung set go_at = now(), go_boi = nsu where kho = v_kho and ma_cau = p_ma_cau and go_at is null;
  if not found then raise exception 'Câu % không có đánh dấu trùng nào đang hiệu lực', p_ma_cau; end if;
  select to_jsonb(x) into v from public.fn_de_thi_duyet_kho(p_de, p_ma_cau) x;
  return v;
end $function$;
