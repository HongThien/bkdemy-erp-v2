KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 7 (Bài 13a, 13b, 14a, 14b, 15, 16)

- Trạm kiểm (Opus). Giải mù trước: `TM-CKI-2026.p7.kiem.md`. Bản gốc trạm soạn: `TM-CKI-2026.p7.soan.goc.md` (sao trước khi sửa).
- Mã luật tệp soạn `luat: 6bbed6fa1f75` = mã hiện hành.
- Pha 0: đối chiếu ảnh `anh/t-6.png` — đề trong tệp soạn khớp ảnh từng chữ, số, ký hiệu; không sót ý.
- Máy: `tam\kiem-p7\kiem-p7.mjs` — 400006 phép kiểm, 0 FAIL.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem`: ✔ đạt cổng (6 câu · 1 TLN · 5 tự luận · dạng cao 6).
- Số câu khớp đáp số mù / bản soạn: 6/6 (đề cương không có đáp án in).

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa |
|---|---|
| chép đề | 0 |
| đáp số | 0 |
| lập luận | 0 |
| phạm vi kiến thức | 0 |
| định dạng | 1 (Bài 14b) |
| phân loại (loại câu / kho / dạng) | 0 |
| hình | 0 (không có hình) |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 13a | — (CM $\text{ƯCLN}=1$) | — (CM) | khớp | phạm vi: đạt (ƯCLN, tính chất chia hết của hiệu — Ch II) | giữ NDB00388 cao | không |
| Bài 13b | — (CM $\text{ƯCLN}=1$) | — (CM) | khớp | phạm vi: đạt (nhân theo BCNN của hệ số, hiệu chia hết — Ch II; không Euclid) | giữ NDB00390 cao | không |
| Bài 14a | $\{-10;-2;-1;7\}$ | $\{-10;-2;-1;7\}$ | khớp | phạm vi: đạt (ước nguyên, chia hết trong $\mathbb{Z}$, tìm số hạng / thừa số chưa biết — Ch III; không chuyển vế) | giữ NDB01327 cao (đề hỏi số nguyên ⇒ nhóm Số nguyên đứng sau nhóm số tự nhiên NDB00381) | không |
| Bài 14b | 12 giá trị $\{-17;-7;-2;-1;1;2;4;5;7;8;13;23\}$ | như mù | khớp | phạm vi: đạt (như 14a) | giữ NDB01327 cao | tách 6 dòng "Với … thì …. Với … thì …." (hai câu một dòng, trái §A18) thành 12 dòng, mỗi dòng một trường hợp, thêm phép tính $n=d+3$ |
| Bài 15 | $(6;66);(66;6);(30;42);(42;30)$ | như mù | khớp | phạm vi: đạt (ƯCLN, nguyên tố cùng nhau — Ch II) | giữ NDB00416 cao | không |
| Bài 16 | $p=3$ | 3 (`tra_loi_ngan`) | khớp | phạm vi: đạt (số dư khi chia cho 3, số nguyên tố / hợp số — Ch II, đúng khuôn dạng) | giữ NDB00394 cao | không |

## Ghi nhận khác (không sửa)
- Khung tách Bài 13 (chứng minh) thành 13a, 13b là quyết định của khung điều phối; trạm kiểm không đổi nhãn (§A10). Mỗi ý tự đủ nghĩa.
- Bài 15: không xét $a=0$ hoặc $b=0$ trong lời giải — đúng theo lý thuyết nhóm ($a$, $b$ khác 0); máy xác nhận $a=0$ cho $\text{ƯCLN}(0,72)=72\ne6$ nên không sót nghiệm.
- Phần 1 của cả 6 câu: card 3–4 bước, không lộ đáp số cuối.

## Cờ `**Chưa chắc:**`
- Đã xoá: không (bản soạn không có cờ).
- Đã thêm: không.
