-- Câu ĐÚNG/SAI của tài liệu nhập: máy chỉ ĐỀ XUẤT chủ đề, người duyệt mới đưa câu vào kho Đúng/Sai của chủ đề.
-- (Thùy 08/12 — spec-giai-bai.md §C6, spec-kho-cau-hoi.md §18.)
--
-- Trước migration này: script nhập ghi thẳng `<kho>_bdm_kho_ds` nguồn 'ai' ⇒ trigger `_bdm_tu_duyet_sau_gan` ký duyệt câu
-- ngay lúc ghi — câu Đúng/Sai vào kho mà chưa ai xem. Bảng `<kho>_bdm_de_xuat` không chứa được đề xuất chủ đề
-- (khoá ngoại trỏ DẠNG BÀI + trigger `_bdm_cam_dung_sai` cấm câu Đúng/Sai).
--
-- Migration này CHỈ thêm: (1) một bảng lưu đề xuất chủ đề, (2) cho hàm đọc của màn đề trả đề xuất đó.
-- KHÔNG đổi trigger tự duyệt, KHÔNG đổi hàm ghi `fn_de_thi_duyet_vao_kho` (người bấm Duyệt ⇒ vẫn ghi `<kho>_bdm_kho_ds` nguồn 'nguoi').
--
-- Phiếu 10 câu (spec-kien-truc §9): miền = bản đồ mới (bdm) · mã gốc = (kho, ma_cau) của câu, do kho cấp · môn suy từ `kho`
-- (dai · hgt = Toán) · đọc: nhân sự; ghi: chỉ script nhập (role chủ bảng), app không ghi · màn đề vẫn MỘT lượt gọi
-- `fn_de_thi_duyet_kho` · chi phí theo một đề (C1) · không có số tính sẵn · index: khoá chính (kho, ma_cau) + hai cột khoá ngoại ·
-- không polling · lớn theo số câu Đúng/Sai nhập (hiện ~5 nghìn câu Đ/S cả kho), dòng hẹp, không cần hạn giữ.

-- ── 1. BẢNG ──────────────────────────────────────────────────────────────────────────────────────────────────
-- Một bảng chung có cột `kho` (CLAUDE.md §1.6: bảng mới của khuôn dạng–câu không tách theo nhánh).
create table public.bdm_ds_de_xuat (
  kho          text        not null check (kho in ('dai', 'hgt')),
  ma_cau       text        not null,                                   -- mã gốc của câu trong `<kho>_cau_hoi`
  chu_de_id    text        not null references public.dai_bdm_chu_de (id),
  chac         text        not null default 'vua' check (chac in ('cao', 'vua')),
  ly_do        text        not null default '',
  chu_de_id_2  text        references public.dai_bdm_chu_de (id),      -- ứng viên thứ hai khi phân vân; NULL = không áp dụng
  ly_do_2      text,
  nguon        text        not null default 'ai' check (nguon in ('ai', 'nguoi')),
  at           timestamptz not null default now(),
  primary key (kho, ma_cau),
  constraint bdm_ds_de_xuat_hai_ung_vien_chk
    check (chu_de_id_2 is null or (chu_de_id_2 <> chu_de_id and chac = 'vua'))
);

comment on table public.bdm_ds_de_xuat is
  'Đề xuất CHỦ ĐỀ của máy cho câu Đúng/Sai (tối đa 2 ứng viên). Chỉ là đề xuất: câu vào kho Đúng/Sai khi người duyệt ghi <kho>_bdm_kho_ds. Dòng giữ lại sau khi duyệt (dấu vết máy đã đề xuất gì).';

create index bdm_ds_de_xuat_cd_idx  on public.bdm_ds_de_xuat (chu_de_id);
create index bdm_ds_de_xuat_cd2_idx on public.bdm_ds_de_xuat (chu_de_id_2) where chu_de_id_2 is not null;

alter table public.bdm_ds_de_xuat enable row level security;

-- Nhân sự đọc; KHÔNG có policy ghi ⇒ app không ghi được (script nhập ghi bằng role chủ bảng).
create policy bdm_ds_de_xuat_member_select on public.bdm_ds_de_xuat
  for select to authenticated using ((select public.la_thanh_vien()));

revoke all on public.bdm_ds_de_xuat from anon;
revoke insert, update, delete, truncate on public.bdm_ds_de_xuat from authenticated;
grant select on public.bdm_ds_de_xuat to authenticated;

-- ── 2. HÀM ĐỌC CỦA MÀN ĐỀ — thêm đề xuất chủ đề cho câu Đúng/Sai (chữ ký + cột giữ nguyên) ──────────────────────
create or replace function public.fn_de_thi_duyet_kho(p_de uuid, p_ma_cau text default null)
returns table(ma_cau text, kho text, he text, loai text, id text, ten text, chu_de_id text, chu_de text,
              co_gan boolean, dang_nguon text, de_xuat jsonb, o_kho text, lop_ma text[],
              duyet_nguon text, duyet_at timestamptz, duyet_boi_ten text, duoc_duyet boolean)
language sql stable
set search_path to 'public'
as $function$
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
         de.duoc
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
    -- bản chép còn sống ở Kho trên lớp
    cross join lateral (
      select coalesce(array_agg(l.ma_cau order by l.created_at), '{}'::text[]) as ma
        from dai_cau_lop l where c.kho = 'dai' and l.nguon_ma_cau = c.ma_cau and l.xoa_at is null
    ) lp
   where p_ma_cau is null or c.ma_cau = p_ma_cau
   order by c.stt
$function$;

comment on function public.fn_de_thi_duyet_kho(uuid, text) is
  'Màn đề ở Kho đề thi (spec-kho-cau-hoi §18): mỗi câu — dạng đang gán, đề xuất của Claude (≤ 2; câu Đúng/Sai = đề xuất CHỦ ĐỀ từ bdm_ds_de_xuat), đang ở kho nào (SUY), ai duyệt, người xem có được duyệt không. 8 cột đầu = fn_de_thi_dang_moi.';
