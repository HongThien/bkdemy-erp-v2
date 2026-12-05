# Soát lô Hình 8T — chuyên đề Thalès (14/11)

Opus (phiên chính) soát từng trạm: đối chiếu đề với ảnh trang sách, đọc lời giải, mở bảng hình.

| Trạm | Kết quả | Sửa khi soát |
|---|---|---|
| G1 NĐT H1.19–23 | đạt (đối chiếu p113–114) | — |
| G3 NĐT H3.1–5 | đạt | đáp án quan hệ ⇒ tự luận (H3.5a, script tự đổi) |
| G5 NĐT H3.10–14 | đạt (đối chiếu p169) | đáp án quan hệ ⇒ tự luận (H3.10, 13a, 14a) |
| G4 NĐT H3.6–9 | đạt | — |
| G2 NĐT H1.24–27b | đạt | câu tự luận bỏ dap_an (27a) — script tự bỏ |
| G8 TCHH CĐ5 B7–12 | đạt | Bài 7 HH00128 → **HH00127**: lời giải chỉ dùng hệ quả Thalès + so le trong, không dùng tính chất đường phân giác (luật "kiến thức lời giải thật sự cần"). Bài 8 DE_SAU (cần đồng dạng / tâm nội tiếp) |

Luật script `nhap_lo.mjs` thêm khi soát: đáp án trả lời ngắn là một QUAN HỆ (vế phải còn chữ in hoa / ∥ / ⊥) ⇒ câu tự luận; câu tự luận không lưu dap_an; đáp án số về dạng phẳng như kho K8.
| G6 NĐT H3.15–18 | đạt | 18b, 18d DE_SAU (phương pháp diện tích) |
| G7 TCHH CĐ5 B1–6 | đạt | B1 DE_SAU (đồng dạng); B4, B5 giải lại không đồng dạng; B6 chỉ cần định nghĩa tia phân giác ⇒ HH00127 |
| G9 TCHH CĐ5 B13–17 | đạt | B15 DE_SAU (giả thiết toàn góc ⇒ đồng dạng); B17 đề sách thiếu "d không song song AB" — thêm (có phản ví dụ); B16 ⇒ HH00162 bổ đề hình thang |

**Sơ đồ tư duy (luật Thùy 14/11, README §3):** giữa lô mới biết luật — 4 trạm Sonnet đổi khuôn mọi câu chứng minh (drafts → drafts_v2), cổng
`nhap_lo.mjs --chi-kiem` (luật chép từ `docSoDo`) 0 lỗi; Opus đọc mẫu sơ đồ G1, G6, G7, G9: ô là mốc thật, "từ" đúng.

**Đã ghi 14/11:** 59 câu (47 bài, 12 bài nhiều ý) — HH00127 Thalès 37 · HH00161 Đường trung bình 16 · HH00131 Mê-nê-la-uýt/Xê-va 4 · HH00162 Bổ đề hình thang 2;
47 sơ đồ tư duy; 76 ảnh vẽ lại đã đẩy lên kho-anh; tự duyệt (8T). 5 bài DE_SAU (TCHH-5.1, 5.8, 5.15 · NĐT H3.18b, 18d) — lô Đồng dạng / Diện tích làm.
Trang duyệt: `kho-rules/hinh/k8T-thales-lo1-duyet.html`. Bản nháp + script vẽ/kiểm của trạm: `drafts/`, `ve/`.

