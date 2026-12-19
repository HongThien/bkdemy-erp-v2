# Giải 229 bài Hình 9 học kì 2 — brief cho TRẠM GIẢI và TRẠM KIỂM

Việc: viết lời giải chi tiết cho từng ý + một hình lời giải cho từng ý. Đề ở `de/<trạm>.md` (đọc hết trước khi viết).
Ghi đúng HAI tệp của mình: `giai/<trạm>.md` và `hinh/<trạm>.mjs`. Không sửa tệp nào khác, không đụng DB, không git, không mở trình duyệt.
Mẫu BẮT BUỘC đọc trước: `giai/mau.md` + `hinh/mau.mjs` (5 bài đã soát). Lời giải tham khảo theo mô hình: `../k9-hk2-so-tay/` (a1, a2 = A · b1, b2 = B · c = C · d = D · ef = E, F) — cùng cách chứng minh, nhưng viết ra theo khuôn dưới đây; KHÔNG trỏ "sổ tay", "câu @…", "bổ đề …".

## 1. Khuôn lời giải (spec-giai-bai.md §A5, §A6b, §A6c; Khối 9)
- Không viết "Hướng dẫn", "Mấu chốt", không in đậm. Chỉ lời giải.
- Ý NGẮN (một mạch suy luận, thường ≤ 12 dòng; kể cả "tứ giác nội tiếp" bằng hai góc vuông) ⇒ viết thẳng các dòng, KHÔNG chia Bước.
- Ý DÀI (cần ≥ 2 mốc hoặc kẻ đường phụ) ⇒ chia `Bước N: <điều có được sau bước này>` đứng riêng một dòng, N từ 1 liên tục, 2–6 bước, mỗi bước có chứng minh; không dòng nào đứng trước `Bước 1:`.
- Dòng cuối luôn là MỘT dòng `Vậy …` nhắc đúng điều đề hỏi (đủ mọi điều nếu ý hỏi nhiều điều).
- Mỗi dòng một mệnh đề, ≲ 70 ký tự hiển thị; hết câu xuống dòng; câu dài thì ngắt trước "nên / mà / suy ra". Viết thành câu ("Vì … nên …", "Suy ra …"), không gạch đầu dòng, không dùng `\Rightarrow`.
- Mỗi suy luận có căn cứ trong ngoặc, tên thống nhất: `(gt)` `(cmt)` `(ý a)` `(bước 1)` `(góc nội tiếp chắn nửa đường tròn)` `(hai góc nội tiếp cùng chắn cung $AC$)` `(hai góc đối đỉnh)` `(hai góc kề bù)` `(hai góc so le trong)` `(hai góc đồng vị)` `(tính chất hai tiếp tuyến cắt nhau)` `(định lí Pythagore)` `(cùng phụ với $\widehat{…}$)` `(cùng bù với $\widehat{…}$)` `(tổng hai góc đối của tứ giác nội tiếp)`.
- Hai tam giác: `Xét $\triangle …$ và $\triangle …$ có:` → mỗi điều kiện một dòng, kết `;` (dòng cuối `.`) → `Do đó $\triangle …\backsim\triangle …$ (g.g).` → `Suy ra $\dfrac{}{}=\dfrac{}{}$ hay $…$.` Đỉnh viết ĐÚNG thứ tự tương ứng.
- Bốn điểm cùng thuộc đường tròn / tứ giác nội tiếp: đúng khuôn trong mẫu (`Gọi $I$ là trung điểm của …` → trung tuyến ứng với cạnh huyền (1) → (2) → Từ (1), (2)). Tên trung điểm không trùng tên đã có.
- Ý sau dùng ý trước: viết `(ý a)`, không chứng minh lại. KHÔNG dùng ý sau cho ý trước. Một lời giải một cách. Việc "tương tự" được phép khi đổi vai y hệt, kèm nêu cặp tam giác / góc.
- Kí hiệu: `\widehat{ABC}` `\triangle` `\backsim` `\parallel` `\perp` `\dfrac` `\cdot` `\sqrt3` `90^\circ`, số thập phân `3{,}6`, cung viết chữ `cung $AC$`, `cung nhỏ $BC$`; `\in`. Mọi tên điểm nằm trong `$…$`; không chữ Việt trong `$…$`.

