// Dữ liệu trang đề xuất mô hình Hình 9 HK2 — sửa ở đây rồi chạy lại dung.mjs.
// Trỏ bài nguồn: g# = câu thứ # của nguon-kho.json (kho ERP: GK2 + thi thử) · k# = bài thứ # của nguon-kho-may.json (kho toanmath trên máy) · w# = bài thứ # của nguon-web.json (mạng, đợt đầu).
// Một đề có ở hai nguồn ⇒ dung.mjs (DOI) tự trỏ về mã kho. Nguồn k# thêm 16/12 bằng va-k*.py (chạy một lần, giữ lại để truy).
// Mọi khẳng định trong chuỗi đã thử toạ độ số (kiem-toa-do*.py, 3–4 vị trí ngẫu nhiên, đạt hết). Câu đổi tên điểm từ đề gốc sang tên chung của mô hình cũng đã thử lại sau khi đổi.

export const DAU = `
<h1>Hình 9 học kì 2 — đề xuất mô hình (chuỗi bài toán)</h1>
<p class="phu">Đường tròn – góc nội tiếp – tứ giác nội tiếp · Claude đề xuất 16/12/2026 (bản 2: đọc hết kho) · chờ Thùy duyệt · chưa ghi gì vào DB, chưa viết lời giải, chưa vẽ hình.</p>
<div class="hop"><b>Cách làm giống kì 1 (sổ tay m9 / m2t):</b> mỗi <b>mô hình</b> = một giả thiết gốc; trong mô hình có các <b>Bài toán</b> = giả thiết gốc + phần thêm vào;
mỗi Bài toán là một <b>chuỗi câu</b> nối nhau — câu sau dùng kết quả câu trước, câu sau có thể thêm điểm / đường. Luật gộp (Thùy 13/12): cùng giả thiết khác câu hỏi ⇒ gộp vào một chuỗi; khác giả thiết ⇒ Bài toán / mô hình mới.
Tên điểm trong chuỗi là tên CHUNG của mô hình — đề gốc có thể đặt tên khác (bấm mã ở cột "Có trong đề" để xem đề gốc ở phần Tra cứu cuối trang). Câu viền cam = ý c khó / nâng cao. Câu "Có trong đề" để trống = câu nối chuỗi Claude đề xuất thêm.</div>
<div class="hop"><b>Nguồn đã đọc (chỉ bài hình) — kho của mình:</b>
<b>g#</b> kho ERP: 38 đề giữa kì 2 + 3 đề thi thử vào 10 (69 câu hình) ·
<b>k#</b> kho toanmath trên máy (E:/BK ACADEMY/Tài liệu tham khảo/K9): 70 đề thi thử / khảo sát vào 10, đề chính thức vào 10 2025–2026 (Hà Nội + chuyên), đề + đề cương giữa kì 2 và cuối kì 2 — 313 bài chứng minh, bỏ bài chép lại nguyên chữ còn <b>217 bài</b> (bài giống nhau ở HAI ĐỀ KHÁC NHAU vẫn giữ cả hai — đó là tần suất thật) ·
<b>b#</b> Bộ đề 9 của trung tâm (thư mục Thùy gửi 16/12) — 104 đề, 13 đề kho đã có (bài đã nằm trong k#), đọc thêm 91 đề kho chưa có: 92 bài chứng minh, gộp bài chép lại còn <b>86 bài</b> (đề khảo sát HK I tháng 8 → 12/2024 chủ yếu là hệ thức lượng ⇒ xếp vào nhóm kì 1); chỉ tham khảo, KHÔNG nhập kho ·
<b>w#</b> đợt đọc đầu trên mạng: chỉ giữ bài kho máy KHÔNG có cùng đề (chủ yếu đề vào 10 Hà Nội 2018 → 2024 và CK2 năm 2023–2024); bài kho có cùng đề đã tự chuyển sang mã k#.
Thi thử và khảo sát đếm chung một nhóm.</div>
<div class="hop"><b>Đổi so với bản 1:</b> thêm B6 (điểm chính giữa cung), C5 (M chạy trên đường thẳng cố định), D2 (ba tiếp tuyến — nối MH.129), F2 (đường tròn đường kính cạnh góc vuông AB); thêm câu vào A1, A4, A5, B1, B2, B4, B5, C1–C3, D1, E1–E3, F1. Đề vào 10 Hà Nội 2026 (chính thức) rơi vào B2 (trực tâm ẩn, đường kính BC). Thêm nguồn b# (Bộ đề 9) vào A, B, C1/C2/C5, D1/D2, E; thêm câu Simson (E3), câu △DOF cân (C1).</div>
`

