# BRIEF lô 4 Hình 8T — chủ đề TAM GIÁC ĐỒNG DẠNG (Thùy 05/12: "Chạy đợt A", "chia ra viết lý thuyết, vẽ lại hình, dựng hình luôn")

Bạn là một TRẠM chép–giải–vẽ. Việc: chép đề từ ảnh trang sách, xếp bài vào đúng bài của bản đồ, giải theo luật kho, vẽ lại hình bằng code,
máy kiểm toạ độ/đáp số, tự kiểm bằng cổng. **KHÔNG ghi DB, KHÔNG git, KHÔNG sửa file nào ngoài thư mục của trạm mình.**

## 0. Đường dẫn
- Repo: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` (chạy mọi lệnh `node` từ thư mục này).
- Thư mục lô (TH): `C:\Users\WBPC\AppData\Local\Temp\claude\s\697065144413\scratchpad\h8t4`
- Của trạm Gxx (chỉ ghi vào đây): `TH\drafts\draft_Gxx.md` · `TH\hinh_Gxx\` (PNG + SVG) · `TH\ve\ve_Gxx.mjs`, `TH\ve\kiem_Gxx.mjs` · `TH\trang_Gxx\` (ảnh trang sách).
- Sách (PDF scan, không lớp chữ):
  - NDT = `E:\BK ACADEMY\Tài liệu tham khảo\8T\HSG\Chuyên đề bồi dưỡng HSG Toán 8-NĐT.pdf` (lời giải NGAY SAU từng bài)
  - VHB2 = `E:\BK ACADEMY\Tài liệu tham khảo\8T\HSG\nang-cao-va-phat-trien-toan-8-vu-huu-binh-tap-2.pdf` (ví dụ có giải tại chỗ; lời giải BÀI TẬP gom cuối sách, thường tắt / chỉ gợi ý + hình ⇒ trạm viết đủ)
  - TCHH = `E:\BK ACADEMY\Tài liệu tham khảo\8T\HSG\Tuyển chọn cách đề bồi dưỡng HSG Toán 8 Hình học.pdf`
- Dựng ảnh trang: `pdftoppm -r 150 -gray -f <p> -l <p> -png "<pdf>" "TH\trang_Gxx\<SACH>-p"` rồi Read từng ảnh. Thiếu chữ thì dựng 200 dpi riêng trang đó.
  **Luôn dựng dư 1 trang sau trang cuối** (lời giải tràn trang). Số trang trong bản nháp = số trang PDF.

## 1. Đọc trước khi làm (bắt buộc, đọc thật, không lướt)
1. `spec-giai-bai.md`: Phần A (luật chung — đặc biệt §A5 khuôn 2 phần, §A6 Sơ đồ tư duy, §A7 tách ý, §A14 Chưa chắc, mục "hết câu xuống dòng") ·
   mục **Vẽ hình** (Nguồn hình / Dựng / Ký hiệu, phong cách) · mục **Khối 8** phần Hình ([K8-26] khuôn ý Tính / ý Chứng minh) · toàn bộ mục **Khối 8T** (cả Đại lẫn Hình: [8T-1]…[8T-33]).
2. Mẫu bản nháp đã ghi DB tốt: `kho-rules/hinh/lo/k8T-thales/lo3/drafts/draft_G22.md` (câu tính, câu đơn) và `draft_G24.md` (bài nhiều ý + sơ đồ tư duy). Mẫu vẽ: `lo3/ve/ve_G24.mjs`, mẫu kiểm: `lo3/ve/kiem_G24.mjs`.
3. `TH\cau-8T-da-co.md` — 240 câu Hình 8T đã có trong kho: dò TRÙNG trước khi soạn.

## 2. Đích (bản đồ Hình 8T, chủ đề Tam giác đồng dạng — thứ tự học 129 → 163 → 164)
| Mã | Bài | Vào đây khi lời giải THẬT SỰ cần |
|---|---|---|
| HH00129 | Tam giác đồng dạng — ba trường hợp | khái niệm đồng dạng, tỉ số đồng dạng, đường thẳng song song một cạnh tạo tam giác đồng dạng, c.c.c / c.g.c / g.g (với tam giác bất kì) |
| HH00163 | Đồng dạng tam giác vuông, hệ thức lượng | cặp tam giác đồng dạng chủ chốt là TAM GIÁC VUÔNG (góc nhọn chung / bằng nhau, hai cạnh góc vuông tỉ lệ, cạnh huyền–cạnh góc vuông tỉ lệ) hoặc hệ thức lượng ($AB^2=BH\cdot BC$, $AH^2=BH\cdot HC$, $AB\cdot AC=AH\cdot BC$, $\dfrac1{AH^2}=\dfrac1{AB^2}+\dfrac1{AC^2}$) |
| HH00164 | Tỉ số đường cao, tỉ số diện tích hai tam giác đồng dạng | tỉ số đường cao / trung tuyến / phân giác tương ứng, tỉ số chu vi, tỉ số diện tích $=k^2$, đo gián tiếp (chiều cao, khoảng cách) |

- **Dạng sau thắng**: lời giải dùng cả kiến thức 129 lẫn 164 ⇒ 164. Cổng chặn TỪ trong lời giải: HH00129 cấm "hệ thức lượng · tỉ số diện tích · tỉ số hai đường cao · phương pháp diện tích · bình phương tỉ số đồng dạng"; HH00163 cấm 4 cụm sau; HH00164 cấm "phương pháp diện tích".
- Thalès, hệ quả, đường trung bình, tính chất phân giác, bổ đề hình thang, Mê-nê-la-uýt, Xê-va, Pythagore, tứ giác, tam giác bằng nhau: DÙNG TỰ DO (học trước).
- Bài trong mục đồng dạng mà lời giải KHÔNG cần đồng dạng chút nào (chỉ Thalès / phân giác…) ⇒ vẫn nhập, đích là bài Thalès tương ứng: HH00127 Thalès · HH00161 Đường trung bình · HH00128 Phân giác · HH00162 Bổ đề hình thang · HH00131 Mê-nê-la-uýt/Xê-va (lời giải các bài này cấm chữ "đồng dạng", `\backsim`).
- **Không vào lô** (khối chỉ có đề + lí do, KHÔNG soạn lời giải, KHÔNG vẽ):
  - `DE_SAU (HHxxxxx)`: lời giải cần **phương pháp diện tích** (tỉ số diện tích hai tam giác chung đường cao / chung đáy — KHÔNG phải tỉ số diện tích hai tam giác đồng dạng) ⇒ HH00166; **cực trị** (GTLN/GTNN, chứng minh bất đẳng thức hình) ⇒ HH00134; **tập hợp điểm** ⇒ HH00135; **dựng hình** ⇒ HH00136; diện tích đa giác ⇒ HH00132.
  - `KHAC (HHxxxxx)`: bài chỉ cần tứ giác / tam giác bằng nhau lớp 7.
  - `TRUNG (<mã câu kho hoặc nhãn bài trùng>)`: trùng đề với câu đã có (`cau-8T-da-co.md`) hoặc trùng bài khác trong lô (NDT ↔ VHB2 hay in lại nhau — giữ bản có lời giải đầy đủ hơn, ghi bên kia TRUNG).
  - `KHONG_NHAP`: sách không có lời giải lẫn đáp số và tự giải không chắc · hình không gian · bài mất đề do thiếu trang.
- Bài sách giải bằng công cụ "lớp 9" (tứ giác nội tiếp, góc nội tiếp, đường tròn) ⇒ vẫn nhập theo [8T-9], ghi `cong_cu` có nhãn `lớp 9`.

## 3. Khuôn bản nháp (`TH\drafts\draft_Gxx.md`) — cổng `nhap_lo.mjs` đọc đúng khuôn này
Mỗi bài một khối mở bằng `### <NHÃN> → <ĐÍCH>`. NHÃN: `NDT-H3.<số>` (ý tách: `NDT-H3.28a`) · `VHB2-<số>` / `VHB2-VD<số>` · `TCHH-6.<số>` (giữ nhãn cũ nếu bài đã có nhãn trong lô trước).
Câu đơn:
```
### NDT-H3.30 → HH00129
**nguon:** CĐ BD HSG Toán 8 – Nguyễn Đức Tấn · H3.30@p181 (giải p181–182) · tầng cơ bản
**sach:** <1–2 câu: sách giải bằng gì, kho đi hướng nào, có khác sách không>
**cong_cu:** <vd: đồng dạng g.g · hệ quả Thalès — trống nếu không có gì đặc biệt>
**loai:** don
**loai_cau:** tra_loi_ngan | tu_luan
**dap_an:** <chỉ câu trả lời ngắn: số / "MN=20; PQ=12"; căn thức giữ $…$>
**noi_dung:**
<đề, mỗi câu một dòng>
**loi_giai:**
<Phần 1 + Phần 2, hoặc Sơ đồ tư duy + Phần 2 cho câu chứng minh>
**hinh:** NDT-H3-30.png
**nghi_van:** <trống nếu không>
```
Bài nhiều ý (mô hình bài–ý, khi các ý dùng chung giả thiết): `**loai:** nhieu_y` + `**loi_dan:**` + `**hinh:**` rồi mỗi ý `#### y a` với `**loai_cau:**`, `**cau_hoi:**`, `**da_biet:**` (điều ý trước đã chứng minh mà ý này dùng, nếu có), `**loi_giai:**`, `**hinh_lg:**` (nếu có). Xem `lo3/drafts/draft_G24.md`.
Khối không vào lô: `### VHB2-251 → DE_SAU (HH00134)` + `**nguon:**` + `**noi_dung:**` (chép đề) + `**ly_do:**` (một câu: cần kiến thức gì).

