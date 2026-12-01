// dau-brief-k9-sach2.mjs — đầu riêng cho lô SÁCH K9 Chương 6 phần còn lại (Bài 20, Bài 21, Luyện tập chung, Ôn tập), batch B121. Luật cắt từ spec bởi ghep-brief.mjs.
//   node kho-rules/dai/lo/toanmath/dau-brief-k9-sach2.mjs      rồi      node kho-rules/dai/lo/toanmath/ghep-brief.mjs B121 9
import fs from 'node:fs'; import path from 'node:path'
const MA = 'B121'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const D = path.join(HERE, 'batch', MA); fs.mkdirSync(D, { recursive: true })
const LVG = `${(process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec').replace(/\//g, '\\')}\\de-thi\\toanmath\\${MA}`
const REPO = (process.env.BK_REPO || 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2').replace(/\//g, '\\')
const BD = `${(process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec').replace(/\//g, '\\')}\\de-thi\\toanmath\\_ban-do-k9`
// [mã, tên đề đầy đủ (đúng từng chữ), phạm vi trong sách, mốc kiến thức]
const M20 = 'Bài 20 — Viète được dùng (kể cả nhẩm nghiệm a+b+c=0, a−b+c=0); CHƯA học lập phương trình bậc hai từ bài toán (Bài 21)'
const M21 = 'Bài 21 — mọi kiến thức Chương 6 (Δ, Δ′, Viète, hàm số y=ax²), lập phương trình bậc hai từ bài toán'
const M19 = 'tới hết Bài 19 — Δ, Δ′, công thức nghiệm; CHƯA học Viète (kể cả nhẩm nghiệm a±b+c=0)'
const DE = [
  ['B121-01', 'Sách Toán 9 KNTT Chương 6 — Bài 20 — Ví dụ theo dạng (Dạng 1–5)', 'Dạng 1–5 của Bài 20 (ví dụ có lời giải; KHÔNG gồm ví dụ nằm trong phần A)', M20],
  ['B121-02', 'Sách Toán 9 KNTT Chương 6 — Bài 20 — Ví dụ theo dạng (Dạng 6–9)', 'Dạng 6–9 của Bài 20', M20],
  ['B121-03', 'Sách Toán 9 KNTT Chương 6 — Bài 20 — Bài tập trắc nghiệm', 'phần C', M20],
  ['B121-04', 'Sách Toán 9 KNTT Chương 6 — Bài 20 — Bài tập tự luyện', 'phần D (tự luận)', M20],
  ['B121-05', 'Sách Toán 9 KNTT Chương 6 — Bài 21 — Ví dụ theo dạng', 'Dạng 1–6 của Bài 21', M21],
  ['B121-06', 'Sách Toán 9 KNTT Chương 6 — Bài 21 — Bài tập trắc nghiệm', 'phần C', M21],
  ['B121-07', 'Sách Toán 9 KNTT Chương 6 — Bài 21 — Bài tập tự luyện', 'phần D (tự luận)', M21],
  ['B121-08', 'Sách Toán 9 KNTT Chương 6 — Luyện tập chung sau Bài 18 và 19', 'cả tệp (Câu 1–26, tự luận)', M19],
  ['B121-09', 'Sách Toán 9 KNTT Chương 6 — Luyện tập chung sau Bài 20 và 21', 'cả tệp (Câu 1–27, tự luận)', M21],
  ['B121-10', 'Sách Toán 9 KNTT Chương 6 — Ôn tập cuối chương 6 — Phần 1 trắc nghiệm', 'PHẦN 1', M21],
  ['B121-11', 'Sách Toán 9 KNTT Chương 6 — Ôn tập cuối chương 6 — Phần 2 tự luận', 'PHẦN 2', M21],
]
const rows = DE.map(([ma, ten, ph, moc]) => `| ${ma} | ${ph} | ${moc} | \`${ten}\` |`).join('\n')
const out = `# ĐẦU RIÊNG BATCH ${MA} — K9 SÁCH BÀI TẬP CHƯƠNG 6 (KNTT), PHẦN CÒN LẠI: Bài 20 · Bài 21 · Luyện tập chung · Ôn tập (Word, có lời giải) — chỉ đường dẫn + bảng; LUẬT ở spec-giai-bai.md, brief này không viết luật

- **Nguồn**: sách Word do giáo viên soạn (không phải đề thi), thư mục \`E:\\BK ACADEMY\\Năm học 2025 - 2026\\Tài liệu tham khảo\\Lớp 9\\Chương 6_…\`: mỗi bài một tệp "Đề bài" và một tệp "Lời giải". Công thức MathType đã đổi sang LaTeX (\`mathtype-thu/doc-docx.mjs\`) — đọc bằng chữ, KHÔNG có ảnh trang; chỗ nghi chữ/số in sai ⇒ nêu nguyên văn ở \`**Ghi chú:**\` / \`**Chưa chắc:**\` (xem "Sách in sai" dưới).
- **Đây là lượt thứ hai của nguồn "sách Word K9 Chương 6"** (lượt đầu B120 = Bài 18 + 19, đã ghi, Opus kiểm ĐẠT). Luật tách ý, mã nhãn, phân dạng giữ y B120. Chỗ luật chưa phủ mà phải chọn quy ước ⇒ ghi vào "## GHI CHÚ CHO NGƯỜI DUYỆT".
- \`<MA>\` = \`${MA}-NN\` — bảng đề ở dưới. \`<LV>\` = \`${LVG}\\<MA>\` gồm: \`de-trich.txt\` (đề — nguồn chép) · \`loi-giai-trich.txt\` (lời giải in kèm: NHÂN CHỨNG, không phải nguồn chép; tự giải trước rồi mới so) · \`img-de\\\` và \`img-lg\\\` (ảnh nhúng trong Word, tên đúng \`imageN\` ở dấu \`[[img:imageN.ext]]\`) · \`img\\\` (nơi đặt hình của tệp soạn) · \`tam\\\` (script) · \`de.boc.json\`. Mọi \`[[b]]\`, \`[[mau:…]]\` là định dạng Word — bỏ.
- Tệp soạn: \`${REPO}\\kho-rules\\dai\\lo\\toanmath\\batch\\${MA}\\<MA>.soan.md\`. Dòng đầu \`luat: <mã>\` chép từ dòng đầu của brief. **Không ghi dòng \`nam:\`**. \`bo_sach: KNTT\`.
- **Tên đề** (đúng từng chữ ở cột cuối bảng): \`# ĐỀ | <tên đề>\`. Tên này thành \`ten_de_goc\` của mọi câu — đừng đổi.
- **Nhãn câu**: trắc nghiệm / tự luyện / luyện tập / ôn tập dùng đúng nhãn in trong sách: \`Câu 5\`, ý con \`Câu 5a\`. Ví dụ theo dạng: \`Dạng 2 Ví dụ 3\` (số ví dụ đánh lại từ 1 ở mỗi dạng; ý con \`Dạng 2 Ví dụ 3a\`). Nhãn không trùng trong một tệp.
- **Phần**: mỗi tệp một phần \`## PHẦN 1 | <tên phần> | <trac_nghiem | tu_luan>\`; phần Ví dụ / Tự luyện / Luyện tập là \`tu_luan\`; \`trac_nghiem\` chỉ khi ĐỀ in 4 phương án A–D. B121-08 và B121-09 mỗi tệp CÓ THỂ có một câu in kèm lời giải mẫu giữa đề (xem \`de-trich.txt\`): đó là lời giải của sách, không phải đề — không nhập thành câu.
- Cổng (chạy ở Repo, sửa tới khi "✔ đạt cổng"): \`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/${MA}/<MA>.soan.md --lam-viec "${LVG.replace(/\\/g, '/')}/<MA>" --khoi 9 --chi-kiem\`
- Hình đề (đồ thị, bảng ảnh…) lấy từ \`img-de\\\`: chép (Copy) sang \`img\\\` rồi ghi \`**Hình:** <tệp> | nguon=goc\`; MỞ ẢNH xem đúng bài; ảnh chỉ trang trí không số liệu thì bỏ khỏi đề. Hình trong lời giải sách (đồ thị minh hoạ): máy vẽ lại bằng code (\`scripts/kho/do-thi.mjs\`, §A8) khi cần \`**Hình giải:**\`. Trạm không tự đẩy kho.

## ⭐ Bản đồ K9 — PHÂN DẠNG TRƯỚC KHI GIẢI (spec §A3; truy vấn từ DB lúc ${new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 16).replace('T', ' ')} giờ VN)

- Danh mục dạng: \`${BD}\\ban-do-k9-muc-luc.md\` (chủ đề 4 "Hàm số bậc hai - Định lý Viette"; bài "lập phương trình / hệ phương trình" từ bài toán thực tế còn nằm ở chủ đề 1 "Giải toán bằng cách lập Hệ phương trình" và chủ đề 8 "Các mô hình toán thực tế"). Lý thuyết + mô tả + ví dụ đầy đủ từng dạng: \`${BD}\\ban-do-k9-chi-tiet.txt\` (tìm theo mã \`[NDB…]\`; đọc ĐỦ mô tả + lý thuyết + ví dụ của dạng ứng viên rồi mới gán).
- Câu **không khớp rõ dạng nào** ⇒ \`dang=—\` + \`chac=—\` + MỘT dòng lí do mở bằng đúng một nhãn \`THIẾU DẠNG: <tên nên có> (nhóm NNB… gần nhất)\` | \`KHÔNG THUỘC CHỦ ĐỀ: …\` | \`THIẾU HÌNH: …\` | \`ĐỀ LỖI: …\`. **Không tự thêm dạng.** Lượt B120 đã ghi nhận bản đồ chủ đề 4 THIẾU: nhận biết / đưa về dạng chuẩn ax²+bx+c=0, phương trình khuyết, đưa về tích / a²=b², đồng biến–nghịch biến y=ax², bất phương trình / biện luận bằng đồ thị, diện tích tam giác đỉnh trên parabol, lập phương trình bậc hai (hình chữ nhật…) — gặp các kiểu này thì dùng đúng nhãn THIẾU DẠNG với tên đó cho thống nhất.
- Phân kho: hàm số, phương trình, parabol, đường thẳng, bài toán lập phương trình ⇒ \`kho=dai\`. Bài hình học kèm (Bài 21 Dạng 4 "nội dung hình học": chu vi, diện tích, cạnh tam giác vuông) vẫn \`kho=dai\` khi bản chất là lập phương trình; chỉ \`kho=hinh_hoc\` / \`hgt\` khi đề thật sự hỏi chứng minh hình / tính trên hình (bảng Phân kho mục Khối 9).
- ⚠️ **Mốc kiến thức theo từng đề** (cột 3 bảng dưới; lời giải phải nằm trong phạm vi tới hết bài ấy; lời giải sách là nhân chứng, nếu cách sách dùng kiến thức học sau thì giải cách khác trong phạm vi + \`**Chưa chắc:**\` nếu không có cách nào). Vẫn CẤM mọi mục "Đã bỏ khỏi chương trình 2018". Bài toán ở các tệp ôn tập / luyện tập chung dùng được mọi thứ tới mốc của tệp.
- **Quy ước đã chốt ở lượt B120 (trạm kiểm Opus đồng ý) — áp tiếp**:
  - Ví dụ nhiều phương trình độc lập: mỗi phương trình một câu (\`…a\`, \`…b\`); ví dụ chung dữ kiện (vẽ rồi tìm giao điểm, tìm m rồi chứng minh, tính Δ′ rồi biện luận) giữ MỘT câu, Phần 2 ghi a) b) c). Bài "Tìm m / Chứng minh" có nhiều ý mà mỗi ý là một phương trình / một bài toán riêng thì tách; bài một phương trình nhiều yêu cầu thì giữ một câu. Ý in "1., 2., 3." đổi thành a), b), c).
  - **KHÔNG thêm câu hỏi mới vào đề để ép một câu tự luận thành trả lời ngắn** (chỉ được thêm đơn vị theo §A10). \`tra_loi_ngan\` chỉ khi đáp số là MỘT số vừa 4 ô theo đúng đề hỏi.
  - Đề in lặp nguyên văn một câu khác trong cùng tệp: chép cả hai, chỉ \`**Ghi chú:**\` (không treo \`Chưa chắc\`). Lỗi chính tả không đổi nghĩa thì sửa (ghi chú ngắn).
  - **Sách in sai** (đề thiếu điều kiện, phương án trùng nhau, lời giải ≠ đề in): chép đúng chữ in; đáp số theo CHỮ IN (không đoán ý tác giả); cách hiểu của lời giải sách + vì sao nghi ghi ở \`**Ghi chú:**\`; treo \`**Chưa chắc:**\` chỉ khi thật sự không quyết được đề hay đáp án sai. Đáp án in của sách sai mà máy xác nhận: giữ đáp số ĐÚNG kèm \`**Ghi chú:**\`, không treo cờ. TN có hai phương án cùng đúng: sửa phương án nhiễu cho đúng một đáp án + \`**Ghi chú:**\` nguyên văn chỗ in + \`**Chưa chắc:**\` (người duyệt quyết).
  - Hình đề không nhãn a)–d) mà đáp án phụ thuộc thứ tự: chỉ gán nhãn trái→phải khi có ít nhất một nhân chứng độc lập (đáp án in + hình trong lời giải).
  - Câu có tham số làm hệ số bằng 0 (hàm hằng / phương trình suy biến): nêu cách hiểu ở Ghi chú.
- **Đáp án in trong "Lời giải"**: nhân chứng. Lệch đáp số tự giải ⇒ kiểm bằng máy (script viết từ ĐỀ) rồi ghi rõ ai sai.

## Bảng đề

| MA | Phạm vi trong sách | Mốc kiến thức | Tên đề (đúng từng chữ) |
|---|---|---|---|
${rows}
`
fs.writeFileSync(path.join(D, '_dau-brief.md'), out)
console.log('✔', path.join(D, '_dau-brief.md'), DE.length, 'đề')
