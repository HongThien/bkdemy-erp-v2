# Brief trạm soạn — Sổ tay Hình học kì 2 Toán 9 (16/12)

Bạn soạn MỘT nhóm bài toán của sổ tay (nguồn `.md` + file hình `.mjs`). Thư mục làm việc:
`C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/hinh/lo/k9-hk2-so-tay/`. Chỉ ghi 2 file của nhóm mình. KHÔNG git, KHÔNG DB, không sửa file khác.

## Đọc trước (theo thứ tự)
1. `spec-so-tay-kien-thuc.md` (gốc repo) §3 Luật trình bày, §4 Hình — bắt buộc.
2. Mẫu lời giải: `kho-rules/hinh/lo/k9-so-tay-mo-hinh/m9.md` dòng 1–200 (khuôn Bước, ký hiệu, độ ngắn).
3. Mẫu file hình: `kho-rules/dai/lo/k7-so-tay-hk1/hinh.mjs` dòng 1–80 · bộ vẽ `scripts/so-tay/ve-hinh.mjs` (đọc hết, 100 dòng).
4. Đầu vào: `vao/<id>.md` của từng bài toán được giao (giả thiết gốc, phần thêm, các câu theo thứ tự, đề gốc tham khảo).

## Nguồn `.md`
- Nhóm mở đầu mô hình (a1, b1, c, d, ef) mở bằng dòng Phần: `# PHẦN <n>. MÔ HÌNH <X> — <TÊN MÔ HÌNH IN HOA>` (không có `$…$` trong dòng Phần).
  Phần 2 = A, 3 = B, 4 = C, 5 = D, 6 = E, 7 = F. Nhóm a2 / b2 KHÔNG viết dòng Phần (nối tiếp Phần của a1 / b1). Nhóm ef viết hai dòng Phần (6 trước Bài toán E1, 7 trước F1).
- Mỗi bài toán: `### <n>.<k>. Bài toán <X><k> — <tên ngắn>` (vd `### 4.2. Bài toán C2 — Trung điểm I của dây CD`; k = số sau chữ cái trong mã).
  Ngay sau là `##TC Đề bài` — đề đầy đủ của bài toán = giả thiết gốc của mô hình + phần bài toán thêm, viết như đề thật, công thức trong `$…$`.
- Mỗi câu: dòng `[HÌNH: <id>]`, DÒNG TRỐNG, rồi khối
  ```
  ##VD
  <đề câu — một câu hỏi>
  Bài giải:
  <dòng mở đầu nếu cần: Gọi …/Kẻ …>
  Bước 1: <đích của bước>
  - <điều đã có> $\Rightarrow$ <điều suy ra> (lý do ngắn)
  Bước 2: …
  Vậy …
  ```
  Các khối cách nhau một dòng trống. Dòng `[HÌNH: id]` phải là đoạn RIÊNG (dòng trống ngay sau), viết liền là mất câu.
- **Giữ thứ tự câu như đầu vào**, mỗi câu đầu vào ⇒ một hoặc vài `##VD`. **Một `##VD` chỉ một lệnh "Chứng minh"** (spec §4): câu đầu vào có ý sau phải dựng thêm điểm / đường mới ⇒ tách thành hai `##VD`. "Chứng minh X và Y" cùng giả thiết vẫn một câu.
  Câu dài quá (≥ 4 kết luận rời) thì tách. Câu đầu vào có "Cho BC cố định… tìm vị trí…" vẫn giải đủ.
- Câu `[NÂNG CAO]`: vẫn soạn, mở đầu đề câu bằng chữ `(Nâng cao)`.
- **Tên điểm thống nhất trong cả bài toán** (theo giả thiết gốc). Điểm thêm của câu trùng tên điểm đã có (vd giả thiết đã có D mà câu gọi giao điểm là D) ⇒ đổi tên mới, không trùng.
- Câu trước dùng ở câu sau: lý do ghi `(câu @A1.3)` = câu thứ 3 (theo thứ tự `##VD` TRONG bài toán A1, sau khi bạn đã tách). Trỏ sang bài toán khác cùng nhóm được; số thật do công cụ điền.
  Trong cùng bài toán, câu sau được dùng kết quả câu trước — KHÔNG chứng minh lại.
