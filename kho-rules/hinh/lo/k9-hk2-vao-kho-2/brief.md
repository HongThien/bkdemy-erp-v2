# Việc: gõ lại đề + vẽ hình đề cho một phần của lô 2 (Hình 9 HK2, đề từ năm học 2024–2025)

Bạn phụ trách phần `<P>`. Đầu vào: `tho/<P>.txt` (đề bóc thô, mỗi bài `[id|nhóm|…] {nguồn} ngày` rồi đề) — dòng `!!` ngay dưới đề là cách sửa ĐÃ CHỐT, làm đúng theo.
Đầu ra đúng 2 tệp: `de/<P>.md` và `hinh/<P>.mjs` (cùng thư mục với brief này). KHÔNG giải bài, không đụng tệp khác, không git, không DB, không mở web.

## 1. `de/<P>.md`
```
## A1 | tên mô hình bất kỳ
=== t20036 | Tuyển sinh 10 chuyên ĐH Vinh (Nghệ An) 2026–2027, vòng 2
Cho tam giác nhọn $ABC$ … lời dẫn = giả thiết chung, KHÔNG có câu hỏi.
a) Chứng minh $AM\cdot AN=AB\cdot AF$.
b) Gọi $I$ là … Chứng minh …
@c Biết $I$ là tâm … (ý a).
> đã sửa: …
```
- Giữ nguyên thứ tự bài trong tệp thô; `##` lấy mã nhóm ĐẦU của bài (A1, B2, D1…; bài không có nhóm lấy mã mục `#####`: X1, X4…). Đặt `##` mỗi khi nhóm đổi.
- Giữ ĐÚNG nghĩa và đủ dữ kiện của đề, chỉ sửa lỗi bóc chữ (mất dấu góc, mất ⊥, mất mũ, gộp dòng, chữ Cyrillic), bỏ phần không phải hình (bài hình nón, máy bay, "1,0 điểm", số thứ tự câu). Ý ghi 1/2/3 hay 5.3.1 ⇒ a/b/c. Ý có i), ii) ⇒ tách thành hai ý riêng liên tiếp. Thấy đề SAI (kết luận không đúng khi thử số) ⇒ sửa tối thiểu và ghi `> `; không chắc thì giữ nguyên và báo.
- Mọi tên điểm, hệ thức nằm trong `$…$`, kể cả từng điểm: `$A$, $B$, $C$`. LaTeX chuẩn: `\widehat{ABC}`, `\cdot`, `\perp`, `\parallel`, `\triangle ABC\backsim\triangle DEF` (hoặc viết chữ "tam giác $ABC$ đồng dạng với tam giác $DEF$"), `60^\circ`, `\dfrac{}{}`, `\sqrt3`, `AB^2`, cung: "cung nhỏ $BC$", `\text{ cm}`. Không dùng kí hiệu Unicode ∠ △ ⊥ ° √ //. Câu văn liền mạch, dùng chữ: "vuông góc với", "song song với" khi nằm trong lời; mỗi câu và mỗi ý kết bằng dấu chấm. "tiếp tuyến tại $A$", "đường tròn $(O;R)$".
- Câu dựng thêm (Gọi / Kẻ / Vẽ …) chỉ phục vụ ý nào thì để trong ý đó, đúng như đề. Máy sẽ tự chuyển câu Gọi/Kẻ/cắt của ý trước xuống ý sau; riêng điểm mới sinh ra từ câu hỏi ("Xác định tâm $I$ của đường tròn đó") mà ý sau dùng thì thêm dòng `@<ý sau> Biết $I$ là tâm đường tròn … (ý a).`
- Nguồn ngắn gọn một dòng (đề có nhiều nguồn ⇒ lấy nguồn chính thức / mới nhất, thêm ` và …` nếu là đề khác hẳn): `Tuyển sinh 10 Sơn La 2025–2026`, `Tuyển sinh 10 chuyên Hải Phòng 2026–2027`, `Đề tham khảo vào 10 TP.HCM 2025–2026, đề số 3`, `Thi thử vào 10, THCS Đống Đa (Hà Nội) 2025–2026`, `Khảo sát vào 10, …`. "năm 2026" ở đề tuyển sinh tỉnh ⇒ 2026–2027; "năm 2025" ⇒ 2025–2026.

