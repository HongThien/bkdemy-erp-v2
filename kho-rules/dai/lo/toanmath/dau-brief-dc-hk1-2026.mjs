// dau-brief-dc-hk1-2026.mjs — dựng batch/<DCk>/_dau-brief.md cho 7 đề cương HỌC KÌ I năm học 2026–2027 (Thùy giao 05/12, tải từ toanmath vào Downloads).
// 4 batch theo khối: DC6 · DC7 · DC8 · DC9 (khối 6–9, cuối kì I đã duyệt mẫu — spec §C9). Chỉ đường dẫn + bảng; LUẬT ở spec-giai-bai.md (cat-luat.mjs ghép).
//   node kho-rules/dai/lo/toanmath/dau-brief-dc-hk1-2026.mjs && for k in 6 7 8 9; do node kho-rules/dai/lo/toanmath/ghep-brief.mjs DC$k $k; done
import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const REPO = 'C:\\Users\\WBPC\\Desktop\\BKERP\\bkdemy-erp-v2'
const LVG = 'C:\\Users\\WBPC\\bk-kho-lam-viec\\de-thi\\toanmath'

const DE = {
  DC6: [
    { ma: 'DC6-01', truong: 'Trường Tiểu học, THCS & THPT Archimedes Đông Anh, Hà Nội', lop: 'chữ (pdftotext hỏng công thức — ảnh trang là nguồn)', tr: 12,
      khuc: ['1-2', '3-4', '5-6', '7-8', '9-10', '11-12'],
      pham_vi: 'Đề in mục "KIẾN THỨC TRỌNG TÂM": Số học = số tự nhiên (phép toán, luỹ thừa, chia hết cho 2;3;5;9, tính chất chia hết của tổng, ước–bội, nguyên tố–hợp số, ƯCLN, BCNN) + số nguyên (cộng trừ nhân chia, tính chất, quy tắc dấu ngoặc, bội và ước của số nguyên). Hình = hình phẳng trong thực tiễn (tam giác đều, hình vuông, lục giác đều, HCN, thoi, HBH, thang cân; chu vi, diện tích) + tính đối xứng (trục, tâm). CẤM phân số / số thập phân của kì II (phân số chỉ dùng như phép chia đã học ở tiểu học), điểm–đường thẳng, góc.' },
    { ma: 'DC6-02', truong: 'Trường Ngôi Sao Hoàng Mai, Hà Nội', lop: 'SCAN (không có lớp chữ — ảnh trang là nguồn duy nhất; trang 1 là bìa, bỏ)', tr: 13,
      khuc: ['2-3', '4-5', '6-7', '8-9', '10-11', '12-13'],
      pham_vi: 'Đề không in giới hạn; nội dung = Toán 6 học kì I KNTT (A. Số học: tập hợp, số tự nhiên, chia hết, ước–bội, ƯCLN–BCNN, số nguyên; B. Hình học: hình phẳng trong thực tiễn, tính đối xứng — trạm xác nhận lại theo các phần in trong đề). CẤM phân số / số thập phân của kì II, điểm–đường thẳng, góc. Câu nào thuộc kiến thức kì II ⇒ giữ câu + `**Chưa chắc:**` (spec mục Khối 6 › Phạm vi).' },
  ],
  DC7: [
    { ma: 'DC7-01', truong: 'Hệ thống Giáo dục Archimedes School, Hà Nội', lop: 'chữ (pdftotext hỏng phân số/số mũ — ảnh trang là nguồn)', tr: 12,
      khuc: ['1-2', '3-4', '5-6', '7-8', '9-10', '11-12'],
      pham_vi: 'Đề in mục "KIẾN THỨC TRỌNG TÂM": Đại = số hữu tỉ, số vô tỉ, số thực, luỹ thừa số hữu tỉ, căn bậc hai số học; Thống kê = biểu đồ hình quạt tròn, biểu đồ đoạn thẳng; Hình = góc ở vị trí đặc biệt, hai đường thẳng song song + tiên đề Euclid, tam giác, ba trường hợp bằng nhau của tam giác, trường hợp bằng nhau của tam giác vuông, tam giác cân, đường trung trực của đoạn thẳng. CẤM tỉ lệ thức / dãy tỉ số bằng nhau / đại lượng tỉ lệ (kì II), quan hệ cạnh–góc, bất đẳng thức tam giác, các đường đồng quy, mọi kiến thức lớp 8 (spec §A2).' },
    { ma: 'DC7-02', truong: 'THCS Nguyễn Trường Tộ, Hà Nội', lop: 'SCAN (không có lớp chữ — ảnh trang là nguồn duy nhất)', tr: 9,
      khuc: ['1-2', '3-4', '5-6', '7-9'],
      pham_vi: 'Đề in "GIỚI HẠN LÝ THUYẾT": Số và Đại số, Thống kê — hết bài "Biểu đồ đoạn thẳng"; Hình học — hết bài "Tam giác cân" (KNTT: góc, song song, tam giác bằng nhau các trường hợp, tam giác cân — CHƯA có đường trung trực). CẤM tỉ lệ thức, đại lượng tỉ lệ, quan hệ cạnh–góc, các đường đồng quy, mọi kiến thức lớp 8.' },
  ],
  DC8: [
    { ma: 'DC8-01', truong: 'THCS Trưng Vương, Hà Nội', lop: 'chữ (pdftotext hỏng công thức — ảnh trang là nguồn)', tr: 4,
      khuc: ['1-2', '3-4'],
      pham_vi: 'Đề không in giới hạn; xác định bằng TOÀN BỘ đề (§A15): thấy đa thức, hằng đẳng thức, phân tích nhân tử, dữ liệu–biểu đồ, tứ giác (HBH, thoi, …). KNTT học kì I lớp 8 = Ch I–V (đa thức · HĐT + phân tích nhân tử · tứ giác · định lí Thalès + đường trung bình + phân giác · dữ liệu và biểu đồ). Trạm ghi ở GHI CHÚ CHO NGƯỜI DUYỆT phạm vi thật đã áp. CẤM phân thức đại số, phương trình bậc nhất (giải "tìm x" bằng "tích bằng 0" được), tam giác đồng dạng, Pythagore (KNTT học kì II).' },
    { ma: 'DC8-02', truong: 'THCS Nguyễn Trường Tộ, Hà Nội', lop: 'chữ (pdftotext hỏng công thức — ảnh trang là nguồn)', tr: 6,
      khuc: ['1-3', '4-6'],
      pham_vi: 'Đề in "GIỚI HẠN KIẾN THỨC: Toàn bộ kiến thức từ chương I đến hết chương V" (KNTT: đa thức · HĐT + phân tích nhân tử · tứ giác · định lí Thalès trong tam giác, đường trung bình, tính chất đường phân giác · dữ liệu và biểu đồ). CẤM phân thức đại số, phương trình bậc nhất (giải "tìm x" bằng "tích bằng 0" được), tam giác đồng dạng, Pythagore.' },
  ],
  DC9: [
    { ma: 'DC9-01', truong: 'Hệ thống Giáo dục Archimedes School, Hà Nội', lop: 'chữ (pdftotext hỏng căn/phân số — ảnh trang là nguồn)', tr: 8,
      khuc: ['1-2', '3', '4', '5', '6', '7-8'],
      pham_vi: 'Đề in "Giới hạn: Đại: Hết Vi ét; Hình: Hết tứ giác nội tiếp" (KNTT: Đại = PT/HPT bậc nhất hai ẩn, BĐT–BPT bậc nhất, căn bậc hai–căn bậc ba, hàm số y=ax², PT bậc hai một ẩn, định lí Viète (kể cả nhẩm nghiệm a+b+c=0, a−b+c=0), giải toán bằng cách lập PT/HPT; Hình = hệ thức lượng trong tam giác vuông, đường tròn, vị trí tương đối, tiếp tuyến, góc ở tâm, góc nội tiếp, đường tròn ngoại tiếp–nội tiếp tam giác, tứ giác nội tiếp). CẤM đa giác đều, hình trụ–nón–cầu, thống kê–xác suất lớp 9. Cấu trúc: Bài 1–33 theo chủ đề, sau đó các ĐỀ tham khảo (mỗi đề Bài 1–5) ⇒ nhãn "Đề 1 Bài 2", "Đề 1 Bài 2a"… (đánh Đề 1, 2, … theo thứ tự in; đề có tiêu đề riêng thì vẫn đánh số theo thứ tự).' },
  ],
}

