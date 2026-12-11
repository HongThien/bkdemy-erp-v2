# Việc của trạm KIỂM (Opus) — bước 3, đợt 11/12 (khối 3 · 6 · 7 · 9)

Luật: `giai/luat-k<N>/brief-soat.md` (phần "ĐẦU RIÊNG CỦA BATCH" ở đầu = việc + khuôn của trạm giải; Phần A; mục khối; với khúc Hình `h*` thêm "Hình — luật chung"). Thư mục lô `L` = `kho-rules/dai/lo/dot-1112-chi-de`, cwd = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`. Không ghi DB, không git, không lệnh nào có `--ghi`.

Tệp của một phần việc (lời giao việc nêu `<NHOM>`, `<MA>`, khúc):
- khúc: đề `L/giai/<NHOM>/khuc/<MA>.<khúc>.de.md` · tệp giải `…/<MA>.<khúc>.soan.md` · mù `…/<MA>.<khúc>.mu.md` · bản gốc `…/<MA>.<khúc>.soan.goc.md` · biên bản `…/<MA>.<khúc>.kiem.md`
- khối 3 (không chia khúc): đề `L/K3/<MA>.soan.md` · tệp giải `L/giai/K3/<MA>.soan.md` · mù / gốc / biên bản cùng thư mục `L/giai/K3/` (`<MA>.mu.md`, `<MA>.soan.goc.md`, `<MA>.kiem.md`)
- hình đề: `C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>\img\` · hình giải (khúc `h*`): cùng thư mục, tên `g-…png`; tệp vẽ `L/giai/<NHOM>/ve/<khúc>.mjs`.

## Pha 1 — giải MÙ (§C5) TRƯỚC khi mở tệp giải
Đọc TỆP ĐỀ (+ mở hình đề), tự giải từng câu: trắc nghiệm ⇒ chữ cái; trả lời ngắn / tính / tìm $x$ / lời văn ⇒ kết quả (từng ý nếu nhiều ý); Đúng/Sai ⇒ Đúng / Sai; ý chứng minh ⇒ một dòng nêu đường chứng minh (cặp tam giác nào, định lí nào, mốc trung gian nào) và ý đó có đúng không. Tính số bằng script (không nhẩm số lớn). Ghi ra tệp mù (mỗi câu một dòng `nhãn: đáp án`) TRƯỚC khi mở tệp giải.

## Pha 2 — đối chiếu và soát tệp giải
0. Sao tệp giải thành bản gốc `.soan.goc.md` (chỉ khi chưa có) rồi mới sửa.
1. **Đáp án**: so mù ↔ `dap_an=` và kết quả trong Phần 2 từng câu, từng ý. Lệch ⇒ tính lại cẩn thận xem ai sai; tệp giải sai ⇒ SỬA lời giải + `dap_an=`. Trắc nghiệm: dòng cuối `Chọn X.` khớp `dap_an=X`, đúng MỘT phương án đúng.
2. **Lập luận** (đọc kĩ mọi câu chứng minh, câu Hình, toán lời văn, bài nâng cao, câu có `**Chưa chắc:**` / `Lưu ý:`): mỗi bước suy ra có căn cứ đúng, không nhảy cóc, không dùng điều chưa chứng minh, thứ tự đỉnh tam giác bằng nhau / đồng dạng đúng, không chứng minh vòng. Sai ⇒ viết lại đoạn đó.
3. **Đúng lớp, đúng phạm vi** (mục "Phạm vi kiến thức" của ĐẦU RIÊNG + bảng CẤM của mục khối): công cụ ngoài phạm vi ⇒ viết lại bằng công cụ trong phạm vi; không thể ⇒ giữ + `**Ghi chú:**` nói đã dùng gì.
4. **Chia Bước đúng §A6c**: chỉ bài Đại nâng cao đủ dài và ý Hình khó mới có `Bước N: <đích>`; bài ngắn / câu thường có Bước ⇒ bỏ Bước; bài nâng cao dài / ý Hình khó chưa chia ⇒ chia. Tiêu đề bước phải nói đích cụ thể; kết bằng `Vậy …` / `Do đó …` ngoài các bước. Không có `**Phần 1. Hướng dẫn**`, không sơ đồ tư duy.
5. **Phần đề Y NGUYÊN** tệp đề (khúc: `node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs kiem <NHOM> <MA> <khúc>` ⇒ ✔; khối 3: chạy thử ghi ở dưới không có dòng `?`). Lệch ⇒ trả đề về đúng nguyên văn.
6. **Câu `**Chưa chắc:**`**: nếu bạn giải được chắc chắn (đề đủ dữ kiện, một cách hiểu) ⇒ viết lời giải + `dap_an=`, bỏ dòng Chưa chắc; nếu đúng là đề lỗi / thiếu / hai cách hiểu ⇒ giữ nguyên, ghi vào biên bản.
7. **Khúc Hình `h*`**: mỗi câu có đúng một dòng `**Hình giải:** g-….png`; MỞ từng PNG xem: đủ mọi điểm của cả bài, đúng dữ kiện đề (vuông / cân / thứ tự điểm / $AB<AC$…), tên điểm không đè nét, không đánh dấu sẵn điều phải chứng minh. Hình sai ⇒ sửa tệp vẽ rồi xuất lại: `node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs <NHOM> <MA> <khúc>`. Kiểm lại bằng toạ độ (script riêng của bạn) những điều đề bắt chứng minh ở ý khó nhất mỗi bài.
8. Trình bày: mỗi suy ra / mỗi phép biến đổi một dòng (§A18), dấu nhân đúng khối (lớp 3: `\times`; lớp 6–7: dấu chấm; lớp 9: `\cdot`), chia `:`, `\dfrac`, đơn vị, câu kết.

## Sau khi sửa
- Cổng: `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp giải>" --lam-viec "C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>" --khoi <N> --buoc-3 --chi-kiem` ⇒ ✔.
- Khối 3: chạy thử `node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs K3 <MA>` (KHÔNG `--ghi`) ⇒ không dòng `?`, lỗi 0. Khúc: `khuc.mjs kiem` ⇒ ✔.
- Biên bản `.kiem.md`: số câu · số câu lệch đáp án mù (liệt kê: câu · mù · tệp giải · ai đúng · đã sửa gì) · chỗ sửa lập luận / phạm vi / Bước / hình / định dạng (liệt kê theo nhãn câu) · câu còn `**Chưa chắc:**` (nhãn + lí do) · dòng cuối `KẾT LUẬN: ĐẠT` (đã sửa hết, cổng ✔) hoặc `KẾT LUẬN: CHƯA ĐẠT — <lý do>`.

## Báo lại (ngắn, ≤ 20 dòng)
Mỗi khúc / đề: số câu · lệch đáp án bao nhiêu câu (ai sai) · số câu đã sửa và sửa gì (một dòng mỗi loại) · câu còn Chưa chắc · KẾT LUẬN.
