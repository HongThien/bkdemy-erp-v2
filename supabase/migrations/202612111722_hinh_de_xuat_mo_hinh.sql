-- ============================================================================
-- 202612111722_hinh_de_xuat_mo_hinh
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 11/12: "Phần duyệt đề Hình lớp 9: Sửa lại toàn bộ phần đề xuất duyệt cho bài hình. Bỏ duyệt cũ, duyệt lại theo các mô hình
--   Hình luyện của khối 9 (các đề thi và đề cương cuối kì)" → "Bỏ duyệt hết".
--   Bảng duyệt câu Hình (spec-kho-cau-hoi §18.6) chỉ có đề xuất BÀI HỌC (cột dang_ai_de_xuat); chưa có chỗ nào lưu đề xuất MÔ HÌNH luyện.
--   Bảng mới giữ đề xuất của Claude theo luật đề xuất §18 / spec-giai-bai §C6: chắc một mô hình ('cao') · phân vân hai mô hình ('vua',
--   mo_hinh_id_2) · không biết ⇒ KHÔNG có dòng (§1.5 — không dòng NULL). Chỉ là đề xuất: không gán, không duyệt; người bấm ✓ Duyệt.
--   Hàm đọc fn_de_thi_duyet_hinh thêm cột de_xuat_mh ⇒ đổi kiểu trả về ⇒ phải drop + create (cùng giao dịch, không mất dữ liệu; quyền gọi
--   cấp lại tường minh như mặc định của claude_build).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   drop function fn_de_thi_duyet_hinh(uuid, text) rồi tạo lại ngay — hàm đọc, không giữ dữ liệu. Không đụng dòng nào.
-- ============================================================================

create table if not exists public.hinh_cau_de_xuat_mo_hinh (
  ma_cau       text primary key references public.hinh_hoc_cau_hoi(ma_cau) on update cascade,
  mo_hinh_id   uuid not null references public.hinh_mo_hinh(id),
  mo_hinh_id_2 uuid references public.hinh_mo_hinh(id),     -- phân vân: mô hình thứ hai (null = không áp dụng, chỉ khi chac = 'cao')
  chac         text not null check (chac in ('cao', 'vua')),
  ly_do        text,
  lo           text not null,                                 -- lô đề xuất (vd 'k9-ck1-mo-hinh-1112') — truy lại nguồn
  tao_at       timestamptz not null default now(),
  check (mo_hinh_id_2 is distinct from mo_hinh_id),
  check ((chac = 'vua') = (mo_hinh_id_2 is not null))
);
comment on table public.hinh_cau_de_xuat_mo_hinh is 'Đề xuất MÔ HÌNH luyện của Claude cho câu Hình (hinh_hoc_cau_hoi) ở Kho đề thi — chỉ đề xuất, người duyệt bấm. Thùy 11/12, spec-kho-cau-hoi §18.6.';
create index if not exists hinh_cau_de_xuat_mo_hinh_mh_idx on public.hinh_cau_de_xuat_mo_hinh (mo_hinh_id);
create index if not exists hinh_cau_de_xuat_mo_hinh_mh2_idx on public.hinh_cau_de_xuat_mo_hinh (mo_hinh_id_2) where mo_hinh_id_2 is not null;
alter table public.hinh_cau_de_xuat_mo_hinh enable row level security;
drop policy if exists hinh_cau_de_xuat_mo_hinh_doc on public.hinh_cau_de_xuat_mo_hinh;
create policy hinh_cau_de_xuat_mo_hinh_doc on public.hinh_cau_de_xuat_mo_hinh for select to authenticated using ((select public.la_thanh_vien()));
-- ghi: chỉ script của Claude (role chủ bảng) — không mở quyền ghi cho authenticated

drop function if exists public.fn_de_thi_duyet_hinh(uuid, text);
create or replace function public.fn_de_thi_duyet_hinh(p_de uuid, p_ma_cau text default null)
returns table(ma_cau text, loai_cau text, bai_hoc text, bai_hoc_ten text, bai_cho boolean, de_xuat jsonb,
              hoc_kho text, lop_ma text[], duyet_nguon text, duyet_at timestamptz, duyet_boi_ten text,
              luyen jsonb, duoc_duyet boolean, de_xuat_mh jsonb)
