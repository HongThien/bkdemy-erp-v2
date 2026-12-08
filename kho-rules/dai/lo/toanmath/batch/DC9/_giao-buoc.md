# Lời giao — chuyển câu Hình DC9-02 / DC9-03 sang KHUÔN BƯỚC (spec-giai-bai §A6b, Thùy 07/12)

Repo: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · thư mục lô: `kho-rules/dai/lo/toanmath/batch/DC9/`
Thư mục làm việc (LV): `C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/DC9/<MA>/` (ảnh trang `trang/p-NN.png`, ảnh đề + giải `img/`, nháp `tam/`).

Các câu Hình của hai đề cương này đã soạn + Opus soát ĐẠT theo khuôn CŨ (Sơ đồ tư duy / Phần 2 không chia bước). Từ 07/12, Hình K9 phải theo **KHUÔN BƯỚC** — cổng `dung-de-tu-soan.mjs --khoi 9` đang chặn. Việc của bạn: viết lại **ĐÚNG các câu được giao** sang khuôn mới. **Nội dung toán (đề, đáp số, lập luận, căn cứ, phạm vi kiến thức) giữ nguyên** — chỉ đổi cách trình bày; nếu thấy lỗi toán thật thì sửa và ghi rõ ở báo cáo.

## Đọc trước (bắt buộc)
1. `spec-giai-bai.md` §A6b (tìm dòng `## A6b. KHUÔN BƯỚC`, đọc tới `## A7`) — luật duy nhất. Luật "Trình bày (phần riêng của Hình)" + Phần B mục Khối 9 Hình nếu cần.
2. Mẫu đã ĐẠT cùng dây chuyền: `kho-rules/dai/lo/toanmath/batch/DC7/DC7-03.k6.soan.md`, câu `### Đề 1 Câu 16` (bài nhiều ý: `a)` / `b)` / `c)` đứng riêng, mỗi ý đánh lại từ `Bước 1:`, kết ý bằng `Vậy …`; dòng `**Hình giải:**` liệt kê mỗi ý một ảnh theo thứ tự). Mẫu thêm: `kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/HHB000796.md`.
3. Khối câu cũ trong tệp khúc được giao (đọc cả `**Sơ đồ tư duy**` — các ô `n1…` chính là gợi ý mốc cho các Bước).

## Phải làm với MỖI câu
- **Bỏ hẳn** khối `**Sơ đồ tư duy**` (cả dòng `**Mấu chốt:**` và các dòng ô `- n1 | …` của khối đó) và mọi móc `[[so-do:nK]]`.
- **Phần 1. Hướng dẫn** phải là card như §A5: `**Mấu chốt:**` → `**Bước 1.**` … → `**Chú ý:**`. Câu nào trước đây có sơ đồ thì Phần 1 chưa có (sơ đồ đứng thay) ⇒ viết Phần 1 mới, lấy ý từ `Mấu chốt` + các ô sơ đồ. Câu đã có Phần 1 thì giữ.
- **Phần 2. Trình bày** chia `Bước N: <đích>` (đích = mệnh đề / đại lượng có được sau bước), 3–7 bước mỗi ý thường gặp, không bước rỗng / chỉ chép gt; dòng chi tiết giữ nguyên lời cũ (dòng ngắn, có căn cứ). Kết mỗi ý bằng dòng riêng `Vậy …` (hoặc `Do đó …`). Không dòng nào đứng trước `Bước 1:` trong một ý, trừ dòng `Lưu ý:` (đề sai, §A14). Bài nhiều ý: dòng `a)` / `b)` … đứng một mình, mỗi ý đánh lại từ `Bước 1:`. Ý tính: bước = đại lượng trung gian ("Bước 1: tính $OH$").
- **Hình giải — MỖI Ý MỘT HÌNH RIÊNG** (§A6b.3): hình = giả thiết + đúng những gì lời giải ý đó dùng; điều vừa chứng minh / cần tính tô đỏ `#d1495b`, đường phụ đỏ nét đứt, phần còn lại xanh `#1f3a5f`; không vẽ thừa của ý sau. Vẽ bằng code, dùng `scripts/anh/nhan_khong_de.mjs` (`boHinh`, `kiemSvg` phải 0 lỗi; chỉ chỉnh `huong` / `nghieng`); dựng toạ độ ĐÚNG dữ kiện đề, không đặc biệt hoá. Có sẵn khung vẽ ở LV: `tam/k1/k1_ve.mjs` + `tam/k1/g.mjs` (DC9-02) và các tệp `tam/k*/*.mjs` (DC9-03) — chép sang thư mục nháp riêng của bạn rồi sửa, KHÔNG sửa tệp cũ. Xuất PNG (puppeteer-core như khung cũ) vào `LV/img/` với tên `<tiền tố cũ của câu>_giai_a.png`, `_giai_b.png`… (câu một ý: `_giai.png`). **MỞ từng ảnh (Read) kiểm** đúng dữ kiện, nhãn không đè đường. Dòng `**Hình giải:**` = danh sách tên tệp theo thứ tự ý, cách nhau `, `. Câu thuần tính không có gì để dựng (chỉ số) ⇒ `**Hình giải:** KHONG_CAN`. Ảnh hình giải cũ (`…_lg.png`) KHÔNG xoá, chỉ thôi không dùng.
- Hình đề (`**Hình:** … | nguon=…`), `**Đề:**`, dòng tiêu đề `### …` (kho, loai, dap_an, dang, chac): giữ nguyên. `**Ghi chú:**` sửa câu nào nói về sơ đồ / hình giải cho khớp mới. `**Chưa chắc:**` có sẵn thì giữ.

## KHÔNG được làm
- KHÔNG sửa tệp khúc gốc (`DC9-0x.k<N>.soan.md`) và tệp ghép (`DC9-0x.soan.md`) — chỉ ghi tệp kết quả của bạn (dưới). KHÔNG xoá tệp nào. KHÔNG ghi DB, KHÔNG git.
- Không dùng kiến thức ngoài phạm vi cuối kì I K9 (KNTT): không góc nội tiếp, góc chắn nửa đường tròn, tứ giác nội tiếp, đường tròn ngoại tiếp tam giác vuông… — lời giải cũ đã đúng phạm vi, giữ nguyên căn cứ cũ.

## Đầu ra
1. Tệp `kho-rules/dai/lo/toanmath/batch/DC9/<MA>.buoc-<nhóm>.md`: dòng đầu `luat: 5221e67a925a`, dòng trống, rồi **toàn bộ khối mới của từng câu được giao**, mỗi khối bắt đầu từ dòng `### <nhãn> | …` (giữ nguyên dòng tiêu đề) tới hết lời giải, đúng thứ tự giao.
2. Tự kiểm cổng: chép tệp kết quả thành tệp nháp tạm trong `LV/tam/buoc-<nhóm>/thu.soan.md` có thêm đầu tệp giống tệp khúc gốc (các dòng trước PHẦN đầu tiên + một dòng `## PHẦN …` phù hợp), chạy
   `node scripts/kho/de-thi/dung-de-tu-soan.mjs <tệp nháp> --lam-viec <LV> --khoi 9 --chi-kiem` ⇒ các câu của bạn phải 0 lỗi (lỗi về phần khác của tệp nháp tự dựng thì kệ).
3. Báo cáo ngắn (≤ 15 dòng): câu nào xong, số bước mỗi ý, tên ảnh mới, chỗ nào sửa nội dung toán (nếu có), kết quả cổng.
