-- ============================================================================
-- 202612031701 — btvn_dap_an_du_kho
-- ----------------------------------------------------------------------------
-- VÌ SAO (Thùy 03/12): phụ huynh phải xem được đáp án của ĐÚNG bài trợ giảng vừa chấm và trả (bản giáo viên), cả Đại và Hình.
--   Nguồn = lưới chấm BTVN của chính buổi đó (gami_session_problems, phase 'btvn') — đúng những câu TA đã chấm.
--   View cũ `v_btvn_dap_an` (30/08) mới đọc Đại · KHTN · Lý · Hoá; thiếu Hình học, Hình giải tích, kho trên lớp (LOP/HHL),
--   Hình mô hình (ô nối theo bài toán / ý), và không lọc ô riêng của từng học sinh.
--   13 cột cũ giữ nguyên tên + kiểu + thứ tự; chỉ thêm cột `nhan` ở cuối ("Câu 3" / "Bài 1a" như trên màn chấm của TA).
--
-- Chỉ hiện khi bài ĐÃ TRẢ (btvn_nop.tra_at). Chỉ role fdw_bkdemy_web (app phụ huynh) đọc — không mở cho anon / authenticated.
--
-- MẤT GÌ: không xoá bảng / cột / dòng nào. `create or replace view` thay định nghĩa view cũ (chưa ai đọc — spec-app-ph.md §6).
-- ============================================================================

-- Đề + lời giải của một ô Hình mô hình, dùng lại đúng cách ghép của view hmh_cau_hoi (giả thiết hiệu lực + phát biểu).
-- security definer + search_path: các hàm ghép giả thiết chạy quyền người gọi và gọi tên bảng không kèm schema,
-- còn app phụ huynh đọc qua FDW (role fdw_bkdemy_web, search_path = pg_catalog) nên không tự chạy được.
create or replace function public._btvn_dap_an_hinh_mh(p_baitoan uuid, p_bien_the uuid)
returns table (noi_dung text, loi_giai text, anh_de text, anh_dap_an text)
language sql stable security definer set search_path = public
as $$
  select h.noi_dung, h.loi_giai, h.anh_de, h.anh_dap_an
  from hinh_baitoan b
  join hmh_cau_hoi h
    on h.ma_cau = case when p_bien_the is null then b.ma else b.ma || '~' || substr(p_bien_the::text, 1, 8) end
  where b.id = p_baitoan
  limit 1
$$;
revoke all on function public._btvn_dap_an_hinh_mh(uuid, uuid) from public, anon, authenticated, service_role;
grant execute on function public._btvn_dap_an_hinh_mh(uuid, uuid) to fdw_bkdemy_web, claude_ro;
-- áp bằng SQL Editor thì owner mặc định là postgres ⇒ đưa về cùng chủ với view và các bảng kho
alter function public._btvn_dap_an_hinh_mh(uuid, uuid) owner to claude_build;

create or replace view public.v_btvn_dap_an as
select
  n.hoc_sinh_id,
  n.buoi_hoc_id,
  sp.problem_no,
  sp.ma_dang,
  sp.ma_cau,
  k.loai_cau,
  coalesce(k.noi_dung, ht.noi_dung, hy.noi_dung) as de_bai,
  k.lua_chon,
  k.menh_de,
  coalesce(k.dap_an, hy.dap_an) as dap_an,
  coalesce(k.loi_giai, ht.loi_giai, hy.loi_giai) as loi_giai,
  coalesce(k.anh_de, ht.anh_de, hy.anh_de) as anh_de,
  coalesce(k.anh_dap_an, ht.anh_dap_an, hy.anh_dap_an) as anh_dap_an,
  case when sp.hinh_baitoan_id is not null or sp.hinh_y_id is not null
       then 'Bài ' || coalesce(nullif(btrim(sp.hinh_nhan), ''), sp.problem_no::text)
       else 'Câu ' || sp.problem_no end as nhan
from btvn_nop n
join gami_session_problems sp
  on sp.buoi_hoc_id = n.buoi_hoc_id
 and sp.phase = 'btvn'
 and sp.hidden is not true
 and (sp.hoc_sinh_id is null or sp.hoc_sinh_id = n.hoc_sinh_id)
-- Câu trong kho (mã câu không trùng giữa các kho)
left join lateral (
  select x.loai_cau, x.noi_dung, x.lua_chon, x.menh_de, x.dap_an, x.loi_giai, x.anh_de, x.anh_dap_an
  from (
    select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from dai_cau_hoi
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from hinh_hoc_cau_hoi
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from hgt_cau_hoi
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from dai_cau_lop
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from hinh_hoc_cau_lop
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from khtn_cau_hoi
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from vatly_cau_hoi
    union all select ma_cau, loai_cau, noi_dung, lua_chon, menh_de, dap_an, loi_giai, anh_de, anh_dap_an from hoahoc_cau_hoi
  ) x
  where x.ma_cau = sp.ma_cau
  limit 1
) k on true
-- Hình mô hình: ô nối theo bài toán (hoặc biến thể của bài toán)
left join lateral (
  select f.noi_dung, f.loi_giai, f.anh_de, f.anh_dap_an
  from public._btvn_dap_an_hinh_mh(sp.hinh_baitoan_id, sp.hinh_bien_the_id) f
  where sp.hinh_baitoan_id is not null
) ht on true
-- Hình: ô nối theo một ý của bài — ghép như bản in giáo viên (giả thiết chung + giả thiết thêm + ý)
left join lateral (
  select
    nullif(btrim(concat_ws(E'\n',
      nullif(btrim(hb.gia_thiet_chung), ''),
      nullif(btrim(y.gia_thiet_them), ''),
      nullif(btrim(concat(case when nullif(btrim(y.nhan_hien_thi), '') is not null then btrim(y.nhan_hien_thi) || ') ' end, y.noi_dung)), ''))), '') as noi_dung,
    nullif(btrim(y.dap_an), '') as dap_an,
    nullif(btrim(y.loi_giai), '') as loi_giai,
    coalesce(nullif(btrim(y.anh_de), ''), nullif(btrim(hb.anh_de), '')) as anh_de,
    nullif(btrim(y.anh_loi_giai), '') as anh_dap_an
  from hinh_y y
  left join hinh_bai hb on hb.id = y.bai_id
  where y.id = sp.hinh_y_id
) hy on true
where n.tra_at is not null;

revoke all on public.v_btvn_dap_an from anon, authenticated;
grant select on public.v_btvn_dap_an to fdw_bkdemy_web;
