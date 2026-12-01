-- ============================================================================
-- BẢN NHÁP — CHƯA ÁP. Để ở docs/ (KHÔNG ở supabase/migrations/) vì checkout dùng chung: phiên khác chạy `npm run migrate`
-- sẽ áp mọi file .sql đang treo trong thư mục migrations. Khi Thùy cho phép: `npm run new-migration kho_test_bang_ham`,
-- chép thân file này sang, chạy thử trong giao dịch rồi ROLLBACK, sau đó áp bằng `node scripts/migrate.mjs --only <file>`.
-- ----------------------------------------------------------------------------
-- kho_test_bang_ham  (đợt 1 của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12: mỗi dạng bài của Đại · Hình–Học · Hình–Luyện cần thêm một KHO TEST bên cạnh Kho trên lớp và Kho bài tập —
--   "chuyên dùng để tạo các bài Test… ET, MT sẽ ưu tiên lấy từ kho này trước"; và "câu nào đã từng ở trong bài test thì rơi luôn
--   vào kho test". Trưởng khối trở lên chọn bài cho vào / bỏ ra.
--   Kho Test là DẤU trên câu đang ở kho bài tập (một bảng nối dùng chung có cột kho — CLAUDE.md §1.6), KHÔNG phải bảng câu riêng
--   kiểu dai_cau_lop: kho trên lớp chép sang mã mới được vì không đo; câu test là câu được ĐO nhiều nhất — chép sang bảng khác thì
--   chấm, mastery, form trắc nghiệm, bản sao cho mã đề 2/3, báo sai, in đều phải học bảng mới, và bản gốc vẫn nằm lại kho luyện.
--   Hai nguồn, hai đơn vị (Thùy chọn phương án B): 'chon' = người chọn ⇒ dòng mang MÃ GỐC CỦA HỌ, cả họ gốc–bản sao là câu test;
--   'bai_test' = tự rơi vì đã nằm trong đề ⇒ dòng mang ĐÚNG đơn vị đã thi, bản sao chưa thi ở lại kho luyện.
--   Đợt này chỉ có: bảng + cho vào / bỏ ra bằng tay + đếm. Tự rơi, ưu tiên ở ET/MT, rút khỏi luyện là các đợt sau (§16.3).
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Migration này không xoá / sửa dữ liệu nào (1 bảng mới + 4 hàm mới). Khi fn_kho_test_gan ĐƯỢC GỌI với p_bat = false: xoá dòng
--   DẤU của câu đó trong kho_test_cau (đúng thiết kế "bỏ ra = không còn dòng", như gỡ nhãn lọc); câu hỏi không bị đụng.
-- ============================================================================

-- ── 1. Bảng dấu ────────────────────────────────────────────────────────────────────────────────────────────────
create table public.kho_test_cau (
  kho         text not null check (kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen')),
  ma          text not null check (btrim(ma) <> ''),      -- 'chon': mã gốc của HỌ · 'bai_test': đúng đơn vị đã thi (spec §16.2)
  nguon       text not null check (nguon in ('chon', 'bai_test')),
  mon         text not null check (mon <> ''),
  boi         uuid,                                       -- nhan_su.id người chọn (không FK: chỉ để hiện / truy vết)
  tai_lieu_id uuid,                                       -- bài test đầu tiên làm câu rơi vào (không FK: tài liệu có thể bị xoá)
  at          timestamptz not null default now(),
  primary key (kho, ma, nguon),
  check ((nguon = 'chon') = (boi is not null)),           -- NULL = "không áp dụng", không phải "chưa biết" (CLAUDE.md §1.5)
  check ((nguon = 'bai_test') = (tai_lieu_id is not null))
);
comment on table public.kho_test_cau is 'Kho Test: dấu trên câu đang ở kho bài tập. nguon chon = người chọn (ma = mã gốc của họ gốc–bản sao) · bai_test = tự rơi vì đã nằm trong bài test (ma = đúng đơn vị đã thi). Bỏ ra = xoá dòng. Ghi chỉ qua hàm (Thùy 01/12, spec-kho-cau-hoi §16).';
alter table public.kho_test_cau enable row level security;
-- Chỉ nhân sự ĐỌC; không có policy ghi ⇒ mọi lệnh ghi đi qua hàm có cổng bên dưới.
create policy kho_test_cau_nhan_su_doc on public.kho_test_cau for select to authenticated using ((select public.la_thanh_vien()));

-- ── 2. Kho nào thuộc môn nào (một chỗ; mở kho mới = thêm nhánh ở đây + nới CHECK của bảng) ─────────────────────────
create function public._kho_test_mon(p_kho text) returns text
language sql immutable as $$
  select case when p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen') then 'Toán' end
$$;

-- ── 3. Quy một mã bất kì của bài (mã câu / mã bản sao / mã ý / mã bài) về đơn vị của Kho Test ──────────────────────
-- goc = mã gốc của họ (dòng 'chon') · thi = đơn vị đã thi (dòng 'bai_test') · khoi = khối để xét quyền ·
-- loi = vì sao CHƯA cho vào được (NULL = đủ điều kiện). Không thấy bài ⇒ goc NULL.
create function public._kho_test_don_vi(p_kho text, p_ma text, out goc text, out thi text, out khoi text, out loi text)
language plpgsql stable set search_path to 'public' as $$
declare v_c jsonb; v_g jsonb; v_bai text; v_n integer; v_xau integer; v_co_dang boolean := false;
begin
  if p_kho in ('dai', 'hgt') then
    execute format('select jsonb_build_object(''ma_cau'', c.ma_cau, ''cha'', c.parent_ma_cau) from %I c where c.ma_cau = $1', p_kho || '_cau_hoi')
      into v_c using p_ma;
    if v_c is null then loi := format('không thấy câu %s trong kho', p_ma); return; end if;
    thi := v_c->>'ma_cau';
    goc := coalesce(v_c->>'cha', v_c->>'ma_cau');
    execute format('select jsonb_build_object(''kho_chuan'', c.kho_chuan, ''rac'', c.xoa_at is not null, ''dang_cu'', c.dang_chinh) from %I c where c.ma_cau = $1', p_kho || '_cau_hoi')
      into v_g using goc;
    -- khối: theo dạng bài bản đồ mới của câu gốc; câu Đúng/Sai theo chủ đề kho Đ/S; chưa có ⇒ khối của dạng cũ (chỉ để xét quyền)
    select cd.khoi into khoi
      from kho_cau_dang k join dai_bdm_dang_bai d on d.id = k.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where k.kho = p_kho and k.ma_cau = goc and k.nguon = 'gan_cau';
    if khoi is null then
      execute format('select cd.khoi from %I s join dai_bdm_chu_de cd on cd.id = s.chu_de_id where s.ma_cau = $1', p_kho || '_bdm_kho_ds') into khoi using goc;
    end if;
    v_co_dang := khoi is not null;
    if khoi is null and v_g is not null then
      execute format('select b.khoi from %I b where b.ma_dang = $1', p_kho || '_ban_do') into khoi using v_g->>'dang_cu';
    end if;
    loi := case when v_g is null or (v_g->>'rac')::boolean then 'câu gốc đã vào kho rác'
                when not coalesce((v_g->>'kho_chuan')::boolean, false) then 'câu chưa vào kho chuẩn'
                when not v_co_dang then 'câu chưa có dạng bài' end;

  elsif p_kho = 'hinh_hoc' then
    select coalesce(c.bai_y, c.parent_ma_cau, c.ma_cau), coalesce(c.bai_y, c.ma_cau), c.dang_chinh into goc, thi, v_bai
      from hinh_hoc_cau_hoi c where c.ma_cau = p_ma;
    if goc is null then
      select y.ma_bai_y, y.ma_bai_y, y.dang_chinh into goc, thi, v_bai from hinh_hoc_bai_y y where y.ma_bai_y = p_ma;
    end if;
    if goc is null then loi := format('không thấy bài %s trong kho', p_ma); return; end if;
    select b.khoi into khoi from hinh_hoc_bai b where b.ma_bai = v_bai;
    -- mọi câu còn sống của bài (các ý của bài nhiều ý, hoặc chính câu gốc) phải ở kho chuẩn
    select count(*), count(*) filter (where not c.kho_chuan) into v_n, v_xau
      from hinh_hoc_cau_hoi c where c.xoa_at is null and (c.bai_y = goc or (c.bai_y is null and c.ma_cau = goc));
    loi := case when v_n = 0 then 'bài đã vào kho rác'
                when v_xau > 0 then 'bài còn ý chưa vào kho chuẩn'
                when khoi is null then 'bài chưa thuộc bài học nào' end;

  elsif p_kho = 'hinh_luyen' then
    select b.ma_bai, b.ma_bai, b.khoi,
           case when b.bo_qua_at is not null then 'bài đã bị bỏ qua' when not b.da_duyet then 'bài chưa duyệt' when b.khoi is null then 'bài chưa có khối' end
      into goc, thi, khoi, loi from hinh_bai b where b.ma_bai = p_ma;
    if goc is null then loi := format('không thấy bài %s trong kho', p_ma); end if;

  else
    loi := format('Kho Test chưa mở cho kho %s', p_kho);
  end if;
end $$;

-- ── 4. Cho vào / bỏ ra (màn kho gọi). Trưởng khối ĐÚNG KHỐI của từng bài trở lên — cùng cổng với duyệt câu vào kho. ──────
-- Trả {'ok': [{ma, goc}], 'loi': [{ma, loi}]}: bài nào vướng thì từ chối RIÊNG bài đó, bài khác trong lượt vẫn làm.
create function public.fn_kho_test_gan(p_kho text, p_ma text[], p_bat boolean) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare
  v_mon text := public._kho_test_mon(p_kho); v_nguoi uuid := public.current_nhan_su_id();
  m text; d record; v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if v_mon is null then raise exception 'Kho Test chưa mở cho kho %.', p_kho; end if;
  if p_bat is null then raise exception 'Thiếu lệnh: cho vào hay bỏ ra.'; end if;
  if coalesce(cardinality(p_ma), 0) = 0 then raise exception 'Chưa chọn bài nào.'; end if;
  if cardinality(p_ma) > 200 then raise exception 'Mỗi lượt tối đa 200 bài.'; end if;

  for m in select distinct btrim(x) from unnest(p_ma) x where btrim(coalesce(x, '')) <> '' loop
    select * into d from public._kho_test_don_vi(p_kho, m);
    if d.goc is null then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', d.loi);
    elsif d.khoi is null or not public._truong_khoi_tro_len(v_mon, d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi',
        case when d.khoi is null then coalesce(d.loi, 'không xác định được khối của bài')
             else format('chỉ trưởng khối %s khối %s (hoặc cấp trên) được cho vào / bỏ ra khỏi Kho Test', v_mon, d.khoi) end);
    elsif p_bat then
      if d.loi is not null then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', d.loi);
      else
        insert into kho_test_cau (kho, ma, nguon, mon, boi) values (p_kho, d.goc, 'chon', v_mon, v_nguoi) on conflict do nothing;
        v_ok := v_ok || jsonb_build_object('ma', m, 'goc', d.goc);
      end if;
    else
      -- bỏ ra: dấu người chọn của cả họ + dấu tự rơi của đúng bài này (bản sao khác đã thi giữ dấu của nó)
      delete from kho_test_cau t
       where t.kho = p_kho and ((t.nguon = 'chon' and t.ma = d.goc) or (t.nguon = 'bai_test' and t.ma = d.thi));
      v_ok := v_ok || jsonb_build_object('ma', m, 'goc', d.goc);
    end if;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- ── 5. Đếm theo nút bản đồ của MỘT khối (bản đồ biết dạng nào chưa có bài Kho Test) ────────────────────────────────
-- nut = id dạng bài (dai · hgt) · mã bài học (hinh_hoc) · id mô hình (hinh_luyen). so = số đơn vị mang dấu · so_chon = số do người chọn.
-- Đi từ bảng dấu (hẹp) sang kho_cau_dang (hẹp) — không đọc dòng rộng của bảng câu Đại. Câu Đúng/Sai (không có dạng bài) không vào đây.
create function public.fn_kho_test_dem(p_mon text, p_khoi text) returns table (kho text, nut text, so integer, so_chon integer)
language sql stable set search_path to 'public' as $$
  with x as (
    select t.kho, t.ma, t.nguon, k.dang_bai_id as nut
      from kho_test_cau t
      join kho_cau_dang k on k.kho = t.kho and k.ma_cau = t.ma and k.nguon = 'gan_cau'
      join dai_bdm_dang_bai d on d.id = k.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
     where t.mon = p_mon and t.kho in ('dai', 'hgt') and cd.khoi = p_khoi
    union all
    select t.kho, t.ma, t.nguon, b.ma_bai
      from kho_test_cau t
      join hinh_hoc_bai b on b.ma_bai = coalesce((select y.dang_chinh from hinh_hoc_bai_y y where y.ma_bai_y = t.ma),
                                                 (select c.dang_chinh from hinh_hoc_cau_hoi c where c.ma_cau = t.ma))
     where t.mon = p_mon and t.kho = 'hinh_hoc' and b.khoi = p_khoi
    union all
    select t.kho, t.ma, t.nguon, hb.mo_hinh_id::text
      from kho_test_cau t join hinh_bai hb on hb.ma_bai = t.ma
     where t.mon = p_mon and t.kho = 'hinh_luyen' and hb.khoi = p_khoi and hb.mo_hinh_id is not null
  )
  select x.kho, x.nut, count(distinct x.ma)::integer, (count(*) filter (where x.nguon = 'chon'))::integer from x group by 1, 2
$$;

-- Hàm nội bộ không phải cửa của màn ⇒ thu quyền gọi của người đăng nhập (fn_kho_test_gan chạy quyền chủ nên vẫn gọi được).
revoke execute on function public._kho_test_mon(text), public._kho_test_don_vi(text, text) from public, anon, authenticated;
revoke execute on function public.fn_kho_test_gan(text, text[], boolean), public.fn_kho_test_dem(text, text) from public, anon;
grant execute on function public.fn_kho_test_gan(text, text[], boolean), public.fn_kho_test_dem(text, text) to authenticated;
