# Giải bài Hình 8 học kì 2 — brief cho TRẠM GIẢI

Việc: viết lời giải cho từng ý + một hình lời giải cho từng ý. Đề ở `de/<trạm>.md` (đọc hết trước khi viết).
Ghi đúng BA tệp của mình: `giai/<trạm>.md`, `hinh/<trạm>.mjs`, `dung/<trạm>.mjs`. Không sửa tệp khác, không đụng DB, không git, không mở trình duyệt, không gọi agent khác.
Đọc trước: `giai/mau.md` + `hinh/mau.mjs` + phần đầu `bai.mjs` (10 bài mẫu Thùy ĐÃ DUYỆT — làm ĐÚNG khuôn và giọng này). Cách chứng minh tham khảo ở sổ tay: mỗi ý trong đề có `← E1.2` = `##VD` thứ 2 trong `../k8-hk2-so-tay/e1.md` (`~` = làm gần giống, `-` = không có trong sổ tay, `=…` = kiến thức đã học); `bo-de.md` là các bổ đề. Phải theo cách của sổ tay khi ý có trong sổ tay, nhưng viết đủ theo khuôn dưới đây với tên điểm của ĐỀ này; KHÔNG trỏ "sổ tay", "câu …", "bổ đề …": cần bổ đề nào thì chứng minh luôn trong bài.

## 1. Khuôn
1. Chỉ phần trình bày: không hướng dẫn, không mấu chốt, không sơ đồ, không in đậm, không gạch đầu dòng, không mũi tên ⇒ (viết "nên / mà / suy ra / do đó").
2. Ý NGẮN (một mạch, ≤ ~12 dòng) viết thẳng, KHÔNG chia Bước. Ý DÀI (từ hai mốc trở lên hoặc phải kẻ thêm) chia `Bước N: <đích>` đứng riêng dòng, liên tục từ 1, 2–6 bước, không dòng nào đứng trước `Bước 1:`. Đích là điều đạt được (hệ thức, cặp tam giác), không phải tên thao tác ("Cộng hai hệ thức"). Dòng cuối là MỘT dòng `Vậy …` nhắc đủ mọi điều đề hỏi.
3. Mỗi dòng một mệnh đề ≲ 70 kí tự, câu dài ngắt trước "nên / mà / suy ra"; có căn cứ trong ngoặc, tên thống nhất: (gt) (cmt) (ý a) (bước 1) (hai góc đối đỉnh) (hai góc kề bù) (hai góc so le trong, $AB\parallel CD$) (hai góc đồng vị, $…$) (cùng phụ với $\widehat{…}$) (hai cạnh tương ứng) (hai góc tương ứng) (tính chất đường phân giác) (tính chất đường trung bình) (định lí Thalès) (định lí Thalès đảo) (định lí Pythagore) (trung tuyến ứng với cạnh huyền)… Căn cứ ghi đúng nguồn: giả thiết thì nêu giả thiết, không ghi "ý b"; dùng kết quả của mấy bước thì nêu đủ mấy bước. Không "dễ thấy".
4. Đồng dạng: `Xét $\triangle…$ và $\triangle…$ có:` → mỗi điều kiện một dòng → `Do đó $\triangle…\backsim\triangle…$ (g.g) / (c.g.c) / (c.c.c).` Đỉnh đúng thứ tự tương ứng. Góc chung viết `$\widehat{BAC}$ là góc chung`. (c.g.c): góc phải xen giữa hai cạnh tỉ lệ. Đường thẳng song song với một cạnh ⇒ suy thẳng hai tam giác đồng dạng rồi ra tỉ số; KHÔNG gọi "hệ quả Thalès". Định lí Thalès chỉ cho tỉ số các đoạn trên hai cạnh.
5. Tam giác bằng nhau: như trên, ba điều kiện, tên trường hợp (c.c.c) (c.g.c) (g.c.g) (ch - gn) (ch - cgv)…
6. Dấu nhân `\cdot`, phân số `\dfrac`, song song `\parallel`, thập phân `4{,}5`, đơn vị `\text{ cm}` ở dòng "Vậy", `(cm)` sau phép tính. Mọi tên điểm trong `$…$`; không chữ Việt trong `$…$`. Đồng dạng `\backsim`.
7. Ý sau được dùng ý trước (ghi "ý a"), không dùng ngược.

