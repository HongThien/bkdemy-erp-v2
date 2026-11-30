# TIẾP TỤC — K7 TỈ LỆ THỨC (toanmath · kho bài tập) · tạm dừng 30/11 (Thùy đổi máy)

**Bản đồ:** Thùy TỰ dựng 30/11 (không dùng bản đề xuất `ban-do-moi-k7-hk2-de-xuat.*` — Thùy: "không đạt"). Chủ đề `NCD00273` Tỉ lệ thức · 3 chuyên đề (`NCH00718/720/721`) · 10 nhóm (`NNB02343–02352`) · 27 dạng (`NDB03723–03749`). Dump: `ti-le-thuc-k7/ban-do.md`.

## Đã làm + ĐÃ GHI DB (30/11)
- **167 bài tập** (giáo trình 7T tr.1–46 + BTTL + SGK KNTT 7 tập 2 Ch VI) → `dai_cau_hoi` K7, nguồn giải AI, mỗi bài Opus giải MÙ khớp đáp số. **147 câu GÁN THẲNG** dạng (`dai_bdm_gan_cau` nguon 'người', Thùy "gán thẳng đi"); 20 câu dạng chờ `T107000000`. Chưa câu nào `da_duyet`. Danh sách mã: `ti-le-thuc-k7/out/nhap-kho-ket-qua.json` (`ma_cau_list` ↔ `out/nhap-kho.json` cùng thứ tự).
- **Lý thuyết** 6/10 nhóm, **ví dụ** 26/27 dạng ghi vào `dai_bdm_nhom/dai_bdm_dang_bai` (chỉ ô trống; nguồn BTTL/SGK/giáo trình). Trống: lý thuyết nhóm 02348/02350/02351/02352; ví dụ NDB03727. Trạm lý thuyết chưa đọc SGK tr.18–24.
- **50 câu tỉ lệ thức trong 17 tệp soạn đề K7** đã đổi `dang=NDB037xx` (commit 1e88e668) — **CHƯA ghi DB** (xem dưới).

## Quyết định của Thùy (30/11)
1. Dạng **"tích" / "thương"** (03727/03728/03729): tích = `2x=3y=5z`, thương = `x/2=y/3` — các trạm hiểu ĐÚNG.
2. **Bài lời văn "chia theo tỉ lệ" = tỉ lệ thuận ⇒ NDB03741** (đã đổi 6 câu SGK: 21 Vận dụng, 6.9, 6.10, 6.14, 6.29, 6.37). Bài thuần "Tìm x,y biết x/a=y/b và tổng/hiệu" ở NDB03726.
3. **Câu phân vân (đề in nghi sai) KHÔNG đưa vào kho nữa** — đã bỏ: GT-gm3, GT-b13, GT-b76, GT-b78, GT-b30/32, BTTL-b4-d1-b1, BTTL-b1-d3-vd, BTTL-b4-d2-23b, BTTL-b3-d2-vd3.
4. Tên NDB03738/03739 (ghi "tỉ lệ thuận" trong nhóm Tỉ lệ nghịch) — Thùy tự sửa.

## CHƯA làm
1. **Ghi các tệp soạn đề K7 đã gán dạng** (B019-01/04/07/08/11/14, B022-07, B023-09, B073-01, B076-01/04/07/10, B079-01/04, B080-01/05): `bash kho-rules/dai/lo/toanmath/ghi-batch.sh <B> 7` (ROLLBACK) rồi `--ghi`, một lượt một lô, tạo `C:\Users\Admin\bk-kho-lam-viec\ghi.lock` (cờ `wx`). B073-01 thiếu ảnh `img/B073-01_cau16.png` (lỗi có từ trước, chặn cổng). **Cổng + `ghi.mjs` chưa chắc đọc `dang=` — kiểm trước (§C10 mục 11).** Chờ Thùy nói "ghi".
2. **66 ví dụ/giải mẫu** của tài liệu (`loai_nguon` vi_du/giai_mau trong `out/*.v2.json`) mới nằm ở ô ví dụ của dạng, chưa thành câu trong kho. Đại chưa có đường nhập kho trên lớp — chờ Thùy quyết có nhập như câu thường không.
3. **10 bài ngoài tỉ lệ thức** (giáo trình Bài 72–82, 87: bất đẳng thức, chữ số, biến đổi biểu thức…) chưa nhập — chờ Thùy.
4. **Dạng thiếu trong bản đồ:** "tính giá trị biểu thức từ dãy tỉ số" (~8 bài, vd giáo trình Bài 5, 14) và "đổi tỉ số về tỉ số số nguyên" (SGK 6.1, BTTL 3 mục) — đang để dạng gần nhất hoặc chờ; Thùy quyết thêm dạng hay không.
5. **Duyệt:** 167 câu chờ trưởng khối duyệt (`fn_kho_duyet_cau*`).
6. Việc cũ K7 còn treo: bản đồ K7 HK2 (Thùy "không đạt", hướng sửa chưa có) · bộ sách 12 đề cương treo (B079-02/03, B080-03/06/07/09/10, B023-01/05/07/08, B022-06) · luật Hình 7 theo mốc (spec-giai-bai.md Khối 7).

## Lưu ý
- Nguồn PDF ở `C:\Users\Admin\Downloads`: `Giáo trình 7T_Tỉ lệ thức.pdf`, `Tỉ lệ thức_…_BTTL.pdf`, `sach-giao-khoa-toan-7-tap-2-…pdf` (không commit; chép sang `bk-kho-lam-viec\tlt\nguon\` nếu cần chạy lại).
- Quy trình đã dùng: trạm Sonnet trích + giải + phân dạng (`_giao.md`) → Opus giải mù (`_giao-kiem.md`) → sửa trình bày (`*.v2.json`) → `script/gop-nhap-kho.mjs` → `node scripts/nhap_kho.mjs insert --subject dai --json … [--thu]` → `_bdm_nguoi_gan_cau` cho 147 đề xuất → `script/ghi-ly-thuyet.mjs`.
