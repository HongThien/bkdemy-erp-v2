# Lời giao — Opus SOÁT LẠI câu Hình DC9-02 / DC9-03 đã chuyển sang KHUÔN BƯỚC

Repo: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · lô `kho-rules/dai/lo/toanmath/batch/DC9/` · LV `C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/DC9/<MA>/` (ảnh trang `trang/p-NN.png`, ảnh `img/`).

Trạm Sonnet đã viết lại các câu Hình (vốn đã Opus soát ĐẠT theo khuôn cũ có Sơ đồ tư duy) sang khuôn Bước, theo lời giao `_giao-buoc.md` (đọc nó). Kết quả nằm ở `<MA>.buoc-<nhóm>.md`. Bản CŨ của từng câu ở tệp khúc `<MA>.k<N>.soan.md` (chưa bị thay). Việc của bạn: soát và SỬA THẲNG trong tệp `buoc` được giao.

## Đọc trước
`spec-giai-bai.md` §A6b (dòng `## A6b. KHUÔN BƯỚC` tới `## A7`) + phần "Trình bày (phần riêng của Hình)" và Phần B Khối 9 Hình. Mẫu ĐẠT: `batch/DC7/DC7-03.k6.soan.md` câu `Đề 1 Câu 16` và mục "Soát lại câu Hình theo khuôn Bước" ở `batch/DC7/DC7-03.k6.soat.md`.

## Soát từng câu
1. **Toán không đổi so với bản cũ:** đề, dap_an, đáp số từng ý, căn cứ — so với khối cũ trong tệp khúc. Lời giải mới không được rơi mất bước lập luận, không thêm công cụ ngoài phạm vi cuối kì I K9 KNTT (cấm góc nội tiếp, góc chắn nửa đường tròn, tứ giác nội tiếp, đường tròn ngoại tiếp tam giác vuông, hệ thức lượng cạnh – đường cao nếu bản cũ đã tự chứng minh bằng đồng dạng…). Có nghi ngờ đáp số ⇒ tự tính lại (có thể kiểm toạ độ ngẫu nhiên bằng node).
2. **Khuôn Bước:** mỗi `Bước N:` là mốc thật (không bước rỗng / chỉ chép gt), đích sau dấu `:` đúng là điều có được cuối bước, đọc riêng các dòng Bước ra được trình tự cả ý; mỗi ý đánh lại từ 1; kết bằng `Vậy …` / `Do đó …` đúng điều đề hỏi; căn cứ `(gt)` / `(cmt)` / `(ý a)` đúng; dòng ngắn. Phần 1 là card `**Mấu chốt:**` → `**Bước 1.**`… → `**Chú ý:**`, khớp lời giải, không lộ chi tiết thừa. Không còn `**Sơ đồ tư duy**` / `[[so-do:`.
3. **Hình giải:** MỞ (Read) từng ảnh mới trong `LV/img/` ở dòng `**Hình giải:**`: đúng dữ kiện đề (không đặc biệt hoá), mỗi ý một hình đúng thứ tự, chỉ vẽ những gì ý đó dùng, điều vừa chứng minh / cần tính tô đỏ, đường phụ đỏ nét đứt, nhãn không đè đường, không vẽ sẵn điều của ý sau. Hình sai ⇒ sửa script vẽ của trạm trong `LV/tam/buoc-<nhóm>/` rồi xuất lại (kiemSvg 0 lỗi).
4. `**Ghi chú:**` khớp hình / lời giải mới; `**Chưa chắc:**` có sẵn thì còn nguyên.

## Sau khi sửa
- Chạy cổng trên tệp thử của trạm (`LV/tam/buoc-<nhóm>/thu.soan.md` — chép lại khối đã sửa vào đó trước) bằng `node scripts/kho/de-thi/dung-de-tu-soan.mjs <thu.soan.md> --lam-viec <LV> --khoi 9 --chi-kiem` ⇒ phải ✔ (nhắc "ERP chỉ giữ hình đầu" là nhắc chung, bỏ qua).
- Ghi biên bản vào `batch/DC9/<MA>.buoc-<các nhóm>.soat.md`: mỗi câu một mục (đạt / sửa gì), cuối tệp dòng `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <lý do>` (chỉ CHƯA ĐẠT khi có điều bạn không tự sửa được).
- KHÔNG sửa tệp khúc / tệp ghép, KHÔNG xoá tệp, KHÔNG ghi DB, KHÔNG git. Báo cáo ≤ 12 dòng.