- Câu GỐC (chỉ dùng điểm có sẵn trong đề bài toán, không thêm điểm) thì nhìn toàn diện: đề ghi đủ hệ thức của cả ba đỉnh (a, b, c); lời giải trình bày đầy đủ MỘT trường hợp, các trường hợp còn lại gom vào một bước "chứng minh tương tự" kèm cặp tam giác / tứ giác cần dùng. Câu đã kẻ thêm điểm thì chỉ làm ở đỉnh A. Bổ đề cũng theo quy tắc này: phát biểu đủ các vai như nhau, chứng minh một vai (Thùy 19/12).
- Câu có biến thể cách cho / cách hỏi khác đáng ghi (đầu vào ghi `ghi:`) ⇒ thêm khối `##NX Cách cho khác` ngay sau câu đó, 1–3 dòng ngắn. Không bắt buộc.
- Ký hiệu: `$\widehat{ABC}$`, `$\triangle ABC\backsim\triangle DEF$`, `$\perp$`, `$\parallel$`, `$\Rightarrow$` (TRONG `$…$`, không gõ ⇒ ngoài công thức), `$\dfrac{a}{b}$`, `$AB\cdot AC$`, `$R\sqrt3$`, `$(O)$`, `$\overset\frown{AB}$` cho cung.
- **Một câu văn một dòng, mỗi dòng chỉ MỘT lần suy ra** (spec §3.1). Ngắn, ký hiệu, hướng làm — như m9.md. Không viết đoạn văn.
- **⭐ Lời giải bài toán CHỈ dùng kiến thức trong sách giáo khoa (Thùy 18/12)** — góc nội tiếp, góc ở tâm, hai góc đối của tứ giác nội tiếp bù nhau, hai tam giác vuông chung cạnh huyền, tam giác đồng dạng. Bảng cấm gốc: spec-giai-bai.md (mục K9). Cách thay:
  | KHÔNG dùng | Viết thay |
  |---|---|
  | góc tạo bởi tiếp tuyến và dây | tiếp tuyến ⊥ bán kính + tam giác cân ⇒ góc bằng nửa góc ở tâm = góc nội tiếp; có sẵn đường kính thì hai góc cùng phụ |
  | phương tích | hai góc nội tiếp bằng nhau ⇒ tam giác đồng dạng (g.g) ⇒ tỉ số |
  | phương tích đảo · dấu hiệu tứ giác nội tiếp | hai góc vuông ⇒ đường tròn đường kính (trung tuyến ứng với cạnh huyền); không có góc vuông ⇒ gọi X' là giao điểm thứ hai của đường tròn qua ba điểm với đường thẳng, chứng minh X' trùng X |
  | góc ngoài bằng góc trong đối | "(cùng bù với …)" |
  | hệ thức lượng · mẹ con · mẹ con đảo · tam giác xoay · trung tuyến tương ứng | viết rõ cặp tam giác đồng dạng và dòng tỉ số |
  | phân giác ngoài · ba góc vuông ⇒ hình chữ nhật | tỉ số từ hai cặp tam giác đồng dạng · tổng bốn góc 360° ⇒ đủ bốn góc vuông |
  | bổ đề trực tâm · bổ đề OA ⊥ EF | trỏ câu đã chứng minh trong sổ (A2.4, A1.9) |
- Lý do trong ngoặc: ngắn nhất. Bảng tên dưới đây là tên bổ đề ở Phần 1; **trong lời giải bài toán chỉ được trích: trung tuyến ứng với cạnh huyền · góc nội tiếp · tứ giác nội tiếp (hai góc đối bù nhau) · đường kính vuông góc với dây · điểm chính giữa cung**:
  | Trích | Nội dung |
  |---|---|
  | `(trung tuyến ứng với cạnh huyền)` | tam giác vuông: trung điểm cạnh huyền cách đều 3 đỉnh ⇒ hai tam giác vuông chung cạnh huyền ⇒ 4 điểm cùng thuộc đường tròn |
  | `(dấu hiệu tứ giác nội tiếp)` | hai đỉnh kề cùng nhìn một cạnh dưới góc bằng nhau · hai góc đối bù nhau · góc ngoài bằng góc trong đối |
  | `(góc nội tiếp cùng chắn cung $\overset\frown{XY}$)` · `(tứ giác nội tiếp)` | góc nội tiếp cùng chắn một cung bằng nhau; trong tứ giác nội tiếp các góc cùng chắn cung bằng nhau, hai góc đối bù nhau |
  | `(góc tạo bởi tiếp tuyến và dây)` | góc tạo bởi tiếp tuyến và dây = góc nội tiếp cùng chắn cung |
  | `(mẹ con)` | △ABD ∽ △ACB (chung góc A, $\widehat{ABD}=\widehat{ACB}$) ⇒ $AB^2=AD\cdot AC$ |
  | `(mẹ con đảo)` | $AB^2=AD\cdot AC$ ⇒ $\widehat{ABD}=\widehat{ACB}$ ⇒ AB là tiếp tuyến của đường tròn (BCD) |
  | `(phương tích)` | hai dây AB, CD (hoặc hai cát tuyến) cắt nhau tại M ⇒ $MA\cdot MB=MC\cdot MD$; tiếp tuyến MT: $MT^2=MA\cdot MB$ |
  | `(phương tích đảo)` | $MA\cdot MB=MC\cdot MD$ (M cùng nằm trong hoặc cùng nằm ngoài hai đoạn) ⇒ A, B, C, D cùng thuộc một đường tròn |
  | `(tam giác xoay)` | △ABC ∽ △ADE (chung đỉnh A, cùng hướng) ⇒ △ABD ∽ △ACE |
  | `(trung tuyến tương ứng)` | △ABC ∽ △A'B'C', M, M' là trung điểm BC, B'C' ⇒ △ABM ∽ △A'B'M' (và △AMC ∽ △A'M'C') |
  | `(đường kính vuông góc với dây)` · `(điểm chính giữa cung)` | đường kính ⊥ dây ⇔ đi qua trung điểm dây ⇔ đi qua điểm chính giữa cung; M chính giữa cung BC ⇒ AM là phân giác $\widehat{BAC}$, OM ⊥ BC |
  | `(tiếp tuyến – cát tuyến)` | hai tiếp tuyến MA, MB, cát tuyến MCD, H = MO ∩ AB ⇒ $MA^2=MC\cdot MD=MH\cdot MO$ ⇒ tứ giác CHOD nội tiếp |
  | `(bổ đề trực tâm)` | H trực tâm △ABC nội tiếp (O), AK đường kính, M trung điểm BC ⇒ BHCK là hình bình hành, M là trung điểm HK, $AH=2\,OM$; điểm đối xứng của H qua BC nằm trên (O) |
  | `(bổ đề $OA\perp EF$)` | BE, CF là đường cao của △ABC nội tiếp (O) ⇒ $OA\perp EF$ |
  Công cụ kì 1 (hai tiếp tuyến cắt nhau, Thales, đường trung bình, c.g.c…) ghi lý do ngắn như m9.md.
  Bổ đề có sẵn KHÔNG phải là câu của bài toán — nhưng nếu đầu vào có câu mà chính nó là bổ đề (vd A2 "AH = 2·OM"), vẫn soạn câu đó đầy đủ (lời giải ngắn).

