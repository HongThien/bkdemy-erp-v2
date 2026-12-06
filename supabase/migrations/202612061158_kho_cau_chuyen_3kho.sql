-- ⇄ Chuyển kho giữa Kho trên lớp · Kho bài tập · Kho Test (spec-kho-cau-hoi.md §17.4 — Thùy chốt 05/12, Hình "chuyển cả chuỗi" 06/12) — đợt T3.
--
-- MỘT cửa: fn_kho_cau_chuyen_3kho(kho, ma[], dich, vai?)
--   kho  = kho NGUỒN theo mã tag §17: 'dai' · 'hgt' · 'hinh_hoc' · 'hinh_luyen' (kho luyện — Bài tập hoặc Test) · 'dai_lop' · 'hinh_hoc_lop' (Kho trên lớp)
--   dich = 'bai_tap' · 'test' · 'lop';  vai = 'giang' | 'luyen' (bắt buộc khi dich = 'lop')
--   Trả {ok: [{ma, ma_moi: text[]}], loi: [{ma, loi}]} — câu vướng bị từ chối RIÊNG, câu khác trong lô vẫn đi (khuôn §15).
--
-- Ba đường:
--   Bài tập ⇄ Test   — giữ mã, bật / tắt dấu kho_test_cau 'chon' (gọi thẳng fn_kho_test_gan, cùng cổng + cùng đơn vị §16).
--   Bài tập/Test → Trên lớp (Đại · Hình–Học) — câu mới LOP…/HHL… cuối chuỗi vai đã chọn, nhớ nguon_ma_cau; câu cũ vào kho rác + bỏ dấu Kho Test.
--        Hình–Học bài nhiều ý: CẢ CHUỖI (mọi ý còn sống, thứ tự nhãn ý) thành các HHL liền nhau; một ý vướng ⇒ từ chối cả chuỗi.
--        Rào: câu chưa dùng ở đâu (danh sách §15), không bản sao, không cụm, không form TN / điền ô, không nhận xét đang chờ xử lý.
--   Trên lớp → Bài tập / Test — câu mới T1…/T3…/HHC…, gán dạng bài của câu lớp, NGƯỜI CHUYỂN = NGƯỜI DUYỆT (da_duyet, duyet_nguon 'nguoi', duyet_boi);
--        cần đủ đáp án (_bdm_du_dap_an); câu lớp cũ vào kho rác. Đi Test ⇒ bật dấu 'chon' trong CÙNG giao dịch.
--        Câu HHL tách từ bài nhiều ý (nguon_ma_cau là một ý) ⇒ CHƯA chuyển ngược (thà từ chối còn hơn dựng sai chuỗi).
-- Đi theo câu: dấu ⭐ (đổi khoá) · nhãn nguồn hình · lệnh vẽ hình. Sổ mã cũ → mới: kho_cau_chuyen_kho (nới CHECK).
-- Quyền: trưởng khối Toán đúng khối của từng câu trở lên (_truong_khoi_tro_len), xét từng câu.

-- 1) Nới CHECK sổ chuyển kho + nhãn nguồn hình / lệnh vẽ (thêm kho của Kho trên lớp Đại)
alter table kho_cau_chuyen_kho drop constraint kho_cau_chuyen_kho_kho_cu_check,
  add constraint kho_cau_chuyen_kho_kho_cu_check check (kho_cu in ('dai', 'hgt', 'dai_lop', 'hinh_hoc', 'hinh_hoc_lop'));
alter table kho_cau_chuyen_kho drop constraint kho_cau_chuyen_kho_kho_moi_check,
  add constraint kho_cau_chuyen_kho_kho_moi_check check (kho_moi in ('dai', 'hgt', 'dai_lop', 'hinh_hoc', 'hinh_hoc_lop'));
alter table kho_hinh_nguon drop constraint kho_hinh_nguon_kho_check,
  add constraint kho_hinh_nguon_kho_check check (kho in ('dai', 'hgt', 'dai_lop', 'hinh_hoc', 'hinh_hoc_lop', 'hinh_luyen', 'hinh_luyen_y'));
