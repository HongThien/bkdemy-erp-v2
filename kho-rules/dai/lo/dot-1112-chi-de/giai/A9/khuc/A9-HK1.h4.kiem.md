# Biên bản kiểm — A9-HK1 khúc h4 (Opus, 11/12)

- Số câu: 4 (Bài 29, Bài 30, Bài 31, Đề ôn Câu 11) — đều tự luận Hình, `dap_an=—`. Mã luật `975b088c1fd8` đúng.
- Giải mù trước (`A9-HK1.h4.mu.md`); bản gốc `A9-HK1.h4.soan.goc.md`.
- Lệch đáp án mù: 0 câu (mọi ý chứng minh đều đúng mệnh đề, cùng đường chứng minh trừ Bài 30a).
- Kiểm toạ độ: 58 phép (script `LV\tam-kiem-h4k3\kiem.mjs`, gồm cả 13 điều của khúc k3), nhiều bộ số mỗi bài (Bài 30: 4 vị trí M; Bài 31: A ở 100°/112°/130°; Câu 11: 3 tỉ lệ AB:AC; Bài 29: góc A 40°/70°/85°) — FAIL 0.

## Sửa
- **Phạm vi — Bài 30 a)**: tệp giải dùng "hai góc nội tiếp cùng chắn cung" (HK2) + `**Ghi chú:**` nói không có cách khác. Viết lại trong phạm vi HK1, 3 Bước: (1) $AO\perp BC$ tại $H$ (trung trực) · (2) vẽ đường kính $AD$, $\triangle ABD$ vuông tại $B$ (trung tuyến bằng nửa cạnh, chiều đảo) ⇒ $\triangle AHB\backsim\triangle ABD$ ⇒ $AB^2=AH\cdot AD$ · (3) $\triangle AMD$ vuông tại $M$ ⇒ $\triangle AMD\backsim\triangle AHN$ ⇒ $AM\cdot AN=AH\cdot AD$. Bỏ dòng Ghi chú. Ý b) giữ (c.g.c từ ý a).
- **Lập luận — Đề ôn Câu 11 c)**: "I nằm giữa K và D" trước dựa vào hình (Ghi chú "theo hình") ⇒ thay bằng lập luận: $D$ nằm giữa $B$, $E$ (chân đường cao của $\triangle ABE$ vuông tại $A$) ⇒ $K$ thuộc đoạn $AB$ ⇒ $I$ thuộc đoạn $BC$ ⇒ $I$, $D$ cùng một tia gốc $K$. Bỏ dòng Ghi chú (phần còn lại của nó là chú thích phương pháp, không phải lỗi đề).
- **Hình Bài 30** (`ve/h4.mjs`, xuất lại): thêm $D$ (đầu kia đường kính), $H$, nét đứt $AD$, $BD$, $MD$; bỏ $MB$ (lời giải mới không dùng); nới khung cho nhãn $D$. Mở xem: đủ điểm, không đè chữ.
- Đã xét, giữ nguyên:
  - Bài 31 c): không dùng đường trung bình (Khối 9 cấm, trừ Ngôi Sao Hoàng Mai) — thay bằng $\triangle AKG\backsim\triangle ABH$, $\triangle AIG\backsim\triangle ACH$ (c.g.c, tỉ số $\frac12$) ⇒ $KG\parallel BC$, $IG\parallel BC$ ⇒ thẳng hàng (tiên đề Euclid) — đúng bảng "CẤM → thay bằng", lập luận chặt; $BE=2BD$ qua $\triangle BOD\backsim\triangle BCE$; $G$ trung điểm $AH$ qua hai cặp đồng dạng. Đạt.
  - Hình Bài 31: "112°" là góc cực của $A$ trên nửa đường tròn ($\widehat{AOB}=68^\circ<90^\circ$ ⇒ $AB<AC$), không phải $\widehat{BAC}$ ($=90^\circ$) — không trái đề.
  - Bài 29 (d chia 2 Bước), Câu 11 a, b: đúng, đủ căn cứ, thứ tự đỉnh đúng; hình 29, 31, Câu 11 đúng dữ kiện, đủ điểm, không đánh dấu điều phải chứng minh.
- Phạm vi: Bài 29 đạt · Bài 30 đạt (sau sửa) · Bài 31 đạt · Đề ôn Câu 11 đạt (Thalès lớp 8, trung tuyến ứng cạnh huyền, hai tiếp tuyến cắt nhau; không góc nội tiếp).
- Câu còn `**Chưa chắc:**`: không.
- Cổng `dung-de-tu-soan.mjs --khoi 9 --buoc-3 --chi-kiem` ✔ · `khuc.mjs kiem A9 A9-HK1 h4` ✔ · `xuat-hinh.mjs` 4/4 ✔.

KẾT LUẬN: ĐẠT