## File hình `hinh-<nhóm>.mjs`
- `export const HINH_<NHÓM IN HOA> = {}` (vd `HINH_A1`), id hình: `<mã bài toán chữ thường>-c<số thứ tự ##VD trong bài toán>` (vd `a1-c3`, `c2-c7`). Mỗi `##VD` một hình riêng, id khớp `[HÌNH: …]`.
- Import: `import { XANH, DO, giua, doiXung, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'`.
  Đường tròn: `.tron(O, R)` (khung: `ve(P, { them: vien(O, R) })`), cung `.cung(O, R, độ0, độ1)` (nửa đường tròn), đường tròn kẻ thêm `.tronNet(I, r)`.
  Giao đường thẳng – đường tròn, tâm đường tròn qua 3 điểm… tự viết hàm nhỏ trong file (toạ độ toán, y hướng lên).
- **Toạ độ thật**: tính mọi điểm từ giả thiết (không đặt tay). Tam giác lệch hẳn, đúng điều kiện đề (AB < AC, nhọn…), điểm trên cung lệch khỏi điểm chính giữa.
- **Mỗi bài toán có khối `kiem(...)` thử bằng số TẤT CẢ điều phải chứng minh** của các câu (song song, vuông góc, 4 điểm cùng đường tròn, bằng nhau, thẳng hàng, tích bằng nhau…). Sai là `throw` — sửa toạ độ / đề tới khi qua. Đây là bằng chứng đề và lời giải không sai.
- Luật vẽ (spec §4): hình = giả thiết + đúng ký hiệu câu đó dùng · **điều phải chứng minh tô ĐỎ** (`.do`, tên điểm đỏ `'K!:30'`) · đường kẻ thêm nét đứt đỏ (`.net`, `.tronNet`) · phần đề không dùng tới vẽ nhạt (`.nhat`) · ký hiệu góc vuông `.vuong`, bằng nhau `.gach`/`.goc`. Tên điểm qua `.diem('A:90 B:200 …')` (hướng ưu tiên, bộ giải tự né đường).
- `kiemSvg(svg)` phải rỗng cho MỌI hình (công cụ dựng tự kiểm).

## Tự kiểm trước khi báo xong (bắt buộc)
Từ gốc repo chạy `node kho-rules/hinh/lo/k9-hk2-so-tay/xem.mjs <nhóm>` (vd `c`). Phải đạt: 0 công thức lỗi · 0 "đoạn chưa đạt chuẩn thẻ" · 0 "thiếu hình" · 0 "trỏ câu hỏng" · "kiemSvg 0 lỗi".
(Trỏ sang bài toán của nhóm khác mới được "?" — tránh trỏ sang nhóm khác.) Lỗi `Phần`/`Bổ đề` ngoài nhóm bạn thì bỏ qua.
Không cần mở trình duyệt.

## Báo về (ngắn)
Số bài toán · số `##VD` mỗi bài toán · câu nào đã tách / gộp / đổi tên điểm · câu nào nghi đề gốc sai hoặc bạn không chắc lời giải (nêu rõ) · kết quả lệnh tự kiểm.
