# Spec — Box "Ôn thi giữa kì I" (app HS) — Thùy chốt 16/10

> **Đổi 14/12/2026 — đọc §5 trước:** đề ⭐ Standard đã Duyệt đề hiện ở mọi kỳ · câu tự luận chỉ hiện đề (không ô nhập, không nộp ảnh, không ai chấm). §5 trái các mục trên thì §5 đúng.

Nguồn đề = **Kho đề thi** (`tai_lieu` loai='de_thi'; đề cương = `cau_hinh.deThi.kieu='de_cuong'`). HS chỉ thấy đề **đã duyệt** (`duyet_at`) đúng **khối** của em ở môn đang chọn.
Đã build (commit 9508442b): ô ở Home → 2 tab → màn đọc đề + đáp án (`OnThiHS.tsx`, `fn_hs_on_thi_ds/xem`, mig `202610161054`). Bản này là **chỉ xem**; phần dưới là chế độ THỰC HÀNH.

## 1. Logic đã chốt
| | Tab Đề cương → **Luyện tập** | Tab Đề thi trường → **Thi thử** |
|---|---|---|
| Cách làm | Từng câu, chấm ngay như tự luyện | 1 lượt có đồng hồ (thời gian của đề, vd 90 phút), nộp 1 lần |
| Nút đặc biệt | **"Bỏ qua, xem đáp án"** (vì không ghi mastery chính) | — |
| Mastery | **KHÔNG** ghi | **KHÔNG** ghi |
| Vào làm | bấm đề → vào luôn | bấm đề → popup *"Làm đề thi sẽ mất {N} phút. Điểm thi sẽ dùng xếp hạng và nhận quà. Em đã sẵn sàng chưa?"* [Sẵn sàng] [Để sau] |
| Tutorial | không | **có** (lần đầu, xem lại được): trắc nghiệm → điền số/đáp án; tự luận → **chụp ảnh nộp kèm** |
| Chấm | máy, tức thì | trắc nghiệm máy chấm ngay; **tự luận: TA/GV chấm từ ảnh**; điểm tổng + xếp hạng chỉ có **sau khi chấm xong tự luận** (trước đó HS thấy "đang chấm") |
| Xếp hạng | — | BXH riêng theo từng đề × khối. **Quà: bàn sau** (chưa nối gami) |

## 2. Phát hiện kỹ thuật (đã soi DB 16/10) — ràng buộc thiết kế
- `bai_test.loai='de_thi'` hiện **TÍNH MASTERY** (`fn_mastery_cells` map `de_thi` → kênh `et`; `_hs_dang_da_hoc` cũng đếm). ⇒ **KHÔNG tái dùng `de_thi`**. Thêm 2 loai mới `on_thi_luyen`, `thi_thu` (nới CHECK `bai_test.loai` — CLAUDE §2.1) và **không** đưa vào các hàm mastery.
- Bảo vệ bài thi (HS không tự nộp/đặt giờ) nằm ở `_trg_bai_lam_thi` / `_trg_bai_lam_cau_thi` / `et_nop` theo danh sách `('et','de_thi','bo_tro_test','retest')` ⇒ `thi_thu` **phải thêm vào các danh sách đó**; `on_thi_luyen` thì không (làm tự do như tự luyện).
- `fn_de_thi_mo` phát hành theo **lớp** (`lop_id not null`); Thi thử/Luyện là **cá nhân** ⇒ RPC mới sinh `bai_test` có `hoc_sinh_id` (như `tu_luyen`), `nguon_tai_lieu_id` = đề, snapshot câu bằng `_kho_snapshot_cau` (tái dùng thân `fn_de_thi_mo`, lấy từ bản đang chạy).
- Tự luận hiện **chưa có đường nhập bài làm trên app** (`fn_de_thi_mo` chỉ lấy trắc nghiệm/đúng-sai/trả lời ngắn; `tu_luan` chỉ in). Cần mới: bảng ảnh bài làm tự luận + storage + hàng đợi chấm.

