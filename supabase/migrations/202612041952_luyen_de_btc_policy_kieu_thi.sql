-- ============================================================================
-- 202612041952 — luyen_de_btc_policy_kieu_thi  (spec-luyen-de.md §2, §11 đợt 1 việc 3)
-- ----------------------------------------------------------------------------
-- VÌ SAO: BTVN từ đề của lớp luyện đề làm kiểu "cả đề rồi nộp" (bai_test.loai = 'btvn', luyen_de = 'btvn') — đáp án chỉ lộ
--   SAU khi nộp. Policy đọc `bai_test_cau` của học sinh đang giấu câu (kèm đáp án) theo LOẠI bài thi; bài BTVN làm kiểu thi
--   phải được giấu y như vậy, nếu không em đọc thẳng bảng là thấy đáp án trước khi nộp. Học sinh lấy đề qua `et_de`
--   (đã lọc đáp án), lấy đáp án qua `et_nop` sau khi nộp — như bài thi.
--   "Làm kiểu thi" = loại thi sẵn có HOẶC bài có nhãn `luyen_de` (tách CÁCH LÀM khỏi LOẠI BÀI — loại vẫn là btvn khi tính đo).
--
-- Chỉ đổi biểu thức của MỘT policy (thêm `bt.luyen_de IS NULL`), sinh từ biểu thức đang chạy. Tách file riêng, giao dịch ngắn,
--   lock_timeout (K26a). Hôm nay chưa có bài nào mang nhãn luyen_de = 'btvn' ⇒ không ai mất quyền đọc thứ đang đọc.
-- MẤT GÌ: không xoá gì. Thu hẹp: học sinh không còn SELECT thẳng được câu của bài có nhãn luyen_de (cố ý).
-- ============================================================================
set local lock_timeout = '2s';

alter policy bai_test_cau_hs_read on public.bai_test_cau using (
(EXISTS ( SELECT 1
   FROM bai_test bt
  WHERE ((bt.id = bai_test_cau.bai_test_id) AND (bt.loai <> ALL (ARRAY['et'::text, 'de_thi'::text, 'bo_tro_test'::text, 'retest'::text, 'thi_thu'::text])) AND (bt.luyen_de IS NULL) AND (hs_o_lop(bt.lop_id) OR (bt.hoc_sinh_id = ( SELECT my_hoc_sinh_id() AS my_hoc_sinh_id))) AND ((bt.loai <> 'giao_trinh'::text) OR (_btc_trang_thai(bai_test_cau.id, bai_test_cau.bai_test_id, bai_test_cau.ma_dang) <> 'chua'::text)))))
);