export const MO_HINH = [
  {
    id: 'A', ten: 'Tam giác nhọn nội tiếp có các đường cao (trực tâm)', muc: 'nen', mucTen: 'nên làm — nhiều nhất',
    gt: 'Cho △ABC nhọn (AB < AC) nội tiếp đường tròn (O;R). Các đường cao AD, BE, CF cắt nhau tại H.',
    vs: 'Đề xuất làm cây con của MH.307 "Mô hình trực tâm" (kì 1 đã có gốc, chưa có bài) — thêm "nội tiếp (O)". Đề hay cho hai đường cao thay vì ba; chuỗi vẫn dùng chung.',
    bt: [
      {
        id: 'A1', ten: 'Tứ giác nội tiếp từ chân đường cao', them: '(không thêm — chỉ giả thiết gốc)',
        cau: [
          { cm: 'Chứng minh BCEF, AEHF (và ABDE, ACDF, BDHF, CDHE) là tứ giác nội tiếp.', cc: 'hai đỉnh cùng nhìn một cạnh dưới góc vuông · tổng hai góc đối 180°', de: ['w2', 'w9', 'w10', 'w11', 'w13', 'w20', 'w34', 'w41', 'w46', 'w47', 'g4', 'g17', 'g19', 'g21', 'g25', 'g29', 'g40', 'g52', 'g54', 'g34', 'g43', 'g65', 'k5', 'k8', 'k9', 'k10', 'k25', 'k27', 'k36', 'k52', 'k66', 'k73', 'k74', 'k77', 'k81', 'k96', 'k99', 'k110', 'k153', 'k169', 'k190', 'k194', 'k203', 'k216', 'b12', 'b14', 'b22', 'b29', 'b11', 'b50'] },
          { cm: 'Chứng minh AE·AC = AF·AB = AH·AD; HA·HD = HB·HE = HC·HF; DB·DC = DA·DH.', cc: 'tam giác đồng dạng (g.g) từ tứ giác nội tiếp', de: ['w9', 'w10', 'w11', 'w34', 'w46', 'g54', 'g15', 'k190', 'k216'] },
          { cm: 'Chứng minh △AEF ∽ △ABC; △HEF ∽ △HCB.', cc: 'góc ngoài tứ giác nội tiếp BCEF', de: ['g25', 'k179', 'k102'] },
          { cm: 'Chứng minh H là tâm đường tròn nội tiếp △DEF (DA, EB, FC là phân giác của △DEF).', cc: 'góc nội tiếp cùng chắn cung của các đường tròn BDHF, CDHE', de: ['g43', 'g52', 'k143', 'k179', 'k187', 'b57'] },
          { cm: 'Chứng minh OA ⊥ EF.', them: 'tiếp tuyến Ax của (O)', cc: 'góc tạo bởi tiếp tuyến và dây = góc nội tiếp ⇒ Ax ∥ EF', de: ['w2', 'g19', 'k184', 'k204', 'k102'], ghi: 'w2 = đề vào 10 Hà Nội 2019.' },
          { cm: 'BE, CF cắt (O) lần thứ hai tại P, Q. Chứng minh EF ∥ PQ và OA ⊥ PQ (A là điểm chính giữa cung PQ).', them: 'P, Q', cc: 'góc nội tiếp cùng chắn cung', de: ['g25', 'w47', 'k184', 'k160'], ghi: 'w47 hỏi cùng ý ở đỉnh C (AD, BE cắt (O) tại M, N: MN ∥ DE, OC ⊥ MN).' },
          { cm: 'Gọi M là trung điểm BC. Chứng minh ME = MF, ∠FEM = ∠BAC; ME, MF là tiếp tuyến của đường tròn (AEHF).', them: 'M trung điểm BC', cc: 'trung tuyến ứng với cạnh huyền · góc nội tiếp', de: ['g17', 'g54', 'w40', 'k168', 'k182', 'b11', 'b50', 'b43'] },
          { cm: 'Cho BC cố định, BC = R√3: tính AH (= 2·OM = R). Tìm vị trí của A trên cung lớn BC để diện tích △AEH lớn nhất / để DH·DA lớn nhất.', nc: true, cc: 'AH = 2·OM (A2 câu 4) · △AEH vuông tại E, cạnh huyền AH = R · DH·DA = DB·DC ≤ BC²/4', de: ['k146', 'k184', 'k204', 'k172', 'k180'] },
          { cm: 'Phân giác góc FHB cắt AB, AC tại M, N; I là trung điểm MN, J là trung điểm AH. Chứng minh △AMN cân, AFHI nội tiếp và IJ ∥ AO.', nc: true, cc: '∠AMN = ∠ANM (góc ngoài) · OA ⊥ EF (câu 5)', de: ['k190', 'k102'] },
          { cm: 'Từ E kẻ đường vuông góc với OC cắt BC tại X. Chứng minh A, H, X thẳng hàng (X ≡ D).', nc: true, cc: 'OC ⊥ DE (giống câu 5 ở đỉnh C)', de: ['w10'] },
          { cm: 'Đường tròn ngoại tiếp △DEF luôn đi qua một điểm cố định (trung điểm BC) khi A chạy trên cung lớn BC.', nc: true, cc: 'D, E, F, M cùng thuộc một đường tròn', de: ['w11'] },
          { cm: 'Tính AH/AD + BH/BE + CH/CF.', nc: true, cc: 'tỉ số diện tích', de: ['g15'] },
          { cm: 'Chứng minh PQ / AH < 2.', nc: true, cc: '', de: ['g25'] },
          { cm: 'K là trung điểm AH; đường vuông góc với BK tại K cắt AC tại N. Chứng minh ∠KNB = ∠ECB; kẻ đường kính BL: NL = NC.', nc: true, cc: '', de: ['w46'] },
          { cm: 'Tiếp tuyến tại B, C cắt nhau tại P; PO cắt BC tại M; J là trung điểm AH, JM cắt EF tại N. Chứng minh A, N, P thẳng hàng (và: đường qua P song song EF cắt AC tại L thì △LPC cân).', nc: true, cc: '', de: ['w34'] },
        ],
      },
      {
        id: 'A2', ten: 'Thêm đường kính AK (K đối xứng với A qua O)', them: 'Kẻ đường kính AK của (O). Gọi M là trung điểm BC.',
        cau: [
          { cm: 'Chứng minh △ADB ∽ △ACK, suy ra AB·AC = AD·AK = 2R·AD.', cc: 'góc nội tiếp chắn nửa đường tròn · cùng chắn cung AC', de: ['w39', 'w41', 'g2', 'g27', 'g31', 'g34', 'g35', 'g37', 'k114', 'k144', 'k160', 'k204', 'k214', 'b52', 'b80'] },
          { cm: 'Chứng minh ∠BAD = ∠OAC (AH và AO là hai tia đẳng giác); suy ra ∠ABO = ∠DAC.', cc: 'từ câu 1', de: ['w20', 'g29', 'g35', 'g40', 'g34', 'g65', 'k144', 'k214', 'b51'] },
          { cm: 'Chứng minh AE·AK = AB·AH.', cc: '△AEH ∽ △ABK (g.g)', de: ['g29', 'g40'] },
          { cm: 'Chứng minh BHCK là hình bình hành; H, M, K thẳng hàng; AH = 2·OM.', cc: 'BH ∥ CK, CH ∥ BK · đường trung bình △AHK', de: ['w9', 'w41', 'g4', 'g15', 'g52', 'k114', 'k160', 'k180', 'b14', 'b29', 'b43', 'b65', 'b76'] },
          { cm: 'P là giao điểm của EF và AD, I là giao điểm của AK và BC. Chứng minh △APE ∽ △AIB và PI ∥ HK (∥ HM).', nc: true, them: 'P, I', cc: 'Thales đảo: AP/AH = AI/AK', de: ['w2', 'w20', 'w41', 'g29', 'g40', 'g65', 'k114', 'k144', 'b51', 'b29'], ghi: 'w2 = vào 10 Hà Nội 2019 (KH ∥ IP). g65: đường kính kẻ từ B, cặp PQ ∥ HK.' },
          { cm: 'N là trung điểm EF. Chứng minh R = AM·OM / AN.', nc: true, them: 'N trung điểm EF', cc: '△AEF ∽ △ABC (tỉ số trung tuyến) + AH = 2OM', de: ['g4'] },
        ],
      },
      {
        id: 'A3', ten: 'Đường kính AK + hình chiếu của B trên AK ⇒ E, F, M thẳng hàng', them: 'Chỉ hai đường cao AD, BE. Kẻ đường kính AK; F là hình chiếu của B trên AK; M là trung điểm BC.',
        ghi: 'Chuỗi lặp nhiều nhất GK2 (6 đề gần như cùng một đề) + CK2. Tên F ở đây khác F của giả thiết gốc (chân đường cao từ C) — khi viết sổ tay đổi tên cho khỏi đụng.',
        cau: [
          { cm: 'Chứng minh A, B, D, E, F cùng thuộc đường tròn đường kính AB.', cc: 'ba góc vuông cùng nhìn AB', de: ['w22', 'w19', 'g27', 'g2', 'g31', 'g37', 'k2', 'k7', 'k15', 'k18', 'k33', 'k71', 'k103', 'k122', 'k145', 'k195', 'k207', 'k214', 'b42', 'b80'], ghi: 'w19 (CK2 Phúc Lợi) đặt đường kính AD, chân đường cao H, hình chiếu E.' },
          { cm: 'Chứng minh AB·AC = AD·AK (A2 câu 1).', cc: '△ADB ∽ △ACK', de: ['w39', 'g27', 'g31', 'g37', 'g2', 'k195', 'k122'] },
          { cm: 'Chứng minh DF ∥ CK, suy ra DF ⊥ AC và DF ∥ BE.', cc: 'góc nội tiếp của đường tròn (ABDEF) = góc nội tiếp (O) cùng chắn cung AB', de: ['w22', 'w19', 'g37', 'g31', 'g27', 'k195', 'k207', 'k122', 'k146', 'b42', 'b52'] },
          { cm: 'Chứng minh BOFM nội tiếp; MD = MF (△DMF cân).', cc: 'hai góc vuông ∠BFO, ∠BMO', de: ['w22', 'w39', 'g2', 'g35'], ghi: 'g35, w39 lấy hình chiếu của C trên AK (đối xứng vai B ↔ C).' },
          { cm: 'Chứng minh E, F, M thẳng hàng.', nc: true, cc: 'góc nội tiếp trong (ABDEF) và (BOFM) + câu 3, 4', de: ['g2', 'g27', 'g37', 'k195', 'k207', 'k214', 'k145', 'k71'] },
          { cm: 'Lấy thêm G là hình chiếu của C trên AK. Chứng minh tâm đường tròn ngoại tiếp △DFG cố định (là M) khi A chạy trên cung lớn BC.', nc: true, cc: 'MD = MF = MG (câu 4)', de: ['w39', 'b80'] },
          { cm: 'N là trung điểm AB; I = NM ∩ DF. Chứng minh AB·FI = AF·FM.', nc: true, cc: '', de: ['w19'] },
        ],
      },
      {
        id: 'A4', ten: 'EF cắt BC tại T', them: 'EF cắt BC tại T. M là trung điểm BC. AT cắt (O) lần thứ hai tại N.',
        cau: [
          { cm: 'Chứng minh TB·TC = TE·TF.', cc: '△TBF ∽ △TEC (từ BCEF nội tiếp)', de: ['w13', 'g17', 'g21', 'k16', 'k22', 'k45', 'k93', 'k176', 'k187', 'b14', 'b81'] },
          { cm: 'Chứng minh TE·TF = TA·TN và △TNF ∽ △TEA; suy ra A, N, F, H, E cùng thuộc một đường tròn.', cc: 'TB·TC = TA·TN (đồng dạng)', de: ['w13', 'g21'] },
          { cm: 'Chứng minh N, H, M thẳng hàng (MH ⊥ AT).', nc: true, cc: '∠ANH = 90° + H, M, K thẳng hàng (A2 câu 4)', de: ['w13', 'k131', 'k143', 'k179', 'k185', 'k203', 'k42', 'b76', 'b11', 'b50'] },
          { cm: 'Chứng minh FB là phân giác góc DFT; TD·TM = TE·TF.', cc: 'H tâm nội tiếp △DEF (A1 câu 4) · D, M, E, F cùng thuộc một đường tròn', de: ['g43', 'k176'] },
          { cm: 'Qua D kẻ đường thẳng song song với EF cắt AB, AC tại P, Q. Chứng minh △DFP cân tại D; đường tròn ngoại tiếp △TPQ (T = EF ∩ BC) luôn đi qua một điểm cố định.', nc: true, cc: 'góc nội tiếp + TD·TM = TE·TF (câu 4)', de: ['k176'] },
          { cm: 'Chứng minh MF là tiếp tuyến của đường tròn ngoại tiếp △TDF.', nc: true, cc: 'MF² = MD·MT', de: ['g43'] },
          { cm: 'Đường qua A song song BC cắt (O) tại G; GD cắt (O) tại P; TP cắt (O) tại Q. Chứng minh A, M, Q thẳng hàng.', nc: true, cc: '', de: ['g17'], ghi: 'Ý c rất khó (Nhật Tân) — cân nhắc bỏ.' },
        ],
      },
      {
        id: 'A5', ten: 'Không cho (O): đường tròn đường kính BC cắt AB, AC', them: 'Thay (O) bằng đường tròn (M) đường kính BC, cắt AB, AC tại F, E; BE cắt CF tại H; AH cắt BC tại D. I là trung điểm AH.',
        ghi: 'Cùng cấu hình trực tâm, chỉ khác cách cho. Có thể là Bài toán con của A hoặc tách riêng — Thùy quyết.',
        cau: [
          { cm: 'Chứng minh AFHE nội tiếp đường tròn tâm I; AH ⊥ BC.', cc: 'góc nội tiếp chắn nửa đường tròn (M) ⇒ BE, CF là đường cao', de: ['w12', 'w26', 'w40', 'k120', 'k127', 'k137', 'b84', 'b67'] },
          { cm: 'Chứng minh AB·AF = AC·AE; BF·BA = BD·BC; tính BF·BA + CE·CA = BC².', cc: 'đồng dạng', de: ['w26', 'w40', 'k185', 'k120', 'b67'] },
          { cm: 'Chứng minh △BHD ∽ △ACD.', cc: '', de: ['w12'] },
          { cm: 'FE cắt đường tròn (M) đường kính BC tại X. Chứng minh BX = BF. Biết AH = BC: tính ∠BAC (= 45°).', nc: true, cc: 'cung bằng nhau · △AHE = △BCE', de: ['k127'] },
          { cm: 'Chứng minh IE, IF là tiếp tuyến của (M) (ME, MF là tiếp tuyến của (I)).', cc: '= A1 câu 7 nhìn ngược', de: ['w40', 'b84'] },
          { cm: 'Từ A kẻ hai tiếp tuyến AP, AQ tới (M). Chứng minh P, H, Q thẳng hàng.', nc: true, cc: 'AP² = AF·AB = AH·AD ⇒ …', de: ['w26'] },
          { cm: 'Chứng minh DE + DF ≤ BC; dấu bằng khi nào.', nc: true, cc: '', de: ['w12'] },
        ],
      },
      {
        id: 'A6', ten: 'AD cắt (O) tại G (điểm đối xứng của H qua BC)', them: 'AD cắt (O) lần thứ hai tại G. AO cắt BC tại S.',
        ghi: 'Đề vào 10 Hà Nội 2025 dùng đúng cấu hình này.',
        cau: [
          { cm: 'Chứng minh D là trung điểm HG (BC là trung trực của HG).', cc: '∠CBG = ∠CAG = ∠CBH', de: ['k172', 'k29', 'k31', 'b14', 'b57', 'b65', 'b74'], ghi: 'Câu nối chuỗi, đề xuất thêm.' },
          { cm: 'Kẻ đường kính AK: chứng minh GK ∥ BC.', cc: '∠AGK = 90°', de: ['w19'] },
          { cm: 'K là chân đường vuông góc từ G xuống AB. Chứng minh G, D, B, K cùng thuộc một đường tròn.', them: 'K chân vuông góc từ G xuống AB', cc: 'hai góc vuông', de: ['w8'] },
          { cm: 'Chứng minh GA là phân giác góc CGK và AB·AC = AG·AS.', cc: 'góc nội tiếp · △ABG ∽ △ASC', de: ['w8'] },
          { cm: 'I là trung điểm AB. Chứng minh SI ⊥ HK.', nc: true, cc: '', de: ['w8'] },
        ],
      },
    ],
  },
  {
    id: 'B', ten: 'Đường kính vuông góc với dây', muc: 'nen', mucTen: 'nên làm — nhiều thứ hai, có đề vào 10 năm 2026',
    gt: 'Cho đường tròn (O;R) đường kính AB, dây CD vuông góc với AB tại H. Lấy điểm E trên cung nhỏ BC; AE cắt CD tại K.',
    vs: 'Chưa có mô hình nào ở kì 1. Biến thể cùng mô hình: nửa đường tròn + CH ⊥ AB · đường thẳng d ⊥ AB thay cho dây · hai đường kính vuông góc (H ≡ O) · H là trung điểm OA / OB (thêm số).',
    bt: [
      {
        id: 'B1', ten: 'Chuỗi gốc: tứ giác nội tiếp → AK·AE = AC²', them: '(không thêm)',
        cau: [
          { cm: 'Chứng minh tứ giác HKEB nội tiếp.', cc: '∠AEB = 90° (chắn nửa đường tròn) + ∠KHB = 90°', de: ['w45', 'w35', 'w36', 'w31', 'g33', 'g38', 'g26', 'g1', 'k1', 'k125', 'k139', 'k188', 'k174', 'b56', 'b60', 'b83', 'b44'], ghi: 'g1: dây AB ⊥ đường kính IK; w31: điểm M trên dây AD, MH ⊥ AB — cùng mô hình, đổi tên.' },
          { cm: 'Chứng minh AK·AE = AH·AB = AC².', cc: '△AHK ∽ △AEB · hệ thức lượng trong △ACB vuông', de: ['w31', 'w36', 'g33', 'g7', 'g38', 'g1', 'k125', 'k174', 'k139', 'k188', 'k1', 'b56', 'b60', 'b83'] },
          { cm: 'Chứng minh EA là phân giác góc CED (cùng vai: MA là phân giác góc CMD).', cc: 'A là điểm chính giữa cung CD', de: ['k139', 'k188'] },
          { cm: 'Chứng minh △ACK ∽ △AEC; AC là tiếp tuyến của đường tròn ngoại tiếp △CKE.', cc: 'A là điểm chính giữa cung CD · góc tạo bởi tiếp tuyến và dây (đảo)', de: ['w35', 'w36', 'k174', 'k118', 'k98'] },
          { cm: 'H là trung điểm OA: chứng minh AK·AE = R² và ∠CBD = 60°.', cc: 'thay số vào câu 2', de: ['w35', 'w36', 'g38', 'k125', 'k1', 'k106', 'b44', 'b83'] },
          { cm: 'Tìm vị trí của E trên cung để tổng EC + ED + EB lớn nhất (H là trung điểm OA, △BCD đều).', nc: true, cc: 'trên EB lấy điểm X với EX = EC ⇒ EB = EC + ED', de: ['k125', 'b83'] },
        ],
      },
      {
        id: 'B2', ten: 'Trực tâm ẩn: BE cắt CD tại P', them: 'Tia BE cắt tia DC tại P; AP cắt BK tại Q; I là trung điểm KP.',
        cau: [
          { cm: 'Chứng minh A, H, E, P cùng thuộc một đường tròn; HA·HB = HK·HP.', cc: 'hai góc vuông nhìn AP · đồng dạng', de: ['w15', 'w23', 'k111', 'k118', 'k98', 'k166', 'k189', 'k171', 'k70', 'k88', 'k141', 'k165', 'k1', 'b56', 'b60', 'b64'] },
          { cm: 'Chứng minh K là trực tâm △ABP, suy ra BK ⊥ AP và Q thuộc (O); PQ·PA = PE·PB.', cc: 'hai đường cao AE, PH', de: ['w15', 'w42', 'w45', 'g33', 'g1', 'k166', 'k189', 'k118', 'k98', 'k88', 'k141', 'k165', 'k202', 'b64'], ghi: 'w15: A, N, D thẳng hàng; w42: B, E, C thẳng hàng — cùng câu này, đổi tên.' },
          { cm: 'Chứng minh HK là phân giác góc EHQ.', nc: true, cc: 'H là tâm nội tiếp tam giác chân đường cao (A1 câu 4)', de: ['g33', 'k202', 'k118', 'k98', 'b56', 'b60'] },
          { cm: 'Chứng minh IE, IQ là tiếp tuyến của (O) (OE, OQ là tiếp tuyến của đường tròn (PQE)).', nc: true, cc: 'IE = IK = IP (trung tuyến ứng với cạnh huyền) + góc', de: ['w23', 'w45', 'k76', 'b56'] },
          { cm: 'Chứng minh KC·PD = KD·PC (hàng điểm điều hoà).', nc: true, cc: 'EK, EB là phân giác trong / ngoài của △ECD', de: ['w35', 'k1', 'k171'] },
          { cm: 'Tìm vị trí của E để tích KA·KE lớn nhất.', nc: true, cc: 'KA·KE = KC·KD ≤ (CD/2)² (câu 1: HK·HP = HA·HB = HC²)', de: ['k166', 'k189'] },
          { cm: 'Chứng minh tâm đường tròn ngoại tiếp △AKP thuộc một đường thẳng cố định khi E thay đổi.', nc: true, cc: 'HK·HP = HA·HB không đổi ⇒ (AKP) đi qua điểm đối xứng của B qua H', de: ['g26'], ghi: 'g26 cho dạng ngược: I trên MC, AI cắt (O) tại D, MC cắt BD tại K; MI·MK = 3R²/4.' },
          { cm: 'Tiếp tuyến tại E cắt CD tại X. Chứng minh XE = XK; ED luôn đi qua một điểm cố định.', nc: true, cc: '', de: ['w42'] },
          { cm: 'Cho A, B (đầu dây), C (trên đường thẳng dây) cố định, (O) thay đổi luôn đi qua hai đầu dây: đường thẳng nối điểm trên đường tròn với đầu đường kính luôn đi qua một điểm cố định.', nc: true, cc: 'câu 5: KC·PD = KD·PC ⇒ điểm chia cố định', de: ['k70', 'k171'] },
        ],
      },
      {
        id: 'B3', ten: 'Hạ vuông góc từ C (hoặc D) xuống AE, AC, BC', them: 'Kẻ CN ⊥ AE tại N (hoặc DM ⊥ AC, DN ⊥ BC).',
        cau: [
          { cm: 'Chứng minh AHNC nội tiếp; ∠NCH = ∠ECB.', cc: 'góc vuông cùng nhìn AC · góc nội tiếp', de: ['g7', 'k26', 'b44'] },
          { cm: 'CN cắt HE tại S. Chứng minh KS ∥ CE.', nc: true, cc: '', de: ['g7'] },
          { cm: 'DM ⊥ AC, DN ⊥ BC. Chứng minh MN, AB, CD đồng quy.', nc: true, cc: 'hình chữ nhật DMCN', de: ['g38'] },
        ],
      },
      {
        id: 'B4', ten: 'Hai dây từ hai đầu đường kính cắt nhau', them: 'Lấy C, D trên cùng một nửa đường tròn; AC cắt BD tại E (E trong đường tròn); kẻ EH ⊥ AB tại H.',
        ghi: 'Thực chất là B2 nhìn từ phía khác (E là trực tâm của tam giác tạo bởi A, B và giao điểm AD, BC) — Thùy chọn gộp vào B2 hay giữ riêng.',
        cau: [
          { cm: 'Chứng minh AHED và BHEC nội tiếp; AE·AC = AH·AB.', cc: 'hai góc vuông', de: ['w30', 'w43', 'k129', 'k80', 'k105', 'k28', 'k135', 'k151', 'k199', 'k186', 'k106', 'k109', 'k130', 'b36'] },
          { cm: 'Chứng minh AE·AC + BE·BD = AB² = 4R².', cc: 'AE·AC = AH·AB, BE·BD = BH·BA (câu 1) rồi cộng', de: ['k109', 'k135'] },
          { cm: 'Chứng minh E là tâm đường tròn nội tiếp △HCD (DB là phân giác góc CDH).', cc: 'góc nội tiếp của hai tứ giác ở câu 1', de: ['w30', 'k186', 'k199'] },
          { cm: 'Tia DH cắt (O) tại F. Chứng minh EH ∥ CF; với AC = R: △BCF đều.', nc: true, cc: '', de: ['w43', 'k129', 'k80', 'k105'] },
          { cm: 'Hình chiếu P, Q của một điểm trên BA, BD: PQ ∥ BC; AD, CF, PQ đồng quy.', nc: true, cc: '', de: ['w30', 'k80', 'k105'] },
          { cm: 'Biến thể điểm ở NGOÀI: S nằm ngoài đường tròn, SA, SB cắt (O) tại M, N; H = AN ∩ BM. Chứng minh SH ⊥ AB; tiếp tuyến tại M (hoặc N) đi qua trung điểm của SH.', them: 'S ngoài (O)', cc: 'H là trực tâm △SAB · trung tuyến ứng với cạnh huyền', de: ['k151', 'k130', 'k199', 'k28', 'b36', 'b73'] },
        ],
      },
      {
        id: 'B5', ten: 'Hai đường kính vuông góc', them: 'Hai đường kính AB ⊥ CD. M trên cung nhỏ BC; AM cắt CD tại E; MD cắt AB tại F; CM cắt AB tại S.',
        cau: [
          { cm: 'Chứng minh OEMB và OCMF nội tiếp.', cc: 'hai góc vuông', de: ['w37', 'g61', 'g63', 'k12', 'k14', 'k17', 'k32', 'k101', 'k104', 'k124', 'k133', 'k181', 'k183', 'k198', 'b48', 'b49', 'b59', 'b63'], ghi: 'g61, g63 cho điểm I là trung điểm OB, CI cắt (O) tại E ⇒ OIED nội tiếp — cùng câu, đổi tên.' },
          { cm: 'Chứng minh AE·AM = 2R²; với I trung điểm OB: OA = 3·OH.', cc: '= B1 câu 2 với H ≡ O', de: ['g61', 'g63', 'k14', 'k183', 'b49', 'b59', 'b63'] },
          { cm: 'Tiếp tuyến tại D cắt BM tại N. Chứng minh M, N, D, E cùng thuộc một đường tròn; EN ∥ CB; AM·BN = 2R².', cc: 'góc nội tiếp', de: ['w33'] },
          { cm: 'CF cắt (O) tại K. Chứng minh S, K, D thẳng hàng và SF·SO = SK·SD.', cc: 'F là trực tâm △SCD', de: ['w37', 'k124'] },
          { cm: 'Chứng minh CB là tiếp tuyến của đường tròn ngoại tiếp △MBS; tìm M để diện tích △BNC lớn nhất.', nc: true, cc: '', de: ['w37', 'w33'] },
          { cm: 'K là hình chiếu của O trên BD, Q = AD ∩ BE. Chứng minh Q, K, I thẳng hàng.', nc: true, cc: '', de: ['g61', 'g63'] },
          { cm: 'CH ⊥ AM tại H (M trên cung nhỏ BC): chứng minh A, C, H, O cùng thuộc một đường tròn, OH ∥ DM, OH là phân giác góc COM; MD cắt BC tại X: CNXM nội tiếp, NX ∥ AB.', cc: 'góc nội tiếp chắn cung 90°', de: ['k124', 'k133'] },
          { cm: 'Trên tia đối của tia CA lấy M; kẻ CH ⊥ BM. Chứng minh BOCH nội tiếp; HO là phân giác góc BHC; E = CB ∩ OH: CE·CH = HM·EB; đường tròn (MHC) cắt (O) tại K: E, K, M thẳng hàng.', them: 'M trên tia đối tia CA, CH ⊥ BM', cc: '∠CHB = ∠COB = 90° · góc nội tiếp', de: ['k32', 'k101', 'k181', 'k198', 'b48'], ghi: 'Bốn đề cùng một đề (đổi tên điểm).' },
        ],
      },
      {
        id: 'B6', ten: 'Điểm chính giữa cung (đường kính vuông góc với dây đi qua nó)', them: 'Cho △ABC nội tiếp (O), AB < AC. K là điểm chính giữa cung BC không chứa A; đường kính KS cắt BC tại M; AK cắt BC tại D.',
        ghi: 'Đường kính KS ⊥ BC chính là "đường kính vuông góc với dây" nhìn từ đỉnh A; đề hay cho thẳng "AD là phân giác, cắt (O) tại K". Thùy chọn để trong B hay tách mô hình.',
        cau: [
          { cm: 'Chứng minh AK là phân giác góc BAC; OK ⊥ BC tại trung điểm M.', cc: 'hai cung bằng nhau ⇒ hai góc nội tiếp bằng nhau', de: ['k209', 'k122', 'k178', 'b66', 'b61'] },
          { cm: 'Chứng minh tứ giác ADMS nội tiếp.', cc: '∠KAS = 90° (chắn nửa đường tròn) + ∠DMS = 90°', de: ['k209', 'b66'] },
          { cm: 'Chứng minh KB² = KD·KA; KB là tiếp tuyến của đường tròn ngoại tiếp △ABD.', cc: '△KBD ∽ △KAB (∠KBC = ∠KAB)', de: ['k209', 'k177', 'k54', 'b66', 'b61'] },
          { cm: 'Chứng minh AB·AC = AD·AK.', cc: '△ABD ∽ △AKC', de: ['k122'] },
          { cm: 'Lấy I trên đoạn AK với KI = KB. Chứng minh KB = KC = KI và I là tâm đường tròn nội tiếp △ABC.', cc: '∠KBI = ∠KIB ⇒ BI là phân giác góc ABC', de: ['k21', 'k173', 'k175'], ghi: 'k173: D là tâm đường tròn ngoại tiếp △ABC, I là tâm nội tiếp △MAB · k175: A là tâm đường tròn ngoại tiếp △BCD.' },
          { cm: 'Hai dây KX, KY cắt BC tại X′, Y′. Chứng minh tứ giác X′Y′YX nội tiếp.', cc: 'góc có đỉnh bên trong đường tròn = nửa tổng hai cung', de: ['k177'] },
          { cm: 'Tia phân giác góc AOC cắt AS tại Q, T là trung điểm AD. Chứng minh △AOQ ∽ △DBA và CT ⊥ QK.', nc: true, cc: '', de: ['k209'] },
        ],
      },
    ],
  },
  {
    id: 'C', ten: 'Hai tiếp tuyến và một cát tuyến', muc: 'nen', mucTen: 'nên làm — nối tiếp kì 1',
    gt: 'Từ điểm M nằm ngoài (O;R) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm) và cát tuyến MCD (C nằm giữa M và D, cát tuyến nằm giữa MA và MO). MO cắt AB tại H.',
    vs: 'Nối tiếp MH.128 / MH.309 và Bài toán 22 của sổ tay kì 1 (cát tuyến MEF) — kì 1 bỏ các câu cần góc nội tiếp, kì 2 thêm đúng các câu đó. Bài chỉ một tiếp tuyến (MH.309) dùng chung chuỗi.',
    bt: [
      {
        id: 'C1', ten: 'Chuỗi gốc: MA² = MC·MD = MH·MO', them: '(không thêm)',
        cau: [
          { cm: 'Chứng minh MAOB nội tiếp.', cc: 'hai góc vuông đối nhau', de: ['w1', 'w16', 'w17', 'w18', 'g12', 'g14', 'g53', 'g56', 'k113', 'k116', 'k128', 'k140', 'k142', 'k161', 'k163', 'k79', 'k82', 'k6', 'k21', 'k61', 'k169', 'b3', 'b47', 'b69', 'b70'] },
          { cm: 'Chứng minh MA² = MC·MD.', cc: '△MAC ∽ △MDA — góc tạo bởi tiếp tuyến và dây', de: ['w14', 'w16', 'w17', 'w18', 'g53', 'k161', 'k163', 'k140', 'k79', 'k113'] },
          { cm: 'Chứng minh MH·MO = MC·MD, suy ra tứ giác CHOD nội tiếp.', cc: 'hệ thức lượng △MAO + câu 2', de: ['w14', 'g53', 'g12', 'g14', 'k140', 'k79', 'k113', 'k82', 'b3', 'b47', 'b35'] },
          { cm: 'Chứng minh ∠MHC = ∠ODC và HA là phân giác góc CHD.', cc: 'góc ngoài tứ giác nội tiếp CHOD · AB ⊥ MO', de: ['w14', 'k140', 'k82', 'b3'] },
          { cm: 'Gọi J là giao điểm của đoạn MO với (O). Chứng minh J là tâm đường tròn nội tiếp △MAB.', cc: 'J là điểm chính giữa cung AB ⇒ AJ là phân giác góc MAB', de: ['k21'] },
          { cm: 'Chứng minh OH·OM + MC·MD = MO².', nc: true, cc: 'OH·OM = R², MC·MD = MA² rồi Pi-ta-go', de: ['k140'] },
          { cm: 'Gọi I là trung điểm AH; đường thẳng qua I vuông góc với OI cắt các tia MA, MB tại D, F. Chứng minh △DOF cân và F là trung điểm MB.', nc: true, cc: 'tứ giác OIAD, OIFB nội tiếp', de: ['b69', 'b70'], ghi: 'Hai đề (BD9-79, BD9-80) cùng một bài.' },
        ],
      },
      {
        id: 'C2', ten: 'Trung điểm I của dây CD', them: 'I là trung điểm CD; AB cắt CD tại E.',
        cau: [
          { cm: 'Chứng minh năm điểm M, A, I, O, B cùng thuộc một đường tròn; IM là phân giác góc AIB.', cc: 'OI ⊥ CD · góc nội tiếp chắn hai cung bằng nhau', de: ['w1', 'w6', 'w14', 'w17', 'w18', 'g59', 'k113', 'k128', 'k140', 'k163', 'k82', 'k21', 'k6', 'k119', 'k192', 'b35'], ghi: 'w6 (vào 10 Hà Nội 2023): tiếp tuyến tại A của △ABC nội tiếp cắt BC tại S ⇒ SAOI nội tiếp — một tiếp tuyến + cát tuyến SBC. g59: một tiếp tuyến, cát tuyến qua điểm trên đường kính.' },
          { cm: 'Cho MO = 2R: tính MA theo R và số đo góc MAB.', cc: 'tỉ số lượng giác · tam giác đều', de: ['w1'] },
          { cm: 'Chứng minh ME·MI = MC·MD = MH·MO.', cc: '△MHE ∽ △MIO', de: ['k128', 'b35'] },
          { cm: 'Chứng minh 1/MC + 1/MD = 2/ME (hàng điểm điều hoà: EC/ED = MC/MD).', nc: true, cc: 'từ câu 3: ME·MI = MC·MD, MC + MD = 2MI', de: ['g12', 'g14', 'w16'] },
          { cm: 'Bài một tiếp tuyến MA: H, X là chân đường vuông góc từ A xuống MO, MD. Chứng minh ∠OAH = ∠IAX.', nc: true, cc: '', de: ['w6', 'k119', 'k192'] },
          { cm: 'K là chân vuông góc từ O xuống CD; đường tròn (AKC) cắt AB tại N. Chứng minh DN đi qua trung điểm MB.', nc: true, cc: '', de: ['g53'], ghi: 'Ý c khó của Trưng Vương 25–26 — cân nhắc.' },
          { cm: 'Cho A, B, C cố định trên một đường thẳng (B, C là giao điểm của cát tuyến), (O) thay đổi luôn đi qua B, C. Chứng minh đường thẳng nối hai tiếp điểm luôn đi qua một điểm cố định.', nc: true, cc: 'câu 3: ME·MI = MC·MD không đổi, I cố định ⇒ E cố định', de: ['k163'] },
        ],
      },
      {
        id: 'C3', ten: 'Dây song song với cát tuyến', them: 'Kẻ dây AN ∥ cát tuyến MCD (N thuộc (O)). E = AB ∩ CD, I là trung điểm CD.',
        cau: [
          { cm: 'Chứng minh △EAC ∽ △EDB.', cc: 'góc nội tiếp cùng chắn cung', de: ['g23', 'k142', 'k159'] },
          { cm: 'Chứng minh ∠MOB = ∠MIB, suy ra ∠ANB = ∠MIB và N, I, B thẳng hàng.', cc: 'năm điểm M, A, I, O, B (C2 câu 1) · đồng vị (AN ∥ CD)', de: ['w16', 'g56', 'k113', 'k6', 'k161', 'k163', 'k21'], ghi: 'w16: BF ∥ DE, CF cắt AD tại I ⇒ I trung điểm DE. g56: △ABC nội tiếp, tiếp tuyến tại B, C cắt nhau tại D, cát tuyến qua D song song AB.' },
          { cm: 'K = CD ∩ BN. Chứng minh EC / EM = EK / ED.', nc: true, cc: 'hai cặp đồng dạng qua góc nội tiếp', de: ['g23', 'k142', 'k159'] },
          { cm: 'Tìm vị trí của cát tuyến (hoặc điểm trên cung) để diện tích tam giác tạo bởi một tiếp điểm và các giao điểm lớn nhất.', nc: true, cc: 'khoảng cách lớn nhất tới cạnh cố định', de: ['k142', 'k6'] },
        ],
      },
      {
        id: 'C4', ten: 'Đường qua C song song với tiếp tuyến', them: 'Qua C kẻ đường thẳng song song với MA, cắt AB tại N và cắt AD tại P. I là trung điểm CD.',
        ghi: 'Đề vào 10 Hà Nội 2018 dùng cấu hình này. w14, w17, w18 kẻ cùng đường song song nhưng đặt tên khác.',
        cau: [
          { cm: 'Chứng minh B, C, I, N cùng thuộc một đường tròn.', cc: '∠CNB = ∠MAB = ∠ABM… = ∠CIB', de: ['w1'] },
          { cm: 'Chứng minh IN ∥ AD.', cc: 'góc nội tiếp của đường tròn (BCIN) + góc nội tiếp (O)', de: ['w18'] },
          { cm: 'Chứng minh N là trung điểm CP.', cc: 'đường trung bình △CPD', de: ['w14'] },
          { cm: 'Chứng minh DN đi qua trung điểm MA.', nc: true, cc: 'Thales với CP ∥ MA', de: ['w1'] },
          { cm: 'Biến thể: qua C kẻ đường song song MB cắt AB tại X; DX cắt MB tại Y. Chứng minh Y là trung điểm MB.', nc: true, cc: '', de: ['w17', 'k116'] },
        ],
      },
      {
        id: 'C5', ten: 'M chạy trên một đường thẳng cố định — dây tiếp điểm đi qua điểm cố định', them: 'Bỏ cát tuyến. A cố định nằm ngoài (O), đường thẳng d ⊥ OA tại A; M chạy trên d; MB, MC là tiếp tuyến; BC cắt OM tại H, cắt OA tại K.',
        cau: [
          { cm: 'Chứng minh năm điểm A, B, O, C, M cùng thuộc một đường tròn.', cc: '∠OAM = ∠OBM = ∠OCM = 90°', de: ['k108', 'k206', 'b27', 'b41', 'b54'] },
          { cm: 'Chứng minh OH·OM = R² (△OHB ∽ △OBM).', cc: 'hệ thức lượng trong △OBM vuông', de: ['k108', 'k138', 'k206', 'b27', 'b41', 'b54'] },
          { cm: 'Chứng minh OK·OA = OH·OM = R², suy ra K cố định và BC luôn đi qua K.', cc: 'tứ giác AKHM nội tiếp (hai góc vuông)', de: ['k108', 'k138', 'k206', 'b27', 'b41', 'b54'] },
          { cm: 'Tìm vị trí của M để diện tích △OHK (tứ giác ABHO, △MPQ…) lớn nhất / nhỏ nhất.', nc: true, cc: 'H chạy trên đường tròn đường kính OK', de: ['k108', 'k138', 'k206', 'b41'] },
        ],
      },
    ],
  },
  {
    id: 'D', ten: 'Hai tiếp tuyến + đường kính qua một tiếp điểm', muc: 'nen', mucTen: 'nên làm — có đề vào 10 năm 2024',
    gt: 'Từ M ngoài (O;R) kẻ hai tiếp tuyến MA, MB; kẻ đường kính BD. MD cắt (O) lần thứ hai tại E. MO cắt AB tại H.',
    vs: 'Kì 1 đã có cấu hình "đường kính + tiếp tuyến tại đầu đường kính + một tiếp tuyến nữa" (sổ tay Phần 6). Đề kì 2 hỏi tiếp bằng góc nội tiếp. Đổi vai hay gặp: đường kính AB, tiếp tuyến tại A và C cắt nhau tại M, MB cắt (O) tại E.',
    bt: [
      {
        id: 'D1', ten: 'Chuỗi gốc', them: '(không thêm)',
        cau: [
          { cm: 'Chứng minh MAOB nội tiếp; OM ∥ AD.', cc: 'hai góc vuông · ∠BAD = 90° (chắn nửa đường tròn)', de: ['w7', 'w38', 'w25', 'w32', 'g67', 'g9', 'g48', 'g69', 'k121', 'k132', 'k157', 'k158', 'k196', 'k208', 'k215', 'k162', 'k64', 'k48', 'k3', 'k23', 'k72', 'k78', 'b28', 'b34', 'b38', 'b40', 'b46', 'b47'] },
          { cm: 'Chứng minh MB² = ME·MD = MH·MO, suy ra tứ giác HEDO nội tiếp.', cc: '∠BED = 90° + hệ thức lượng', de: ['w7', 'w25', 'g69', 'g9', 'k121', 'k157', 'k132', 'k208', 'k196', 'k72', 'k64', 'b46', 'b38'] },
          { cm: 'Chứng minh ∠MHE = ∠ODE và ∠HDO = ∠HBE.', cc: 'góc ngoài tứ giác nội tiếp HEDO · góc nội tiếp', de: ['w7', 'g69', 'k208', 'k121'], ghi: 'w7 = vào 10 Hà Nội 2024.' },
          { cm: 'Kẻ AK ⊥ BD tại K; I = MD ∩ AK. Chứng minh I là trung điểm AK và HI ⊥ MB (HI ∥ BD); AK·OA = MA·KD.', nc: true, them: 'AK ⊥ BD', cc: 'Thales với MB ∥ AK', de: ['w38', 'w32', 'g67', 'k3', 'k72', 'k78', 'k215', 'b40', 'b46', 'b47', 'b38'], ghi: 'w38 và g67 cùng là đề Thọ Lộc lần 2 (trùng). w32: cùng bổ đề với tên khác (I trung điểm MH).' },
          { cm: 'Đường thẳng qua O vuông góc với đường kính (song song với tiếp tuyến tại đầu đường kính) cắt các đường còn lại: chứng minh tứ giác hình bình hành / hệ thức kiểu AE/EM − EM/CM = 1.', nc: true, cc: 'song song + Thales', de: ['k158', 'k162', 'k78', 'k23'] },
          { cm: 'Gọi I là giao điểm của MO với dây tiếp điểm; CI (C = giao điểm thứ hai của MD) cắt (O) tại X. Chứng minh A, O, X thẳng hàng; IH·IO = IM·OH (J = MO ∩ (O)).', nc: true, cc: '△MCI ∽ △MOD (MC·MD = MI·MO)', de: ['k121', 'k157'] },
          { cm: 'X trên tia đối tia AB, N là chân vuông góc từ X xuống MB. Chứng minh BE đi qua trung điểm XN.', nc: true, cc: '', de: ['w7'], ghi: 'Ý c vào 10 Hà Nội 2024 (đề: M thuộc tia đối tia CB).' },
          { cm: 'BE cắt MO tại F, K là hình chiếu của F trên BD. Chứng minh ∠BHK = ∠BFK và HK ⊥ HD.', nc: true, cc: 'tứ giác BKFH nội tiếp', de: ['g9'] },
          { cm: 'J = MD ∩ AB; T là trung điểm EB, OT cắt AB tại Q. Chứng minh OT ∥ ED và Q là trung điểm JB.', cc: 'OT ⊥ EB · đường trung bình △BDJ', de: ['g48'] },
          { cm: 'Qua J kẻ đường vuông góc với ED cắt BD tại N; I = EB ∩ MO. Chứng minh I, Q, N thẳng hàng.', nc: true, cc: '', de: ['g48'] },
          { cm: 'T là trung điểm MH; BT cắt (O) tại X. Chứng minh DH ⊥ BX.', nc: true, cc: '', de: ['w25'] },
          { cm: 'Dây AN ⊥ BD tại K. Kẻ NI ⊥ DH tại I, KF ⊥ DA tại F. Chứng minh F, I, N thẳng hàng.', nc: true, cc: 'tứ giác nội tiếp liên tiếp (kiểu Simson)', de: ['g69'] },
        ],
      },
      {
        id: 'D2', ten: 'Ba tiếp tuyến: tiếp tuyến tại hai đầu đường kính + tiếp tuyến tại M', them: 'Nửa đường tròn (O) đường kính AB; tiếp tuyến Ax, By; M trên nửa đường tròn; tiếp tuyến tại M cắt Ax, By tại C, D. MH ⊥ AB tại H.',
        ghi: 'Gốc ở MH.129 kì 1 (ba tiếp tuyến). Kì 2 hỏi thêm bằng tứ giác nội tiếp và góc nội tiếp — Thùy chọn thêm vào cây MH.129 hay để ở đây.',
        cau: [
          { cm: 'Chứng minh ACMO, BDMO nội tiếp.', cc: 'hai góc vuông đối nhau', de: ['k13', 'k136', 'b68', 'b82', 'b75', 'b71', 'b13'] },
          { cm: 'Chứng minh ∠COD = 90° và AC·BD = R².', cc: 'tính chất hai tiếp tuyến cắt nhau (kì 1) · hệ thức lượng', de: ['b68', 'b82', 'b75', 'b71', 'b13'] , ghi: 'Câu nối chuỗi (kì 1).' },
          { cm: 'Chứng minh ∠CAM = ∠ODM; P = CD ∩ AB: PA·PO = PC·PM.', cc: 'góc nội tiếp của hai đường tròn ở câu 1', de: ['k13'] },
          { cm: 'E = AM ∩ BD, F = AC ∩ BM. Chứng minh E, F, P thẳng hàng.', nc: true, cc: '', de: ['k13', 'b82'] },
          { cm: 'BC cắt MH tại I. Chứng minh I là trung điểm MH (đảo: I trung điểm MH, tiếp tuyến tại A cắt BI tại E ⇒ E, M, D thẳng hàng).', nc: true, cc: 'Thales với MH ∥ AC ∥ BD', de: ['k4', 'k19', 'b13', 'b37'] },
        ],
      },
    ],
  },
  {
    id: 'E', ten: 'Hình chiếu của chân đường cao lên hai cạnh', muc: 'nen', mucTen: 'nên làm — có đề vào 10 năm 2020',
    gt: 'Cho △ABC nhọn nội tiếp (O;R), đường cao AD. M, N lần lượt là hình chiếu của D trên AB, AC.',
    vs: 'Mô hình mới. Biến thể vuông: C trên nửa đường tròn đường kính AB, CH ⊥ AB, HM ⊥ AC, HN ⊥ BC (tứ giác CMHN là hình chữ nhật). Đề vào 10 2020 cho đường cao từ B (BE, hình chiếu của E lên BA, BC).',
    bt: [
      {
        id: 'E1', ten: 'Chuỗi gốc', them: '(không thêm)',
        cau: [
          { cm: 'Chứng minh AMDN nội tiếp.', cc: 'hai góc vuông đối', de: ['w3', 'w21', 'w28', 'g42', 'k112', 'k147', 'k11', 'k193', 'k205', 'b30', 'b31', 'b86'] },
          { cm: 'Chứng minh AM·AB = AD² = AN·AC; suy ra BMNC nội tiếp, △AMN ∽ △ACB, ∠ANM = ∠ABC.', cc: 'hệ thức lượng trong △ADB, △ADC vuông', de: ['w3', 'w21', 'g42', 'k112', 'k147', 'k11', 'k193', 'k205', 'b30', 'b31', 'b86'] },
          { cm: 'Chứng minh OA ⊥ MN.', cc: 'tiếp tuyến tại A ∥ MN (giống A1 câu 5)', de: ['k112', 'k147', 'k11'], ghi: 'Câu nối chuỗi, đề xuất thêm.' },
          { cm: 'Cho AD = R√2. Chứng minh M, O, N thẳng hàng.', nc: true, cc: 'BMNC nội tiếp + câu 3', de: ['w21', 'k112', 'k11'] },
          { cm: 'Kẻ thêm đường cao CF; I là trung điểm DF. Chứng minh M, I, N thẳng hàng (tương tự với trung điểm DE).', nc: true, cc: '', de: ['w3', 'g42', 'k193', 'k205', 'b55', 'b77'], ghi: 'Ý c vào 10 Hà Nội 2020 (đặt ở đỉnh B).' },
          { cm: 'Đường qua D song song AB cắt MN tại X. Chứng minh ∠DMN = ∠DAN, DM·DC = DX·DA và CX ⊥ AB.', nc: true, cc: '', de: ['w28'] },
          { cm: 'Tia MN cắt (O) tại K. Chứng minh AH = AK (AD = AK).', nc: true, cc: 'AK² = AM·AB (△AMK ∽ △AKB) = AD²', de: ['k147', 'b86'] },
        ],
      },
      {
        id: 'E2', ten: 'Biến thể tam giác vuông (nửa đường tròn)', them: 'C trên nửa đường tròn đường kính AB = 2R; CH ⊥ AB; HM ⊥ AC, HN ⊥ BC. I, K là trung điểm AH, HB.',
        cau: [
          { cm: 'Chứng minh C, M, H, N cùng thuộc một đường tròn (CMHN là hình chữ nhật).', cc: 'ba góc vuông', de: ['w24', 'w44', 'k117', 'k107'] },
          { cm: 'Chứng minh △NMC ∽ △ABC; tính diện tích △NMC theo R khi ∠CAB = 60°.', cc: 'CM·CA = CH² = CN·CB', de: ['w24', 'w44', 'k117', 'k107'] },
          { cm: 'P = MK ∩ IN. Chứng minh IM, KN là tiếp tuyến của đường tròn (CMHN) và HP ⊥ MN.', nc: true, cc: '', de: ['w24', 'w44'] },
          { cm: 'Tìm vị trí C để MK² + NI² lớn nhất.', nc: true, cc: '', de: ['w44'] },
          { cm: 'Biến thể: đường tròn đường kính AH cắt AB, AC tại E, F (A trên nửa đường tròn đường kính BC). Chứng minh BEFC nội tiếp, AO ⊥ EF; đường tròn đường kính AH cắt (O) tại S, EF cắt BC tại K: A, S, K thẳng hàng.', nc: true, cc: 'góc nội tiếp · trục đẳng phương', de: ['k117'] },
          { cm: 'Biến thể: nửa đường tròn đường kính BH, HC cắt AB, AC tại M, N. Chứng minh AM·AB = AN·AC = MN²; MN là tiếp tuyến chung của hai nửa đường tròn.', cc: 'AMHN hình chữ nhật · hệ thức lượng', de: ['k107'] },
        ],
      },
      {
        id: 'E3', ten: 'Hình chiếu của một điểm khác (cân nhắc)', them: 'Điểm chiếu là trung điểm BC / điểm trên cung / đỉnh A lên hai đường qua B.',
        ghi: 'Ba đề, ba cách cho khác nhau — có thể bỏ.',
        cau: [
          { cm: 'Chứng minh tứ giác có hai đỉnh là hai chân vuông góc nội tiếp (AEMF · PDEC · AMBH).', cc: 'hai góc vuông', de: ['g5', 'g45', 'w5', 'k123', 'k178', 'k170', 'b4', 'b85', 'b78', 'b79'] },
          { cm: 'Cặp tam giác đồng dạng + hệ thức (BC·ME = EF·BK · PD·AB = PA·DE · BC·BM = BH·BE).', cc: 'góc nội tiếp', de: ['g5', 'g45', 'w5', 'b4', 'b85', 'b78'] },
          { cm: 'Trung điểm: AD ∥ SM · PF ⊥ IF · H, K, M thẳng hàng.', nc: true, cc: '', de: ['g5', 'g45', 'w5'] },
          { cm: 'Điểm M trên cung nhỏ BC, D, E, F là hình chiếu của M lên BC, AB, AC. Chứng minh MDFC, MDBE nội tiếp; ME·MC = MF·MB; D, E, F thẳng hàng (đường thẳng Simson).', cc: 'hai tứ giác nội tiếp + góc nội tiếp của (O)', de: ['b4', 'b85'] },
          { cm: 'Hình chiếu của A lên BC và lên hai tiếp tuyến tại B, C là H, I, K. Chứng minh AHBI nội tiếp, ∠AHK = ∠ABC và AH² = AI·AK.', cc: 'hai tứ giác nội tiếp + góc tạo bởi tiếp tuyến và dây', de: ['k170', 'b79'] },
        ],
      },
    ],
  },
  {
    id: 'F', ten: 'Tam giác vuông + đường tròn đường kính một cạnh góc vuông', muc: 'can', mucTen: 'cân nhắc — 8 đề',
    gt: 'Cho △ABC vuông tại A. Lấy M trên AC; đường tròn đường kính MC cắt BC tại E, cắt BM tại D.',
    vs: 'Mô hình cổ của đề vào 10 Hà Nội; kho máy có thêm đề cương + thi thử (F1) và nhánh đường tròn đường kính cạnh AB (F2).',
    bt: [
      {
        id: 'F1', ten: 'Chuỗi gốc', them: '',
        cau: [
          { cm: 'Chứng minh ABCD nội tiếp (ABED, …).', cc: 'hai góc vuông nhìn BC', de: ['g49', 'g47', 'k150', 'k197', 'k95'] },
          { cm: 'Chứng minh △BDE ∽ △BCM; ∠ABD = ∠MED.', cc: 'góc nội tiếp', de: ['g49', 'g47', 'k197'] },
          { cm: 'Gọi E (N) là giao điểm thứ hai của BC với đường tròn. Chứng minh AB, EM, CD đồng quy; AC là phân giác góc SCB (S = AD ∩ đường tròn).', cc: 'M là trực tâm của tam giác tạo bởi B, C và giao điểm AB, CD', de: ['k150', 'k197', 'k95'] },
          { cm: 'Chứng minh DM là phân giác góc ADE; M là tâm đường tròn nội tiếp △ADE.', nc: true, cc: 'hai tứ giác nội tiếp ABCD, ABEM', de: ['k150'] },
          { cm: 'AD cắt đường tròn tại N; MD ∩ CN = K, MN ∩ CD = H. Chứng minh KH ∥ NE.', nc: true, cc: '', de: ['g49'] },
          { cm: 'Tiếp tuyến tại C cắt AD, AE tại H, K. Chứng minh K là trung điểm HC.', nc: true, cc: '', de: ['g47'] },
        ],
      },
      {
        id: 'F2', ten: 'Đường tròn đường kính cạnh góc vuông AB, AH ⊥ OC', them: 'Cho △ABC vuông tại A; đường tròn (O) đường kính AB cắt BC tại D; AH ⊥ OC tại H, AH cắt BC tại M.',
        cau: [
          { cm: 'Chứng minh tứ giác ACDH nội tiếp; ∠CHD = ∠ABC.', cc: '∠ADC = ∠AHC = 90°', de: ['k20', 'k149'] },
          { cm: 'Chứng minh OH·OC = R², △OHB ∽ △OBC; CA² = CH·CO = CD·CB.', cc: 'hệ thức lượng trong △OAC, △ABC vuông', de: ['k20', 'k149', 'k30'] },
          { cm: 'Chứng minh HM là phân giác góc BHD; MB·MD = MK·MC (K là trung điểm BD).', nc: true, cc: '∠OHB = ∠OBC = ∠CHD', de: ['k20', 'k149'] },
          { cm: 'AH cắt (O) tại E. Chứng minh CE là tiếp tuyến của (O) và EH² = DE² + DH².', nc: true, cc: 'OC là trung trực của AE', de: ['k30'] },
        ],
      },
    ],
  },
]