## 2. Chỉ dùng kiến thức sách mới (chương trình 2018, Toán 9 KNTT) — vi phạm là SAI
| CẤM (kể cả dùng ngầm) | Thay bằng |
|---|---|
| góc tạo bởi tiếp tuyến và dây | tiếp tuyến ⊥ bán kính + tam giác cân ⇒ nửa góc ở tâm; hoặc kẻ đường kính, hai góc cùng phụ |
| dấu hiệu tứ giác nội tiếp (tổng hai góc đối 180° ⇒ nội tiếp, hai đỉnh cùng nhìn một cạnh dưới góc bằng nhau, góc ngoài = góc trong đối ⇒ nội tiếp) | chỉ hai góc VUÔNG cùng nhìn một đoạn (khuôn mẫu); không có góc vuông ⇒ gọi X' là giao điểm thứ hai của đường tròn qua ba điểm với một đường thẳng, chứng minh X' trùng X (xem D1 câu 2 trong d.md); hoặc chỉ ra một điểm cách đều bốn điểm; hoặc tránh hẳn, đi bằng tam giác đồng dạng |
| góc có đỉnh trong / ngoài đường tròn · phương tích dùng thẳng | góc ngoài tam giác + góc nội tiếp · mỗi lần viết ra cặp tam giác đồng dạng |
| hệ thức $AH^2=BH\cdot CH$, $AB^2=BH\cdot BC$… dùng thẳng | viết cặp tam giác đồng dạng (g.g) |
| góc ngoài bằng góc trong đối diện | hai dòng: tổng hai góc đối 180°, kề bù |
| đường trung bình (tam giác, hình thang), kể cả "M, N trung điểm nên MN ∥ BC" | tam giác đồng dạng c.g.c tỉ số $\frac12$ rồi góc đồng vị, hoặc hình bình hành |
| "ba góc vuông ⇒ hình chữ nhật" | tổng bốn góc 360° ⇒ đủ bốn góc vuông |
| "đường kính ⊥ dây thì qua trung điểm" trích như định lí | tam giác cân tại O có đường cao cũng là đường trung tuyến |
| định lí sin, côsin, $S=\frac12ab\sin C$, Ptolemy, Simson, Euler, Menelaus, Ceva, tỉ số lượng giác góc tù, Cô-si nêu tên | Pythagore, tỉ số lượng giác góc nhọn, đồng dạng, $(a-b)^2\ge0$ |
ĐƯỢC dùng: lớp 6–8 (tam giác bằng nhau, đồng dạng, Thales, phân giác, hình bình hành, hình thang cân, trọng tâm, ba đường cao đồng quy, trung tuyến ứng với cạnh huyền hai chiều, trung trực, bất đẳng thức tam giác) · góc ở tâm, góc nội tiếp và hệ quả · tính chất (chiều thuận) tứ giác nội tiếp · tiếp tuyến: tính chất và dấu hiệu, hai tiếp tuyến cắt nhau · độ dài cung, hình quạt. Tam giác đồng dạng nhau thì tỉ số hai trung tuyến / đường cao tương ứng phải chứng minh lại bằng một cặp đồng dạng nữa.

- CẤM thêm: phương pháp toạ độ, vectơ (lớp 10) ⇒ viết bằng hình học thuần tuý.

## 3. Đúng là trên hết
- Giải tới nơi, không bỏ bước, không "dễ thấy". Trước khi chuyển sang kết luận thẳng hàng / trùng nhau phải nêu vị trí (cùng phía, nằm giữa) bằng lí do, không "theo hình vẽ".
- Cực trị / điểm cố định: chứng minh bất đẳng thức, chỉ ra dấu bằng xảy ra khi nào và là vị trí nào; điểm cố định phải nói vì sao cố định.
- Bí thật sự sau khi đã thử nhiều hướng ⇒ viết phần làm được, thêm dòng `> Chưa chắc: …` (dòng bắt đầu bằng `> ` không vào kho) và báo về. Đề sai (thử số ra sai) ⇒ `> Đề sai: …`. CẤM bịa.