## 3. Việc cần dựng (theo pha, mỗi pha tự đứng được)
1. **Pha 1 — Luyện tập đề cương:** loai `on_thi_luyen`; RPC `fn_hs_on_thi_luyen_sinh(p_de)` (cá nhân, trắc nghiệm/ĐS/TLN, bỏ câu tự luận hoặc hiện như câu xem-đáp-án); nút "Bỏ qua, xem đáp án" (ghi câu = bỏ qua, không verdict); chắc chắn mastery/`_hs_dang_da_hoc` không đếm.
2. **Pha 2 — Thi thử (trắc nghiệm):** loai `thi_thu`; popup xác nhận; đồng hồ phía server; nộp qua RPC; chấm máy; màn kết quả.
3. **Pha 3 — Tự luận bằng ảnh:** tutorial; bảng `thi_thu_anh` (bai_lam × câu/phần, `url`, `uploaded_at`) + bucket storage; màn chụp/nộp ảnh trước khi nộp bài; **chỉ tạo dòng khi có ảnh thật** (CLAUDE §1.5).
4. **Pha 4 — Chấm & xếp hạng:** hàng đợi chấm của TA **derive** (bài nộp có tự luận mà chưa có điểm câu tự luận — không bảng `tasks`); màn TA chấm từ ảnh; `fn_hs_on_thi_bxh(p_de)` tính ở Postgres, chỉ gồm bài đã chấm xong.

## 4. Bàn sau (không trộn vào logic)
Quà theo hạng · thang điểm từng phần tự luận · thời gian cho đề thiếu `thoiGianPhut` · giới hạn số lần thi thử/đề (đề xuất 1 lần tính hạng, các lần sau chỉ luyện) · đề cương có câu tự luận hiển thị thế nào ở Luyện tập.

## 5. Đổi 14/12/2026 — đề ⭐ Standard đã duyệt lên app · câu tự luận chỉ hiện đề (ĐÃ BUILD, mig `202612142058`)
Thùy 14/12: *"đưa tất cả các đề thi standard đã duyệt trong kho lên app học sinh 4 - 11 luôn"* · *"Câu tự luận cứ để đấy thôi. Ko cần hiện chỗ làm bài. Coi như có đề cho học sinh luyện chỉ là ko có chỗ nhập đáp án thôi. Cách xử lý câu tự luận nói chung là thế."*

### 5.1 Em thấy đề nào (một chỗ quyết: hàm `_hs_on_thi_thay`)
Đề thuộc Kho đề thi, đúng môn + đúng khối của em (lớp 4T · 5T · 8T tính là khối 4 · 5 · 8), và thoả MỘT trong ba:
1. đã Duyệt đề + kỳ của đề nằm trong `_hs_on_thi_ky_mo()` (đang là giữa kì I) — luật 16/10, giữ nguyên;
2. đề cương được bấm "📱 Mở cho HS" (`tai_lieu.hs_mo_at`) dù chưa Duyệt đề — luật 09/12, giữ nguyên;
3. **đề có ⭐ Standard (`tai_lieu_tag`) + đã Duyệt đề — mọi kỳ** (mới 14/12).

Là luật sống: đề ⭐ duyệt sau tự lên; gỡ ⭐ hoặc bỏ duyệt thì tự xuống (trừ khi còn thoả nhánh 1 hoặc 2). "Đã duyệt" = dấu Duyệt đề của ĐỀ (`tai_lieu.duyet_at`), không phải từng câu đã duyệt vào kho.
Đề ⭐ chưa Duyệt đề KHÔNG lên; muốn cho em xem đề cương chưa duyệt thì bấm "Mở cho HS" như cũ. Danh sách có nhiều kỳ ⇒ màn có hàng nút lọc kỳ (chỉ hiện khi tab đang xem có từ 2 kỳ).

