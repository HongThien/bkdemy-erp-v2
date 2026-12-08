-- KHO ĐỀ THI — DUYỆT CÂU HÌNH VÀO KHO NGAY TRÊN MÀN ĐỀ (Thùy 08/12 tối: "Phần hình đang chưa duyệt được nữa. Hình vẫn duyệt như
-- bình thường chứ. Hình học thì chọn bài học – hình luyện thì chọn vào mô hình (đương nhiên người dùng phải chọn xem hình học hay
-- hình luyện trước)"). Luật: spec-kho-cau-hoi.md §18.6.
--
-- Câu Hình của đề nằm ở `hinh_hoc_cau_hoi` (một câu = cả bài, các ý a) b) c) nằm trong đề). Người duyệt chọn MỘT trong hai đường:
--   · HÌNH HỌC  → chọn BÀI HỌC (`hinh_hoc_bai`, mã HH…) + kho đích (Trên lớp · Bài tập · Test). Bài tập / Test: câu về bài học đó
--     (cả bản sao) + ký duyệt bằng lõi duyệt kho `fn_kho_duyet_cau`; Trên lớp: CHÉP lên `hinh_hoc_cau_lop`, câu gốc giữ nguyên.
--   · HÌNH LUYỆN → chọn MÔ HÌNH luyện (`hinh_mo_hinh`, gốc) + kho đích (Bài tập · Test; Hình–Luyện chưa có Kho trên lớp). Câu được
--     CHÉP sang kho Hình–Luyện (`hinh_bai` + `hinh_y`, nhớ `nguon_ma_cau`) nếu chưa có bản luyện, gán mô hình, duyệt bài. Câu gốc ở
--     kho Hình–Học KHÔNG đổi (Học và Luyện độc lập — như scripts/hinh-luyen/nhap_tu_de_thi.mjs).
--     Bản luyện tạo ở đây là MỘT ý chứa trọn đề + trọn lời giải; đề có mốc a) b) ⇒ gắn cờ `can_tach_tay` (máy không tách chữ ở DB).
-- Hàm mới gọi lại các lõi đã có (fn_hh_cau_chuyen_dang · fn_kho_duyet_cau · fn_hh_lop_chep_tu_kho · fn_hl_gan_bai_mo_hinh ·
-- fn_hl_duyet_bai · fn_kho_test_gan) — không chép công thức. Trạng thái "câu đang ở kho nào" SUY ở hàm đọc, không thêm cột.

-- Bản chép ở Kho trên lớp của một câu nguồn — hàm đọc tra theo từng câu của đề.
create index if not exists hinh_hoc_cau_lop_nguon_idx on public.hinh_hoc_cau_lop (nguon_ma_cau) where nguon_ma_cau is not null and xoa_at is null;

-- ── 1. ĐỌC: trạng thái duyệt của các câu Hình trong đề ───────────────────────────────────────────────────────────
create or replace function public.fn_de_thi_duyet_hinh(p_de uuid, p_ma_cau text default null)
returns table(ma_cau text, loai_cau text, bai_hoc text, bai_hoc_ten text, bai_cho boolean, de_xuat jsonb,
              hoc_kho text, lop_ma text[], duyet_nguon text, duyet_at timestamptz, duyet_boi_ten text,
              luyen jsonb, duoc_duyet boolean)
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
         ly.o, de.duoc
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