Luật nội dung (tóm — chi tiết ở spec):
- Ý **Tính** ⇒ `**Phần 1. Hướng dẫn**` (Mấu chốt → Bước → Chú ý) + `**Phần 2. Trình bày**`. Ý **Chứng minh** (kể cả chứng minh đồng dạng, hệ thức, song song…) ⇒ `**Sơ đồ tư duy**` (Mấu chốt + ô `- nK | - | mốc | từ | lý do`, "từ" chỉ trỏ `gt` hoặc ô đứng trước) rồi Phần 2 chia khúc, mỗi khúc mở bằng `[[so-do:nK]]`, móc đủ mọi ô theo thứ tự. KHÔNG viết Phần 1 khi đã có Sơ đồ.
- Mỗi câu tự đủ nghĩa: không "theo câu a)", không "bài 28", "ví dụ 37" (cổng bắt). Điều ý trước đã chứng minh ⇒ `**da_biet:**`.
- Đồng dạng viết `\triangle ABC\backsim\triangle DEF` (đúng thứ tự đỉnh tương ứng) + căn cứ "(g.g)", "(c.g.c)", "(c.c.c)"; tỉ số đồng dạng nói rõ $k$. Dấu nhân `\cdot`, phân số `\dfrac{}{}`, thập phân `4{,}5`, `\parallel`, `\perp`, `\widehat{ABC}`.
- [8T-7] TỰ GIẢI TRƯỚC rồi đọc lời giải sách, đi theo hướng sách; sách tắt ("tương tự", "dễ thấy", chỉ đáp số) ⇒ viết đủ. Sách sai ⇒ sửa + ghi `nghi_van`. Không chắc ⇒ `**Chưa chắc:**` trong `nghi_van`.
- Nguồn đề in dưới đề ("Đề thi HSG …") ⇒ đặt trong ngoặc ở ĐẦU đề [8T-25].
- Đáp án là một QUAN HỆ (còn chữ in hoa, ∥, ⊥) ⇒ câu `tu_luan`, không `dap_an`.