alter table kho_hinh_lenh_ve drop constraint kho_hinh_lenh_ve_kho_check,
  add constraint kho_hinh_lenh_ve_kho_check check (kho in ('dai', 'hgt', 'dai_lop', 'hinh_hoc', 'hinh_hoc_lop', 'hinh_luyen', 'hinh_luyen_y'));

-- 2) Câu kho luyện đang vướng ở đâu — MỘT lượt cho cả lô (danh sách §15, bỏ "đã xếp dạng bài" vì đó chính là chỗ câu đang đứng)
create or replace function public._kho3_vuong(p_tbl text, p_ma text[])
returns jsonb language plpgsql stable set search_path = public as $$
declare v_sql text; v jsonb; v_nx text := case p_tbl when 'dai' then 'toan' else p_tbl end;
begin
  v_sql := $q$
    select coalesce(jsonb_object_agg(y.ma_cau, y.ly_do), '{}'::jsonb) from (
      select x.ma_cau, string_agg(distinct x.o, ' · ') as ly_do from (
        select b.ma_cau, 'đã nằm trong bài trên app'::text as o from bai_test_cau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ô chấm của buổi học' from gami_session_problems b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có điểm bài tập' from bt_grades b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã nằm trong ca test' from ca_test_cau b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (đấu trường)' from dtv_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)
        union all select b.ma_cau, 'đã được dùng (đấu trường)' from dtv_cau_log b where b.ma_cau = any($1)
        union all select u.ma, 'đã được dùng (game tăng tốc)' from nt_tang_toc_de b cross join lateral unnest(b.ma_cau) u(ma) where b.ma_cau && $1 and u.ma = any($1)
        union all select b.ma_cau, 'học sinh đã tự luyện câu này' from tu_luyen_dang_lan b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có đáp án chấp nhận thêm' from question_accepted_answers b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có lượt máy chấm' from tln_ai_cham_log b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có báo lỗi của học sinh' from bai_cau_bao_loi b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong mẫu đo tỉ lệ lọt' from kho_do_lot b where b.ma_cau = any($1)
        union all select t.ma_cau, 'đang nằm trong tài liệu «' || left(d.ten, 60) || '»'
                    from tai_lieu_cau t join tai_lieu_phan p on p.id = t.phan_id join tai_lieu d on d.id = p.tai_lieu_id where t.ma_cau = any($1)
        union all select n.ma, 'đang có nhận xét / 🔁 / 🖼 chờ xử lý' from kho_nhan_xet n
                   where n.doi_tuong = 'cau' and n.mon = $2 and n.ma = any($1)
                     and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)
        union all select b.ma_cau, 'đã có form trắc nghiệm' from %1$s_cau_form_tn b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang có yêu cầu giải' from %1$s_cau_hoi_yeu_cau_giai b where b.ma_cau = any($1)
        union all select b.parent_ma_cau, 'có bản sao' from %1$s_cau_hoi b where b.parent_ma_cau = any($1) and b.xoa_at is null
        union all select b.nguon_ma_cau, 'đã có bản chép ở Kho trên lớp (📋)' from %1$s_cau_lop b where b.nguon_ma_cau = any($1) and b.xoa_at is null
  $q$;
  if p_tbl = 'dai' then
    v_sql := v_sql || $q$
        union all select coalesce(b.ma_cau_dai, b.ma_cau_hgt), 'đang nằm trong đề thi kiểu cũ' from toan_de_thi_cau b where b.ma_cau_dai = any($1) or b.ma_cau_hgt = any($1)
        union all select b.ma_cau, 'đã qua kiểm mẫu phân dạng' from dai_bdm_kiem_mau b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai xếp theo chủ đề' from dai_bdm_kho_ds b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã có form điền ô' from dai_cau_form_dien b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đã gắn bổ đề' from dai_cau_bo_de b where b.ma_cau = any($1)
        union all select b.ma_cau, 'đang nằm trong đề xuất câu' from dai_de_xuat_cau b where b.ma_cau = any($1)
        union all select b.ma_cau_goc, 'đang có yêu cầu sinh bản sao' from dai_cau_hoi_yeu_cau_clone b where b.ma_cau_goc = any($1)
        union all select b.parent_ma_cau, 'đang có bản sao chờ duyệt' from dai_cau_hoi_clone_cho_duyet b where b.parent_ma_cau = any($1)
    $q$;
  else
    v_sql := v_sql || $q$
        union all select b.ma_cau, 'đã có sơ đồ lời giải' from hinh_hoc_cau_so_do b where b.ma_cau = any($1)
        union all select b.ma_cau, 'câu Đúng/Sai xếp theo chủ đề' from hinh_hoc_kho_ds b where b.ma_cau = any($1)
    $q$;
  end if;
  v_sql := v_sql || ' ) x where x.ma_cau is not null group by 1 ) y';
  execute format(v_sql, p_tbl) into v using p_ma, v_nx;
  return v;
