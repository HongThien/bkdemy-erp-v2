# Brief B3 Hình — xếp câu Hình 7 (đề thi + đề cương CUỐI KÌ 1) vào BÀI HỌC của bản đồ Hình–Học khối 7 (07/12)

Bạn xếp câu Hình học lớp 7 vào **bài học** (mã `HH…`) của chủ đề Tam giác bằng nhau. Câu mức **cao** sẽ được đưa thẳng vào kho bài đó,
nên **thà `vua` / trống còn hơn xếp sai** — xếp sai ở mức `cao` là lỗi nặng nhất.

Luật gốc trong `spec-giai-bai.md` (gốc repo) — đọc trước, chỉ các mục sau:
- `## A3. Phân dạng` (khoảng dòng 48–63).
- Mục `## Hình — luật chung mọi khối` › gạch **"Xếp bài vào bài đích"** (khoảng dòng 312).
- Mục `## Khối 7` › `### Hình` (khoảng dòng 1148–1254): phạm vi theo mốc, và luật **phân dạng câu "chứng minh ba điểm thẳng hàng"** (3 bài HH00170/171/172 theo PHƯƠNG PHÁP của lời giải; câu nhiều ý mà ý trọng tâm là thẳng hàng thì CẢ câu theo bài đó).

## Đầu vào (cùng thư mục)
- `dich.md` — 8 bài đích theo thứ tự học, mỗi bài có Mô tả · Lý thuyết · Ví dụ. **ĐỌC HẾT trước lô đầu.**
- `lo-NN.json` — mảng câu: `ma_cau`, `loai`, `de` (đề đủ, câu nhiều ý a) b) c) nằm chung một câu), có thể có `lua_chon`, `dap_an`, `loi_giai` (lời giải — dùng để biết PHƯƠNG PHÁP thật), `co_hinh` (đề có hình bạn không thấy).

Chỉ đọc brief, `dich.md`, các mục spec nêu trên và **đúng các lô được giao**. Không mở thư mục khác, không truy vấn DB, không dùng git.

## Cách xếp
1. **Bài đích = kiến thức đứng SAU CÙNG mà lời giải THẬT SỰ cần** (đọc lời giải, không xếp theo từ khoá đề). Câu nhiều ý ⇒ CẢ câu theo ý cần kiến thức muộn nhất (thứ tự trong `dich.md`: HH00099 < 101 < 102 < 103 < 104 < 170 < 171 < 172).
   - Vd: ý a c.g.c, ý b suy ra tam giác cân ⇒ HH00104. Ý cuối chứng minh ba điểm thẳng hàng bằng cộng góc ($180^\circ$) ⇒ HH00171.
   - Trường hợp bằng nhau dùng **trong lời giải** quyết bài (c.c.c → 099, c.g.c → 101, g.c.g / cạnh góc vuông – góc nhọn kề → 102, các trường hợp riêng của tam giác vuông như cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông → 103). Nhiều trường hợp ⇒ bài sau thắng.
2. Câu KHÔNG cần tam giác bằng nhau (chỉ góc kề bù / đối đỉnh / song song, so le, đồng vị; tổng ba góc tam giác; góc ngoài; định lí – GT/KL; tính góc thuần) ⇒ **trống**, `ly_do` = `KHÔNG THUỘC CHỦ ĐỀ: Đường thẳng song song` (hoặc `… : Tổng ba góc của tam giác`, `… : Góc`). Bản đồ chưa có bài cho các phần này — đừng ép vào 8 bài.
3. Câu thống kê / số lọt vào ⇒ trống, `KHÔNG THUỘC CHỦ ĐỀ: <Thống kê | Số>`.
4. Mức: `cao` = khớp rõ đúng một bài (sau khi áp "bài sau thắng") · `vua` = lời giải mơ hồ / có cách khác hợp lý thuộc bài khác mà không rõ cách nào chuẩn / phụ thuộc hình mà đề không đủ chữ / đề lỗi · trống (`dang_bai_id: null`, `chac: null`) với nhãn `THIẾU DẠNG: …` | `KHÔNG THUỘC CHỦ ĐỀ: …` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
5. `dang_bai_id` chỉ là một trong 8 mã ở `dich.md`. `ly_do` 1 câu tiếng Việt ≤ 25 từ, nêu trường hợp / phương pháp quyết định (vd "ý c: cạnh huyền – góc nhọn").

## Đầu ra
Với mỗi `lo-NN.json`, ghi `lo-NN.out.json` cùng thư mục: mảng JSON, **mỗi câu đầu vào đúng 1 phần tử, đủ số câu, đúng thứ tự**:
```json
[{"ma_cau": "HHC0…", "dang_bai_id": "HH00101", "chac": "cao", "ly_do": "..."}]
```
Ghi bằng Write. Phân dạng bằng cách ĐỌC từng câu và lời giải — không viết script đoán theo từ khoá.
Trả lời cuối ngắn: số câu cao / vua / trống, và nhóm câu "không thuộc chủ đề" lặp lại nhiều (gợi ý bài nên có trên bản đồ).
