// dau-brief-k9-thithu.mjs — như dau-brief-k9-gkii.mjs nhưng cho đề KHẢO SÁT / THI THỬ VÀO 10 khối 9 (batch B111–B114).
// luật cắt từ spec-giai-bai.md bởi ghep-brief.mjs). Dùng:  node kho-rules/dai/lo/toanmath/dau-brief-k9-thithu.mjs B111  rồi  node kho-rules/dai/lo/toanmath/ghep-brief.mjs B111 9
import fs from 'node:fs'; import path from 'node:path'
const MA = process.argv[2]
if (!MA) { console.error('Dùng: dau-brief-k9-thithu.mjs <BATCH>'); process.exit(2) }
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const D = path.join(HERE, 'batch', MA)
const ds = JSON.parse(fs.readFileSync(path.join(D, 'ds-de.json'), 'utf8'))
const LV = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/de-thi/toanmath/${MA}`.replace(/\//g, '\\')
const REPO = (process.env.BK_REPO || 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2').replace(/\//g, '\\')
const BD = `${(process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec').replace(/\//g, '\\')}\\de-thi\\toanmath\\_ban-do-k9`
const co = (e) => (e.loai === 'de_cuong' ? 'đề cương' : 'đề thi')
const rows = ds.map((e) => `| ${e.ma} | ${co(e)} | ${e.don_vi} · ${e.nam}–${e.nam + 1} | ${e.de || '—'} | ${e.hd || '—'} | ${e.co_chu ? 'chữ' : '**SCAN**'} | ${e.ghi_chu || ''} |`).join('\n')
const out = `# ĐẦU RIÊNG BATCH ${MA} — K9 ĐỀ KHẢO SÁT / THI THỬ VÀO LỚP 10 (thư mục \`Thi thử vào 10\`; chỉ đường dẫn + bảng đề; LUẬT ở spec-giai-bai.md, brief này không viết luật)

- \`<MA>\` = \`${MA}-NN\`. Danh sách: \`${REPO}\\kho-rules\\dai\\lo\\toanmath\\batch\\${MA}\\ds-de.json\` — mỗi mục có \`don_vi\`, \`nam\` (năm đầu năm học), \`de\` / \`hd\` (trang đề / trang đáp án trong file PDF gốc, DÒ TỰ ĐỘNG ⇒ bạn kiểm lại bằng ảnh trang), \`co_chu\` (false = SCAN: gõ lại từ ảnh).
- \`<LV>\` = \`${LV}\\<MA>\` (\`goc.pdf\` nguyên file · \`trang\\p-N.png\` 150 dpi theo trang file gốc · \`img\\\` · \`tam\\\` · \`de.boc.json\`). Phóng to chỗ không chắc: spec §A11.
- Tệp soạn: \`${REPO}\\kho-rules\\dai\\lo\\toanmath\\batch\\${MA}\\<MA>.soan.md\` (đề cương dài > ~120 câu: chia khúc, spec §A10). Đề cương: đầu tệp có \`kieu: de_cuong\`. Tên đề: \`Đề khảo sát thi vào lớp 10 Toán năm học <năm học> — <trường / phòng GD&ĐT / phường> (<lần / đợt / mã đề>)\` (đề thi thử, minh hoạ, tuyển sinh: thay "khảo sát" bằng "thi thử" / "minh hoạ" / "tuyển sinh" cho đúng đề; đề CHUYÊN ghi thêm "chuyên"). **Tên đề KHÔNG được chứa "giữa kì" / "cuối kì"** (DB suy kỳ của đề từ tên; có chữ "khảo sát" / "thi thử" / "vào 10" / "tuyển sinh" ⇒ kỳ \`khao_sat\`). \`nam:\` = năm đầu năm học (kỳ thi tháng 6/2026 ⇒ \`2025\`); \`nam\` trong \`ds-de.json\` = 0 hoặc lạ (vd 2027) là DÒ KHÔNG RA ⇒ đọc năm in trên đề, chỗ nghi ghi vào "## GHI CHÚ CHO NGƯỜI DUYỆT". \`bo_sach: KNTT\` (đề ghi bộ khác ⇒ ghi đúng).
- Cổng (chạy ở Repo, sửa tới khi "✔ đạt cổng"): \`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/${MA}/<MA>.soan.md --lam-viec "${LV.replace(/\\/g, '/')}/<MA>" --khoi 9 --chi-kiem\`
- Hình vẽ / cắt xong ⇒ **người điều phối** chạy \`node kho-rules/dai/lo/toanmath/anh-batch.mjs day ${MA}\`. Trạm không tự chạy.

## ⭐ Bản đồ K9 — PHÂN DẠNG TRƯỚC KHI GIẢI (spec §A3; truy vấn từ DB lúc ${new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 16).replace('T', ' ')} giờ VN)

- Danh mục dạng (mã · chủ đề · chuyên đề · tên): \`${BD}\\ban-do-k9-muc-luc.md\`. Lý thuyết + mô tả + ví dụ đầy đủ của TỪNG dạng: \`${BD}\\ban-do-k9-chi-tiet.txt\` (tìm theo mã \`[NDB…]\`; đọc ĐỦ mô tả + lý thuyết + ví dụ của dạng ứng viên rồi mới gán — chỉ đọc tên dạng mà gán = sai luật).
- Mã dạng: Đại / hgt = \`NDB…\` (mục lục). Hình = mã bài \`HH…\` theo mục "Phân dạng riêng" của Khối 9 (HH00105–HH00110, HH00095…). Câu **không khớp rõ dạng nào** ⇒ \`dang=—\` + \`chac=—\` + MỘT dòng lí do mở bằng đúng một nhãn \`THIẾU DẠNG: <tên nên có>\` | \`KHÔNG THUỘC CHỦ ĐỀ: …\` | \`THIẾU HÌNH: …\` | \`ĐỀ LỖI: …\` (ghi ở dòng \`**Ghi chú:**\` hoặc ngay sau \`chac=—\`; chép lí do vào mục \`## GHI CHÚ CHO NGƯỜI DUYỆT\` dạng bảng "nhãn câu → nhãn lí do"). **Không tự thêm dạng vào bản đồ.**
- ⚠️ **Bản đồ Đại K9 ĐÃ CÓ dạng cho học kì II (Thùy chốt + dựng 27/11)**: hàm số $y=ax^2$ · đồ thị · parabol – đường thẳng · phương trình bậc hai (3 nhóm) · Viète (3 nhóm) · tần số / ghép nhóm · xác suất · hình trụ – nón – cầu — tất cả có trong mục lục; **phân dạng bình thường**, đọc mô tả dạng trước khi gán. Hình hộp chữ nhật (NNB01078) vẫn chưa có dạng ⇒ \`dang=—\` + \`THIẾU DẠNG: <tên>\`. Hình K9: câu hợp bài \`HH00105–HH00110\` / \`HH00095\` thì gán; **mọi câu Hình khác của học kì II (góc nội tiếp, tứ giác nội tiếp, đường tròn ngoại – nội tiếp, hình tổng hợp, chứng minh hình, quạt tròn…) gán bài chờ \`HH00190\`** ("Hình học học kì II — chờ vào kho hình"; điều phối đặt \`DANG_HINH_K9=HH00190\` khi ghi) — không treo THIẾU DẠNG cho Hình.
- ⚠️ **Mốc kiến thức: ĐỀ KHẢO SÁT / THI THỬ VÀO 10 — spec "Thi vào lớp 10" CHƯA có luật riêng; đây là LÔ MẪU (Thùy 27/11 giao cả thư mục khảo sát).** Phạm vi = toàn bộ chương trình lớp 9 (KNTT, cả hai học kì) + lớp 6–8; vẫn CẤM các mục "Đã bỏ khỏi chương trình 2018". Áp luật chung Phần A + mục Khối 9 (kể cả quy ước "Giữa kì II" cho hàm số $y=ax^2$, phương trình bậc hai, Viète, thống kê, xác suất, hình trụ – nón – cầu, đường tròn). Đề CHUYÊN / khó: bài khó dùng được mọi kiến thức trong phạm vi, vẫn không giải được trong phạm vi ⇒ giải cách đúng nhất + \`**Chưa chắc:**\`. Chỗ luật chưa phủ mà phải chọn quy ước ⇒ ghi ở mục "## GHI CHÚ CHO NGƯỜI DUYỆT" (điều phối rút luật cho mục "Thi vào lớp 10").
- **Đề ghi "hệ chuẩn / hệ nâng cao" hoặc nhiều mã đề cùng trường:** soạn nguyên từng phần; Bài "chọn một trong hai ý" ⇒ nhập cả hai. Hướng dẫn chấm in kèm là nhân chứng, KHÔNG phải nguồn chép (§A4): tự giải trước.
- Phân kho: mọi câu hình học (đường tròn, góc nội tiếp, chứng minh hình, tính trên hình) \`kho=hinh_hoc\`; tỉ số lượng giác / giải tam giác vuông và hình trụ – nón – cầu \`kho=hgt\` (Thùy 30/11; bài cực trị bối cảnh hình khối vẫn \`kho=dai\`); còn lại (kể cả thống kê, xác suất, hàm số) \`kho=dai\`. Bảng đầy đủ: spec mục Khối 9 › Phân kho.
- Loại câu K9: Đúng/Sai nhập \`tu_luan\` (Khối 9 mục "Loại câu"); tách ý chỉ theo danh sách K9 (§Khối 9 Đại (b) "Tách ý").
- Ảnh hình đề: nguồn hình theo §A8 (gốc ổn ⇒ cắt từ \`goc.pdf\`, vào \`img\\\`, ghi \`**Hình:** <tệp> | nguon=goc\`; tệ ⇒ vẽ lại bằng code, \`nguon=ve_lai:<a–f>\`). Mở ảnh kiểm từng hình.

## Bảng đề

| MA | Loại | Trường · năm học | Trang đề | Trang đáp án | Lớp chữ | Ghi chú |
|---|---|---|---|---|---|---|
${rows}
`
fs.writeFileSync(path.join(D, '_dau-brief.md'), out)
console.log('✔', path.join(D, '_dau-brief.md'), ds.length, 'đề')