## Lô 2 (15/11) — Thalès + đường trung bình, nguồn còn lại
12 trạm Sonnet (G10–G21): TCHH CĐ3 phần II (VD1–10, Bài 1–45) · VHB2 §13–14 (VD31–35, BT 171–218) · VHB1 §2 (BT 14–20). Luật thêm: KHÔNG đồng dạng (Thùy 14/11); bài chỉ cần Tứ giác / tam giác lớp 7 ghi `KHAC`; bài trùng lô 1 ghi `TRUNG`.
Phiên bị ngắt giữa chừng, 6 trạm mất bản nháp ⇒ resume bằng SendMessage; bản nháp ghi file sớm.
Soát: Opus đọc mẫu sơ đồ + hình (G16, G20 bài 216…); cổng `nhap_lo.mjs --chi-kiem` 0 lỗi. Bỏ khỏi lô: TCHH-3.II.18 (ý b cực trị bằng Cô-si ⇒ chuyên đề Cực trị). Đáp án quan hệ ⇒ tự luận; căn thức giữ LaTeX `$…$`; "35 hoặc 10" ⇒ "35; 10".
**Đã ghi:** 103 câu (79 bài): Thalès +70 · Đường trung bình +20 · Phân giác +9 · Bổ đề hình thang +3 · Mê-nê-la-uýt +1; 88 sơ đồ tư duy; 139 ảnh; tự duyệt.
**Để riêng (43 khối, trong nháp):** DE_SAU (đồng dạng / diện tích / cực trị) · KHAC (tam giác lớp 7, hình chữ nhật…) · TRUNG · bài sách không lời giải.
Trang xem: lô 2A (TCHH) https://claude.ai/artifact/KcLUMiACR1XoQkW1dk4GVa · lô 2B (VHB) https://claude.ai/artifact/6xej727EgonVfkBAEcfcb3.

## Lô 3 (22/11) — đẩy thêm bài tập vào Phân giác · Mê-nê-la-uýt/Xê-va (Thùy: "Đẩy thêm bài tập vào các phần vừa rồi")
4 trạm Sonnet (G22 NĐT Hình III §3 bài 19–27 · G23 VHB2 §15 VD36 + BT 219–228 · G24 TCHH CĐ4 Bài 1–7 · G25 TCHH CĐ4 Bài 8–13 + 10 bài tự luyện); 2 trạm Opus soát độc lập (đối chiếu đề với ảnh trang, đọc từng dòng lời giải, mở bảng hình): tìm 3 lỗi toán/đề (TCHH 4.4 lập luận vòng, 4.8 "H∈AO", NĐT 26 đề thừa ngoặc), 2 lỗi khuôn, 1 lỗi hình — đã sửa. Cổng `nhap_lo.mjs --chi-kiem` 0 lỗi; máy kiểm toạ độ 32.400+ phép 0 FAIL.
**Đã ghi:** 30 câu (23 bài) — Phân giác +20 (9 → 29) · Mê-nê-la-uýt/Xê-va +9 (5 → 14) · Thalès +1 (107 → 108); 19 sơ đồ tư duy; 43 ảnh; tự duyệt. `--bo VHB2-226` (trùng NĐT-H3.26).
**Để riêng (trong nháp `lo3/drafts`):** DE_SAU — NĐT-H3.20 (diện tích → HH00166) · VHB2-222 (quỹ tích → HH00135) · VHB2-227* (diện tích → HH00132) · TCHH-4.7 (bổ đề ba trực tâm — Opus nghi giải được chỉ bằng Thalès, chờ Thùy quyết) · TCHH-4.12 (đồng dạng) · KHAC (Tứ giác): TCHH-4.1, 4.9 (HH00093) · 4.3, 4.6 (HH8T000000) · TRUNG: NĐT-H3.22, H3.23, VHB2-226, TCHH-4.TL6 · KHONG_NHAP: TCHH-4.TL1–5, TL7–10 (sách không lời giải).
Bản nháp + script vẽ/kiểm của trạm: `lo3/drafts`, `lo3/ve`.

