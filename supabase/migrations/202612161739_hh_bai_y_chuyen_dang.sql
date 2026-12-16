-- ============================================================================
-- 202612161739 — hh_bai_y_chuyen_dang
-- ----------------------------------------------------------------------------
-- VÌ SAO (Thùy 16/12: "Hình cần chức năng chuyển dạng — chuyển bài trong kho hình học, 1 số câu nhầm dạng"):
--  · Kho Hình–Học phần lớn là BÀI NHIỀU Ý (hinh_hoc_bai_y). Trigger _trg_hh_y_ghep ép MỌI ý mang dạng của bài
--    (new.dang_chinh := bai_y.dang_chinh) ⇒ đổi dạng phải đổi ở BÀI. Chưa có đường nào làm việc này:
--    màn kho chỉ có "↪ Chuyển dạng" cho câu đơn; đường duyệt Kho đề thi chặn bài nhiều ý.
--  · fn_hh_cau_chuyen_dang gọi trên một Ý thì UPDATE xong bị trigger ghép đặt lại dạng cũ ⇒ BÁO THÀNH CÔNG mà không đổi gì
--    (hỏng âm thầm) ⇒ giờ báo lỗi rõ, chỉ đường sang hàm chuyển cả bài.
--  · _trg_hh_bai_y_lan cũ "chạm" ý bằng set cau_hoi_y = cau_hoi_y ⇒ dạng ý đổi qua trigger ghép nhưng các trigger
--    UPDATE OF dang_chinh (chặn duyệt khi dạng chờ · điền dạng câu đề thi khi rời "chưa phân dạng") KHÔNG nổ.
--    Đổi dạng bài thì ghi THẲNG dang_chinh xuống ý để các trigger đó chạy như câu đơn.
--  · Vết bắt buộc (CLAUDE §4, spec-kho-cau-hoi §8 L11): hinh_hoc_cau_hoi chưa có trigger ghi kho_doi_dang_log ⇒ thêm (mon 'hinh_hoc').
--
-- MẤT GÌ (Luật xoá): không xoá gì. CHECK kho_doi_dang_log_mon_check NỚI thêm 'hinh_hoc' (drop + add lại, tập cũ giữ nguyên).
-- ============================================================================

-- 1) Sổ vết đổi dạng nhận câu Hình–Học
alter table kho_doi_dang_log drop constraint kho_doi_dang_log_mon_check;
alter table kho_doi_dang_log add constraint kho_doi_dang_log_mon_check
  check (mon = any (array['dai', 'hgt', 'khtn', 'vatly', 'hoahoc', 'anh', 'tsa', 'hinh_hoc']));

drop trigger if exists trg_log_doi_dang on hinh_hoc_cau_hoi;
create trigger trg_log_doi_dang after update of dang_chinh on hinh_hoc_cau_hoi
  for each row execute function _trg_log_doi_dang('hinh_hoc', 'cau');

-- 1b) Đồng bộ dạng của bổ trợ yếu chạy sau MỖI lệnh ghi sổ (~0,5 s/lần, quét cả bo_tro_yeu_dang) — đo 16/12: bài 3 ý = 3 lệnh = 1,5 s.
--     Bổ trợ Hình đã BỎ (spec-bo-tro) ⇒ dòng Hình–Học không đụng tới bổ trợ yếu ⇒ lô chỉ có dòng Hình thì bỏ qua. Môn khác như cũ.
create or replace function _trg_btyeu_dong_bo_dang_ban_do()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from moi where mon <> 'hinh_hoc') then return null; end if;
  perform public._btyeu_dong_bo_dang_ban_do();
  return null;
end $$;
drop trigger trg_kho_doi_dang_log_dong_bo_btyeu on kho_doi_dang_log;
create trigger trg_kho_doi_dang_log_dong_bo_btyeu after insert on kho_doi_dang_log
  referencing new table as moi for each statement execute function _trg_btyeu_dong_bo_dang_ban_do();

-- 2) Bài đổi dạng ⇒ ghi thẳng dang_chinh xuống ý (trigger ghép vẫn đặt = dạng bài, giờ đã là dạng mới); đổi lời dẫn / hình như cũ.
create or replace function _trg_hh_bai_y_lan()
returns trigger language plpgsql as $$
begin
  if old.dang_chinh is distinct from new.dang_chinh then
    update hinh_hoc_cau_hoi set dang_chinh = new.dang_chinh where bai_y = new.ma_bai_y;
  else
    update hinh_hoc_cau_hoi set cau_hoi_y = cau_hoi_y where bai_y = new.ma_bai_y;
  end if;
  return null;
