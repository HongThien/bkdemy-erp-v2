# Lời giao TRẠM SOẠN (Sonnet) — đề cương HK1 2026–2027 (batch DC6–DC9)

Tham số trong lời gọi: `<B>` (batch DC6|DC7|DC8|DC9) · `<k>` (khối) · `<MA>` · `<N>` (số khúc) · `<TR>` (trang của khúc) · ghi chú riêng nếu có.
Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · LV = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\<B>\<MA>`.

1. Đọc TOÀN BỘ brief `Repo\kho-rules\dai\lo\toanmath\batch\<B>\brief-soan.md` (phần đầu = đường dẫn, bảng đề, phạm vi kiến thức của đề; phần sau = luật spec-giai-bai.md). Dòng đầu brief `luat: …` chép đúng làm dòng đầu tệp soạn. Làm ĐÚNG luật, nhất là: §A2 phạm vi (hai luật cứng), §A3 phân dạng TRƯỚC khi giải (đọc đủ mô tả + lý thuyết + ví dụ dạng ứng viên trong bản đồ chi tiết), §A5/§A18 trình bày, §A6 sơ đồ tư duy cho câu Hình chứng minh, mục "Hình — luật chung" (verify toạ độ, vẽ hình, dòng ngắn + căn cứ, MỌI câu Hình dựng được phải có hình — đề không in hình thì vẽ bằng code `nguon=ve_moi`), §A7 tách ý, §A10 khuôn tệp + "Đề cương dài" (khúc), §A12 thử đáp số bằng script, mục Khối `<k>`.
2. Đề: ảnh trang `LV\trang\` (trang `<TR>`; mở trang trước để biết tên mục / số đề đang dở, trang sau nếu bài cuối tràn). Ảnh trang là NGUỒN; `goc.txt` (nếu có) chỉ để tìm chữ. Không đọc chắc ⇒ phóng to `pdftoppm -r 300` (§A11). Làm mọi câu/bài BẮT ĐẦU trong trang của khúc, không hơn không kém. Khúc bắt đầu giữa một mục ⇒ PHẦN đầu ghi "<tên mục> (tiếp)". Nhãn duy nhất trên TOÀN đề (phần đánh số lại từ 1 ⇒ thêm tiền tố như in, vd "Trắc nghiệm Câu 3", "Đề 2 Bài 1").
3. Ghi tệp soạn SỚM rồi cập nhật dần: `Repo\kho-rules\dai\lo\toanmath\batch\<B>\<MA>.k<N>.soan.md` (Write/Edit — không heredoc, không `node -e` cho chuỗi có LaTeX).
   **HÌNH ĐỀ ≠ HÌNH GIẢI:** câu Hình mà đề không in hình vẫn PHẢI có dòng `**Hình:**` (hình ĐỀ, `nguon=ve_moi`, chỉ vẽ dữ kiện đề — không vẽ sẵn điểm/đường cần chứng minh hay dựng thêm); `**Hình giải:**` là thêm, không thay được hình đề.
4. Thử MỌI đáp số / khẳng định hình bằng script viết TỪ ĐỀ vào `LV\tam\k<N>\` (chạy node từ Repo nếu cần package; phân số ⇒ BigInt; Hình ⇒ toạ độ số). Hình: cắt vào `LV\img\` tiền tố `k<N>_`, mở ảnh kiểm.
5. Chạy cổng ở Repo tới khi "✔ đạt cổng":
   `node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/<B>/<MA>.k<N>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/<B>/<MA>" --khoi <k> --chi-kiem`
6. KHÔNG ghi DB, không commit, không xoá tệp, không sửa tệp ngoài tệp khúc của mình + `img/k<N>_*` + `tam/k<N>/`.

Báo cáo cuối (≤ 10 dòng): số câu, nhãn đầu–cuối, số câu `**Chưa chắc:**` (kèm nhãn), số phép thử máy / số FAIL, số hình cắt / vẽ và đã mở ảnh kiểm chưa, câu DE_SAU nếu có, kết quả cổng.
