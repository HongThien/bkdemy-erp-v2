KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 4 (Bài 3a–3f, 4a–4d)

- Trạm kiểm: Opus. Mã luật tệp soạn `6bbed6fa1f75` = mã hiện hành.
- Giải mù trước: `TM-CKI-2026.p4.kiem.md` (16 phép thử máy, 0 FAIL; quét nghiệm nguyên để bắt sót). Bản gốc trước khi sửa: `TM-CKI-2026.p4.soan.goc.md`.
- Pha 0: đủ 10 câu, đề chép khớp ảnh `anh/t-4.png` + `z/p4-bai3.png`, `z/p4-bai4.png`; Bài 4 in ký hiệu ⋮ thật ⇒ `\vdots` + `**Ghi chú:**` đúng luật đề cương.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem` sau khi sửa: ✔ đạt cổng (10 câu: 6 TLN · 4 tự luận; dạng cao 9 · vừa 1; chưa chắc 0).
- Đáp số: 10/10 câu khớp đáp số mù; không câu nào lệch.

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa |
|---|---|
| chép đề | 0 |
| đáp số | 0 |
| lập luận | 0 |
| phạm vi kiến thức | 1 (Bài 3a) |
| định dạng | 0 |
| phân loại (loại câu / kho / dạng / mức chắc) | 1 (Bài 3e) |
| hình | 0 |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 3a | $-5$ | $-5$ | khớp | phạm vi: vi phạm giá trị tuyệt đối (ở `**Chú ý:**` Phần 1) — đã sửa, nay đạt | giữ NDB01315 cao | `**Chú ý:**` viết "giữ dấu của số có giá trị tuyệt đối lớn hơn" (giá trị tuyệt đối CẤM hẳn ở HK1) và "lấy hai số đối trừ nhau" (sai quy tắc) ⇒ viết lại theo quy tắc SGK: phần số tự nhiên lớn trừ phần số tự nhiên nhỏ, mang dấu của số có phần số tự nhiên lớn hơn |
| Bài 3b | 224 | 224 | khớp | phạm vi: đạt (tìm thành phần chưa biết, $a-(-b)=a+b$) | giữ NDB01318 cao | — |
| Bài 3c | $x=2$ hoặc $x=3$ | như mù | khớp | phạm vi: đạt (tích bằng 0, thành phần chưa biết) | giữ NDB01321 cao | — |
| Bài 3d | 15 | 15 | khớp | phạm vi: đạt ($a^m:a^n$, thành phần chưa biết) | giữ NDB01319 cao | — |
| Bài 3e | 2 | 2 | khớp | phạm vi: đạt ($a^{m+n}=a^m.a^n$ đọc ngược, đặt thừa số chung, so số mũ cùng cơ số) | đổi NDB01411 → NDB02809, giữ `vua` | NDB01411 là "tổng các luỹ thừa KHÁC cơ số, cùng số mũ $x$ ở hai vế" — không khớp đề (một cơ số $3$, vế phải là số); bài là tìm $x$ ở số mũ, đề ghi $x\in\mathbb{Z}$ ⇒ NDB02809, vẫn `vua` vì phải đặt thừa số chung trước (mô tả dạng chỉ có $k.a^u\pm m=p$); sửa dòng giải thích ở cuối tệp |
| Bài 3f | 6 | 6 | khớp | phạm vi: đạt (cùng số mũ lẻ ⇒ cơ số bằng nhau — có trong lý thuyết nhóm NNB01635) | giữ NDB01320 cao | — |
| Bài 4a | $\{6;9;18;27\}$ | như mù | khớp | phạm vi: đạt (ước nguyên, lọc khoảng) | giữ NDB01325 cao (mô tả + ví dụ của NDB01325 có cả ca một điều kiện; NDB04119 chưa có lý thuyết / mô tả; dạng sau thắng) | — |
| Bài 4b | $\{-18;-12;-6;0;6\}$ | như mù | khớp | phạm vi: đạt | giữ NDB01325 cao (như 4a; ví dụ "$x\vdots 3$ và $-6<x<6$" nằm ngay trong mô tả NDB01325) | — |
| Bài 4c | $\{48;60\}$ | như mù | khớp | phạm vi: đạt (liệt kê bội rồi lọc — đúng PP NDB01325) | giữ NDB01325 cao | — |
| Bài 4d | 6 | 6 | khớp | phạm vi: đạt (ƯCLN bằng phân tích thừa số nguyên tố) | giữ NDB01325 cao (NDB00406 cũng hợp cho số tự nhiên; đề ghi số nguyên, dạng sau thắng) | — |

## Cờ `**Chưa chắc:**`

- Trạm soạn không treo cờ nào; trạm kiểm không thêm cờ nào.

## Ghi chú cho điều phối

- Bản đồ: ví dụ 2 của NDB02809 sai ($(-3)^x+44=7$ ⇒ "$3^x=-27=(-3)^3$ … $x=-3$" — lẫn cơ số, số mũ âm ngoài phạm vi K6). Không ảnh hưởng câu này (lời giải 3e theo PP + ví dụ 1 của dạng), nhưng nên báo trưởng khối K6 sửa ví dụ dạng.
- Định dạng đã soát: dấu nhân chấm, `\text{Ư}`, `\text{ƯC}`, `\text{ƯCLN}`, `\vdots`; Phần 1 không lộ đáp số cuối; card 3–4 bước; tìm $x$ theo thành phần chưa biết, không "chuyển vế".