## 2. `hinh/<P>.mjs`
```js
import { mid, ch, gl, tren, cung, dx, lai, tam, ngoai, d, p } from '../may.mjs'
export const BAI = {
  // [ hàm dựng điểm, nét, thử kết luận, đặt tên (tuỳ chọn), tên KHÔNG phải điểm trong đề (tuỳ chọn, vd 'S V' khi S là diện tích, V là thể tích) ]
  s93: [() => { const { O, A: M, B: A, C: B } = ngoai(2.1), E = dx(A, O), C = cung(O, 1, 158), D = lai(C, M); return { M, O, A, B, I: mid(O, M), E, C, D, H: ch(A, C, D), K: lai(E, M) } },
    '(O:A) MA MB OM AE MD AC AD AH ME OB v:HAD 1:OI,IM', ['nt:AOBM ti:ADACAHAE', (P) => Math.abs(d(P.K, P.E) * d(P.E, P.M) - 4) < 1e-7]],
  s25: [() => { const O = [0, 0], M = [-1, 0], N = [1, 0], P = [-0.42, 0], F = [-0.42, 1.35], A = lai(N, F), E = gl(M, A, P, F), K = lai(N, E), Q = [-0.42, Math.sqrt(1 - 0.42 ** 2)]; return { O, M, N, P, Q, F, A, E, K, S: gl(A, K, M, N), d: p(F, [0, 0.13]) } },
    'n:MN:A MN PF> FN MA NK MK AS SM PK PA SE FO v:PFN', 'nt:NAEP go:APEAMK ti:PMPNPEPF vg:SEFO'],
}
```
Đọc đầu tệp `may.mjs` để biết hết hàm dựng (`tam` tam giác nội tiếp (O;1) có sẵn D,E,F,H,K,M,T; `ngoai` điểm ngoài đường tròn + hai tiếp điểm; `tt` `hai` `cc` `nt` `pg` `tia` `lai` `song` `vg` `tren` `cung`…). Tên điểm 1 chữ hoa, có thể thêm `1`, `2` hoặc `'`; chữ thường = tên đường / tia (chỉ hiện chữ).
- **Nét**, cách nhau dấu cách: `*ABC` tam giác / đa giác đậm · `AB` đoạn · `-AB` nét đứt (đường kéo dài, đường phụ xa) · `AB>` kéo quá B một chút (tia, tiếp tuyến Ax) · `<AB>` kéo cả hai đầu (đường thẳng d) · `(O:A)` đường tròn tâm O qua A · `d:BC` đường tròn đường kính BC · `n:AB:C` nửa đường tròn đường kính AB về phía C · `c:AEF` đường tròn qua ba điểm · `i:ABC` đường tròn nội tiếp · `v:DAB` góc vuông tại D · `1:AM,MB` (2:, 3:) gạch bằng nhau · `g1:HFM` dấu góc đỉnh H. Đường tròn viết đầu tiên được vẽ đậm.
- **Thử** kết luận của MỌI ý thử được: `nt:ABCD` cùng đường tròn · `th:ABC` thẳng hàng · `vg:ABCD` AB⊥CD · `ss:ABCD` AB∥CD · `eq:ABCD` AB=CD · `md:MAB` M trung điểm AB · `dq:ABCDEF` ba đường đồng quy · `go:ABCDEF` góc ABC = góc DEF · `ti:ABCDEFGH` AB·CD=EF·GH · hoặc hàm `(P) => …`. Bán kính thường = 1 nên độ dài cho trước chỉ cần đúng tỉ lệ; đề cho góc / tỉ số / độ dài cụ thể cho CẢ bài thì hình phải đúng, chỉ cho riêng một ý ("trong trường hợp $\widehat{BAC}=60^\circ$") thì hình để tổng quát (hoặc lấy đúng số đó cũng được).
- **Luật hình:** vẽ đủ giả thiết, đủ mọi điểm và đoạn đề nhắc tên (kể cả các ý sau); điểm nào cũng phải nằm trên nét nối tới hình. KHÔNG nối ba điểm mà đề bắt chứng minh thẳng hàng (chỉ để các điểm, hoặc nối một đoạn khi đề có kẻ), KHÔNG đánh dấu vuông / bằng nhau / song song cho điều phải chứng minh; đánh dấu vuông, trung điểm, phân giác của GIẢ THIẾT. Đường thẳng phải chứng minh đi qua điểm gì thì không vẽ xuyên qua điểm ấy nếu đề chưa kẻ.
- Dáng: tam giác A trên, BC nằm ngang, AB<AC lệch rõ (hoặc AB>AC nếu đề cho), nhọn thật; điểm ngoài đường tròn nằm bên trái hoặc trên; nửa đường tròn đường kính nằm ngang. Chọn góc để không điểm nào dính nhau, không điểm nào sát một đoạn không chứa nó; hình không dẹt, không có điểm văng xa làm hình chính nhỏ quá (chọn lại dáng tam giác; bất khả kháng thì chấp nhận).

## 3. Kiểm
`node kho-rules/hinh/lo/k9-hk2-vao-kho-2/kiem.mjs <P> --bang <scratchpad>/b-<P>` (chạy từ gốc repo, vài giây; `--chi id,id` chỉ soát vài bài). Sửa tới khi hết nhắc; nhắc "dính nhau / gần / xa chấm / sát đoạn" thì đổi dáng hoặc chỉnh đặt tên: tham số thứ 4 `'H:200 N:30>-4,6'` (hướng độ 0 = phải, 90 = trên; `>dx,dy` đẩy thêm). Nhắc nhẹ mà nhìn hình thấy rõ ràng thì để lại và báo.
Rồi MỞ từng `bang-*.png` bằng Read xem bằng mắt: đủ nét đề nhắc, tên không đè nét, không nhầm điểm, dấu đúng chỗ, dáng đẹp; sửa và xem lại hình đã sửa. Cuối cùng đọc lại `de/<P>.md` đối chiếu từng bài với `tho/<P>.txt`: không rơi ý, không rơi điều kiện (trong ngoặc cũng vậy), không đổi tên điểm.
Viết tệp bằng Write một lượt cả phần, đừng làm từng bài một. Báo cáo cuối: số bài, số ý, danh sách bài đã sửa khác đề thô (ngắn), bài còn nghi ngờ. Không kể quá trình.
