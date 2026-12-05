-- ============================================================================
-- 202612051201 — kho_cau_tag_loc  (đợt T2 của spec-kho-cau-hoi.md §17 — phần DB của màn)
-- Thùy "làm đợt 2" (05/12, sau khi duyệt mockup docs/mockup-tag-chuyen-kho.html); chạy thử trong giao dịch rồi ROLLBACK trước khi áp.
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Popup 📚 Kho câu có thanh lọc Tag (⭐ Standard · 🔁 Chờ giải lại · 🖼 Chờ vẽ lại) kèm số câu. Kho phân trang 40 câu ⇒ lọc phải ở DB,
--   không lọc phần đang hiện ở client (CLAUDE.md §2.0).
--   KHÔNG sửa hàm đọc kho đang chạy (fn_bdm_kho_cau · fn_hh_kho_cau — 10 KB nhiều nhánh, màn nào cũng gọi): hàm mới BỌC NGOÀI, gọi hàm cũ
--   cho trọn danh sách của MỘT nút (một dạng bài / một nhóm / một bài học), giữ nguyên thứ tự hàm cũ (with ordinality), lọc theo tag rồi
--   mới cắt trang. Chỉ chạy khi người dùng bật một tag ⇒ đường đọc thường không đổi một dòng. Chi phí theo MỘT nút (đo ở DEVLOG).
--   Chạy quyền chủ vì gọi hàm nội bộ đã đóng (_kho_tag_khop); cổng la_thanh_vien() trong thân (hàm cũ bên trong cũng tự kiểm).
--   Điều kiện "khớp tag" ở MỘT chỗ (_kho_tag_khop) cho cả lọc lẫn đếm.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì — thêm 4 hàm đọc mới, không đụng bảng / hàm nào đang có.
-- ============================================================================

-- p_kho: toan (câu Đại / Hình giải tích) · hinh_hoc. p_goc = mã gốc họ của câu (⭐ gắn ở họ). p_tag: standard · giai_lai · ve_lai.
create function public._kho_tag_khop(p_kho text, p_ma text, p_goc text, p_tag text) returns boolean
language sql stable set search_path to 'public' as $$
  select case
    when p_tag = 'standard' then exists (
      select 1 from kho_cau_tag t where t.tag = 'standard' and t.ma = p_goc
         and t.kho = any (case p_kho when 'toan' then array['dai', 'hgt'] else array[p_kho] end))
    when p_tag in ('giai_lai', 've_lai') then exists (
      select 1 from kho_nhan_xet n
       where n.doi_tuong = 'cau' and n.mon = any (case p_kho when 'toan' then array['toan', 'hgt'] else array[p_kho] end) and n.ma = p_ma
         and starts_with(n.noi_dung, public._kho_tag_tien_to(p_tag))
         and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id))
    else false end
$$;

-- mã gốc họ của một câu Toán (Đại / Hình giải tích — mã không trùng giữa 2 bảng)
create function public._kho_toan_goc(p_ma text, p_la_goc boolean) returns text
language sql stable set search_path to 'public' as $$
  select case when p_la_goc then p_ma
              else coalesce((select c.parent_ma_cau from dai_cau_hoi c where c.ma_cau = p_ma),
                            (select c.parent_ma_cau from hgt_cau_hoi c where c.ma_cau = p_ma), p_ma) end
$$;

-- ── Kho Toán (Đại · Hình giải tích) lọc theo tag — cùng hình dạng trả về với fn_bdm_kho_cau ─────────────────────────
create function public.fn_bdm_kho_cau_tag(p_loai text, p_id text, p_loc text, p_tag text, p_limit integer default 40, p_offset integer default 0)
returns table (tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text,
               anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text,
               dang_bai_id text, dang_bai text, ly_do text)
language sql stable security definer set search_path to 'public' as $$
  select count(*) over (), f.ma_cau, f.loai_cau, f.noi_dung, f.lua_chon, f.menh_de, f.dap_an, f.loi_giai, f.anh_de, f.anh_dap_an,
         f.da_duyet, f.kho_chuan, f.kiem_may, f.nguon, f.la_goc, f.nguon_gan, f.dang_bai_id, f.dang_bai, f.ly_do
    from public.fn_bdm_kho_cau(p_loai, p_id, p_loc, 100000, 0) with ordinality f
   where public.la_thanh_vien() and public._kho_tag_khop('toan', f.ma_cau, public._kho_toan_goc(f.ma_cau, f.la_goc), p_tag)
   order by f.ordinality
   limit p_limit offset p_offset
