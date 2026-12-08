-- Mở Kho trên lớp cho câu HÌNH GIẢI TÍCH lúc duyệt ở màn đề (Thùy 08/12: "1 số dạng Hình giải tích của 10 11 ko xếp được vào kho trên lớp" → "Có, mở luôn").
--
-- Hiện trạng (đo 08/12): nút 🏫 Trên lớp bị khoá với câu kho `hgt` — hàm duyệt raise "Hình giải tích chưa có Kho trên lớp".
-- Lý do đó KHÔNG còn đúng: Kho trên lớp là MỘT bảng `dai_cau_lop` khoá theo `dang_bai_id` của bản đồ chung (`dai_bdm_dang_bai`,
-- nhánh toan · hgt), và các dạng nhánh hgt ĐÃ có câu lớp soạn tay từ 26/10 (Véc tơ lớp 10: 91 câu · lớp 6: 12 câu). Thứ thiếu chỉ là
-- hàm chép `fn_dai_lop_chep_tu_kho` mới đọc `dai_cau_hoi`.
--
-- Migration này CHỈ đổi 3 hàm (không bảng, không trigger, không dữ liệu):
--   1. fn_dai_lop_chep_tu_kho  — câu nguồn tìm ở `dai_cau_hoi` rồi `hgt_cau_hoi` (mã T1… / T3… không trùng nhau). Chữ ký giữ nguyên.
--   2. fn_de_thi_duyet_vao_kho — bỏ dòng chặn; dạng đích phải đúng nhánh của câu (Đại ⇒ toan · Hình giải tích ⇒ hgt); cổng trưởng khối như cũ.
--   3. fn_de_thi_duyet_kho     — cột `lop_ma` / `o_kho` thấy bản chép của câu Hình giải tích.
-- KHÔNG đổi: đường ⇄ Chuyển kho (`_kho3_vao_lop` — vẫn chỉ Đại · Hình–Học), câu Đúng/Sai (vẫn chưa lên Kho trên lớp), Hình–Học lớp 11 (màn đề chưa có bảng duyệt).

-- ── 1. CHÉP câu kho luyện lên Kho trên lớp ───────────────────────────────────────────────────────────────────
create or replace function public.fn_dai_lop_chep_tu_kho(p_dang_bai text, p_vai text, p_ma_caus text[])
returns setof dai_cau_lop
language plpgsql
as $function$
declare m text; v_tt int; v_kho text;
begin
  select coalesce(max(thu_tu), -1) into v_tt from dai_cau_lop where dang_bai_id = p_dang_bai and vai = p_vai and xoa_at is null;
  foreach m in array coalesce(p_ma_caus, '{}') loop
    -- câu nguồn ở kho Đại số hay kho Hình giải tích (hai kho không trùng mã)
    v_kho := case when exists (select 1 from dai_cau_hoi where ma_cau = m and xoa_at is null) then 'dai'
                  when exists (select 1 from hgt_cau_hoi where ma_cau = m and xoa_at is null) then 'hgt' end;
    if v_kho is null then
      raise exception 'Không có câu % trong kho luyện.', m using errcode = 'P0001';
    end if;
    v_tt := v_tt + 1;
    if v_kho = 'dai' then
      return query
        insert into dai_cau_lop (dang_bai_id, vai, thu_tu, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, nguon_ma_cau)
        select p_dang_bai, p_vai, v_tt, case when q.loai_cau in ('tu_luan', 'trac_nghiem', 'tra_loi_ngan', 'dung_sai') then q.loai_cau else 'tu_luan' end,
               q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.anh_dap_an, q.ma_cau
          from dai_cau_hoi q where q.ma_cau = m
        returning *;
    else
      return query
        insert into dai_cau_lop (dang_bai_id, vai, thu_tu, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, nguon_ma_cau)
        select p_dang_bai, p_vai, v_tt, case when q.loai_cau in ('tu_luan', 'trac_nghiem', 'tra_loi_ngan', 'dung_sai') then q.loai_cau else 'tu_luan' end,
               q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.anh_dap_an, q.ma_cau
          from hgt_cau_hoi q where q.ma_cau = m
        returning *;
    end if;
  end loop;
end $function$;

-- ── 2. GHI: người bấm Duyệt trên màn đề ──────────────────────────────────────────────────────────────────────
create or replace function public.fn_de_thi_duyet_vao_kho(p_de uuid, p_ma_cau text, p_dang text, p_dich text, p_vai text default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  tl record; nsu uuid := public.current_nhan_su_id();
  v_kho text; v_mon_kho text; v_loai text; v_khoi_dang text; v_lop text; r jsonb; v jsonb;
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

-- ── 3. ĐỌC: màn đề ───────────────────────────────────────────────────────────────────────────────────────────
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
    -- bản chép còn sống ở Kho trên lớp (câu Đại và câu Hình giải tích chung MỘT bảng; mã câu nguồn T1… / T3… không trùng nhau)
    cross join lateral (
      select coalesce(array_agg(l.ma_cau order by l.created_at), '{}'::text[]) as ma
        from dai_cau_lop l where c.kho in ('dai', 'hgt') and l.nguon_ma_cau = c.ma_cau and l.xoa_at is null
    ) lp
   where p_ma_cau is null or c.ma_cau = p_ma_cau
   order by c.stt
$function$;