export const NGOAI = [
  { nhom: 'Độ dài cung · diện tích quạt / viên phân / vành khuyên · bài thực tế đường tròn', de: ['g3', 'g6', 'g8', 'g10', 'g11', 'g13', 'g16', 'g18', 'g20', 'g22', 'g24', 'g28', 'g30', 'g32', 'g36', 'g39', 'g41', 'g44', 'g46', 'g50', 'g55', 'g57', 'g58', 'g60', 'g62', 'g64', 'g68'], ghi: 'Không phải bài chứng minh — thuộc Hình học (bài học), không vào Hình luyện. (Kho máy chỉ trích bài chứng minh nên phần này chỉ đếm đề DB.)' },
  { nhom: 'Thuộc mô hình kì 1 (tiếp tuyến, hệ thức lượng — công cụ kì 1 là đủ)', de: ['w4', 'k115', 'w29', 'k126', 'k134', 'k39', 'k75', 'b23', 'b25', 'b39', 'b1', 'b2', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'b15', 'b16', 'b17', 'b18', 'b19', 'b20', 'b21', 'b24', 'b26', 'b32', 'b33'], ghi: 'w4 = vào 10 Hà Nội 2021, k115 là cùng bài trong đề cương CK2 Ngọc Lâm · w29 tiếp tuyến + dây EM ⊥ AO · k126, k134 hai tiếp tuyến + CK ⊥ AB / đường tròn đường kính MC · k39, k75 không có đường tròn · b#: đề khảo sát HK I của Bộ đề 9 (tháng 8 → 12/2024) — hệ thức lượng, tiếp tuyến, không có đường tròn ngoại tiếp.' },
  { nhom: 'Ba tiếp tuyến mở rộng (đường qua C vuông góc CD, D trên OA)', de: ['w27', 'b58', 'b72'], ghi: 'CK2 Hà Đông 2024–2025 (kho máy có cùng đề) + 2 đề Bộ đề 9 — 3 đề, gần D2 / MH.129: có thể thành Bài toán D3.' },
  { nhom: 'Cấu hình riêng, một đề', de: ['g51', 'b45', 'k24', 'k34', 'k67', 'k97', 'k100', 'k148', 'b53', 'b62'], ghi: 'g51, b45 OM ⊥ BC cắt AB, AC tại P, Q (2 đề — có thể ghép A2) · k24 D trung điểm AC, DH ⊥ AB · k34 tam giác cân, hình chiếu của A lên BD · k67 hình chiếu của M lên AB, BC (gần B4) · k97, k100 tam giác vuông nội tiếp, dựng hình bình hành / tiếp tuyến tại D · k148 không có đường tròn (phân giác AO) · b53 tam giác vuông + tâm nội tiếp · b62 tam giác cân góc 108°.' },
  { nhom: 'Bài ngắn một bước trong đề cương (định lý, bài mẫu)', de: ['k152', 'k154', 'k155', 'k156', 'k164', 'k167', 'k94'], ghi: 'Phương tích MA·MB = MC·MD · ngũ giác đều · BC = 2R·sin A · hình vuông ngoại tiếp đường tròn… — dùng làm câu lý thuyết / ví dụ, không thành chuỗi.' },
  { nhom: 'Đề chuyên (vòng 2, chuyên Toán / Tin, ĐHSP, KHTN)', de: ['g66', 'k35', 'k50', 'k51', 'k53', 'k54', 'k55', 'k56', 'k57', 'k58', 'k59', 'k60', 'k83', 'k84', 'k85', 'k86', 'k89', 'k90', 'k91', 'k92', 'k213'], ghi: 'Ngoài phạm vi Hình luyện đại trà. k54 (IB² = ID·IA) đã dùng ở B6; k213 CK2 chuyên. Một số tệp chỉ có lời giải nên giả thiết ghi "?".' },
]

export const HOI = [
  'Mô hình A: làm CÂY CON của MH.307 (thêm "nội tiếp (O)") hay tách mô hình gốc mới "Tam giác nội tiếp có đường cao"? A5 (đường tròn đường kính BC) để trong A hay tách?',
  'C, D nối tiếp MH.128 / MH.309 / MH.129 kì 1 — nhất là D2 (ba tiếp tuyến) và C5 (dây tiếp điểm qua điểm cố định): thêm Bài toán vào cây kì 1, hay mở mô hình riêng cho kì 2?',
  'B4 gộp vào B2 (cùng là trực tâm ẩn) hay giữ riêng? B6 (điểm chính giữa cung) để trong B hay tách mô hình? E3 và F (ít đề): giữ hay bỏ?',
  'Các câu nâng cao (viền cam) lấy hết, hay chỉ lấy câu xuất hiện ≥ 2 đề / có trong đề vào 10 chính thức?',
]