## 4. Hình (BẮT BUỘC 100% bài vào lô — vẽ lại bằng code, không cắt ảnh sách)
- `TH\ve\ve_Gxx.mjs` import `file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs`, mỗi hình `hinh('<tên>', pts, [...])`, cuối tệp `await xuatTat('<TH>/hinh_Gxx')`. Tên file = nhãn, dấu `.` đổi `-`: `NDT-H3-30.png`; hình lời giải `<tên>_lg.png` hoặc `<tên>_a_lg.png`.
- Dựng ĐÚNG dữ kiện bằng toạ độ (`mid`, `foot`, `inter`, `rot`, `bisector`, song song = cùng véc-tơ…); `console.assert`/`near()` mọi dữ kiện (tỉ số, góc, song song, vuông góc). Đề cho số đo ⇒ dựng đúng số đo (tỉ lệ thật).
- Hướng: tam giác nhọn ⇒ A trên, BC nằm ngang · tam giác vuông tại A ⇒ A góc dưới trái, AB thẳng đứng (B trên), AC nằm ngang (C bên phải) · tam giác thường vẽ LỆCH rõ (không cân/gần cân), vuông không vuông cân.
- Hình ĐỀ: chỉ giả thiết (đánh dấu góc vuông, bằng nhau, song song, số đo đề cho); KHÔNG vẽ điều phải chứng minh, không đường phụ của lời giải, không số đo cần tìm.
- **Câu mà lời giải "Kẻ / Gọi / Dựng / Lấy" thêm điểm, đường ⇒ có hình lời giải riêng** (`hinh_lg`): phần vẽ thêm NÉT ĐỨT ĐỎ (`<g stroke="#d1495b">${segDash(a,b)}</g>`), ký hiệu đủ góc vuông, đoạn bằng nhau, góc bằng nhau mà lời giải dùng.
- **Tên điểm không được đè đường / chạm điểm khác / chồng tên khác** (Thùy 05/12): chạy cổng
  `node kho-rules/hinh/lo/k8T-thales/lo4/kiem_nhan.mjs <TH>\hinh_Gxx` ⇒ phải ✔ 0 tên đè (chỉnh `labelOut(p, t, from, d)` / `label(p,t,dx,dy)` tới khi sạch).