## 2. Kiến thức
ĐƯỢC: lớp 7; tứ giác (hình thang, bình hành, chữ nhật, thoi, vuông); định lí Thalès thuận và đảo; đường trung bình tam giác; tính chất đường phân giác; tam giác đồng dạng (cả tam giác vuông); Pythagore thuận và đảo; trung tuyến ứng với cạnh huyền; diện tích tam giác, tứ giác; trực tâm.
CẤM, kể cả dùng ngầm: lượng giác · đường tròn, góc nội tiếp, tứ giác nội tiếp · đường trung bình hình thang · hệ quả Thalès · hệ thức lượng trích thẳng ($AB^2=BH\cdot BC$, $AH^2=HB\cdot HC$…: chứng minh qua hai tam giác đồng dạng ngay trong bài, hoặc dẫn ý trước; $AB\cdot AC=AH\cdot BC$ thì qua hai lần diện tích) · tỉ số diện tích bằng bình phương tỉ số đồng dạng, tỉ số hai đường cao / trung tuyến / phân giác tương ứng (chứng minh rồi mới dùng) · Menelaus, Ceva · toạ độ, vectơ.

## 3. Đúng là trên hết
- Lời giải đúng cho MỌI hình hợp đề: máy thử thêm trên các hình khác dáng anh/chị khai ở `dung/`. Lỗi `SAI TRÊN HÌNH KHÁC DÁNG` ⇒ tách trường hợp hoặc đổi cách. Trước khi cộng, trừ góc hoặc đoạn phải có lí do vị trí. Vị trí hiển nhiên từ giả thiết (chân đường cao trong tam giác nhọn, điểm trên đoạn) không cần thêm dòng.
- Thẳng hàng: hai góc kề bù / hai góc trùng nhau (nêu phía) · cùng song song với một đường qua một điểm chung · điểm trùng. Đồng quy: gọi giao điểm hai đường, chứng minh đường thứ ba đi qua.
- Lớn nhất / nhỏ nhất: chứng minh bất đẳng thức và nói rõ dấu bằng khi nào, vị trí nào.
- Bí sau nhiều hướng ⇒ viết phần làm được, thêm dòng `> Chưa chắc: …`. Thử số thấy đề sai ⇒ `> Đề sai: …`. CẤM bịa.

## 4. Tệp `dung/<trạm>.mjs` — dựng hình từ giả thiết, có tham số
```js
import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }   // AB = c, AC = b, BC = a
export const DUNG = {
  'q08-2': { ts: [[6, 7.4, 8], [7, 6, 6.5], [9, 8, 9]], P: (c, b, a) => { const { A, B, C } = tg(c, b, a), M = ch(B, A, C), N = ch(C, A, B); return { A, B, C, M, N, H: gl(B, M, C, N), K: mid(B, C) } }, rieng: { e: [[5, 7, Math.sqrt(39)]] }, huong: 'A:90 B:200 C:-20 M:50' },
}
```
- `ts` = các bộ tham số, bộ ĐẦU là hình in (dáng nên theo hình trong sách: xem dòng `cách dựng hình trong sách`), thêm ≥ 2 bộ khác dáng hợp đề (AB > AC nếu đề cho phép, tam giác lệch hẳn). Đề cho số đo ⇒ bộ đầu phải đúng số đo; bộ khác dáng chỉ để thử các ý không dính số. `rieng` = bộ tham số riêng cho một ý có thêm giả thiết.
- Mọi điểm đề và ý nhắc tới đều có trong `P`; dựng từ giả thiết, không ước lượng. Tránh hình đặc biệt (cân, đều, vuông) khi đề không cho, tránh hai điểm sát nhau. `huong` = hướng đặt tên điểm (độ: 0 phải, 90 trên, −90 dưới), đẩy thêm `'M:150>-5,-2'`.
- Hàm (từ `../may-lg.mjs`): `mid(a,b)` · `ch(p,a,b)` chân vuông góc từ p xuống ab · `gl(a,b,c,d)` giao hai đường · `dx(a,o)` đối xứng của a qua o · `tren(a,b,t)` (t = 1 là b) · `song(x,a,b)`, `vg(x,a,b)`, `pg(a,b,c)` điểm thứ hai của đường qua x song song / vuông góc ab, của tia phân giác góc abc · `d(a,b)` độ dài.

