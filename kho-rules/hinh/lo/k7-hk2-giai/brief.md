# Giải bài Hình 7 học kì 2 — brief cho TRẠM GIẢI

Việc: viết lời giải cho từng ý + một hình lời giải cho từng ý. Đề ở `de/<trạm>.md` (đọc hết trước khi viết).
Ghi đúng HAI tệp của mình: `giai/<trạm>.md`, `hinh/<trạm>.mjs`. Không sửa tệp khác, không đụng DB, không git, không mở trình duyệt.
Đọc trước: `giai/mau.md` + `hinh/mau.mjs` (5 bài mẫu, làm ĐÚNG khuôn này). Cách chứng minh tham khảo ở sổ tay: mỗi ý trong đề có `← A6.4` = câu nằm ngay dưới `[HÌNH: a6-c4]` trong tệp `../k7-hk2-so-tay/a6.md` (`~` = làm gần giống); `bode.md`, `nen.md`, `dang.md` = bổ đề, kiến thức, các dạng câu hỏi. Nên theo cách của sổ tay, nhưng viết lại theo khuôn dưới đây với tên điểm của ĐỀ này; KHÔNG trỏ "sổ tay", "câu …", "bổ đề …": cần bổ đề nào thì chứng minh luôn trong bài.

## 1. Khuôn
- Chỉ lời giải; không "Hướng dẫn", "Mấu chốt", không in đậm, không gạch đầu dòng, không `\Rightarrow`.
- Ý NGẮN (một mạch, ≤ ~12 dòng) ⇒ viết thẳng, KHÔNG chia Bước. Ý DÀI (≥ 2 mốc hoặc kẻ đường phụ) ⇒ `Bước N: <điều có được>` đứng riêng dòng, từ 1 liên tục, 2–6 bước, không dòng nào đứng trước `Bước 1:`.
- Dòng cuối là MỘT dòng `Vậy …` nhắc đủ mọi điều đề hỏi.
- Mỗi dòng một mệnh đề, ≲ 70 kí tự; hết câu xuống dòng; câu dài ngắt trước "nên / mà / suy ra". Viết cho học sinh lớp 7: đủ dòng, câu ngắn, không bỏ bước, không "dễ thấy".
- Hai tam giác: `Xét $\triangle …$ và $\triangle …$ có:` → ba điều kiện, mỗi điều một dòng kèm căn cứ → `Do đó $\triangle …=\triangle …$ (c.g.c).` Đỉnh đúng thứ tự tương ứng. Tên trường hợp: `(c.c.c)` `(c.g.c)` `(g.c.g)` `(ch - gn)` `(ch - cgv)` `(cgv - cgv)` `(cgv - gn)`. (c.g.c): góc phải XEN GIỮA hai cạnh; (cgv - gn): góc nhọn KỀ cạnh góc vuông ấy.
- Căn cứ trong ngoặc, tên thống nhất: `(gt)` `(cmt)` `(ý a)` `(bước 1)` `(hai cạnh tương ứng)` `(hai góc tương ứng)` `(hai góc đối đỉnh)` `(hai góc kề bù)` `(hai góc so le trong)` `(hai góc đồng vị)` `(cạnh huyền là cạnh lớn nhất)` `(bất đẳng thức tam giác)` `(quan hệ giữa góc và cạnh đối diện)` `(cùng phụ với $\widehat{…}$)`. Cạnh chung viết `$AM$ là cạnh chung`.
- Ý sau dùng ý trước: viết `(ý a)`, không chứng minh lại. KHÔNG dùng ý sau cho ý trước.
- Dấu nhân: viết liền `2AM` hoặc dấu chấm `\dfrac{1}{2}.60^\circ`; không `\cdot`. Phân số `\dfrac`. Mọi tên điểm trong `$…$`; không chữ Việt trong `$…$`.

## 2. Kiến thức được dùng (Toán 7, KNTT)
ĐƯỢC: góc đối đỉnh, kề bù, song song (ba dấu hiệu, tính chất, tiên đề Euclid, cùng vuông góc / cùng song song) · tổng ba góc, góc ngoài · các trường hợp bằng nhau · tam giác cân, đều, vuông cân · đường trung trực cả hai chiều · quan hệ góc – cạnh đối diện · đường vuông góc, đường xiên, hình chiếu · bất đẳng thức tam giác · trung tuyến, trọng tâm ($AG=\dfrac{2}{3}AM$) · điểm thuộc tia phân giác cách đều hai cạnh (hai chiều) · ba đường phân giác, ba đường trung trực, ba đường cao đồng quy (chỉ khi đề CUỐI kì hoặc chính đề hỏi; đề GIỮA kì ⇒ tránh, dùng trung trực hoặc tam giác bằng nhau).
CẤM, kể cả dùng ngầm:
| Cấm | Thay bằng |
|---|---|
| Pythagore, căn, lượng giác, đường tròn, diện tích, toạ độ, vectơ | so sánh cạnh – góc, tam giác bằng nhau |
| hình bình hành, hình chữ nhật, hình thang…, "tứ giác" | hai tam giác bằng nhau |
| đường trung bình ("hai trung điểm nên song song / bằng nửa"), Thalès, đồng dạng | kéo dài trung tuyến gấp đôi, tam giác bằng nhau, hoặc góc ở đáy hai tam giác cân |
| "trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền" và chiều ngược, "cạnh đối diện góc $30^\circ$ bằng nửa cạnh huyền" trích thẳng | chứng minh ngay trong bài (xem `bode.md`) |
| "tam giác cân nên trung tuyến / phân giác / đường cao trùng nhau" trích thẳng | chứng minh bằng hai tam giác bằng nhau, hoặc hai điểm cách đều hai đầu đoạn thẳng ⇒ đường trung trực |
| "tam giác có trung tuyến là phân giác / đường cao nên cân" trích thẳng | chứng minh bằng hai tam giác bằng nhau |