end $$;

-- 3) Bài tập / Test → Trên lớp: MỘT đơn vị (câu đơn hoặc cả chuỗi Hình). Lỗi ⇒ raise (người gọi bắt, từ chối riêng đơn vị đó).
create or replace function public._kho3_vao_lop(p_kho text, p_ma text, p_vai text, p_nguoi uuid, p_vuong jsonb, p_ds text[], p_goc text, p_khoi text)
returns text[] language plpgsql set search_path = public as $$
declare
  v_lop text := p_kho || '_cau_lop'; v_kho_lop text := p_kho || '_lop';
  v_c jsonb; v_dang text; v_tt int; m text; v_moi text; v_out text[] := '{}'; v_vuong text;
begin
  -- rào cho CẢ đơn vị trước khi ghi gì
  select string_agg(x || ' ' || (p_vuong->>x), '; ') into v_vuong from unnest(p_ds) x where p_vuong ? x;
  if v_vuong is not null then
    raise exception '% % — câu đã dùng không đổi mã; dùng 📋 Chép lên Kho trên lớp (câu cũ ở lại).',
      case when cardinality(p_ds) > 1 then 'Chuỗi ' || p_goc || ' có ý vướng:' else 'Câu' end, v_vuong;
  end if;
  foreach m in array p_ds loop
    execute format('select to_jsonb(c) from %I c where c.ma_cau = $1 for update', p_kho || '_cau_hoi') into v_c using m;
    if v_c is null or v_c->>'xoa_at' is not null then raise exception 'Câu % không còn trong kho.', m; end if;
    if v_c->>'parent_ma_cau' is not null then raise exception 'Câu % là bản sao của % — chỉ chuyển câu gốc.', m, v_c->>'parent_ma_cau'; end if;
    if v_c->>'ma_cum' is not null then raise exception 'Câu % đang thuộc cụm %.', m, v_c->>'ma_cum'; end if;
    if v_c->>'loai_cau' = 'dung_sai' then raise exception 'Câu % là câu Đúng/Sai — Kho trên lớp chưa nhận.', m; end if;
  end loop;
  if p_kho = 'dai' then
    select g.dang_bai_id into v_dang from dai_bdm_gan_cau g where g.ma_cau = p_ds[1];
    if v_dang is null then raise exception 'Câu % chưa có dạng bài.', p_ds[1]; end if;
  else
    select c.dang_chinh into v_dang from hinh_hoc_cau_hoi c join hinh_hoc_bai b on b.ma_bai = c.dang_chinh where c.ma_cau = p_ds[1];
    if v_dang is null then raise exception 'Câu % chưa thuộc bài học nào.', p_ds[1]; end if;
  end if;

  execute format('select coalesce(max(thu_tu), -1) from %I where dang_bai_id = $1 and vai = $2 and xoa_at is null', v_lop)
    into v_tt using v_dang, p_vai;
  foreach m in array p_ds loop
    v_tt := v_tt + 1;
    execute format($q$insert into %I (dang_bai_id, vai, thu_tu, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, nguon_ma_cau)
                      select $2, $3, $4, case when q.loai_cau in ('tu_luan', 'trac_nghiem', 'tra_loi_ngan') then q.loai_cau else 'tu_luan' end,
                             q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.anh_dap_an, q.ma_cau
                        from %I q where q.ma_cau = $1 returning ma_cau$q$, v_lop, p_kho || '_cau_hoi')
      into v_moi using m, v_dang, p_vai, v_tt;
    v_out := v_out || v_moi;
    -- nhãn nguồn hình · lệnh vẽ của đúng câu này đi theo
    update kho_hinh_nguon h set kho = v_kho_lop, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = m;
    update kho_hinh_lenh_ve h set kho = v_kho_lop, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = m;
    insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi) values ('Toán', p_khoi, p_kho, m, v_kho_lop, v_moi, p_nguoi);
  end loop;

  -- ⭐ của đơn vị (khoá = mã gốc họ / mã bài) ⇒ mỗi câu lớp mới một dấu
  insert into kho_cau_tag (kho, ma, tag, mon, boi, at)
  select v_kho_lop, x, t.tag, t.mon, t.boi, t.at from kho_cau_tag t cross join unnest(v_out) x where t.kho = p_kho and t.ma = p_goc;
  delete from kho_cau_tag t where t.kho = p_kho and t.ma = p_goc;
  -- rời Kho Test (dấu người chọn; câu đã thi thì đã bị chặn ở rào)
  delete from kho_test_cau t where t.kho = p_kho and t.ma = p_goc and t.nguon = 'chon';
  -- câu cũ vào kho rác, ghi rõ để không ai khôi phục thành câu trùng (Hình: bài nhiều ý hết ý sống ⇒ tự ẩn, không đụng hinh_hoc_bai_y)
  execute format($q$update %I set xoa_at = now(), kiem_may_ghi = concat_ws(' · ', $2, kiem_may_ghi) where ma_cau = any($1) and xoa_at is null$q$, p_kho || '_cau_hoi')
    using p_ds, format('chuyển kho: đã sang Kho trên lớp mã %s — KHÔNG khôi phục', array_to_string(v_out, ', '));
  return v_out;
