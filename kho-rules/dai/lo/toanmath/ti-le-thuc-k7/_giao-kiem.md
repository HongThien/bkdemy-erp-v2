# TRẠM KIỂM (Opus, KIỂM MÙ) — K7 tỉ lệ thức. Biến: <F> = gt-1 | gt-2 | bttl | sgk.
Bối cảnh + luật cứng: `C:\Users\Admin\bk-kho-lam-viec\tlt\_giao.md` (đọc trước). KHÔNG ghi DB, KHÔNG git, KHÔNG sửa `out\<F>.json`.
## Pha 1 — giải mù
Mở CHỈ `tam\mu-<F>.json` (id + đề). TỰ GIẢI từng bài (bài tìm/tính: ra đáp số; bài chứng minh: lập luận ngắn + kiểm số bằng script ≥3 bộ giá trị thoả giả thiết). Script Node `.mjs` vào `tam\` (phân số BigInt; Write, không heredoc có `\`). Ghi tạm `tam\kiem-<F>-mu.json` = [{id, dap_an, ghi_chu}] TRƯỚC khi sang pha 2. Bài đề thiếu điều kiện / vô nghiệm / nhiều nghiệm: nói rõ.
## Pha 2 — đối chiếu
Mở `out\<F>.json`. Với mỗi bài: (a) đáp số khớp đáp số Pha 1? (b) lời giải đúng từng bước, đủ căn cứ, kiến thức nằm trong lớp 7 (spec-giai-bai.md "Khối 7"), có điều kiện mẫu ≠ 0 khi cần, trình bày đúng khuôn (dấu nhân `.`, `Vậy …`)? (c) `dang_bai` hợp lí so với `<T>\ban-do.md` (chỉ nhận xét, mức chắc cao/vừa/thấp)? (d) đề nghi sai?
Ghi `out\kiem-<F>.json` = { "ket": [ {"id","dap_an_khop":true|false,"loi_giai_dat":true|false,"van_de":"" (rỗng nếu ổn),"dang_hop":true|false|null,"sua_goi_y":"đáp số / bước đúng nếu lệch"} ], "bao_cao": "≤12 dòng: số bài đạt hoàn toàn, danh sách id lệch + 1 dòng lí do, bài đề nghi sai" }.
Không tự sửa out\<F>.json. Lệch đáp số ⇒ chạy lại kiểm lần 2 bằng cách khác trước khi báo.
