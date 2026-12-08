-- DUYỆT CÂU VÀO KHO NGAY TRÊN MÀN ĐỀ (Thùy 08/12 — spec-kho-cau-hoi.md §18, đợt D1).
-- Phạm vi đợt này: câu kho Đại + Hình giải tích (bản đồ mới). Hình–Học / môn khác = đợt D4.
--   1. `*_bdm_de_xuat`: thêm ỨNG VIÊN THỨ HAI (Claude phân vân 2 dạng) — NULL = không có ứng viên thứ hai (không áp dụng).
--   2. `fn_de_thi_duyet_kho(p_de, p_ma_cau?)`  — ĐỌC: mỗi câu của đề: dạng đang gán · đề xuất (≤ 2) · đang ở kho nào · ai duyệt · quyền người xem.
--      Là bản mở rộng của `fn_de_thi_dang_moi` (giữ nguyên 8 cột đầu) ⇒ màn đề gọi hàm này THAY hàm cũ, vẫn một lượt gọi.
--   3. `fn_de_thi_duyet_vao_kho(p_de, p_ma_cau, p_dang, p_dich, p_vai?)` — GHI: người chọn dạng + kho đích rồi bấm Duyệt.
--      Chỉ GỌI LẠI lõi đã có (`fn_kho_duyet_cau` · `fn_de_thi_gan_dang_moi` · `fn_kho_test_gan` · `fn_dai_lop_chep_tu_kho`), không chép công thức.
--      Trả đúng dòng trạng thái mới của câu đó để màn vá tại chỗ.
-- Trạng thái "câu đang ở kho nào" là SUY (không thêm cột): Bài tập = kho chuẩn + có gán dạng · Test = thêm dấu kho_test_cau ·
-- Trên lớp = có câu lớp còn sống mang nguon_ma_cau = câu này (và câu chưa ở kho bài tập).
-- ⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình: màn dùng lại `fn_kho_tag_cua_ma` / `fn_kho_tag_gan` / `fn_kho_can_lam_lai` (§17) — không có ở đây.

-- ── 1. Ứng viên thứ hai ──────────────────────────────────────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['dai', 'hgt', 'khtn', 'vatly', 'hoahoc'] loop
    execute format('alter table public.%I add column if not exists dang_bai_id_2 text, add column if not exists ly_do_2 text', t || '_bdm_de_xuat');
    if not exists (select 1 from pg_constraint where conname = t || '_bdm_de_xuat_dang2_khac') then
      execute format('alter table public.%I add constraint %I check (dang_bai_id_2 is null or dang_bai_id_2 <> dang_bai_id)',
                     t || '_bdm_de_xuat', t || '_bdm_de_xuat_dang2_khac');
    end if;
    execute format('comment on column public.%I.dang_bai_id_2 is %L', t || '_bdm_de_xuat',
                   'Ứng viên THỨ HAI khi Claude phân vân 2 dạng (Thùy 08/12). NULL = chỉ có một ứng viên. Người chọn trên màn đề.');
  end loop;
end $$;

-- Tra "câu lớp chép từ câu nào" theo mã câu nguồn (hàm đọc tra từng câu của đề) — K24.
create index if not exists dai_cau_lop_nguon_idx on public.dai_cau_lop (nguon_ma_cau) where nguon_ma_cau is not null and xoa_at is null;

-- ── 2. ĐỌC ───────────────────────────────────────────────────────────────────────────────────────────────────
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
    -- đề xuất của Claude: tối đa 2 ứng viên (thứ tự: chính, phụ)
    left join lateral (
      select jsonb_agg(jsonb_build_object('id', d.id, 'ten', d.ten, 'nhom', n.ten, 'chu_de', cd.ten, 'chac', e.chac, 'ly_do', e.ly_do) order by e.tt) as ds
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
  'Màn đề ở Kho đề thi (spec-kho-cau-hoi §18): mỗi câu — dạng đang gán, đề xuất của Claude (≤ 2), đang ở kho nào (SUY), ai duyệt, người xem có được duyệt không. 8 cột đầu = fn_de_thi_dang_moi.';

-- ── 3. GHI ───────────────────────────────────────────────────────────────────────────────────────────────────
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
    if v_kho <> 'dai' then raise exception 'Hình giải tích chưa có Kho trên lớp'; end if;
    if v_loai = 'dung_sai' then raise exception 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được'; end if;
    if p_vai is null or p_vai not in ('giang', 'luyen') then raise exception 'Chọn vai: bài Giảng hoặc bài Luyện trên lớp'; end if;
    select cd.khoi into v_khoi_dang
      from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where d.id = p_dang and cd.nhanh = 'toan';
    if v_khoi_dang is null then raise exception 'Dạng bài % không thuộc bản đồ mới (Đại số)', p_dang; end if;
    if not public._truong_khoi_tro_len(tl.mon, v_khoi_dang) then
      raise exception 'Chỉ trưởng khối % khối % (hoặc cấp trên) được đưa câu lên Kho trên lớp của dạng này', tl.mon, v_khoi_dang;
    end if;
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

comment on function public.fn_de_thi_duyet_vao_kho(uuid, text, text, text, text) is
  'Màn đề ở Kho đề thi (spec-kho-cau-hoi §18): người chọn dạng + kho đích (bai_tap | test | lop) rồi Duyệt ⇒ câu vào thẳng kho đó. Cổng: trưởng khối đúng khối trở lên. Trả dòng fn_de_thi_duyet_kho của đúng câu đó.';