language sql stable
set search_path to 'public'
as $function$
  with de as materialized (   -- quyền của người xem tính MỘT lần cho cả đề
    select t.id, t.cau_hinh, t.nhanh, t.mon, public._truong_khoi_tro_len(t.mon, t.khoi) as duoc
      from tai_lieu t where t.id = p_de and t.loai = 'de_thi'
  )
  select distinct on (h.ma_cau)
         h.ma_cau, h.loai_cau, h.dang_chinh, b.ten_bai, public._kho_la_dang_cho(h.dang_chinh),
         -- đề xuất bài học của Claude lúc nhập (cột dang_ai_de_xuat) — chỉ khi là bài học THẬT và khác bài đang xếp
         (select jsonb_build_object('id', bx.ma_bai, 'ten', bx.ten_bai) from hinh_hoc_bai bx
           where bx.ma_bai = h.dang_ai_de_xuat and not public._kho_la_dang_cho(bx.ma_bai) and bx.ma_bai <> h.dang_chinh),
         case when h.da_duyet and not public._kho_la_dang_cho(h.dang_chinh) then case when ts.co then 'test' else 'bai_tap' end
              when cardinality(lp.ma) > 0 then 'lop' end,
         lp.ma, h.duyet_nguon, h.duyet_at, ns.ho_ten,
         ly.o, de.duoc,
         -- đề xuất MÔ HÌNH luyện của Claude (bảng hinh_cau_de_xuat_mo_hinh) — một hoặc hai mô hình; không có dòng = không đề xuất
         (select jsonb_agg(jsonb_build_object('id', m.id, 'ma', m.ma, 'ten', m.ten, 'chac', dx.chac, 'ly_do', dx.ly_do) order by k.thu)
            from hinh_cau_de_xuat_mo_hinh dx
            cross join lateral (values (1, dx.mo_hinh_id), (2, dx.mo_hinh_id_2)) k(thu, id)
            join hinh_mo_hinh m on m.id = k.id
           where dx.ma_cau = h.ma_cau)
    from de
    join tai_lieu_phan p on p.tai_lieu_id = de.id
    join tai_lieu_cau tc on tc.phan_id = p.id
    join hinh_hoc_cau_hoi h on h.ma_cau = tc.ma_cau and h.xoa_at is null
    left join hinh_hoc_bai b on b.ma_bai = h.dang_chinh
    left join nhan_su ns on ns.id = h.duyet_boi
    -- dấu Kho Test của kho Hình–Học: người chọn (mã gốc họ) hoặc tự rơi vì đã thi
    cross join lateral (
      select exists (select 1 from kho_test_cau t
                      where t.kho = 'hinh_hoc'
                        and ((t.nguon = 'chon' and t.ma = coalesce(h.bai_y, h.parent_ma_cau, h.ma_cau))
                          or (t.nguon = 'bai_test' and t.ma = coalesce(h.bai_y, h.ma_cau)))) as co
    ) ts
    -- bản chép còn sống ở Kho trên lớp Hình–Học
    cross join lateral (
      select coalesce(array_agg(l.ma_cau order by l.created_at), '{}'::text[]) as ma
        from hinh_hoc_cau_lop l where l.nguon_ma_cau = h.ma_cau and l.xoa_at is null
    ) lp
    -- bản luyện ở kho Hình–Luyện (mỗi câu nguồn tối đa MỘT bài — unique index nguon_ma_cau)
    left join lateral (
      select jsonb_build_object(
               'bai_id', lb.id, 'ma_bai', lb.ma_bai, 'so_y', (select count(*) from hinh_y y where y.bai_id = lb.id),
               'can_tach_tay', lb.can_tach_tay, 'bo_qua', lb.bo_qua_at is not null,
               'mo_hinh_id', lb.mo_hinh_id, 'mo_hinh_ma', mh.ma, 'mo_hinh_ten', mh.ten, 'da_duyet', lb.da_duyet,
               'o_kho', case when lb.bo_qua_at is null and lb.da_duyet and lb.mo_hinh_id is not null
                             then case when exists (select 1 from kho_test_cau t where t.kho = 'hinh_luyen' and t.ma = lb.ma_bai) then 'test' else 'bai_tap' end end,
               'duyet_at', lb.duyet_at, 'duyet_boi_ten', n2.ho_ten) as o
        from hinh_bai lb
        left join hinh_mo_hinh mh on mh.id = lb.mo_hinh_id
        left join nhan_su n2 on n2.id = lb.duyet_boi
       where lb.nguon_ma_cau = h.ma_cau
    ) ly on true
   where public._de_thi_kho(de.cau_hinh, de.nhanh, de.mon, tc.ma_cau) = 'hinh_hoc'
     and (p_ma_cau is null or h.ma_cau = p_ma_cau)
   order by h.ma_cau
$function$;
grant execute on function public.fn_de_thi_duyet_hinh(uuid, text) to authenticated, service_role;