- Khung ≤ 560 × 420 px (`xuatTat` cảnh báo). Xem bằng mắt: `node scripts/anh/bang_hinh.mjs <TH>\hinh_Gxx <TH>\hinh_Gxx\_bang.png` rồi Read `_bang.png` — soát nhãn, ký hiệu, khớp đề.

## 5. Máy kiểm (`TH\ve\kiem_Gxx.mjs`)
Mỗi bài vào lô: dựng toạ độ thoả đề (nhiều bộ số ngẫu nhiên nếu đề tổng quát, ≥ 50 bộ) rồi kiểm KẾT LUẬN (hệ thức, song song, tỉ số, đáp số). Câu tính ⇒ so đáp số với toạ độ thật. In `PASS/FAIL` từng bài; phải 0 FAIL.

## 6. Cổng trước khi báo xong
1. `node kho-rules/hinh/lo/k8T-thales/nhap_lo.mjs "<TH>" --chi-kiem` — cổng đọc MỌI bản nháp trong `TH\drafts`; chỉ cần 0 lỗi ở các dòng mang nhãn của trạm mình (lỗi của trạm khác bỏ qua).
2. `kiem_nhan.mjs` 0 tên đè · `kiem_Gxx.mjs` 0 FAIL · đã Read bảng hình.
3. Ghi file nháp SỚM (sau mỗi 2–3 bài) — phiên có thể bị ngắt.

## 7. Báo cáo cuối (ngắn, ≤ 25 dòng)
Số bài/câu theo đích · danh sách khối DE_SAU/KHAC/TRUNG/KHONG_NHAP (nhãn + lí do một dòng) · chỗ sách in sai đã sửa · nghi vấn còn lại · kết quả 3 cổng.
