# Biên bản kiểm — A7-HK1 khúc h4 (trạm kiểm Opus)

- Số câu: 6 (Câu 54, 55, 63, 64, 65, Đề 1 Câu 17) — mọi câu `tu_luan`, `dap_an=—`. Mã luật `d879b1c53981` khớp brief.
- Giải mù: `A7-HK1.h4.mu.md` (ghi trước khi mở tệp giải); toạ độ `LV/tam-kiem-h4/mu.mjs` — 2 bộ cho Câu 54, 1 bộ mỗi câu còn lại; mọi điều phải chứng minh OK, 0 FAIL.
- Lệch đáp án / kết luận mù ↔ tệp giải: 0 câu. Câu 54d: mù tự đọc "E, I, M" thành "E, I, N" (đề không có M; toạ độ E, I, N thẳng hàng) — trùng cách xử của trạm giải; giữ `**Ghi chú:**` + `Lưu ý:` đầu Phần 2.

## Sửa lập luận
- Câu 54c Bước 3: thêm dòng nối $\widehat{KAD}+\widehat{KDA}=\widehat{EAK}+\widehat{EDK}=\widehat{AKD}$ (trước đó nhảy thẳng tới $\widehat{AKD}+\widehat{AKD}=180^\circ$).
- Câu 54d Bước 4: bỏ "qua một điểm chỉ vẽ được một đường thẳng vuông góc" (không có trong lý thuyết KNTT 7 của whitelist); thay bằng "cùng vuông góc với $BC$ ⇒ song song hoặc trùng; có điểm chung $E$ ⇒ trùng".
- Câu 65 Bước 2–3: viết lại. Bản cũ gọi thêm $I=MN\cap BC$ (điểm không có trên hình giải, phải lấy "theo hình $I$ nằm giữa $E$ và $C$") rồi chứng minh $I$ trùng $K$; nay chứng minh thẳng $\triangle KME=\triangle KNC$ (c.g.c) ⇒ $\widehat{MKE}=\widehat{NKC}$ ⇒ $\widehat{EKC}=180^\circ$ (cộng góc, HH00171) ⇒ $K\in BC$. Vị trí còn lấy theo hình: $E$, $C$ khác phía đối với $MN$ (chấp nhận theo brief).
- Câu 65 Bước 1: tiêu đề đổi thành đích ("Chứng minh $ME=CN$ …"); "$\triangle ABC$ cân tại $A$ (gt)" ⇒ "Vì $AB=AC$ (gt) nên $\triangle ABC$ cân tại $A$".
- Đề 1 Câu 17c Bước 3: thêm căn cứ vì sao $N$, $E$ khác phía đối với $BC$.
- Vị trí "theo hình" đã xét: 55d (tia $AN$ nằm giữa $AD$, $AE$), 17b ($I$ nằm giữa $B$, $E$) — đều là vị trí điểm, không có kết luận cần chứng minh nào dựa hình.

## Bước (§A6c)
- Câu 63: gộp Bước 2 (chỉ một dòng "hai góc tương ứng") vào Bước 1 ⇒ còn 2 bước. Các câu khác đạt: ý ngắn (54a, b; 55a–c; 17a, b) viết thẳng; 54c, 54d, 55d, 63, 64, 65, 17c chia Bước, tiêu đề có đích.

## Phạm vi (đúng lớp, đúng chủ đề — mốc CKI Hình 7)
- Câu 54: phạm vi: đạt (c.g.c, c.c.c, tam giác cân, cùng vuông góc ⇒ song song).
- Câu 55: phạm vi: đạt (c.g.c, c.c.c, ch - gn, ch - cgv, hai tia cùng là phân giác ⇒ trùng — HH00170).
- Câu 63: phạm vi: đạt (c.g.c, cộng góc — HH00171).
- Câu 64: phạm vi: đạt (c.g.c, c.c.c, so le trong, tiên đề Ơ-clit — HH00172; không dùng hình bình hành, đường trung bình).
- Câu 65: phạm vi: đạt (đường phụ $ME\parallel AC$, tam giác cân, c.g.c, cộng góc; không đường trung bình).
- Đề 1 Câu 17: phạm vi: đạt (c.g.c, cộng góc; 17b dùng tam giác bằng nhau, không chiều đảo trung trực).
- Thứ tự đỉnh mọi cặp tam giác bằng nhau đã soát (kể cả $\triangle EBD=\triangle ECK$, $\triangle MBC=\triangle DCB$, $\triangle NDC=\triangle BCD$, $\triangle KME=\triangle KNC$, $\triangle MBN=\triangle MEC$): đúng.

## Hình giải (đã mở cả 6 PNG)
- g-h4-65: bỏ gạch $AB=AC$ (gạch trên $AB$ rơi vào đoạn con $AM$ — ngụ ý $AM=AC$), thay bằng đánh dấu hai góc đáy $B$, $C$.
- g-h4-d1-17: thêm đoạn $BE$ và điểm $I$ (ý b dùng mà hình thiếu); hai cung góc $\widehat{BAM}=\widehat{MAE}$ tách khe ở tia $AM$ (trước là hai cung kép liền nhau, đọc như một góc).
- g-h4-54, 55, 63, 64: đúng dữ kiện, đủ điểm, không đánh dấu điều phải chứng minh. (63, 64, 17: đoạn nối qua điểm giữa là cạnh của các tam giác lời giải dùng — tất yếu thẳng hàng trên hình đúng toạ độ.)
- Xuất lại `xuat-hinh.mjs A7 A7-HK1 h4`: 6/6 ✔.

## Câu còn Chưa chắc
- Không.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem`: ✔ đạt cổng. `khuc.mjs kiem A7 A7-HK1 h4`: ✔.

KẾT LUẬN: ĐẠT
