# Sổ soát C — lô 4 Hình 8T, trạm G32 (VHB2 §16 bài 247–256) + G37 (8 bài TCHH)

Người soát: Opus (độc lập). Đã mở ảnh trang sách, đọc từng lời giải, mở từng hình và hai bảng hình. 19 khối: G32 11 khối (6 bài vào lô + 5 DE_SAU), G37 8 khối.

| Nhãn | Loại lỗi | Đã sửa gì |
|---|---|---|
| VHB2-247 | đích | HH00129 → **DE_SAU (HH00134)**: cả hai ý đều kết luận bất đẳng thức độ dài ($CG<CE$, $BD<CE$). Xử đều với VHB2-239 (soát B). Lời giải trạm (đã soát, đúng) chép sang `tmp/soatC_247_cu.md` để nhập HH00134 về sau. |
| VHB2-248a | hình | Chữ "a" của $AB$ đè vạch $MB$ ⇒ dời về 0.62 đoạn $AB$. |
| VHB2-249 (ý b) | khuôn | Mốc n3: cột "từ" thiếu gt ⇒ `n1, gt`; lý do ghi rõ hai hình bình hành $AGHD$, $BGMF$. |
| VHB2-249 | hình | Thiếu ký hiệu giả thiết $GH\parallel BC$, $MF\parallel AB$ ⇒ thêm mũi tên song song (một mũi: GH, BC; hai mũi: MF, AB), ở cả hình đề và `_b_lg`. |
| VHB2-250 (ý c) | toán (căn cứ) | $CK=\dfrac{MC}{2}$ thiếu lý do ⇒ thêm "(trong tam giác vuông, cạnh góc vuông đối diện góc 30° bằng nửa cạnh huyền)". |
| VHB2-250 | hình | Vạch $AB=AC$ rơi vào đoạn con $AD$, $EC$ ⇒ bỏ, thay bằng cung ∠C (cùng cung với ∠B). `_b_lg`: bỏ hai cung ba ở $E$ (không thuộc lời giải ý b). |
| VHB2-251 | hình | Vạch cạnh hình vuông trên $BC$, $CD$, $DA$ rơi vào đoạn con $BG$, $DH$ ⇒ bỏ (hình vuông đã có bốn dấu góc vuông). |
| VHB2-256 | khuôn | n1 câu lủng củng ⇒ "$A'B'\parallel C'D'$ (hai cạnh đối của hình vuông) mà $C'D'$ nằm trên đường thẳng $AB$ nên $A'B'\parallel AB$"; thêm "(các góc của hình vuông)". |
| VHB2-256 | hình | Vạch trên $AB$ ở 0.18 nằm trên $AC'$ ⇒ bỏ. |
| TCHH-5.1 | toán/đích | Trạm bỏ cách sách (sách đúng) để đi c.g.c $\triangle EAD\backsim\triangle EBA$ — trái [8T-7]. Viết lại theo hướng sách: $F$ sao cho $ACFD$ là hình bình hành, $\triangle DBF$, $\triangle DEF$ vuông cân, $E$ là trung điểm $AF$, $\triangle AFB\backsim\triangle DCA$ (hai cạnh góc vuông tỉ lệ). Đích **HH00129 → HH00163**. Thêm hình `TCHH-5-1_lg`; `kiem_G37` viết lại phần 5.1 (60 bộ, có lật hướng). |
| TCHH-5.8 | khuôn | Lời trình bày cho học sinh viện khoá sơ đồ ("Từ n1 và n2…") ⇒ "Ta có … (cmt) nên …". (Dùng tâm nội tiếp: được phép theo [8T-9], cong_cu ghi lớp 9; lời giải sách vòng quanh, bản trạm đúng.) |
| TCHH-5.15 | khuôn | "Từ n1…", "Theo n1…" trong lời trình bày ⇒ viết ra đẳng thức + "(cmt)". |
| TCHH-3.II.VD10 | đề/khuôn | Nguồn ghi lại "(Tạp chí Toán học tuổi trẻ số 438)"; lý do n3/n4/n6 bỏ viện khoá sơ đồ; "Chia hai đẳng thức của n2" ⇒ "Chia hai đẳng thức trên"; dòng Thalès đảo nêu "M thuộc tia AF, N thuộc tia AE". |
| TCHH-3.II.VD10 | hình | Thiếu ký hiệu $HM\parallel AC$, $KN\parallel AB$ ⇒ thêm mũi tên song song (hình đề + `_lg`). |
| TCHH-3.II.16 | toán (vị trí) | Khúc n4/n5 nêu đúng cấu hình đồng hồ cát: "P thuộc đường thẳng EB, D thuộc đường thẳng EM", "Q thuộc đường thẳng FC, D thuộc đường thẳng FN". |
| TCHH-3.II.16 | hình | Tam giác gần cân ($AB\approx AC$) ⇒ dời $A$ cho lệch hẳn; assert $E\in AB$, $F\in AC$ vẫn đạt. |
| TCHH-4.7 | toán | Bước phản chứng hình bình hành chưa xét hướng ⇒ thêm: $Z_1$, $X_1$ cùng phía $XU$ ⇒ $V$, $Z$ cùng phía ⇒ $XVZU$ là hình bình hành ⇒ $XU\parallel VZ$, mâu thuẫn. Hai trường hợp (tia $XV$, $UZ$ cùng/ngược hướng) đã đủ. Bỏ "Kết quả n1 đến n4…" trong lời trình bày. |
| TCHH-4.7 | hình | `_lg` phải đặt tên A…F, H₁…H₃ không khớp lời giải ⇒ đặt lại $X,Y,Z$, $X_1,Y_1,Z_1$, $H$, tên đường $a,b,c,d$; đổi đường $d$ cho bốn trực tâm tách nhau; thu hình từ 755 px về 554 px (trần 560). |
| TCHH-4.12 | toán (vị trí) | "(theo hình vẽ, B′, D′ nằm trong đoạn AC)" ⇒ chứng minh: ∠CAB, ∠CAD nhọn (từ tam giác vuông APC, AQC) ⇒ chân đường vuông góc nằm trong đoạn $AC$. Đề ghi rõ "(P nằm giữa A và B, Q nằm giữa A và D)". `kiem_G37`: điều kiện lọc B′, D′ đổi thành phép kiểm (0 FAIL). |