const TEN = (k, d) => `Đề cương ôn tập cuối học kì 1 Toán ${k} năm 2026-2027 — ${d.truong}`
for (const [B, ds] of Object.entries(DE)) {
  const k = B.slice(2)
  const D = path.join(HERE, 'batch', B); mkdirSync(D, { recursive: true })
  const bang = ds.map((d) => `| ${d.ma} | ${d.truong} | ${d.tr} trang · ${d.lop} | ${d.khuc.map((t, i) => `k${i + 1}=tr.${t}`).join(' · ')} | \`${TEN(k, d)}\` |`).join('\n')
  const pv = ds.map((d) => `- **${d.ma}**: ${d.pham_vi}`).join('\n')
  const hinhK = { 6: `K6: **mọi câu hình (hình phẳng thực tiễn, đối xứng) là \`kho=dai\`** (cổng --khoi 6 chặn \`hinh_hoc\` — §C10 #9; bản đồ K6 có các chủ đề hình trong nhánh Đại), phân dạng theo bản đồ K6 như câu Đại.`,
    7: `K7: câu Hình (góc, song song, tam giác…) ⇒ \`kho=hinh_hoc\`; \`dang=\` = mã bài HH trong \`hinh-k7.md\` (bài chứa kiến thức đứng SAU CÙNG mà lời giải thật sự cần, §Hình "Xếp bài vào bài đích"); không khớp ⇒ \`dang=HH07000000\`. Câu thống kê (biểu đồ) ⇒ \`kho=dai\`.`,
    8: `K8: câu Hình (tứ giác, Thalès, đường trung bình, phân giác) ⇒ \`kho=hinh_hoc\`, \`dang=\` = mã bài HH trong \`hinh-k8.md\`, không khớp ⇒ \`HH08000000\`. Câu dữ liệu–biểu đồ ⇒ \`kho=dai\`.`,
    9: `K9: câu Hình (hệ thức lượng, đường tròn, tiếp tuyến, góc nội tiếp, tứ giác nội tiếp) ⇒ \`kho=hinh_hoc\`, \`dang=\` = mã bài HH trong \`hinh-k9.md\` (không khớp ⇒ để mã bài gần nhất mức \`vua\` hoặc \`—\`). Toán thực tế có hình mà bản chất là lập PT / tính toán ⇒ \`kho=dai\`. Lượng giác thuần số ⇒ theo bảng Phân kho mục Khối 9.` }[k]
  const md = `# ĐẦU RIÊNG BATCH ${B} — K${k} ĐỀ CƯƠNG CUỐI KÌ I năm học 2026–2027 (Thùy giao 05/12) — chỉ đường dẫn + bảng; LUẬT ở spec-giai-bai.md, brief này không viết luật

- Repo = \`${REPO}\`. \`<MA>\` theo bảng dưới. \`<LV>\` = \`${LVG}\\${B}\\<MA>\` gồm \`goc.pdf\` (NGUYÊN file tải về) · \`trang\\p-NN.png\` hoặc \`trang\\p-N.png\` (150 dpi, số trang trong goc.pdf — xem đúng tên tệp trong thư mục) · \`goc.txt\` (pdftotext -layout: CHỈ để tìm chữ, công thức trong đó hỏng — **ảnh trang là nguồn**, §A11) · \`img\\\` · \`tam\\\`.
- **Đề cương dài ⇒ chia KHÚC THEO TRANG (spec §A10 "Đề cương dài")**: khúc N = trang a–b ⇒ làm mọi câu / bài **BẮT ĐẦU** trong trang a–b (bài tràn sang trang sau làm trọn; bài bắt đầu ở trang trước a thuộc khúc trước — KHÔNG làm). Tệp soạn khúc: \`Repo\\kho-rules\\dai\\lo\\toanmath\\batch\\${B}\\<MA>.k<N>.soan.md\`, đủ dòng đầu tệp như thường; khúc bắt đầu giữa một mục ⇒ PHẦN đầu ghi \`<tên mục> (tiếp)\`; ghi ở \`## GHI CHÚ CHO NGƯỜI DUYỆT\` "Khúc N từ <nhãn đầu> đến <nhãn cuối>". Hình tiền tố \`k<N>_\` trong \`<LV>\\img\\\`; script nháp trong \`<LV>\\tam\\k<N>\\\`. Nhãn phải duy nhất trên TOÀN đề (đề cương đánh số lại từ 1 ở mỗi phần ⇒ thêm tiền tố phần như in, vd "Hình Bài 2a", "Đề 1 Bài 3").
- Đầu tệp: \`# ĐỀ | <tên đề đúng từng chữ ở cột cuối bảng>\` · \`kieu: de_cuong\` · \`nam: 2026\` · \`bo_sach: KNTT\` (đề / nội dung cho thấy bộ khác thì ghi đúng + nêu ở GHI CHÚ). KHÔNG dòng \`thoi_gian_phut\`. Tên đề thành \`ten_de_goc\` của mọi câu — đừng đổi.
- Cổng (chạy ở Repo, sửa tới khi "✔ đạt cổng"): \`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/${B}/<MA>.k<N>.soan.md --lam-viec "${LVG.replace(/\\/g, '/')}/${B}/<MA>" --khoi ${k} --chi-kiem\`
- Hình đề: theo §A8 — gốc ổn ⇒ cắt từ \`goc.pdf\` bằng \`pdftoppm -r 150 -f <tr> -l <tr> -x <X> -y <Y> -W <W> -H <H> -png -singlefile goc.pdf img/k<N>_<tên>\` (toạ độ theo ảnh 150 dpi; chừa biên trắng nhỏ; MỞ ẢNH kiểm đúng câu, không cụt, không dính chữ câu khác, không vết khoanh đáp án), ghi \`**Hình:** k<N>_<tên>.png | nguon=goc\`; gốc tệ (mã a–f) ⇒ vẽ lại bằng code (\`scripts/anh/ve_hinh_lib.mjs\`, \`scripts/anh/nhan_khong_de.mjs\`) + \`nguon=ve_lai:<mã>\`. Bài Hình tự luận đề không cho hình ⇒ \`**Hình giải:**\` vẽ bằng code (khuôn vẽ ở mục Hình chung). Trạm KHÔNG đẩy kho, không ghi DB, không commit.
- ⭐ **Bản đồ K${k} — PHÂN DẠNG TRƯỚC KHI GIẢI** (xuất từ DB lúc dựng batch 05/12): mục lục \`${LVG}\\_ban-do-k${k}\\ban-do-k${k}-muc-luc.md\` · đủ mô tả + lý thuyết + ví dụ từng dạng \`${LVG}\\_ban-do-k${k}\\ban-do-k${k}-chi-tiet.txt\` (tìm theo \`[NDB…]\`) · bài Hình \`${LVG}\\_ban-do-k${k}\\hinh-k${k}.md\`. Đọc ĐỦ mô tả + lý thuyết + ví dụ của dạng ứng viên rồi mới gán (§A3). Dòng câu đủ \`| dang=<mã> | chac=<cao|vua|—>\`; không khớp ⇒ \`dang=—\` \`chac=—\` + nhãn lý do (\`THIẾU DẠNG: …\` / \`KHÔNG THUỘC CHỦ ĐỀ: …\` / \`THIẾU HÌNH: …\` / \`ĐỀ LỖI: …\`) ghi ở GHI CHÚ CHO NGƯỜI DUYỆT (bảng nhãn → lý do). Câu Đúng/Sai ⇒ \`dang=NCD…\` (chủ đề).
- ${hinhK}
- Câu Hình nhiều ý (đề thi / đề cương): giữ MỘT câu \`tu_luan\` cho cả bài như các lô trước (vd \`batch/B013/B013-01.soan.md\` "Bài 11"), Sơ đồ tư duy §A6 khi có ý chứng minh. (Tách bài–ý vào kho Hình làm ở bước sau ghi, không phải việc của trạm.)
- Đề cương KHÔNG có đáp án in ⇒ tự giải toàn bộ; mọi đáp số thử bằng script (§A12) viết vào \`<LV>\\tam\\k<N>\\\`.
- Mẫu tệp soạn ĐẠT (đề cương cuối kì I cùng khối): ${{ 6: '`batch/B027/B027-02.k1.soan.md`', 7: '`batch/B021/B021-01.soan.md`', 8: '`batch/B013/B013-01.soan.md`, `batch/B013/B013-08.k1.soan.md`', 9: '`batch/B121/B121-09.soan.md` (Đại, có `dang=`/`chac=`) và một đề cương K9 Hình bất kỳ có Sơ đồ tư duy trong `batch/B05*/`' }[k]}. Mẫu có dòng \`dang=\`/\`chac=\`: \`batch/B108/B108-01.soan.md\`.

## Bảng đề

| MA | Trường | Trang · lớp chữ | Khúc | Tên đề (đúng từng chữ) |
|---|---|---|---|---|
${bang}

## ⚠️ Phạm vi kiến thức TỪNG đề (spec §A2 hai luật cứng + §A15 — nhìn toàn bộ đề; không chứng minh được trong phạm vi ⇒ \`DE_SAU\` / \`**Chưa chắc:**\` theo §A2, cấm dùng công cụ ngoài)

${pv}
`
  writeFileSync(path.join(D, '_dau-brief.md'), md)
  console.log(B, ds.length, 'đề')
}