## 3. Đúng là trên hết
- Trước khi cộng, trừ góc hoặc đoạn phải có lí do vị trí (điểm nằm giữa, tia nằm giữa). Thẳng hàng: cùng đường trung trực / phân giác / trung tuyến qua trọng tâm · cộng góc ra $180^\circ$ (nêu hai điểm ở khác phía) · tiên đề Euclid · hai góc trùng nhau (cùng phía) · hai đường cùng vuông góc tại / qua một điểm.
- Lời giải phải đúng cho MỌI hình hợp đề, không chỉ hình đang vẽ: máy thử thêm trên vài tam giác khác dáng (`SAI TRÊN HÌNH KHÁC DÁNG`). Gặp lỗi này thì tách trường hợp hoặc đổi cách; chỉ khi đề ngầm định một hình (đề có hình, vị trí điểm như hình) mới xin miễn ở mục 5 của hình, ghi lí do.
- Lớn nhất / nhỏ nhất / tìm điều kiện: chứng minh cả hai chiều cần thiết, nói rõ dấu bằng khi nào, vị trí nào.
- Bí sau nhiều hướng ⇒ viết phần làm được, thêm dòng `> Chưa chắc: …`. Thử số thấy đề sai ⇒ `> Đề sai: …`. CẤM bịa.

## 4. Tệp `giai/<trạm>.md`
`=== <mã bài>.<ý>` (vd `=== a245.a`, `=== dg32.3.b`) rồi các dòng. `> ` = ghi chú nội bộ. Dòng không đúng trên hình đang vẽ vì là trường hợp khác / giả sử phản chứng / dấu bằng ⇒ kết dòng bằng ` %k`; lạm dụng là lỗi. Viết tệp bằng Write / Edit (không sed, không heredoc với LaTeX). Ghi dần 4–5 bài một lần, kiểm ngay.

## 5. Tệp `hinh/<trạm>.mjs` — `export const LG = { '<mã>.<ý>': [nét, điểm thêm?, đặt tên?, tên không vẽ?, 'lí do miễn thử hình khác dáng'?] }`
- Hình của ý = giả thiết ý đó cần + mọi điểm, đoạn lời giải nhắc. Bỏ nét của ý khác cho thoáng. Đánh dấu đủ góc vuông, đoạn bằng nhau, góc bằng nhau mà lời giải dùng.
- `!` ĐỎ = điều ý này chứng minh; `~` = đường kẻ thêm (đỏ, nét đứt); không tiền tố = xanh. Chứng minh hai tam giác bằng nhau ⇒ tô nền `x:ABM h:ACM`.
- Nét: `*ABC` tam giác chính · `AB` đoạn · `-AB` nét đứt · `AB>` kéo qua B · `<AB>` kéo hai đầu · `v:BAC` vuông TẠI A (đỉnh giữa) · `1:AB,AC` gạch bằng nhau (1–3 gạch, 4 = chéo) · `g1:BAM,CAM` góc bằng nhau (đỉnh giữa; g2, g3 nhóm khác) · `.X` chỉ hiện điểm · `=` lấy mọi nét hình đề, kèm `/nét` bỏ bớt.
- Điểm thêm: `({ A, B }) => ({ I: mid(A, B) })`, hàm import từ `../may-lg.mjs`: `mid(a,b)` · `ch(p,a,b)` chân vuông góc từ p xuống ab · `gl(a,b,c,d)` giao hai đường thẳng · `dx(a,o)` đối xứng của a qua o · `tren(a,b,t)` (t = 1 là b, t > 1 kéo dài) · `song(x,a,b)`, `vg(x,a,b)`, `pg(a,b,c)` điểm thứ hai của đường qua x song song / vuông góc ab, của tia phân giác góc abc. Điểm tên `z` = không hiện tên. Dựng từ giả thiết, không ước lượng.
- Đặt tên khi tên đè nét: `'E:120 H:200'` (hướng, độ); đẩy thêm `'F:225>-2,5'`. "Tên không vẽ" chỉ cho điểm trùng một điểm đã vẽ.

## 6. Tự kiểm — từ gốc repo
`node kho-rules/hinh/lo/k7-hk2-giai/kiem.mjs <trạm>` (`--chi <mã>` cho nhanh, `--ky` xem chỗ máy không hiểu, `--bang <thư mục scratch>/<trạm>` xuất bảng ảnh 12 hình, mở bằng Read).
Phải 0 dòng ❌, không còn `⏳ chưa làm`. Dòng `·` là nhắc: sửa tên đè nét, tên gần điểm khác, dòng dài, hai câu một dòng ("tên xa chấm" xem ảnh thấy ổn thì thôi). `SỐ SAI` = khẳng định sai: sửa lời giải, đừng né bằng `%k`. Cuối cùng XEM hết bảng ảnh bằng mắt.

## 7. Báo về (≤ 10 dòng)
Số bài, số ý · dòng cuối của máy kiểm · ý `Chưa chắc` / `Đề sai` kèm lí do · ý dùng `%k`, ý xin miễn.