### 5.2 Câu tự luận ở ô Ôn thi — chỉ hiện đề
- **Luyện tập đề cương:** câu tự luận nằm trong lượt làm, đúng thứ tự đề. Không ô nhập, không chấm, không ghi `bai_lam_cau`; em bấm **Xem lời giải** để tự đối chiếu (câu chưa có lời giải thì ghi rõ "chưa có lời giải"). Màn kết quả đếm đúng / tổng chỉ trên câu máy chấm, kèm dòng "N câu tự luận em tự đối chiếu".
  `fn_hs_on_thi_luyen_sinh(p_de, p_tu_luan)` — `p_tu_luan` mặc định false = như trước 14/12 (bản app cũ còn chạy gọi một tham số); app mới gọi true. Câu trắc nghiệm · đúng–sai · trả lời ngắn thiếu khoá đáp án vẫn bị bỏ khỏi lượt.
- **Thi thử:** câu tự luận hiện đề + dòng "em làm ra giấy"; **bỏ chỗ nộp ảnh**. "Đã trả lời x / y" chỉ đếm câu có chỗ nhập. Nộp xong có điểm NGAY, tính trên câu máy chấm (`fn_hs_thi_thu_diem`: `dang_cham` luôn false, thêm `so_tu_luan`); câu tự luận hiện lời giải tham khảo. Không còn trạng thái "đang chấm", không có màn nhân sự chấm tự luận (pha 3 nộp ảnh + pha 4 hàng đợi chấm ở §3: BỎ).
- **Thi thử không còn từ chối đề vì câu đã xoá vào kho rác** — lượt thi vốn bỏ qua câu đã xoá; chỉ chặn khi câu còn sống thiếu đáp án / phương án.
- Phạm vi "không chấm": CHỈ ô Ôn thi (`on_thi_luyen`, `thi_thu`). Ngoài ô Ôn thi (đo 14/12):
  - **Bài test bổ trợ / học từ đầu / retest** dùng chung màn thi (`LamET`): câu tự luận ở đó xưa nay trợ giảng chấm BÀI GIẤY rồi nhập (`cham_boi = manual`, 385 dòng), trên app chỉ có chỗ nộp ảnh không ai dùng ⇒ chỗ nộp ảnh cũng bỏ, thay bằng dòng "em làm ra giấy — thầy cô chấm bài giấy". Đường trợ giảng nhập điểm KHÔNG đổi.
  - **Luyện bổ trợ / học từ đầu** (`LamBai`, `bo_tro`, `htd_luyen`): câu tự luận vẫn có ô nhập như cũ (33 dòng máy chấm, 186 dòng trợ giảng chấm giấy) — có theo luật "chỉ hiện đề" hay không là quyết định riêng của Thùy (đang đo mastery).

### 5.3 Số đo lúc áp (14/12, Toán)
Đề em thấy trước → sau: K4 5 → 6 · K5 8 → 12 · K6 16 → 36 · K7 21 → 32 · K8 16 → 23 · K9 19 → 23 · K10 12 → 18 · K11 14 → 25 · lớp 8T 0 → 23 · K12 116 → 116 (không đổi). Không đề nào đang hiện bị mất.
30 bài thi thử có tự luận đã nộp trước 14/12 (đang kẹt "đang chấm") nay có điểm phần máy chấm. Bảng `thi_thu_anh` 0 dòng — chưa em nào từng nộp ảnh.

### 5.4 Chưa làm / chờ Thùy
- 9 đề cương khối 4 (cuối kì I, TH Tây Mỗ) có ⭐ nhưng chưa Duyệt đề ⇒ chưa lên; bật "Mở cho HS" hay duyệt là việc của người.
- Khối 10–11: 44 câu trong đề ⭐ đã duyệt chưa có lời giải ⇒ em thấy "chưa có lời giải".
- Bảng `thi_thu_anh`, bucket `thi-thu-anh`, `AnhTuLuanHS.tsx` và các hàm ảnh trong `src/lib/onthi.ts` còn nguyên nhưng không màn nào dùng — gỡ theo Luật xoá khi có lệnh.
- Kiểm lại: `node scripts/_test_on_thi_de_sao.mjs` (một giao dịch rồi ROLLBACK, đóng vai học sinh từng khối).
