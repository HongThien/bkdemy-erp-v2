# Biên bản kiểm — NTL6-CK1 khúc k5 (trạm kiểm Opus, 11/12)

- Mã luật tệp giải: `84f98d975c3b` = mã hiện hành.
- Số câu: 30 (P43: 5 TN + Bài 1a–1c, 2a–2b, 3.1a–c, 3.2a–b, 4a–4b, 5, 6, 7 Câu 1, 7 Câu 2 · P23: Phần I, 5 TN, Bài 1–3). Giải mù 100% (tệp `.mu.md`, script `tam-kiem-k5/mu.mjs`: tính lại biểu thức, vét cạn tìm $x$ / lời văn / Bài 7 cả hai câu, kiểm mỗi TN đúng MỘT phương án).
- Hình đề: mở đủ 4 ảnh (hc2, hb1, hb2, hb3), đều `nguon=goc` hợp lệ.

## Lệch đáp án mù
0 / 30 câu lệch (mọi `dap_an=`, `Chọn X.` và kết quả từng ý khớp mù; Bài 7 Câu 1 ba cặp $(2;7),(3;4),(6;9)$ khớp vét cạn; Câu 2 $n=313$ khớp).

## Chỗ đã sửa
- Đề sai không được nêu (sai): P23 Bài 3 — chu vi $42\ m$ cho cạnh bên $AD=5\ m$ nhưng chiều cao $DH=6\ m$ (cạnh bên ngắn hơn chiều cao — không thể; số đúng phải ≈ 7,2 m). Thêm `**Ghi chú:** Đề sai số liệu…` + dòng `Lưu ý:` đầu Phần 2 (§A4, §A14); đáp số giữ theo đề in (b, c không dùng $AD$).
- Chia Bước sai chỗ: P23 Bài 2c (3 phép tính ngắn, không phải bài cuối phiếu) ⇒ bỏ 3 tiêu đề Bước, viết lời giải thường.
- Hình — công thức bằng chữ rồi thay số: P23 Bài 1 (a, b), Bài 2 (a, b), Bài 3 (b) — thêm $2.(MN+NP)$, $MN.NP$, $2.(AB+BC)$, $AB.BC$, $\dfrac{(CD+AE).DH}{2}$ và dòng quy tắc bằng lời cho hình thoi / bình hành / tam giác không có tên đoạn; đổi `8.6:2`, `4.6:2`, `(12+24).6:2` sang `\dfrac`.
- P23 Phần I: viết công thức theo SGK — $C=4.a$, $C=2.(a+b)$, $S=\dfrac{m.n}{2}$, $C=a+b+2.c$, $S=\dfrac{(a+b).h}{2}$ (trước: `a.4`, `(a+b).2`, `m.n:2`).
- `## GHI CHÚ CHO NGƯỜI DUYỆT`: bổ sung dòng P23 Bài 3 đề sai, P43 Bài 7 Câu 2 là câu tiếng Anh giữ như in.
- Lập luận: không câu nào sai (P43 Câu 5 lập luận trái dấu + liệt kê đủ ước; Bài 7 Câu 1 liệt kê đủ mọi cặp $a<b<10$, $a\ge1$ — đã đối chiếu bằng máy; Câu 2 chia hết của tổng).

## Phạm vi
phạm vi: đạt — 30/30 câu (luỹ thừa cùng cơ số, quy tắc dấu ngoặc, phân phối, tích bằng 0, ƯC/BC/ƯCLN/BCNN, rút gọn phân số tiểu học qua ƯCLN, đối xứng Ch V, chu vi / diện tích Ch IV + tam giác tiểu học). Bài 7 Câu 1 giải bằng xét trường hợp (không dùng $\text{ƯCLN}.\text{BCNN}=a.b$ hay biến đổi đại số ngoài lớp 6).

## Chia Bước
Còn chia: P43 Bài 7 Câu 1, Câu 2 (bài nâng cao, ≥ 2 chặng) · P23 Bài 3 ý b) (bài cuối phiếu Hình, nhiều chặng). Không Phần 1 / sơ đồ.

## Chưa chắc
Không câu nào (P23 Bài 3 là đề sai đã ghi chú, đáp số theo đề in xác định duy nhất).

## Cổng
- `dung-de-tu-soan.mjs … --khoi 6 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng.
- `khuc.mjs kiem NTL6 NTL6-CK1 k5` ⇒ ✔ 30 câu, phần đề y nguyên.

KẾT LUẬN: ĐẠT