-- ── 2. GHI: người chọn Hình học / Hình luyện + đích + kho rồi bấm Duyệt ──────────────────────────────────────────
create or replace function public.fn_de_thi_duyet_hinh_vao_kho(p_de uuid, p_ma_cau text, p_loai text, p_dich_id text, p_dich text, p_vai text default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  tl record; h record; mh record; lb record;
  nsu uuid := public.current_nhan_su_id();
  v_khoi text; v_lop text; v_mh uuid; v_bai uuid; v_ma_bai text; r jsonb; v jsonb;
begin
  -- cổng: nhân sự đang đăng nhập + trưởng khối đúng (môn × khối) của đề trở lên; bên dưới kiểm thêm theo khối của bài học / mô hình đích
  if not public.la_thanh_vien() then raise exception 'not a member'; end if;
  if nsu is null then raise exception 'Không xác định được nhân sự duyệt'; end if;
  if p_loai is null or p_loai not in ('hoc', 'luyen') then raise exception 'Chọn Hình học hay Hình luyện trước'; end if;
  if p_dich is null or p_dich not in ('bai_tap', 'test', 'lop') then raise exception 'Kho đích không hợp lệ: %', coalesce(p_dich, '∅'); end if;
  if nullif(btrim(coalesce(p_dich_id, '')), '') is null then
    raise exception '%', case p_loai when 'hoc' then 'Chưa chọn bài học' else 'Chưa chọn mô hình' end;
  end if;
  select t.cau_hinh, t.nhanh, t.mon, t.khoi, t.ten into tl from tai_lieu t where t.id = p_de and t.loai = 'de_thi';
  if not found then raise exception 'Không phải đề thi: %', p_de; end if;
  if not public._truong_khoi_tro_len(tl.mon, tl.khoi) then
    raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt câu vào kho', tl.mon, tl.khoi;
  end if;
  if not exists (select 1 from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = p_de and c.ma_cau = p_ma_cau) then
    raise exception 'Câu % không nằm trong đề này', p_ma_cau;
  end if;
  if public._de_thi_kho(tl.cau_hinh, tl.nhanh, tl.mon, p_ma_cau) is distinct from 'hinh_hoc' then
    raise exception 'Câu % không phải câu Hình — duyệt bằng bảng duyệt của câu Đại số / Hình giải tích', p_ma_cau;
  end if;
  select c.* into h from hinh_hoc_cau_hoi c where c.ma_cau = p_ma_cau and c.xoa_at is null;
  if not found then raise exception 'Câu % không còn trong kho', p_ma_cau; end if;

  if p_loai = 'hoc' then
    -- ═══ HÌNH HỌC: đích = BÀI HỌC ═══
    if h.bai_y is not null then
      raise exception 'Câu % là một ý của bài nhiều ý % — duyệt cả bài ở kho Hình–Học', p_ma_cau, h.bai_y;
    end if;
    if public._kho_la_dang_cho(p_dich_id) then raise exception 'Bài "chưa phân dạng" không phải bài học — chọn một bài học thật'; end if;
    select b.khoi into v_khoi from hinh_hoc_bai b where b.ma_bai = p_dich_id;
    if not found then raise exception 'Không có bài học %', p_dich_id; end if;
    if not public._truong_khoi_tro_len(tl.mon, v_khoi) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt câu vào bài học này', tl.mon, v_khoi;
    end if;

    if p_dich = 'lop' then
      -- 🏫 Trên lớp: CHÉP lên Kho trên lớp của bài học đã chọn; câu gốc ở lại đề, không đổi gì ở kho bài tập.
      if h.loai_cau = 'dung_sai' then raise exception 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được'; end if;
      if p_vai is null or p_vai not in ('giang', 'luyen') then raise exception 'Chọn vai: bài Giảng hoặc bài Luyện trên lớp'; end if;
      if exists (select 1 from public.fn_kho_tag_cua_ma('hinh_hoc', array[p_ma_cau]) g
                  where jsonb_array_length(coalesce(g.giai_lai -> 'cho', '[]'::jsonb)) > 0
                     or jsonb_array_length(coalesce(g.ve_lai -> 'cho', '[]'::jsonb)) > 0) then
        raise exception 'Câu đang chờ Claude giải lại / vẽ lại hình — xử lý xong mới chép lên Kho trên lớp';
      end if;
      select l.ma_cau into v_lop from hinh_hoc_cau_lop l
       where l.nguon_ma_cau = p_ma_cau and l.dang_bai_id = p_dich_id and l.xoa_at is null order by l.created_at limit 1;
      if v_lop is null then
        select x.ma_cau into v_lop from public.fn_hh_lop_chep_tu_kho(p_dich_id, p_vai, array[p_ma_cau]) x limit 1;
      end if;
      update hinh_hoc_cau_lop set da_duyet = true, duyet_boi = nsu, duyet_at = now() where ma_cau = v_lop and not da_duyet;

    else
      -- 📚 Bài tập / 🎯 Test: câu (cả bản sao) về bài học đã chọn + ký duyệt bằng lõi duyệt kho (kiểm quyền theo khối, ghi nhân chứng đáp số).
      if h.dang_chinh is distinct from p_dich_id then
        perform public.fn_hh_cau_chuyen_dang(p_ma_cau, p_dich_id, true);
      end if;
      perform public.fn_kho_duyet_cau('hinh_hoc', p_ma_cau, nsu, jsonb_build_object('dang_chinh', p_dich_id));
      r := public.fn_kho_test_gan('hinh_hoc', array[p_ma_cau], p_dich = 'test');
      if p_dich = 'test' and jsonb_array_length(coalesce(r -> 'loi', '[]'::jsonb)) > 0 then
        raise exception 'Chưa cho vào Kho Test được: %', r -> 'loi' -> 0 ->> 'loi';
      end if;
    end if;

  else
    -- ═══ HÌNH LUYỆN: đích = MÔ HÌNH luyện ═══
    if p_dich = 'lop' then raise exception 'Hình–Luyện chưa có Kho trên lớp — chọn Kho bài tập hoặc Kho Test'; end if;
    if h.loai_cau is null or h.loai_cau not in ('tu_luan', 'tra_loi_ngan') then
      raise exception 'Kho Hình–Luyện chỉ nhận bài tự luận / trả lời ngắn — câu này duyệt theo Hình học';
    end if;
    begin v_mh := p_dich_id::uuid; exception when others then raise exception 'Mô hình không hợp lệ: %', p_dich_id; end;
    select m.id, m.khoi, m.ma, m.ten into mh from hinh_mo_hinh m
     where m.id = v_mh and m.phan = 'luyen' and m.neo_baitoan_id is null and m.la_mo_hinh;
    if not found then raise exception 'Chỉ duyệt được vào mô hình LUYỆN (mô hình gốc, không phải nhánh)'; end if;
    if mh.khoi is not null and not public._truong_khoi_tro_len(tl.mon, mh.khoi) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được duyệt bài vào mô hình này', tl.mon, mh.khoi;
    end if;

    select b.id, b.ma_bai, b.bo_qua_at, b.bo_qua_ly_do into lb from hinh_bai b where b.nguon_ma_cau = p_ma_cau;
    if found then
      if lb.bo_qua_at is not null then
        raise exception 'Bài luyện % của câu này đang ở trạng thái "bỏ qua" (%) — khôi phục ở kho Hình–Luyện rồi duyệt lại',
          lb.ma_bai, coalesce(nullif(btrim(lb.bo_qua_ly_do), ''), 'không ghi lý do');
      end if;
      v_bai := lb.id; v_ma_bai := lb.ma_bai;
    else
      -- chưa có bản luyện ⇒ CHÉP: một bài, MỘT ý chứa trọn đề + trọn lời giải. Đề có mốc a) b) ⇒ cờ cần tách tay (không tách chữ ở DB).
      insert into hinh_bai (de_bai, anh_de, nguon, khoi, trang_thai, nguon_ma_cau, can_tach_tay, loai_cau)
      values (btrim(h.noi_dung), h.anh_de, tl.ten, tl.khoi, 'tam', p_ma_cau,
              h.noi_dung ~ '(^|\s)\*{0,2}a\)\*{0,2}\s' and h.noi_dung ~ '(^|\s)\*{0,2}b\)\*{0,2}\s', h.loai_cau)
      returning id, ma_bai into v_bai, v_ma_bai;
      insert into hinh_y (bai_id, thu_tu, nhan_hien_thi, noi_dung, dap_an, loi_giai, anh_loi_giai)
      values (v_bai, 1, null, btrim(h.noi_dung), h.dap_an, h.loi_giai, h.anh_dap_an);
    end if;
    perform public.fn_hl_gan_bai_mo_hinh(v_bai, v_mh);   -- từ chối nếu ý của bài đã gán vào cây của mô hình khác
    perform public.fn_hl_duyet_bai(v_bai, true);
    r := public.fn_kho_test_gan('hinh_luyen', array[v_ma_bai], p_dich = 'test');
    if p_dich = 'test' and jsonb_array_length(coalesce(r -> 'loi', '[]'::jsonb)) > 0 then
      raise exception 'Chưa cho vào Kho Test được: %', r -> 'loi' -> 0 ->> 'loi';
    end if;
  end if;

  select to_jsonb(x) into v from public.fn_de_thi_duyet_hinh(p_de, p_ma_cau) x;
  return v;
end $function$;