end $$;

-- 4) Trên lớp → Bài tập / Test: MỘT câu lớp. Trả mã mới.
create or replace function public._kho3_ra_lop(p_kho text, p_ma text, p_test boolean, p_nguoi uuid)
returns text language plpgsql set search_path = public as $$
declare
  l record; v_t text; v_khoi text; v_chu_de text; v_nhanh text; v_cho text; v_co boolean; v_seq int; v_moi text; v_md jsonb; v_r jsonb;
begin
  if p_kho = 'dai_lop' then
    select * into l from dai_cau_lop where ma_cau = p_ma for update;
  else
    select * into l from hinh_hoc_cau_lop where ma_cau = p_ma for update;
  end if;
  if not found then raise exception 'Không thấy câu % ở Kho trên lớp.', p_ma; end if;
  if l.xoa_at is not null then raise exception 'Câu % đang ở kho rác.', p_ma; end if;
  if not public._bdm_du_dap_an(l.loai_cau, l.dap_an, l.menh_de, l.loi_giai) then
    raise exception 'Câu % chưa đủ đáp án / lời giải — sửa ở Kho trên lớp trước (người chuyển ký duyệt).', p_ma;
  end if;

  if p_kho = 'dai_lop' then
    select cd.khoi, cd.id, cd.nhanh into v_khoi, v_chu_de, v_nhanh
      from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where d.id = l.dang_bai_id;
    if v_khoi is null then raise exception 'Câu %: dạng bài % không còn trên bản đồ.', p_ma, l.dang_bai_id; end if;
    v_t := case v_nhanh when 'toan' then 'dai' when 'hgt' then 'hgt' end;
    if v_t is null then raise exception 'Câu %: nhánh % chưa có kho bài tập.', p_ma, v_nhanh; end if;
    if not public._truong_khoi_tro_len('Toán', v_khoi) then raise exception 'Chỉ trưởng khối Toán khối % (hoặc cấp trên) được chuyển câu %.', v_khoi, p_ma; end if;
    v_cho := public._kho_dang_cho(v_t, v_khoi);
    execute format('select exists (select 1 from %I where ma_dang = $1)', v_t || '_ban_do') into v_co using v_cho;
    if not v_co then raise exception 'Khối % chưa có dạng chờ % ở kho %.', v_khoi, v_cho, v_t; end if;
    -- mã: cùng hai khoá + cùng cách đếm với fn_bdm_nhap_cau / _kho_cau_chuyen_kho (mã không cấp lại, tính cả kho rác)
    perform pg_advisory_xact_lock(hashtextextended('macau:' || v_t || ':' || v_cho, 0));
    perform pg_advisory_xact_lock(hashtext(v_t || '_cau_hoi:' || v_cho));
    execute format($q$select coalesce(max(substr(ma_cau, length($1) + 1)::int), 0) from %I
                      where ma_cau like $1 || '%%' and substr(ma_cau, length($1) + 1) ~ '^[0-9]+$'$q$, v_t || '_cau_hoi') into v_seq using v_cho;
    v_moi := v_cho || lpad((v_seq + 1)::text, greatest(3, length((v_seq + 1)::text)), '0');
    if l.loai_cau = 'dung_sai' then
      select coalesce(jsonb_agg(e || jsonb_build_object('ma_dang', v_cho) order by o), '[]'::jsonb) into v_md
        from jsonb_array_elements(coalesce(l.menh_de, '[]'::jsonb)) with ordinality t(e, o);
    end if;
    execute format($q$insert into %I (ma_cau, dang_chinh, loai_cau, noi_dung, dap_an, loi_giai, lua_chon, menh_de, anh_de, anh_dap_an, nguon, nguon_giai)
                      values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'le', 'nguoi')$q$, v_t || '_cau_hoi')
      using v_moi, v_cho, l.loai_cau, l.noi_dung, case when l.loai_cau = 'dung_sai' then null else l.dap_an end, l.loi_giai,
            case when jsonb_typeof(l.lua_chon) = 'array' then l.lua_chon end, v_md, l.anh_de, l.anh_dap_an;
    if l.loai_cau = 'dung_sai' then
      execute format($q$insert into %I (ma_cau, chu_de_id, nguon) values ($1, $2, 'nguoi')$q$, v_t || '_bdm_kho_ds') using v_moi, v_chu_de;
    else
      perform public._bdm_nguoi_gan_cau(v_t, v_moi, l.dang_bai_id);
    end if;
    -- người chuyển = người duyệt (Thùy 05/12)
    execute format($q$update %I set da_duyet = true, duyet_nguon = 'nguoi', duyet_boi = $2, duyet_at = now() where ma_cau = $1$q$, v_t || '_cau_hoi')
      using v_moi, p_nguoi;
  else
    select b.khoi into v_khoi from hinh_hoc_bai b where b.ma_bai = l.dang_bai_id;
    if v_khoi is null then raise exception 'Câu %: bài học % không còn / chưa có khối.', p_ma, l.dang_bai_id; end if;
    if not public._truong_khoi_tro_len('Toán', v_khoi) then raise exception 'Chỉ trưởng khối Toán khối % (hoặc cấp trên) được chuyển câu %.', v_khoi, p_ma; end if;
    if l.loai_cau = 'dung_sai' then raise exception 'Câu % là câu Đúng/Sai — kho Hình–Học xếp Đ/S theo chủ đề, chưa chuyển được.', p_ma; end if;
    if exists (select 1 from hinh_hoc_cau_hoi q where q.ma_cau = l.nguon_ma_cau and q.bai_y is not null) then
      raise exception 'Câu % tách từ bài nhiều ý % — chưa chuyển ngược được (không dựng lại chuỗi từ từng câu).', p_ma,
        (select q.bai_y from hinh_hoc_cau_hoi q where q.ma_cau = l.nguon_ma_cau);
    end if;
    v_t := 'hinh_hoc';
    insert into hinh_hoc_cau_hoi (dang_chinh, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an, nguon, nguon_giai,
                                  da_duyet, duyet_nguon, duyet_boi, duyet_at)
    values (l.dang_bai_id, l.loai_cau, l.noi_dung, case when jsonb_typeof(l.lua_chon) = 'array' then l.lua_chon end, l.menh_de,
            l.dap_an, l.loi_giai, l.anh_de, l.anh_dap_an, 'le', 'nguoi', true, 'nguoi', p_nguoi, now())
    returning ma_cau into v_moi;
  end if;

  if p_test then
    v_r := public.fn_kho_test_gan(v_t, array[v_moi], true);
    if jsonb_array_length(v_r->'loi') > 0 then raise exception 'Câu %: không vào được Kho Test — %', p_ma, v_r->'loi'->0->>'loi'; end if;
  end if;

  update kho_cau_tag t set kho = v_t, ma = v_moi where t.kho = p_kho and t.ma = p_ma;
  update kho_hinh_nguon h set kho = v_t, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = p_ma;
  update kho_hinh_lenh_ve h set kho = v_t, ma_cau = v_moi where h.kho = p_kho and h.ma_cau = p_ma;
  execute format($q$update %I set xoa_at = now(), ghi_chu = concat_ws(' · ', $2, ghi_chu) where ma_cau = $1$q$,
                 case p_kho when 'dai_lop' then 'dai_cau_lop' else 'hinh_hoc_cau_lop' end)
    using p_ma, format('chuyển kho: đã sang %s mã %s — KHÔNG khôi phục', case when p_test then 'Kho Test' else 'Kho bài tập' end, v_moi);
  insert into kho_cau_chuyen_kho (mon, khoi, kho_cu, ma_cu, kho_moi, ma_moi, nguoi) values ('Toán', v_khoi, p_kho, p_ma, v_t, v_moi, p_nguoi);
  return v_moi;
