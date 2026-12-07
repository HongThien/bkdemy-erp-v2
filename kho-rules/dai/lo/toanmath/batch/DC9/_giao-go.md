# Lời giao TRẠM GÕ ĐỀ (Sonnet) và TRẠM ĐỐI CHIẾU (Opus) — DC9-02 · DC9-03 (đề cương scan / ảnh chụp, không lớp chữ) — 07/12

Luật: spec-giai-bai.md §A11 (đọc đề từ ảnh) + §A10 (nhãn) — đọc hai mục đó trong `Repo\spec-giai-bai.md` trước khi làm. Bảng khúc + quy ước nhãn: `Repo\kho-rules\dai\lo\toanmath\batch\DC9\_dau-brief.md` (mục "DC9-02 · DC9-03").
Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · LV = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\DC9\<MA>` · ảnh trang `LV\trang\p-NN.png` (150 dpi; số NN = trang trong goc.pdf).
KHÔNG giải, KHÔNG ghi DB, KHÔNG commit, KHÔNG xoá tệp nào (kể cả nháp). Chỉ ghi tệp của mình (Write/Edit — không heredoc, không `node -e` cho chuỗi có `\`).

## A. Trạm GÕ (Sonnet) — tham số `<MA>` · `<P>` (phần 1|2) · `<TR>` (trang)

1. Mở từng ảnh trang `<TR>` (và trang ngay trước để biết đang dở mục nào). Chỗ nhỏ / mờ / dấu mũ, căn, phân số, chỉ số ⇒ PHÓNG TO, không đoán:
   `pdftoppm -r 300 -f <tr> -l <tr> -x <X> -y <Y> -W <W> -H <H> -png -singlefile "LV\goc.pdf" "LV\z\go<P>_<tên>"` (toạ độ = 2 × toạ độ trên ảnh 150 dpi; ảnh chụp nghiêng thì lấy vùng rộng hơn). Chỉ ghi vào `LV\z\`.
2. Gõ TẤT CẢ bài bắt đầu trong trang `<TR>` (bài tràn sang trang sau gõ trọn). Gõ **nguyên văn như in** (§A11: trạm gõ KHÔNG sửa đề — đề in sai vẫn gõ như in, kèm cảnh báo). Bỏ "(1,0 điểm)", bỏ vết bút / khoanh / chữ viết tay (vd chữ tay "ΔOBK = ΔODK" ở DC9-02 Đề 1 — bỏ), bỏ tiêu đề trường lặp, số trang.
3. Ghi tệp `Repo\kho-rules\dai\lo\toanmath\batch\DC9\<MA>.go<P>.md` SỚM, cập nhật dần. Khuôn:

```
# GÕ ĐỀ | <MA> · phần <P> · trang <TR>

## <tên mục như in, vd "ĐỀ SỐ 01" hoặc "Dạng 2: Căn thức và những bài toán liên quan"> | trang <n>

### <nhãn bài> | tr <n> | khuc=<k…>
<lời dẫn của bài như in>
<mỗi ý / mỗi dòng in một dòng, giữ đánh số như in: "1. …", "a) …", "1) …">
**Hình in:** <không> | <có — trang n, vùng x,y,w,h (px ảnh 150 dpi) — mô tả ngắn (hình gì, nhãn điểm, số đo ghi trên hình) — tình trạng: rõ / mờ / nghiêng / có vết tay / là ảnh chụp vật minh hoạ>
**Cảnh báo gõ:** <chỉ khi có: chữ cụt mép phải (gõ phần đọc được + "[cụt]"), không đọc chắc (nêu 2 cách đọc), nghi in sai (nêu chỗ)>
```
   - **Nhãn bài** đúng quy ước `_dau-brief.md` (DC9-02: `Đề 1 Bài 2`, `Đề 1 Bài 4.1`, `Đề 7 Câu 4.2`…; DC9-03: `Dạng 2 Bài 3`, `Đề tham khảo Bài 4.1`…). Bài in "1) …", "2) …" là hai bài toán khác hẳn (vd 1) bài quạt giấy, 2) bài đường tròn) ⇒ hai mục `Bài N.1`, `Bài N.2`; các ý a) b) c) trong cùng một bài toán thì KHÔNG tách mục (gõ trong cùng mục). `khuc=` lấy đúng theo bảng khúc trong `_dau-brief.md`.
   - Công thức: LaTeX trong `$…$` (`\sqrt{}`, `\dfrac{}{}`, `\begin{cases}…\\…\end{cases}` trên MỘT dòng, `\widehat{ABC}`, `\perp`, `\Delta ABC` như in, `\pi`, `^\circ`). Dấu nhân in "." giữa hai đoạn thẳng (OH.OM) gõ `$OH\cdot OM$`. Ký hiệu in lỗi font (vd "x ³ 0, x ¹ 9" = $x\ge 0, x\ne 9$; "£" = $\le$; "±" lẫn "≠") ⇒ gõ ký hiệu đúng nghĩa + ghi vào **Cảnh báo gõ:** nguyên dạng in.
4. Xong: tự đọc lại toàn tệp đối chiếu từng ảnh một lượt (đếm bài, đếm ý từng bài). Báo cáo (≤ 6 dòng): số bài, số ý, danh sách nhãn bài, số cảnh báo, các chỗ phải phóng to.

## B. Trạm ĐỐI CHIẾU (Opus, ngữ cảnh sạch) — tham số `<MA>` · `<P>` · `<TR>`

1. Sao `batch\DC9\<MA>.go<P>.md` thành `<MA>.go<P>.goc.md` (cùng thư mục) TRƯỚC khi sửa.
2. Đối chiếu TỪNG dòng với ảnh trang `<TR>` (phóng to như A.1 cho mọi công thức — vào `LV\z\doi<P>_*`): sót bài / ý · số, dấu, số mũ, căn dài ngắn, phân số, ngoặc, $\le$ / $<$, tên điểm, đơn vị · nhãn + `khuc=` đúng bảng khúc · `**Hình in:**` đúng vùng và mô tả · cảnh báo cụt mép / chỗ mờ đã đủ chưa. Bẫy §A11 (số mũ nhỏ, dấu trừ trước phân số, hỗn số, AN↔AB, l↔1, căn phủ tới đâu).
3. Sửa thẳng chỗ CHẮC CHẮN (Edit). Chỗ hai cách đọc ⇒ giữ, thêm vào `**Cảnh báo gõ:**` cả hai cách đọc. Chữ cụt mép: thử khôi phục theo nghĩa và ghi đề xuất vào cảnh báo ("đề xuất: …"), KHÔNG chèn vào thân đề.
4. Biên bản `batch\DC9\<MA>.go<P>.doi.md`: dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`; số bài/ý; bảng sửa (nhãn · in · trạm gõ ghi · đã sửa thành); danh sách cảnh báo còn mở.
Báo cáo (≤ 6 dòng): KẾT LUẬN, số chỗ sửa, chỗ còn nghi.
