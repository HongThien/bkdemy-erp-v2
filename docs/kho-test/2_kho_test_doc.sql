-- ============================================================================
-- BẢN NHÁP đợt 2 Kho Test — CHƯA ÁP. Để ở docs/ (không ở supabase/migrations/): checkout dùng chung, phiên khác chạy
-- `npm run migrate` sẽ áp nhầm. Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_doc.sql, chạy thử trong
-- giao dịch rồi ROLLBACK, áp bằng `node scripts/migrate.mjs --only <file>`.
-- ----------------------------------------------------------------------------
-- kho_test_doc  (đợt 2 của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 05/12: "kho test cũng phải có UI truy cập như kho trên lớp — kho câu hỏi hiện tại đấy" ⇒ mỗi dạng bài / bài học Hình–Học /
--   mô hình Hình–Luyện có nút 🎯 Kho Test mở popup riêng (như 🏫 Kho trên lớp, 📚 Kho câu). Popup cần MỘT lượt gọi trả đủ câu của
--   Kho Test của đúng nút đó (nội dung để xem + ai chọn / bài test nào làm câu rơi vào) + người đang xem có được sửa không.
--   Popup 📚 Kho câu (kho bài tập) cũng hiện dấu ★ trên từng câu và nút ☆ / ★ ⇒ cần hàm hỏi dấu cho MỘT trang câu đang hiện (≤ 500 mã),
--   không sửa các hàm đọc kho đang chạy (fn_bdm_kho_cau · fn_hh_kho_cau · fn_hl_kho_cua_mo_hinh) — đỡ rủi ro hồi quy.
--   Hai hàm chạy quyền chủ vì cần hàm nội bộ đã đóng (_kho_test_don_vi, _kho_test_mon); cổng "chỉ nhân sự" ở đầu thân; chỉ ĐỌC.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì — thêm 2 hàm đọc mới, không đụng bảng / hàm nào đang có.
-- ============================================================================

-- ── 1. Câu của Kho Test của MỘT nút bản đồ (popup 🎯 Kho Test) ─────────────────────────────────────────────────────
-- p_loai: dang_bai (id NDB…, kho dai / hgt theo vùng của chủ đề) · bai_hoc (mã HH…) · mo_hinh (uuid mô hình Hình–Luyện).
-- Trả {kho, khoi, duoc_sua, cau: [...]}. Một dòng = một câu còn sống đang mang dấu (người chọn: cả họ gốc–bản sao · tự rơi: đúng câu đó).
create function public.fn_kho_test_cua_nut(p_loai text, p_id text) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare v_kho text; v_khoi text; v_nhanh text; v_cau jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;

  if p_loai = 'dang_bai' then
    select cd.nhanh, cd.khoi into v_nhanh, v_khoi
      from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where d.id = p_id;
    if v_khoi is null then raise exception 'Không thấy dạng bài %.', p_id; end if;
    v_kho := case v_nhanh when 'toan' then 'dai' when 'hgt' then 'hgt' end;
    if v_kho is null then raise exception 'Kho Test chưa mở cho vùng % của bản đồ.', v_nhanh; end if;
    execute format($q$
      select coalesce(jsonb_agg(to_jsonb(x) order by x.goc, x.la_goc desc, x.ma_cau), '[]'::jsonb) from (
        select c.ma_cau, c.loai_cau, c.noi_dung, c.lua_chon, c.menh_de, c.dap_an, c.loi_giai, c.anh_de, c.anh_dap_an, c.kho_chuan,
               c.parent_ma_cau is null as la_goc, coalesce(c.parent_ma_cau, c.ma_cau) as goc, c.ma_cau as don_vi,
               ch.at as chon_at, ns.ho_ten as chon_boi, bt.at as thi_at, tl.ten as thi_tai_lieu,
               (select count(*) from tai_lieu_cau u where u.ma_cau = c.ma_cau)::int as so_lan_dung
          from kho_cau_dang k join %I c on c.ma_cau = k.ma_cau
          left join kho_test_cau ch on ch.kho = $1 and ch.nguon = 'chon' and ch.ma = coalesce(c.parent_ma_cau, c.ma_cau)
          left join kho_test_cau bt on bt.kho = $1 and bt.nguon = 'bai_test' and bt.ma = c.ma_cau
          left join nhan_su ns on ns.id = ch.boi
          left join tai_lieu tl on tl.id = bt.tai_lieu_id
         where k.kho = $1 and k.dang_bai_id = $2 and k.nguon = 'gan_cau' and c.xoa_at is null and (ch.ma is not null or bt.ma is not null)
      ) x $q$, v_kho || '_cau_hoi') into v_cau using v_kho, p_id;

  elsif p_loai = 'bai_hoc' then
    v_kho := 'hinh_hoc';
    select b.khoi into v_khoi from hinh_hoc_bai b where b.ma_bai = p_id;
    if v_khoi is null then raise exception 'Không thấy bài học %.', p_id; end if;
    select coalesce(jsonb_agg(to_jsonb(x) order by x.don_vi, x.nhan_y nulls first, x.ma_cau), '[]'::jsonb) into v_cau from (
      select q.ma_cau, q.loai_cau, q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.anh_dap_an, q.kho_chuan,
             q.parent_ma_cau is null as la_goc, coalesce(q.bai_y, q.parent_ma_cau, q.ma_cau) as goc, coalesce(q.bai_y, q.ma_cau) as don_vi,
             q.bai_y, q.nhan_y, q.cau_hoi_y, q.da_biet, y.loi_dan,
             ch.at as chon_at, ns.ho_ten as chon_boi, bt.at as thi_at, tl.ten as thi_tai_lieu,
             (select count(*) from tai_lieu_cau u where u.ma_cau = q.ma_cau)::int as so_lan_dung
        from hinh_hoc_cau_hoi q
        left join hinh_hoc_bai_y y on y.ma_bai_y = q.bai_y
        left join kho_test_cau ch on ch.kho = 'hinh_hoc' and ch.nguon = 'chon' and ch.ma = coalesce(q.bai_y, q.parent_ma_cau, q.ma_cau)
        left join kho_test_cau bt on bt.kho = 'hinh_hoc' and bt.nguon = 'bai_test' and bt.ma = coalesce(q.bai_y, q.ma_cau)
        left join nhan_su ns on ns.id = ch.boi
        left join tai_lieu tl on tl.id = bt.tai_lieu_id
       where q.dang_chinh = p_id and q.xoa_at is null and (ch.ma is not null or bt.ma is not null)
    ) x;

  elsif p_loai = 'mo_hinh' then
    v_kho := 'hinh_luyen';
    select m.khoi into v_khoi from hinh_mo_hinh m where m.id::text = p_id;
    if v_khoi is null then raise exception 'Không thấy mô hình %.', p_id; end if;
    -- bài thuộc mô hình: gán cả bài, hoặc có ý gắn vào nốt của cây (cùng điều kiện fn_hl_kho_cua_mo_hinh)
    select coalesce(jsonb_agg(to_jsonb(x) order by x.ma_cau), '[]'::jsonb) into v_cau from (
      select hb.ma_bai as ma_cau, hb.loai_cau, hb.de_bai as noi_dung, hb.gia_thiet_chung, hb.anh_de, true as la_goc, hb.ma_bai as goc, hb.ma_bai as don_vi,
             (select coalesce(jsonb_agg(jsonb_build_object('nhan', yy.nhan_hien_thi, 'noi_dung', yy.noi_dung, 'dap_an', yy.dap_an, 'loi_giai', yy.loi_giai,
                                                           'anh_de', yy.anh_de, 'anh_loi_giai', yy.anh_loi_giai) order by yy.thu_tu), '[]'::jsonb)
                from hinh_y yy where yy.bai_id = hb.id) as y,
             ch.at as chon_at, ns.ho_ten as chon_boi, bt.at as thi_at, tl.ten as thi_tai_lieu,
             (select count(*) from tai_lieu_cau u where u.ma_cau = hb.ma_bai)::int as so_lan_dung
        from hinh_bai hb
        left join kho_test_cau ch on ch.kho = 'hinh_luyen' and ch.nguon = 'chon' and ch.ma = hb.ma_bai
        left join kho_test_cau bt on bt.kho = 'hinh_luyen' and bt.nguon = 'bai_test' and bt.ma = hb.ma_bai
        left join nhan_su ns on ns.id = ch.boi
        left join tai_lieu tl on tl.id = bt.tai_lieu_id
       where (ch.ma is not null or bt.ma is not null)
         and (hb.mo_hinh_id::text = p_id
              or exists (select 1 from hinh_y y2 where y2.bai_id = hb.id
                           and y2.baitoan_id in (select s.baitoan_id from fn_hl_so_hien_thi(p_id::uuid) s)))
    ) x;

  else
    raise exception 'Loại nút % chưa có Kho Test (dang_bai · bai_hoc · mo_hinh).', p_loai;
  end if;

  return jsonb_build_object('kho', v_kho, 'khoi', v_khoi,
    'duoc_sua', public._truong_khoi_tro_len(public._kho_test_mon(v_kho), v_khoi), 'cau', v_cau);
end $$;

-- ── 2. Dấu Kho Test của MỘT trang câu đang hiện ở popup kho bài tập (≤ 500 mã) ─────────────────────────────────────
-- p_kho: toan (câu Đại hoặc Hình giải tích — DB tự tìm bảng) · hinh_hoc · hinh_luyen. Một dòng mỗi mã tìm thấy:
-- kho (để gọi lại fn_kho_test_gan) · chon / bai_test (dấu đang có) · duoc_sua (người xem là trưởng khối đúng khối trở lên) ·
-- loi (vì sao CHƯA cho vào được — NULL = đủ điều kiện).
create function public.fn_kho_test_cua_ma(p_kho text, p_ma text[])
returns table (ma text, kho text, chon boolean, bai_test boolean, duoc_sua boolean, loi text)
language plpgsql stable security definer set search_path to 'public' as $$
declare m text; v_kho text; d record; v_quyen jsonb := '{}'::jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if p_kho not in ('toan', 'hinh_hoc', 'hinh_luyen') then raise exception 'Kho % chưa có Kho Test.', p_kho; end if;
  if coalesce(cardinality(p_ma), 0) > 500 then raise exception 'Mỗi lượt tối đa 500 mã.'; end if;
  for m in select distinct btrim(x) from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '' loop
    v_kho := case when p_kho <> 'toan' then p_kho
                  when exists (select 1 from dai_cau_hoi c where c.ma_cau = m) then 'dai'
                  when exists (select 1 from hgt_cau_hoi c where c.ma_cau = m) then 'hgt' end;
    continue when v_kho is null;
    select * into d from public._kho_test_don_vi(v_kho, m);
    continue when d.goc is null;
    if d.khoi is not null and not v_quyen ? d.khoi then
      v_quyen := v_quyen || jsonb_build_object(d.khoi, public._truong_khoi_tro_len(public._kho_test_mon(v_kho), d.khoi));
    end if;
    ma := m; kho := v_kho;
    chon := exists (select 1 from kho_test_cau t where t.kho = v_kho and t.nguon = 'chon' and t.ma = d.goc);
    bai_test := exists (select 1 from kho_test_cau t where t.kho = v_kho and t.nguon = 'bai_test' and t.ma = d.thi);
    duoc_sua := coalesce((v_quyen ->> d.khoi)::boolean, false);
    loi := d.loi;
    return next;
  end loop;
end $$;

revoke execute on function public.fn_kho_test_cua_nut(text, text), public.fn_kho_test_cua_ma(text, text[]) from public, anon;
grant execute on function public.fn_kho_test_cua_nut(text, text), public.fn_kho_test_cua_ma(text, text[]) to authenticated;