$$;

-- ── Kho Hình–Học (bài học) lọc theo tag — cùng hình dạng trả về với fn_hh_kho_cau (ma_nhan = mã gốc của bài) ─────────
create function public.fn_hh_kho_cau_tag(p_loai text, p_id text, p_loc text, p_tag text, p_limit integer default 40, p_offset integer default 0, p_nhan uuid[] default null)
returns table (tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text,
               anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text,
               dang_bai_id text, dang_bai text, ly_do text, bai_y text, nhan_y text, cau_hoi_y text, da_biet text, loi_dan text,
               ma_nhan text, nhan_loc uuid[])
language sql stable security definer set search_path to 'public' as $$
  with f as (select * from public.fn_hh_kho_cau(p_loai, p_id, p_loc, 100000, 0, p_nhan) with ordinality),
       -- bài nhiều ý là MỘT thẻ: ý nào khớp thì hiện cả bài (các ý đứng liền nhau như hàm cũ)
       k as (select distinct coalesce(f.bai_y, f.ma_cau) as don_vi from f
              where public._kho_tag_khop('hinh_hoc', f.ma_cau, coalesce(f.bai_y, f.ma_nhan, f.ma_cau), p_tag))
  select count(*) over (), f.ma_cau, f.loai_cau, f.noi_dung, f.lua_chon, f.menh_de, f.dap_an, f.loi_giai, f.anh_de, f.anh_dap_an,
         f.da_duyet, f.kho_chuan, f.kiem_may, f.nguon, f.la_goc, f.nguon_gan, f.dang_bai_id, f.dang_bai, f.ly_do,
         f.bai_y, f.nhan_y, f.cau_hoi_y, f.da_biet, f.loi_dan, f.ma_nhan, f.nhan_loc
    from f join k on k.don_vi = coalesce(f.bai_y, f.ma_cau)
   where public.la_thanh_vien()
   order by f.ordinality
   limit p_limit offset p_offset
$$;

-- ── Số câu mang từng tag của MỘT nút (thanh lọc Tag) ─────────────────────────────────────────────────────────────────
-- p_kho: toan (p_loai dang_bai · nhom) · hinh_hoc (p_loai dang_bai = bài học). Trả {standard, giai_lai, ve_lai} = số câu (kể cả bản sao).
create function public.fn_kho_tag_dem_nut(p_kho text, p_loai text, p_id text) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if p_kho = 'toan' then
    select jsonb_build_object(
             'standard', count(*) filter (where public._kho_tag_khop('toan', f.ma_cau, public._kho_toan_goc(f.ma_cau, f.la_goc), 'standard')),
             'giai_lai', count(*) filter (where public._kho_tag_khop('toan', f.ma_cau, null, 'giai_lai')),
             've_lai',   count(*) filter (where public._kho_tag_khop('toan', f.ma_cau, null, 've_lai')))
      into v from public.fn_bdm_kho_cau(p_loai, p_id, 'tat_ca', 100000, 0) f;
  elsif p_kho = 'hinh_hoc' then
    select jsonb_build_object(
             'standard', count(*) filter (where public._kho_tag_khop('hinh_hoc', f.ma_cau, coalesce(f.bai_y, f.ma_nhan, f.ma_cau), 'standard')),
             'giai_lai', count(*) filter (where public._kho_tag_khop('hinh_hoc', f.ma_cau, null, 'giai_lai')),
             've_lai',   count(*) filter (where public._kho_tag_khop('hinh_hoc', f.ma_cau, null, 've_lai')))
      into v from public.fn_hh_kho_cau(p_loai, p_id, 'tat_ca', 100000, 0, null) f;
  else
    raise exception 'Kho % chưa có tag.', p_kho;
  end if;
  return v;
end $$;

revoke execute on function public._kho_tag_khop(text, text, text, text), public._kho_toan_goc(text, boolean) from public, anon, authenticated;
revoke execute on function public.fn_bdm_kho_cau_tag(text, text, text, text, integer, integer),
  public.fn_hh_kho_cau_tag(text, text, text, text, integer, integer, uuid[]), public.fn_kho_tag_dem_nut(text, text, text) from public, anon;
grant execute on function public.fn_bdm_kho_cau_tag(text, text, text, text, integer, integer),
  public.fn_hh_kho_cau_tag(text, text, text, text, integer, integer, uuid[]), public.fn_kho_tag_dem_nut(text, text, text) to authenticated;
