KẾT LUẬN: ĐẠT

# Biên bản kiểm — A7-HK1 khúc h2 (Câu 46–49), trạm kiểm Opus, 11/12

- Mã luật: `d879b1c53981` = mã hiện hành ✔
- Số câu: 4 (đều tự luận Hình nhiều ý, `dap_an=—`)
- Giải mù (`A7-HK1.h2.mu.md`, ghi trước khi mở tệp giải): 4/4 câu khớp tệp giải — cùng đường chứng minh từng ý, không lệch đáp án.
- Bản gốc: `A7-HK1.h2.soan.goc.md`

## Lỗi theo loại (số câu sửa)
- Chép đề: 0 (khuc.mjs kiem ✔; dòng `**Ghi chú:**` có sẵn của Câu 49 giữ nguyên)
- Đáp số: 0
- Lập luận: 2
  - Câu 48 a: thêm "$E$ thuộc cạnh $AC$ (gt)" + căn cứ "(định nghĩa tia phân giác)"; ý d thêm "$F$ thuộc tia $AB$, $H$ thuộc tia $AD$" trước khi suy $\widehat{FAH}=\widehat{CAH}$.
  - Câu 49 b: góc so le trong $\widehat{EAM}=\widehat{BMA}$ thiếu điều kiện vị trí ⇒ thêm "$E$ và $B$ nằm ở hai phía của $AM$ (theo hình)".
- Phạm vi: 0 — phạm vi: đạt cả 4 câu. Câu 46: đạt (không dùng đường trung bình / hình bình hành: nối $MK$, hai cặp so le trong, g.c.g) · Câu 47: đạt (song song bằng so le trong, thẳng hàng bằng tiên đề Ơ-clit — HH00172) · Câu 48: đạt (thẳng hàng bằng cộng góc, có nêu $F$, $E$ khác phía $BC$ — HH00171; vuông góc qua $\triangle AFH=\triangle ACH$ + kề bù, không "phân giác = đường cao") · Câu 49: đạt (không đường trung bình: c.g.c + so le trong).
- Bước (§A6c): 3
  - Câu 46 a: tiêu đề Bước 1 "Nối $M$ với $K$, chỉ ra hai cặp góc…" không phải đích ⇒ đổi thành "Chứng minh $\widehat{BMK}=\widehat{IKM}$ và $\widehat{BKM}=\widehat{IMK}$", thêm dòng "Nối $M$ với $K$." đầu bước.
  - Câu 48 b: Bước 1 chỉ chép tương ứng (mốc một dòng) ⇒ gộp, còn 2 bước ($\widehat{FBD}=\widehat{CED}$ → $\triangle FBD=\triangle CED$).
  - Câu 48 c: Bước 1 một dòng ⇒ gộp, còn 2 bước.
- Định dạng: 0 (dòng trống giữa các dòng hợp §A5 tệp soạn; màn hiển thị tách theo dòng).
- "Theo hình" chỉ dùng cho vị trí điểm (49 b hai phía $AM$); các vị trí khác đều suy từ đề (trung điểm, tia đối, $AE=AB<AC$).
- Thứ tự đỉnh: $MBK/KIM$, $AMI/IKC$, $AME/CBE$, $AFN/BFC$, $ABD/AED$, $FBD/CED$, $AFH/ACH$, $ANE/CNM$, $MEA/ABM$ — đúng (kiểm toạ độ).

## Hình giải
- 4 hình `g-h2-46…49.png` đã mở xem: đủ điểm (kể cả $K$, $H$ phụ), đúng dữ kiện (trung điểm, song song, tia đối, $EM=EB$, $FN=FC$, $AB<AC$, phân giác hai cung, $BF=EC$, $NE=NM$), đường phụ $MK$ (46) và $DH$ (48) đỏ nét đứt, không đánh dấu điều phải chứng minh, tên điểm không đè nét. Câu 47 / 48: các đoạn $AM$, $AN$ / $DF$, $DE$ là đoạn của chính đề nên hiện thẳng hàng trên hình — không tránh được, chấp nhận. Không sửa tệp vẽ.
- Kiểm toạ độ (script riêng `LV/tam-h2/kiem-opus-h2.mjs`, nhập `DUNG` của `ve/h2.mjs`): 49 phép, 0 FAIL (mọi điều phải chứng minh, thứ tự đỉnh mọi cặp, các điều kiện khác phía / nằm giữa đã dùng).

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng
- `khuc.mjs kiem A7 A7-HK1 h2` ⇒ ✔

## Chưa chắc
- Không còn câu `**Chưa chắc:**`.
