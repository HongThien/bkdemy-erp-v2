# Sổ soát A — lô 4 Hình 8T, trạm G26–G29 (NĐT Hình III §4–§7, bài 28–63)

Người soát: Opus (độc lập). Đã mở ảnh trang p181–p198, đọc từng lời giải, mở từng bảng hình. 40 khối (37 bài vào lô + 3 DE_SAU: H3.29, 35, 44) — không loại bài nào.

| Nhãn | Loại lỗi | Đã sửa gì |
|---|---|---|
| NDT-H3.28 | đích | HH00164 → HH00129: lời giải chỉ dùng định nghĩa đồng dạng + dãy tỉ số bằng nhau (luật "lời giải THẬT SỰ cần"); thống nhất với NDT-H3.40 (tỉ số trung tuyến chứng minh bằng c.g.c, trạm xếp HH00129). Ghi lại nghi_van. |
| NDT-H3.37 | đề | Trạm tự đặt lại lời đề ("Cho góc xAy… Trên tia Ax lấy các điểm B, C…"); trả về đúng lời sách "Trên một cạnh của góc xAy (…), đặt các đoạn thẳng AB = 3 cm, AC = 10 cm. Trên cạnh còn lại đặt…"; sửa Mấu chốt, ô n1 và khúc n1 của ý a cho khớp (không còn nhắc "tia Ax", "tia Ay"). |
| NDT-H3.43 | đích | HH00129 → HH00163: cặp chủ chốt $\triangle DCF\backsim\triangle DAM$ là hai tam giác vuông có hai cạnh góc vuông tỉ lệ (§2 brief). Ghi nghi_van. |
| NDT-H3.43 | hình | `_lg`: đoạn $CF$ (phần kéo dài vẽ thêm) đang nét liền đen ⇒ đổi nét đứt đỏ (`ve_G27.mjs`). |
| NDT-H3.45 | hình | Hình đề + 2 hình lời giải: gạch "tam giác đều" rơi lên đoạn CON ($AM$ trên $AB$; gạch $BC$ trùng chỗ gạch $BN$ nên đọc thành "‖") ⇒ bỏ gạch, đánh dấu ba góc bằng nhau (hai cung, khác cung 30° ở $N$ và ba cung 150°). |
| NDT-H3.49 | đích | HH00129 → HH00163: cả hai cặp ($ADB$, $AEC$ · $HEB$, $HDC$) là hai tam giác vuông có một góc nhọn bằng nhau — cùng kiểu NDT-H3.59 mà trạm G29 xếp HH00163, và trạm G28 tự xếp H3.50 theo đúng luật này. Ghi nghi_van. |
| NDT-H3.51 | đích | HH00129 → HH00163: cặp chủ chốt cả ba ý là tam giác vuông chung góc nhọn ($AEB$, $AFC$ · $CDA$, $CEB$ · $BDH$, $BEC$ · $CDH$, $CFB$). Ghi nghi_van. |
| NDT-H3.52a | hình | `_lg` bỏ mất hai cung phân giác ở $A$ (lời giải dùng $\widehat{BAE}=\widehat{DAC}$) ⇒ vẽ lại đủ (`ve_G28.mjs`: `base.slice(0,4)` → `base`). |
| NDT-H3.54a | đích | HH00129 → HH00163: ý b dựa trên cặp tam giác vuông $MBH$, $BCH$ có góc nhọn bằng nhau (dạng sau thắng). Ghi nghi_van. |
| NDT-H3.58 (ý b) | khuôn | Khúc n1 viện "(gt)" cho điều ý a đã chứng minh ⇒ "(đã biết)" như các bài khác. |
| NDT-H3.60 | hình | Hình đề + `_lg` thiếu ký hiệu giả thiết $d\parallel BD$ ⇒ thêm mũi tên song song trên $BD$ và $d$. |
| NDT-H3.61 | toán (căn cứ) | Bước "$\widehat{ABC}$ tù" trạm dùng định lí "hai tam giác có hai cặp cạnh bằng nhau, cạnh thứ ba lớn hơn đối diện góc lớn hơn" — ngoài danh mục công cụ, sách không dùng. Thay bằng: $O$ giao hai đường chéo, $OA=OC>OB$, quan hệ góc–cạnh đối diện trong $\triangle OAB$, $\triangle OBC$ ⇒ $\widehat{ABC}>\widehat{BAC}+\widehat{BCA}$ ⇒ $\widehat{ABC}>90^\circ$. Sửa ô n1, khúc n1, nghi_van. |
| NDT-H3.61 | hình | `_lg` thêm $BD$ (đứt đỏ) và điểm $O$ cho khớp lời giải mới. |
| NDT-H3.62 | hình | Hình đề + `_lg` thiếu ký hiệu $AB\parallel PQ\parallel CD$ ⇒ thêm mũi tên song song. |

Đã soát, không thấy lỗi: H3.29, 30, 31, 32, 33a, 33b, 34, 35, 36, 38, 39, 40, 41, 42, 44, 46a, 46b, 47, 48, 50, 52b, 53, 54b, 55, 56, 57, 59, 63 (đề khớp sách; các chỗ sách in sai đã được trạm ghi đúng: 38 mẫu số, 45b $\widehat{IGP}=\widehat{CGN}$, 46a thứ tự đỉnh $DFE$, 61 cạnh $AD$).
Còn để người duyệt cân nhắc (không sửa): 45b và 54a dựa "theo hình" cho vị trí các tia (như sách, trạm đã kiểm số); 35 DE_SAU vì sách dùng $ah_a=bh_b=ch_c=2S$ (có lời giải HH00163 thay thế bằng tam giác vuông chung góc nhọn nếu muốn nhập).

Cổng sau sửa: `nhap_lo.mjs --chi-kiem` không lỗi · `kiem_nhan.mjs` 56 hình 0 tên đè · `kiem_G26..29` 0 FAIL · bảng hình G27/G28/G29 đã dựng lại và mở xem.
Bản script vẽ trước khi soát: `ve\ve_G27.mjs.truoc_soat`, `ve_G28.mjs.truoc_soat`, `ve_G29.mjs.truoc_soat`.