end $$;

-- 3) Chuyển CẢ BÀI nhiều ý sang bài học khác (mọi ý + bản sao của các ý đi theo).
create or replace function fn_hh_bai_y_chuyen_dang(p_bai_y text, p_ma_bai text)
returns jsonb language plpgsql set search_path = public as $$
declare y record; v_khoi_cu text; v_khoi_moi text; v_n integer; v_sao integer; v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  select * into y from hinh_hoc_bai_y where ma_bai_y = p_bai_y and xoa_at is null for update;
  if not found then raise exception 'Không thấy bài nhiều ý %', p_bai_y; end if;
  if y.dang_chinh = p_ma_bai then raise exception 'Bài % đã ở bài học này', p_bai_y; end if;
  if public._kho_la_dang_cho(p_ma_bai) then raise exception 'Bài "chưa phân dạng" không phải bài học — chọn một bài học thật'; end if;
  select khoi into v_khoi_moi from hinh_hoc_bai where ma_bai = p_ma_bai;
  if not found then raise exception 'Không có bài học %', p_ma_bai; end if;
  select khoi into v_khoi_cu from hinh_hoc_bai where ma_bai = y.dang_chinh;
  if not public._truong_khoi_tro_len('Toán', coalesce(v_khoi_cu, v_khoi_moi)) or not public._truong_khoi_tro_len('Toán', v_khoi_moi) then
    raise exception 'Chỉ trưởng khối Toán (hoặc cấp trên) của khối % và khối % được chuyển bài', coalesce(v_khoi_cu, '?'), v_khoi_moi;
  end if;

  update hinh_hoc_bai_y set dang_chinh = p_ma_bai where ma_bai_y = p_bai_y;   -- trigger lan ⇒ mọi ý đổi theo
  select count(*) into v_n from hinh_hoc_cau_hoi where bai_y = p_bai_y and xoa_at is null;
  update hinh_hoc_cau_hoi s set dang_chinh = p_ma_bai
   where s.xoa_at is null and s.bai_y is null and s.dang_chinh is distinct from p_ma_bai
     and s.parent_ma_cau in (select ma_cau from hinh_hoc_cau_hoi where bai_y = p_bai_y);
  get diagnostics v_sao = row_count;

  select jsonb_build_object('id', b.ma_bai, 'ten', b.ten_bai, 'nhom', b.ten_bai, 'chu_de', coalesce(cd.ten, ''), 'so_cau', v_n, 'so_ban_sao', v_sao) into v
    from hinh_hoc_bai b left join dai_bdm_chu_de cd on cd.id = b.chu_de_id where b.ma_bai = p_ma_bai;
  return v;
end $$;
revoke execute on function fn_hh_bai_y_chuyen_dang(text, text) from public, anon;
grant execute on function fn_hh_bai_y_chuyen_dang(text, text) to authenticated;

-- 4) Chuyển một câu: câu là ý của bài nhiều ý ⇒ báo lỗi (trước đây trigger ghép đặt lại dạng cũ ⇒ "thành công" mà không đổi).
create or replace function fn_hh_cau_chuyen_dang(p_ma_cau text, p_ma_bai text, p_ca_ban_sao boolean default true)
returns jsonb language plpgsql set search_path = public as $$
declare v jsonb; v_n integer; v_bai_y text;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  if not exists (select 1 from hinh_hoc_bai where ma_bai = p_ma_bai) then raise exception 'Không có bài học %', p_ma_bai; end if;
  select bai_y into v_bai_y from hinh_hoc_cau_hoi where ma_cau = p_ma_cau;
  if v_bai_y is not null then
    raise exception 'Câu % là một ý của bài nhiều ý % — chuyển cả bài (↪ Chuyển bài ở đầu thẻ bài)', p_ma_cau, v_bai_y;
  end if;
  update hinh_hoc_cau_hoi set dang_chinh = p_ma_bai
   where xoa_at is null and (ma_cau = p_ma_cau or (p_ca_ban_sao and parent_ma_cau = p_ma_cau));
  get diagnostics v_n = row_count;
  if v_n = 0 then raise exception 'Không thấy câu % ở kho Hình–Học', p_ma_cau; end if;
  select jsonb_build_object('id', b.ma_bai, 'ten', b.ten_bai, 'nhom', b.ten_bai, 'chu_de', coalesce(cd.ten, ''), 'so_cau', v_n) into v
    from hinh_hoc_bai b left join dai_bdm_chu_de cd on cd.id = b.chu_de_id where b.ma_bai = p_ma_bai;
  return v;
end $$;