## 4. Tệp `giai/<trạm>.md`
`=== <mã bài><ý>` (vd `=== k204a`) rồi các dòng lời giải; `> ` = ghi chú nội bộ. Dòng giả định không đúng trên hình đang vẽ (trường hợp dấu bằng, giả sử phản chứng, vị trí đặc biệt) ⇒ kết dòng bằng ` %k` để máy không thử số dòng đó; chỉ dùng khi đúng như vậy — lạm dụng là lỗi.
Viết tệp bằng công cụ Write / Edit (không dùng `String.replace` hay sed với LaTeX). Ghi dần, 4–5 bài một lần, kiểm ngay.

## 5. Tệp `hinh/<trạm>.mjs` — `export const LG = { '<mã><ý>': [nét, điểm thêm?, đặt tên?, tên không vẽ?] }`
- Hình của ý = giả thiết ý đó cần + mọi điểm, đoạn lời giải nhắc tới. ĐỎ `!` = điều ý này chứng minh / tính; `~` = đường phụ kẻ thêm (đỏ nét đứt); còn lại không tiền tố. Bỏ bớt nét của ý khác cho thoáng.
- Nét: `*ABC` tam giác đậm · `AB` đoạn · `-AB` nét đứt · `AB>` tia kéo qua B, `<AB>` kéo hai đầu · `(O:A)` đường tròn tâm O qua A (`(O)` = đường tròn (O;1) của bài tam giác) · `d:BC` đường tròn đường kính BC · `n:ABC` nửa đường tròn đường kính AB phía C · `c:ABC` đường tròn qua ba điểm · `i:ABC` nội tiếp · `v:EBC` dấu vuông, ĐỈNH TRƯỚC (vuông tại E) · `g1:ABC,DEF` đánh dấu các góc bằng nhau, đỉnh GIỮA như tên góc (g2, g3 cho nhóm khác) · `1:AM,MB` gạch bằng nhau · `.X` chỉ hiện điểm X · `=` lấy mọi nét hình đề, kèm `/nét` bỏ bớt từng nét.
- Điểm thêm: `({ A, B }) => ({ I: mid(A, B) })`, hàm có sẵn ở `../may-lg.mjs` (mid, ch chân vuông góc, gl giao hai đường, cc tâm ngoại tiếp, nt tâm nội tiếp, dx đối xứng, lai giao điểm thứ hai, tia, song, vg, pg, tt…; xem đầu `../k9-hk2-vao-kho-2/may.mjs`). Có thể trả lại cả bộ điểm để dựng cấu hình đặc biệt của riêng ý đó (như k204c). Đủ điểm đề đã cho, mọi điểm dựng từ giả thiết.
- Đặt tên: `'E:120 H:200'` = hướng đặt tên (độ) khi tên đè nét; `'F:225>-2,5'` đẩy thêm. Mục 4: tên có trong lời giải nhưng cố ý không vẽ (điểm trùng).

## 6. Tự kiểm — từ gốc repo
`node kho-rules/hinh/lo/k9-hk2-giai/kiem.mjs <trạm>` (thêm `--chi <mã>` cho nhanh, `--ky` xem chỗ máy không thử được, `--bang <thư mục scratch>` xuất bảng ảnh 12 hình để xem bằng Read).
Phải đạt: 0 dòng ❌. Dòng `·` là nhắc: sửa hết loại tên đè nét / tên gần điểm khác / dòng quá dài; "chỉ 1 Bước" ⇒ bỏ chia bước. `SỐ SAI` nghĩa là khẳng định đó sai trên hình: sửa lời giải (hoặc thứ tự đỉnh), đừng né bằng `%k`.
XEM bảng ảnh bằng mắt: điều chứng minh có đỏ không, dấu góc đúng chỗ, hình không rối.

## 7. Báo về (≤ 12 dòng)
Số bài, số ý xong · kết quả dòng cuối của máy kiểm · ý nào `Chưa chắc` / `Đề sai` (nêu lí do) · ý nào dùng `%k`.
