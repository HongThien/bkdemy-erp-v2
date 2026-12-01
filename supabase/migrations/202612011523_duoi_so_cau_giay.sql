-- ============================================================================
-- 202612011523 — duoi_so_cau_giay
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   01/12 bộ chọn mục tiêu đợt ĐUỔI có thêm hai thẻ học-trên-giấy: Hình · Học (bài học) và Hình · Luyện (mô hình MH.nnn).
--   Bài / mô hình CHƯA có câu in được trong kho thì TA bấm in ở ca đuổi sẽ nhận "chưa có câu nào trong kho" (fn_duoi_giay_sinh) —
--   mà lúc chọn mục tiêu không ai thấy (01/12: mô hình in được K7 7/12 · K8 10/11 · K9 3/4; bài Hình · Học 8T 10/21).
--   Thùy 01/12: "Có, thêm đi" ⇒ hiện số câu in được cạnh từng bài / mô hình trong bộ chọn.
--   Đếm là số nghiệp vụ ⇒ ở DB (CLAUDE §2.0). MỘT lượt gọi cho cả các thẻ giấy của bộ chọn (K11), chi phí theo MỘT khối (K2).
--
--   ĐIỀU KIỆN ĐẾM = đúng điều kiện `_htd_chon_cau_bat_ky` dùng khi in phiếu đuổi (câu sống + kho chuẩn + không thiếu hình
--   theo `_kho_dk_du_hinh_sql`). Đổi luật chọn câu ở hàm đó thì phải đổi ở đây cho khớp.
--   Bảng bản đồ / bảng câu lấy qua registry nhánh (`_kho_ban_do_tbl` / `_kho_cau_tbl`) — không gõ tên bảng theo nhánh (CLAUDE §1.6).
--
--   Quyền: security INVOKER (đọc qua RLS của người gọi); hàm do claude_build tạo ⇒ mặc định chỉ người đã đăng nhập gọi được,
--   KHÔNG cấp cho anon. Đo 01/12 (khối 8, giao dịch chỉ đọc): Hình · Học ~10 ms · mô hình ~100 ms.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì — chỉ THÊM một hàm đọc. Không đổi hàm / luật đuổi nào (spec-bo-tro §7.4 vẫn chờ review).
-- ============================================================================

create or replace function public.fn_duoi_so_cau_giay(p_mon text, p_khoi text, p_nhanh text[])
 returns jsonb
 language plpgsql
 stable
 set search_path to 'public'
as $function$
declare
  v_out jsonb := '{}'::jsonb;
  v_part jsonb;
  v_nh text;
begin
  if p_khoi is null or not public._kho_co_mon(p_mon) then return v_out; end if;   -- môn chưa có kho ⇒ rỗng, KHÔNG rơi về kho Toán
  foreach v_nh in array coalesce(p_nhanh, '{}'::text[]) loop
    execute format($q$
      select coalesce(jsonb_object_agg(t.dang_chinh, t.n), '{}'::jsonb)
        from (select c.dang_chinh, count(*) as n
                from %2$I c
               where c.dang_chinh in (select b.ma_dang from %1$I b where b.khoi = $1)
                 and c.xoa_at is null and c.kho_chuan and %3$s   -- = điều kiện của _htd_chon_cau_bat_ky (in phiếu đuổi)
               group by c.dang_chinh) t
    $q$, public._kho_ban_do_tbl(p_mon, v_nh), public._kho_cau_tbl(p_mon, v_nh), public._kho_dk_du_hinh_sql())
      into v_part using p_khoi;
    v_out := v_out || v_part;
  end loop;
  return v_out;
end $function$;

comment on function public.fn_duoi_so_cau_giay(text, text, text[]) is
  'Bộ chọn mục tiêu đợt đuổi: số câu IN ĐƯỢC trên giấy theo từng "dạng" của các nhánh học-trên-giấy (Hình · Học, mô hình) trong một khối. Trả {ma_dang: số câu}; dạng không có câu in được thì không có khoá. Điều kiện = _htd_chon_cau_bat_ky.';