## Lô 4 (05/12) — chủ đề Tam giác đồng dạng HH8T07 (Thùy: "Chạy đợt A trước" · "Chia ra viết lý thuyết, vẽ lại hình, dựng hình luôn đi")
12 trạm Sonnet: G26–G29 NĐT Hình III §4–7 · G30–G35 VHB2 §16–19 · G36 TCHH CĐ6 · G37 8 bài DE_SAU các lô trước (TCHH-5.1, 5.8, 5.15, 3.II.8, 3.II.VD10, 3.II.16, 4.7, 4.12). Luật xếp: thứ tự dạy 129 → 163 → 164, "kiến thức lời giải thật sự cần", dạng sau thắng; cổng từ cấm `CAM` mới cho 129/163/164 trong `nhap_lo.mjs`; so trùng với MỌI câu Hình 8T. Cổng mới `lo4/kiem_nhan.mjs` (tên điểm không đè đường, luật 05/12). Brief: `lo4/BRIEF.md`.
3 trạm Opus soát độc lập (sổ `lo4/soat_A.md` NĐT · `soat_B.md` G30–G36 · `soat_C.md` G32 + G37) — tổng ~51 lỗi, đã sửa hết:
- Toán: NĐT-H3.61 dùng định lí ngoài danh mục ⇒ viết lại bằng giao điểm hai đường chéo · TCHH-5.1 bỏ cách sách (đúng, [8T-7]) ⇒ trả về cách sách · 4.7 thiếu xét hướng · 4.12 "theo hình vẽ" B′, D′ ∈ AC ⇒ chứng minh · VHB2-250c.
- Đích (xếp không đều giữa trạm): NĐT-H3.43, 49, 51, 54a, TCHH-5.1 → HH00163 (cặp chủ chốt là hai tam giác vuông) · NĐT-H3.28 → HH00129 · VHB2-231 → DE_SAU 166 (như H3.35) · VHB2-247 → DE_SAU 134 (bất đẳng thức, như 239) · VHB2-235 TRUNG TCHH-3.II.8 · VHB2-236 bỏ ý b (trùng HHC019201).
- Khuôn: "(gt)" cho kết quả ý trước ⇒ "(đã biết)" · đáp án "hình thang" ⇒ tự luận · lời giải nhắc mã ô sơ đồ / "đề gốc in…".
- Hình (~23): phần vẽ thêm chưa nét đứt đỏ · gạch bằng nhau đặt lên đoạn con · thiếu cung phân giác / mũi tên song song · 3.II.16 gần cân.
Cổng: `nhap_lo --chi-kiem` 0 lỗi · `kiem_nhan` 176 hình 0 tên đè · `kiem_G26..37` 0 FAIL (≈ 80.000 phép).
**Đã ghi 05/12:** 123 câu (97 bài) HHC021424–HHC021546 — HH00129 +64 · HH00163 +39 · HH00164 +19 · HH00127 +1 (TCHH-4.7); 88 sơ đồ tư duy; 163 ảnh; tự duyệt (8T).
`--bo` (chờ Thùy): VHB2-279 (sách in "vuông cân" vô nghiệm với AD=15, HF=20; bản sửa "vuông tại A" đáp 900√2) · TCHH-6.4 (đề in AD=DC=1, lời giải dùng AB=DC=1) · TCHH-6.6 (sách chỉ bảo "kể tính chất", trạm tự soạn 3 ý).
**Để riêng (22 khối, trong nháp `lo4/drafts`):** DE_SAU 136 dựng hình — NĐT-H3.29, VHB2-248b, 253, 254, 255, 266, 267b · 166 diện tích — NĐT-H3.35, VHB2-231, 265, 271 · 134 bất đẳng thức/cực trị — NĐT-H3.44, VHB2-239, 247 (lời giải đã soát ở `tmp/soatC_247_cu.md` của TH) · 132 — TCHH-6.9, 6.11, 6.12 · KHAC — TCHH-6.1, 6.7, 6.8 · TRUNG — VHB2-235, 244.
Lý thuyết + ví dụ 3 bài (HH00129/163/164): `lt/lt-*.md`, `lt/vd-*.md`, hình `lt/ra-dd/` (34 hình), kiểm số `lt/kiem-*.mjs` 0 FAIL — CHƯA GHI, chờ Thùy "ghi" (`lt/ghi-lt-*.mjs --ghi`). Trang đề xuất dựng bằng `lo4/trang_lt.mjs`.
