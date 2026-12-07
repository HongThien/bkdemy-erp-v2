KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 8 (Bài 17a, 17b, 18a, 18b)

- Trạm kiểm (Opus). Giải mù trước: `TM-CKI-2026.p8.kiem.md`. Bản gốc trạm soạn: `TM-CKI-2026.p8.soan.goc.md` (sao trước khi sửa).
- Mã luật tệp soạn `luat: 6bbed6fa1f75` = mã hiện hành.
- Pha 0: đối chiếu ảnh `anh/t-6.png` + `z/p6-bai18.png` — đề trong tệp soạn khớp ảnh (số mũ $n$ ở 18a; 18b in "23 478 981" đã bỏ dấu cách hàng nghìn đúng luật).
- Máy: `tam\kiem-p8\kiem-p8.mjs` (đáp số, vét cạn) — 106008 phép kiểm, 0 FAIL; `tam\kiem-p8\kiem-p8-dong.mjs` (từng dòng biến đổi Phần 2 của 17b, 18a, 18b sau khi sửa) — 20396 phép kiểm, 0 FAIL.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem`: ✔ đạt cổng (4 câu tự luận · dạng cao 2 · vừa 2).
- Số câu khớp đáp số mù / bản soạn: 4/4 (đề cương không có đáp án in).

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa |
|---|---|
| chép đề | 0 |
| đáp số | 0 |
| lập luận | 1 (Bài 18a — bước nhảy $2.2^n=4.2^{n-1}$) |
| phạm vi kiến thức | 2 (Bài 18a, 18b — khai triển bình phương một bước) |
| định dạng | 0 |
| phân loại (loại câu / kho / dạng) | 0 |
| hình | 0 (không có hình) |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 17a | $(0;14);(-1;-10);(1;6);(-2;-2)$ | như mù | khớp | phạm vi: đạt (ước nguyên, tính chẵn lẻ, tìm thành phần chưa biết — Ch III) | giữ NDB01332 cao | không |
| Bài 17b | 8 cặp $(1;12);(0;-18);(2;2);(-1;-8);(3;0);(-2;-6);(8;-2);(-7;-4)$ | như mù | khớp | phạm vi: đạt (đặt thừa số chung bằng tính chất phân phối, quy tắc dấu ngoặc, ước nguyên — Ch III; "+3 = 18" giải bằng tìm số hạng, không chuyển vế) | giữ NDB01334 cao | không |
| Bài 18a | — (CM; $n\le2$ âm, $n\ge3$ chia 4 dư 3) | — (CM, cùng cách) | khớp | phạm vi: đạt SAU KHI SỬA — bản gốc viết $(2k+1).(2k+1)=4k^2+4k+1$ một bước = dùng ngầm hằng đẳng thức (cấm HK1, §A15) ⇒ đã chèn bước phân phối $2k.(2k+1)+1.(2k+1)=4k^2+2k+2k+1$. "SCP chia 4 dư 0 hoặc 1" không có sẵn trong whitelist nhưng đã tự chứng minh tại chỗ bằng chẵn / lẻ (hợp lệ). Không đồng dư. | giữ NDB02801 vua (nhóm Số chính phương chưa có mô tả / lý thuyết / ví dụ ⇒ không được `cao`; biểu thức không phải dãy luỹ thừa) | (1) chèn bước phân phối như cột phạm vi; (2) $2.2^n=4.2^{n-1}$ → $2.2^n=2^{n+1}=2^2.2^{n-1}=4.2^{n-1}$ (nêu rõ quy tắc nhân luỹ thừa cùng cơ số) |
| Bài 18b | — (CM; chia hết 3, không chia hết 9) | — (CM, cùng cách) | khớp | phạm vi: đạt SAU KHI SỬA — bản gốc khai triển $(3k+1).(3k+1)=9k^2+6k+1$ và $(3k+2).(3k+2)=9k^2+12k+4$ một bước (dùng ngầm hằng đẳng thức) ⇒ đã chèn bước phân phối cho cả hai. Dấu hiệu chia hết 3, 9; số dư khi chia 3 — Ch II. | giữ NDB02801 vua | chèn bước phân phối $3k.(3k+1)+1.(3k+1)$ và $3k.(3k+2)+2.(3k+2)$ |

## Xét điểm điều phối nêu (Bài 18a)
- $2.2^n-9$ âm khi $n=0;1;2$ ($-7;-5;-1$): bản soạn xét riêng, kết luận "số chính phương không âm" — đúng.
- Thứ tự cách giải theo luật nhóm Số chính phương K6: máy xác nhận cách 1 không dùng được (không có số nguyên tố $p<1000$ chia hết $A$ với mọi $n\ge3$), cách 2 không đủ (tận cùng 3, 5, 7, 9), số dư khi chia 3 chỉ loại được $n$ chẵn ⇒ số dư khi chia 4 là đúng thứ tự ưu tiên. `**Ghi chú:**` của bản soạn nêu đúng lí do — giữ.

## Cờ `**Chưa chắc:**`
- Đã xoá: không (bản soạn không có cờ).
- Đã thêm: không.