Đã soát, không thấy lỗi: VHB2-248b, 251 (HH00163 theo "dạng sau thắng", khớp soát A), 252, 253, 254, 255 (DE_SAU dựng hình), TCHH-3.II.8 (giữ là câu nhập — VHB2-235 ở G30 TRUNG trỏ về bài này).

Còn để người duyệt cân nhắc (không sửa):
- VHB2-252: giữ như sách "tứ giác có các cạnh đối bằng nhau là hình bình hành" — ngầm coi tứ giác không tự cắt (kiểm số: luôn ra hình bình hành).
- VHB2-256: trạm viết khác sách (hình thang + điểm chia đoạn theo tỉ số là duy nhất) — chấp nhận vì sách bỏ sót vị trí của $BB'$.
- TCHH-4.7 xếp HH00127 (chỉ Thalès) — chờ Thùy chốt.
- TCHH-4.12: đề sách in "hình thang", trạm đổi thành "hình bình hành" + thêm điều kiện; căn cứ: lời giải sách viết "tâm của hình bình hành ABCD" và hình sách là hình bình hành.
- TCHH-5.8: dùng tâm đường tròn nội tiếp (lớp 9), cong_cu đã ghi.

Cổng sau sửa: `nhap_lo.mjs --chi-kiem` không lỗi (100 bài/128 câu, DE_SAU 22) · `kiem_nhan.mjs` 31 hình 0 tên đè · `kiem_G32` 9172 đạt 0 FAIL · `kiem_G37` 12804 đạt 0 FAIL · bảng hình G32/G37 đã dựng lại và mở xem.
Bản trước khi soát: `ve\ve_G32.mjs.truoc_soat`, `ve\ve_G37.mjs.truoc_soat`, `ve\kiem_G37.mjs.truoc_soat`. Ảnh `hinh_G32\VHB2-247*.png` để nguyên (bài đã thành DE_SAU; không xoá).