end $$;

-- 5) Cửa duy nhất
create or replace function public.fn_kho_cau_chuyen_3kho(p_kho text, p_ma text[], p_dich text, p_vai text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_nguoi uuid := public.current_nhan_su_id();
  v_ma text[]; m text; d record; v_r jsonb; v_moi text; v_moi_ds text[];
  v_dv jsonb := '[]'::jsonb; v_tat text[] := '{}'; v_da text[] := '{}'; v_vuong jsonb; u jsonb; v_ds text[];
  v_ok jsonb := '[]'::jsonb; v_loi jsonb := '[]'::jsonb;
begin
  if v_nguoi is null then raise exception 'Chỉ nhân sự.'; end if;
  if p_kho is null or p_kho not in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen', 'dai_lop', 'hinh_hoc_lop') then
    raise exception 'Chuyển kho chưa mở cho kho %.', coalesce(p_kho, '∅');
  end if;
  if p_dich is null or p_dich not in ('bai_tap', 'test', 'lop') then raise exception 'Kho đích phải là bai_tap · test · lop.'; end if;
  if p_dich = 'lop' and coalesce(p_vai, '') not in ('giang', 'luyen') then raise exception 'Sang Kho trên lớp phải chọn vai: giang (📘 Bài giảng) hoặc luyen (✏ Luyện trên lớp).'; end if;
  select coalesce(array_agg(distinct btrim(x)), '{}'::text[]) into v_ma from unnest(coalesce(p_ma, '{}'::text[])) x where btrim(coalesce(x, '')) <> '';
  if cardinality(v_ma) = 0 then raise exception 'Chưa chọn câu nào.'; end if;
  if cardinality(v_ma) > 50 then raise exception 'Mỗi lượt chuyển tối đa 50 câu / bài.'; end if;

  -- (a) Bài tập ⇄ Test: giữ mã — dùng thẳng lõi Kho Test (cùng cổng trưởng khối, cùng đơn vị họ / bài)
  if p_kho in ('dai', 'hgt', 'hinh_hoc', 'hinh_luyen') and p_dich in ('bai_tap', 'test') then
    v_r := public.fn_kho_test_gan(p_kho, v_ma, p_dich = 'test');
    return jsonb_build_object(
      'ok',  coalesce((select jsonb_agg(jsonb_build_object('ma', e->>'ma', 'ma_moi', '[]'::jsonb)) from jsonb_array_elements(v_r->'ok') e), '[]'::jsonb),
      'loi', coalesce(v_r->'loi', '[]'::jsonb));
  end if;

  -- (b) Trên lớp → Bài tập / Test: từng câu một
  if p_kho in ('dai_lop', 'hinh_hoc_lop') then
    if p_dich = 'lop' then raise exception 'Câu đang ở Kho trên lớp — đổi Giảng / Luyện bằng nút ⇄ vai trong 🏫.'; end if;
    foreach m in array v_ma loop
      begin
        v_moi := public._kho3_ra_lop(p_kho, m, p_dich = 'test', v_nguoi);
        v_ok := v_ok || jsonb_build_object('ma', m, 'ma_moi', jsonb_build_array(v_moi));
      exception when others then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', sqlerrm);
      end;
    end loop;
    return jsonb_build_object('ok', v_ok, 'loi', v_loi);
  end if;

  -- (c) Bài tập / Test → Trên lớp
  if p_kho in ('hgt', 'hinh_luyen') then
    raise exception '% chưa có Kho trên lớp — chỉ chuyển được giữa Kho bài tập và Kho Test.', case p_kho when 'hgt' then 'Hình giải tích' else 'Hình–Luyện' end;
  end if;
  -- c1) quy về đơn vị (câu đơn / cả chuỗi Hình), xét quyền theo khối của đơn vị
  foreach m in array v_ma loop
    select * into d from public._kho_test_don_vi(p_kho, m);
    if d.goc is null then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', coalesce(d.loi, 'không thấy câu'));
    elsif d.goc = any(v_da) then
      continue;                                                          -- hai ý của cùng một bài trong lô ⇒ chuyển một lần
    elsif d.khoi is null or not public._truong_khoi_tro_len('Toán', d.khoi) then
      v_loi := v_loi || jsonb_build_object('ma', m, 'loi', case when d.khoi is null then coalesce(d.loi, 'không xác định được khối')
                                                              else format('chỉ trưởng khối Toán khối %s (hoặc cấp trên) được chuyển', d.khoi) end);
    else
      if p_kho = 'hinh_hoc' and exists (select 1 from hinh_hoc_cau_hoi c where c.ma_cau = m and c.parent_ma_cau is not null) then
        v_ds := array[m];                                                -- bản sao ⇒ rào "chỉ chuyển câu gốc" ở _kho3_vao_lop
      elsif p_kho = 'hinh_hoc' then
        select array_agg(c.ma_cau order by c.nhan_y, c.ma_cau) into v_ds from hinh_hoc_cau_hoi c
         where c.xoa_at is null and (c.bai_y = d.goc or (c.bai_y is null and c.ma_cau = d.goc));
      else
        v_ds := array[m];
      end if;
      if coalesce(cardinality(v_ds), 0) = 0 then
        v_loi := v_loi || jsonb_build_object('ma', m, 'loi', 'bài không còn câu sống');
      else
        v_da := v_da || d.goc;
        v_tat := v_tat || v_ds;
        v_dv := v_dv || jsonb_build_object('ma', m, 'goc', d.goc, 'khoi', d.khoi, 'ds', to_jsonb(v_ds));
      end if;
    end if;
  end loop;
  -- c2) vướng: một lượt cho cả lô
  v_vuong := case when cardinality(v_tat) > 0 then public._kho3_vuong(p_kho, v_tat) else '{}'::jsonb end;
  -- c3) chuyển từng đơn vị
  for u in select * from jsonb_array_elements(v_dv) loop
    begin
      select array_agg(x) into v_ds from jsonb_array_elements_text(u->'ds') x;
      v_moi_ds := public._kho3_vao_lop(p_kho, u->>'ma', p_vai, v_nguoi, v_vuong, v_ds, u->>'goc', u->>'khoi');
      v_ok := v_ok || jsonb_build_object('ma', u->>'ma', 'ma_moi', to_jsonb(v_moi_ds));
    exception when others then
      v_loi := v_loi || jsonb_build_object('ma', u->>'ma', 'loi', sqlerrm);
    end;
  end loop;
  return jsonb_build_object('ok', v_ok, 'loi', v_loi);
end $$;

-- lõi nội bộ: chỉ gọi qua cửa fn_kho_cau_chuyen_3kho (security definer)
revoke execute on function public._kho3_vuong(text, text[]) from public, authenticated;
revoke execute on function public._kho3_vao_lop(text, text, text, uuid, jsonb, text[], text, text) from public, authenticated;
revoke execute on function public._kho3_ra_lop(text, text, boolean, uuid) from public, authenticated;
revoke execute on function public.fn_kho_cau_chuyen_3kho(text, text[], text, text) from public, anon;
grant execute on function public.fn_kho_cau_chuyen_3kho(text, text[], text, text) to authenticated;
