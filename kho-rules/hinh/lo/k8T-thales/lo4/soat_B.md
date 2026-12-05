# Sổ soát B — lô 4 Hình 8T, trạm G30, G31, G33, G34, G35, G36 (VHB2 §16–§19, TCHH CĐ6)

Người soát: Opus (độc lập). Đã mở ảnh trang của từng trạm (gồm zoom 279, trang giải p220–221, TCHH p207), đọc từng lời giải, mở bảng hình của cả 6 trạm và các hình đã sửa.
Tổng: 63 khối (G30 11 · G31 9 · G33 14 · G34 8 · G35 9 · G36 12) — gồm cả khối DE_SAU / KHAC / TRUNG.

| Nhãn | Loại lỗi | Đã sửa gì |
|---|---|---|
| VHB2-VD37 | đề | Sách không đặt tên giao điểm của tia $Cx$ với $AD$, trạm tự gọi $I$ mà không ghi ⇒ thêm Ghi chú vào nghi_van. |
| VHB2-VD38 | khuôn | nghi_van mất dấu `\` trong LaTeX (`EFparallel`, `dfrac`) ⇒ sửa thành `\parallel`, `\dfrac`. |
| VHB2-229 | khuôn | Đáp án "hình thang" là chữ, không phải số ⇒ `tra_loi_ngan` → `tu_luan`, bỏ `dap_an`; giữ Phần 1/Phần 2 (câu "hình gì" là ý Tính, [K8-26]); thống nhất với VHB2-230. |
| VHB2-231 | đích | HH00129 → DE_SAU (HH00166): lời giải dựa trên $a h_a=b h_b=c h_c=2S$ (phương pháp diện tích). Cùng bài, cùng cách giải với NDT-H3.35 mà soát A đã để DE_SAU (HH00166). Đổi khối thành nguon + noi_dung + ly_do. |
| VHB2-232 | hình | Hình đề thiếu ký hiệu $BD=DM$ ($D$ là trung điểm $BM$) ⇒ thêm gạch đơn trên $BD$ và $DM$ (`ve_G30.mjs`). |
| VHB2-235 | đích | → TRUNG (TCHH-3.II.8): cùng đề với TCHH-3.II.8 ở trạm G37 (hình thoi, $\widehat A=60^\circ$, $BM\cdot DN=a^2$, $\widehat{BKD}=120^\circ$). Giữ bản TCHH vì sách TCHH được ưu tiên và có ghi nguồn đề thi HSG. Đổi khối thành nguon + noi_dung + ly_do. |
| VHB2-236 | đích | Ý b (tính $KD$ khi $BD=2$, $DC=4$) trùng câu kho HHC019201 ⇒ bỏ ý b, chuyển bài thành câu đơn chỉ có ý a ($\triangle KAB\backsim\triangle KCA$); sửa sach, cong_cu, nghi_van. |
| VHB2-243 | hình | Gạch "cân" trên $AB$ rơi đúng vào điểm $D$ (đoạn con $BD$/$DA$) ⇒ bỏ gạch trên $AB$, $AC$ ở hình đề và `_lg`; góc đáy $\alpha$ đã đánh dấu (`ve_G31.mjs`). |
| VHB2-258 | đề | Sách in "$AD.DF$", trạm âm thầm sửa thành $AD\cdot AF$ ⇒ thêm Ghi chú vào nghi_van (lời giải sách dùng $AD\cdot AF$). |
| VHB2-260 | hình | Hình đề và `_lg` thiếu ký hiệu tia phân giác $At$ (hai góc bằng nhau ở $A$) mà lời giải dùng ⇒ thêm hai cung khác bán kính (`ve_G33.mjs`). |
| VHB2-VD41 | hình | `_lg`: gạch "$MN=KH$" nằm trên $KN$ (đoạn con của $MN$), đọc thành $KN=KH$ ⇒ đổi sang $NP=KH$ (hai cạnh của hình chữ nhật $KHPN$) (`ve_G34.mjs`). |
| VHB2-276 | đích (ranh giới) | Bước $S_{ABD}=\dfrac12S_{ABC}$ trạm viết "chung đường cao, hai đáy bằng nhau" (đúng cụm của phương pháp diện tích) ⇒ viết lại bằng công thức diện tích: kẻ $BQ\perp AC$, $S_{ABD}=\dfrac12AD\cdot BQ=\dfrac12S_{ABC}$. Giữ HH00164. `_lg` thêm $BQ$, $AQ$ nét đứt đỏ và góc vuông ở $Q$ (`ve_G35.mjs`). |
| VHB2-278 (ý b) | khuôn | Ba tỉ số lấy từ ý a viện "(gt)" ⇒ "(đã biết)". |
| VHB2-279 | khuôn | Phần 2 mở đầu bằng "Lưu ý: đề gốc in vuông cân…" (viện sách trong lời giải) ⇒ bỏ dòng này (đã có trong nghi_van); Chú ý ở Phần 1 viết lại thành lỗi thật cần tránh ($EN=2EM$ chỉ đúng khi $AN=AE$). |
| VHB2-279 | hình | `_lg`: gạch "$ND=NB$" trên $ND$ rơi vào đoạn con $AD$, đọc thành $AD=NB$ ⇒ bỏ cặp gạch đôi $ND$, $NB$; giữ $DE=EG$ (`ve_G35.mjs`). |
| TCHH-6.2 | hình | `_lg`: gạch "$BK=BC$" đặt ở 0,2 của $KB$ rơi vào đoạn con $KD$, đọc thành $KD=BC$ (sai) ⇒ bỏ gạch $BK$, $BC$; giữ $BD=CD$, $KA=AC$ và ba cung $\beta$ (`ve_G36.mjs`). |
| TCHH-6.4 | toán (căn cứ) | "$AB\perp AD$ nên $DE\perp AD$" thiếu căn cứ ⇒ thêm "và $DE\parallel AB$ (cách vẽ)". |
| TCHH-6.6 | hình | Hình đề + 2 `_lg`: gạch "$BD=BC$" trên $BD$ rơi vào đoạn con $BA$, đọc thành $BA=BC$ ⇒ bỏ gạch $BD$, $BC$ (`ve_G36.mjs`). |

Ranh giới đích đã quyết:
- **VHB2-239** giữ DE_SAU (HH00134): kết luận là bất đẳng thức hình ($AD^2<AB\cdot AC$), đúng luật §2. **Lệch với G32:** VHB2-247 (bất đẳng thức $CG<CE$, $BD<CE$) trạm G32 đang để HH00129 — ngoài phạm vi soát, cần điều phối thống nhất.
- **VHB2-262** giữ HH00129: cặp chủ chốt $CDB\backsim BDE$ không phải tam giác vuông, chỉ thêm Pythagore (dùng tự do).
- **VHB2-VD41** giữ HH00164: ví dụ mẫu của §18, công cụ thật là tỉ số hai đường cao tương ứng (đi đúng hướng sách [8T-7]).
- **VHB2-276** giữ HH00164: mấu chốt duy nhất là $\triangle CED\backsim\triangle CAG$ tỉ số $\dfrac12$ ⇒ diện tích $\dfrac14$; nửa diện tích do trung điểm chỉ là áp công thức $\dfrac12$ đáy × cao, không phải dùng tỉ số diện tích để suy ra độ dài (phương pháp diện tích).
- **VHB2-274, TCHH-6.10** giữ HH00164 (diện tích tính qua $k^2$ và tỉ số đường cao); TCHH-6.9, 6.11, 6.12 giữ DE_SAU (HH00132) vì không dùng đồng dạng.
- **VHB2-281** giữ HH00164 (đo gián tiếp độ sâu — §2 liệt kê "đo gián tiếp" vào HH00164).

Đã soát, không thấy lỗi: VD37 (toán), 230, 233, 234, 237 · 238, 240, 241, 242, 244 (TRUNG đúng), 245, 246 · VD39, VD40, 257, 259, 261 (thêm $AB<AC$ hợp lý, đã ghi), 263, 264, 265, 266, 267a, 267b · VD42, 268, 269, 270, 271, 272, 273 · 274, 275, 277, VD43 (khớp hình 20, sách in nhầm "$\triangle ABC$" thay $\triangle ADE$ đã ghi), 280, 281 · TCHH-6.1, 6.3, 6.5, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12.
Đã kiểm lại số bằng tay: 274 ($\dfrac7{15}$, toạ độ), 276 ($\sqrt3$), 277 (3:1), 279 (vuông cân cho $AD:HF=2-\sqrt2$; bộ $AB=30$, $AC=60\sqrt2$ cho đúng $AD=15$, $HF=20$), VD43 ($BH=0{,}56$, $AH=3{,}84$), TCHH-6.2 ($\sin18^\circ$), 6.3, 6.5.

Còn để người duyệt cân nhắc (không sửa):
- **VHB2-279** (Chưa chắc): sách in "vuông cân" — không có tam giác vuông cân nào thoả $AD=15$, $HF=20$; lời giải sách mâu thuẫn ($EN=2EM$ ép vuông cân nhưng $AN=25\ne AE$) và đáp số 2028 sai. Bản kho "vuông tại $A$", đáp số $900\sqrt2$ đã kiểm đúng và duy nhất. Trưởng khối quyết giữ bản sửa hay bỏ.
- **TCHH-6.4** (Chưa chắc): sách in "$AD=DC=1$", hình + lời giải + đáp số $\sqrt[3]{2}$ chỉ khớp $AB=DC=1$ (đề kinh điển) — kho chép theo $AB=DC=1$.
- **TCHH-6.6**: đề sách chỉ "kể một số tính chất", trạm tự soạn 3 ý — người duyệt xem đề tự soạn có đạt không.
- **TCHH-6.1** để KHAC: lời giải cần tiếp tuyến đường tròn nội tiếp (lớp 9) + Pythagore, đề in sai $BC$; không vào lô theo nhãn nào cũng như nhau.
- **VHB2-235 ↔ TCHH-3.II.8**: G37 phải GIỮ TCHH-3.II.8 (hiện đang → HH00129), không được đánh TRUNG ngược về VHB2-235, nếu không cả hai bản đều rơi.

Cổng sau sửa: `nhap_lo.mjs --chi-kiem` — 0 lỗi ở nhãn VHB2-229…281/VD37–VD43 và TCHH-6.x (lỗi duy nhất còn lại: TCHH-5.1 thiếu `_lg`, trạm G37) · `kiem_nhan.mjs` 89 hình G30–G36 (trừ G32) 0 tên đè · `kiem_G30/31/33/34/35/36` 0 FAIL · bảng hình đã dựng lại cả 6 trạm, mở xem các hình đã sửa.
Bản cũ: `ve\ve_G30/31/33/34/35/36.mjs.truoc_soat` · `tmp\draft_G30.truoc_soat.md` (trước khi đổi khối 231/235/236).