## 5. Tệp `hinh/<trạm>.mjs` — `export const LG = { '<mã>.<ý>': [nét, điểm thêm?, đặt tên?] }`
- Hình của ý = giả thiết ý đó cần + mọi điểm, đoạn lời giải nhắc. Bỏ nét của ý khác cho thoáng. Đánh dấu đủ góc vuông, đoạn bằng nhau, góc bằng nhau mà lời giải dùng.
- `!` ĐỎ = điều ý này chứng minh; `~` = đường KẺ THÊM trong lời giải (đỏ, nét đứt; đường đề đã cho thì không dùng `~`); không tiền tố = xanh. Chứng minh hai tam giác đồng dạng ⇒ tô nền `x:ABM h:ACM`: hai tam giác rời hoặc gối nhau thì tô cả hai, tam giác nhỏ nằm trọn trong tam giác lớn thì chỉ tô tam giác nhỏ; khi đó không cần nét đỏ.
- Nét: `*ABC` hình chính (3 hoặc 4 đỉnh) · `AB` đoạn · `AB>` kéo qua B · `<AB>` kéo hai đầu · `v:BAC` vuông TẠI A (đỉnh giữa) · `1:AB,AC` gạch bằng nhau (1–3 gạch) · `g1:BAM,CAM` góc bằng nhau (đỉnh giữa; g2, g3 nhóm khác) · `.X` chỉ hiện điểm. Vạch bằng nhau không đặt trên đoạn có điểm khác nằm trong.
- Điểm chỉ có trong lời giải: `({ A, B, C }) => ({ D: ch(A, B, C) })`, đặt tên `'D:-90'`.

## 6. Tệp `giai/<trạm>.md`
`=== <mã bài>.<ý>` (vd `=== q08-2.a`) rồi các dòng. `> ` = ghi chú nội bộ. Dòng không đúng trên hình đang vẽ vì là trường hợp khác / giả sử phản chứng / dấu bằng ⇒ kết dòng bằng ` %k`; lạm dụng là lỗi. Viết tệp bằng Write / Edit (KHÔNG sed, KHÔNG heredoc, KHÔNG String.replace với LaTeX). Ghi dần 4–5 bài một lần, kiểm ngay.

## 7. Tự kiểm — từ gốc repo
`node kho-rules/hinh/lo/k8-hk2-giai/kiem.mjs <trạm>` (`--chi <mã>[,<mã>]` cho nhanh · `--ky` xem chỗ máy không hiểu · `--bang <thư mục scratch>/<trạm>` xuất bảng ảnh 12 hình, mở bằng Read).
Phải 0 dòng ❌, không còn `⏳ chưa làm`. Dòng `·` là nhắc: sửa tên đè nét, tên gần điểm khác, dòng dài ("tên xa chấm" nhìn ảnh thấy ổn thì thôi). `SỐ SAI` = khẳng định sai: sửa lời giải, đừng né bằng `%k`. `HÌNH SAI ĐỀ` = `dung/` dựng sai. Cuối cùng XEM hết bảng ảnh bằng mắt.

## 8. Báo về (≤ 10 dòng)
Số bài, số ý · dòng cuối của máy kiểm · ý `Chưa chắc` / `Đề sai` kèm lí do · ý dùng `%k`.
