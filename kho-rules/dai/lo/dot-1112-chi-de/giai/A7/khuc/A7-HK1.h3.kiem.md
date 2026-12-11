# Biên bản kiểm — A7-HK1 khúc h3 (Câu 50–53), trạm KIỂM Opus, 11/12

- Mã luật tệp giải: `d879b1c53981` = mã hiện hành. Bản gốc: `A7-HK1.h3.soan.goc.md`. Giải mù: `A7-HK1.h3.mu.md` (ghi trước khi mở tệp giải).
- Số câu: 4 (Câu 50 bốn ý, 51–53 ba ý), đều `tu_luan`, `dap_an=—`.

## Đáp án / đường chứng minh
- Lệch với giải mù: 0. Mọi ý cùng cặp tam giác, cùng trường hợp (50: ch-gn · c.g.c · g.c.g · c.g.c; 51: c.c.c · ch-gn · c.g.c; 52: ch-gn · c.g.c · ch-cgv + cộng góc; 53: g.c.g · đồng vị · so le trong + tam giác cân). Khác nhỏ: 50d tệp giải đi qua $EF\perp Oz$ (cùng vuông góc với $Oz$) — đúng, giữ.

## Lập luận / phạm vi / Bước
- Thứ tự đỉnh: kiểm đủ $OMA/OMB$, $OAH/OBH$, $OAE/OBF$, $OEK/OFK$, $AMB/AMC$, $AEM/AFM$, $AEN/AFN$, $ABD/AED$, $AKD/ACD$, $BDK/EDC$, $ABD/ACE$ — đúng.
- Câu 52c: thêm lí do vì sao $K$, $E$ khác phía đối với $BC$ ($B$ nằm giữa $A$, $K$; $E$ thuộc cạnh $AC$) — trước chỉ khẳng định trần (luật HH00171 bắt nêu); dời dòng "Suy ra $\widehat{BDK}=\widehat{EDC}$" về cuối Bước 1 (đúng đích bước); sửa câu nối "…$BC$↵nên …" thành câu riêng.
- Câu 50d, 51c: thêm dòng "Mà … (cmt)" trước kết luận $90^\circ$ (trước gộp "Suy ra … $=90^\circ$" bỏ qua căn cứ hai góc bằng nhau).
- "Theo hình"/khẳng định vị trí chấp nhận được: $H$ giữa $A$, $B$ (50b), $K$ giữa $E$, $F$ (50d), $N$ giữa $E$, $F$ (51c), $D$ giữa $B$, $C$ (52c) — đều kèm lí do hai phía / chân phân giác.
- Phạm vi: đạt cả 4 câu — chỉ tam giác bằng nhau (c.c.c, c.g.c, g.c.g, ch-gn, ch-cgv), tam giác cân, hai góc kề bù, cùng vuông góc với đường thứ ba, đồng vị / so le trong, cộng góc (HH00171). Không trung trực chiều đảo (50b chứng minh $AB\perp Oz$ bằng tam giác bằng nhau), không Pythagore, không đường đồng quy, không tứ giác.
- Ba điểm thẳng hàng (52c): chứng minh bằng cộng góc ($180^\circ$ + hai điểm khác phía) — đúng luật.
- Bước: 50b, 50d, 51c, 52c, 53c chia Bước (ý cần mốc trung gian / tia nằm giữa); 50a, 50c, 51a, 51b, 52a, 52b, 53a, 53b viết thẳng — hợp §A6c. Không Phần 1, không sơ đồ.
- Định dạng: thêm dòng trống trước nhãn ý `b)` `c)` `d)` (9 chỗ, §A5 — đồng bộ với khúc h1).

## Hình giải (tệp vẽ `ve/h3.mjs`, bản trước khi sửa lưu ở `LV/tam-h3/h3.mjs.truoc-kiem`)
- g-h3-51: gạch "AB = AC" rơi lên đoạn con $AE$, $AF$ ⇒ thành đánh dấu sẵn $AE=AF$ (điều ý b phải chứng minh) ⇒ bỏ gạch, đánh dấu hai góc đáy $\widehat{B}=\widehat{C}$ (luật 02/11).
- g-h3-53: gạch "AB = AC" đặt ở 0,72 rơi lên $EB$, $DC$ ⇒ thành đánh dấu sẵn $BE=DC$ (ý c) ⇒ bỏ gạch.
- g-h3-52: gạch "AK = AC" đặt trên đoạn con $BK$ (ngụ ý sai $BK=AC$) ⇒ bỏ; thêm đoạn $DK$ (đoạn của ý b, lời giải dùng) — trước thiếu.
- g-h3-50, 52, 53: hai nửa góc phân giác vẽ hai cung liền cùng bán kính, nhìn thành một cung ⇒ thêm vạch nhỏ giữa mỗi nửa cung.
- Xuất lại `xuat-hinh.mjs A7 A7-HK1 h3` ⇒ 4/4 ✔; đã mở cả 4 PNG: đủ điểm (kể cả $H$, $K$ phụ ở 50; $N$ ở 51), đúng dữ kiện (xOy nhọn; vuông tại $B$, $AB<AC$, $K$ trên tia đối $BA$; cân tại $A$ không đều), tên điểm không đè nét, không đánh dấu điều phải chứng minh.
- Kiểm toạ độ (script riêng `LV/tam-h3/kiem-opus-h3.mjs`, dùng `TOADO` của tệp vẽ): 111 phép, 0 FAIL (mọi điều phải chứng minh + thứ tự đỉnh mọi cặp tam giác + các vị trí nằm giữa / khác phía đã dùng); thử đảo một khẳng định ⇒ bắt được.

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng
- `khuc.mjs kiem A7 A7-HK1 h3` ⇒ ✔ (phần đề y nguyên)

## Chưa chắc
- Không có câu `**Chưa chắc:**`.

KẾT LUẬN: ĐẠT
