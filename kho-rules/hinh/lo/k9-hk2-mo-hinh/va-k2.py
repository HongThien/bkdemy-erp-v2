import re
exec(open('va-k.py',encoding='utf8').read().split('# ---- A')[0])
K=lambda s:['k%s'%x for x in s.split()]
# ---- C
them('C1',1,K('113 116 128 140 142 161 163 79 82 6 21 61 169'))
them('C1',2,K('161 163 140 79 113'))
them('C1',3,K('140 79 113 82'))
them('C1',4,K('140 82'))
moi('C1',4,'Gọi J là giao điểm của đoạn MO với (O). Chứng minh J là tâm đường tròn nội tiếp △MAB.','J là điểm chính giữa cung AB ⇒ AJ là phân giác góc MAB',K('21'))
moi('C1',5,'Chứng minh OH·OM + MC·MD = MO².','OH·OM = R², MC·MD = MA² rồi Pi-ta-go',K('140'),nc=True)
them('C2',1,K('113 128 140 163 82 21 6 119 192'))
them('C2',3,K('128'))
them('C2',5,K('119 192'))
moi('C2',6,'Cho A, B, C cố định trên một đường thẳng (B, C là giao điểm của cát tuyến), (O) thay đổi luôn đi qua B, C. Chứng minh đường thẳng nối hai tiếp điểm luôn đi qua một điểm cố định.','câu 3: ME·MI = MC·MD không đổi, I cố định ⇒ E cố định',K('163'),nc=True)
them('C3',1,K('142 159'))
them('C3',2,K('113 6 161 163 21'))
them('C3',3,K('142 159'))
moi('C3',3,'Tìm vị trí của cát tuyến (hoặc điểm trên cung) để diện tích tam giác tạo bởi một tiếp điểm và các giao điểm lớn nhất.','khoảng cách lớn nhất tới cạnh cố định',K('142 6'),nc=True)
them('C4',5,K('116'))
# ---- D
them('D1',1,K('121 132 157 158 196 208 215 162 64 48 3 23 72 78'))
them('D1',2,K('121 157 132 208 196 72 64'))
them('D1',3,K('208 121'))
them('D1',4,K('3 72 78 215'))
moi('D1',4,'Đường thẳng qua O vuông góc với đường kính (song song với tiếp tuyến tại đầu đường kính) cắt các đường còn lại: chứng minh tứ giác hình bình hành / hệ thức kiểu AE/EM − EM/CM = 1.','song song + Thales',K('158 162 78 23'),nc=True)
moi('D1',5,'Gọi I là giao điểm của MO với dây tiếp điểm; CI (C = giao điểm thứ hai của MD) cắt (O) tại X. Chứng minh A, O, X thẳng hàng; IH·IO = IM·OH (J = MO ∩ (O)).','△MCI ∽ △MOD (MC·MD = MI·MO)',K('121 157'),nc=True)
# ---- E
them('E1',1,K('112 147 11 193 205'))
them('E1',2,K('112 147 11 193 205'))
them('E1',3,K('112 147 11'))
them('E1',4,K('112 11'))
them('E1',5,K('193 205'))
moi('E1',6,'Tia MN cắt (O) tại K. Chứng minh AH = AK (AD = AK).','AK² = AM·AB (△AMK ∽ △AKB) = AD²',K('147'),nc=True)
them('E2',1,K('117 107'))
them('E2',2,K('117 107'))
moi('E2',4,'Biến thể: đường tròn đường kính AH cắt AB, AC tại E, F (A trên nửa đường tròn đường kính BC). Chứng minh BEFC nội tiếp, AO ⊥ EF; đường tròn đường kính AH cắt (O) tại S, EF cắt BC tại K: A, S, K thẳng hàng.','góc nội tiếp · trục đẳng phương',K('117'),nc=True)
moi('E2',5,'Biến thể: nửa đường tròn đường kính BH, HC cắt AB, AC tại M, N. Chứng minh AM·AB = AN·AC = MN²; MN là tiếp tuyến chung của hai nửa đường tròn.','AMHN hình chữ nhật · hệ thức lượng',K('107'))
them('E3',1,K('123 178 170'))
moi('E3',3,'Hình chiếu của A lên BC và lên hai tiếp tuyến tại B, C là H, I, K. Chứng minh AHBI nội tiếp, ∠AHK = ∠ABC và AH² = AI·AK.','hai tứ giác nội tiếp + góc tạo bởi tiếp tuyến và dây',K('170'))
# ---- F
them('F1',1,K('150 197 95'))
them('F1',2,K('197'))
moi('F1',2,'Gọi E (N) là giao điểm thứ hai của BC với đường tròn. Chứng minh AB, EM, CD đồng quy; AC là phân giác góc SCB (S = AD ∩ đường tròn).','M là trực tâm của tam giác tạo bởi B, C và giao điểm AB, CD',K('150 197 95'))
moi('F1',3,'Chứng minh DM là phân giác góc ADE; M là tâm đường tròn nội tiếp △ADE.','hai tứ giác nội tiếp ABCD, ABEM',K('150'),nc=True)
open(p,'w',encoding='utf8',newline='\n').write('\n'.join(L))
s=open(p,encoding='utf8').read()
def chen(truoc, khoi):
    global s
    assert s.count(truoc)==1, truoc[:50]
    s=s.replace(truoc, khoi+truoc)
B6='''
      {
        id: 'B6', ten: 'Điểm chính giữa cung (đường kính vuông góc với dây đi qua nó)', them: 'Cho △ABC nội tiếp (O), AB < AC. K là điểm chính giữa cung BC không chứa A; đường kính KS cắt BC tại M; AK cắt BC tại D.',
        ghi: 'Đường kính KS ⊥ BC chính là "đường kính vuông góc với dây" nhìn từ đỉnh A; đề hay cho thẳng "AD là phân giác, cắt (O) tại K". Thùy chọn để trong B hay tách mô hình.',
        cau: [
          { cm: 'Chứng minh AK là phân giác góc BAC; OK ⊥ BC tại trung điểm M.', cc: 'hai cung bằng nhau ⇒ hai góc nội tiếp bằng nhau', de: ['k209', 'k122', 'k178'] },
          { cm: 'Chứng minh tứ giác ADMS nội tiếp.', cc: '∠KAS = 90° (chắn nửa đường tròn) + ∠DMS = 90°', de: ['k209'] },
          { cm: 'Chứng minh KB² = KD·KA; KB là tiếp tuyến của đường tròn ngoại tiếp △ABD.', cc: '△KBD ∽ △KAB (∠KBC = ∠KAB)', de: ['k209', 'k177', 'k54'] },
          { cm: 'Chứng minh AB·AC = AD·AK.', cc: '△ABD ∽ △AKC', de: ['k122'] },
          { cm: 'Lấy I trên đoạn AK với KI = KB. Chứng minh KB = KC = KI và I là tâm đường tròn nội tiếp △ABC.', cc: '∠KBI = ∠KIB ⇒ BI là phân giác góc ABC', de: ['k21', 'k173', 'k175'], ghi: 'k173: D là tâm đường tròn ngoại tiếp △ABC, I là tâm nội tiếp △MAB · k175: A là tâm đường tròn ngoại tiếp △BCD.' },
          { cm: 'Hai dây KX, KY cắt BC tại X′, Y′. Chứng minh tứ giác X′Y′YX nội tiếp.', cc: 'góc có đỉnh bên trong đường tròn = nửa tổng hai cung', de: ['k177'] },
          { cm: 'Tia phân giác góc AOC cắt AS tại Q, T là trung điểm AD. Chứng minh △AOQ ∽ △DBA và CT ⊥ QK.', nc: true, cc: '', de: ['k209'] },
        ],
      },'''
chen("\n    ],\n  },\n  {\n    id: 'C',", B6)
C5='''
      {
        id: 'C5', ten: 'M chạy trên một đường thẳng cố định — dây tiếp điểm đi qua điểm cố định', them: 'Bỏ cát tuyến. A cố định nằm ngoài (O), đường thẳng d ⊥ OA tại A; M chạy trên d; MB, MC là tiếp tuyến; BC cắt OM tại H, cắt OA tại K.',
        cau: [
          { cm: 'Chứng minh năm điểm A, B, O, C, M cùng thuộc một đường tròn.', cc: '∠OAM = ∠OBM = ∠OCM = 90°', de: ['k108', 'k206'] },
          { cm: 'Chứng minh OH·OM = R² (△OHB ∽ △OBM).', cc: 'hệ thức lượng trong △OBM vuông', de: ['k108', 'k138', 'k206'] },
          { cm: 'Chứng minh OK·OA = OH·OM = R², suy ra K cố định và BC luôn đi qua K.', cc: 'tứ giác AKHM nội tiếp (hai góc vuông)', de: ['k108', 'k138', 'k206'] },
          { cm: 'Tìm vị trí của M để diện tích △OHK (tứ giác ABHO, △MPQ…) lớn nhất / nhỏ nhất.', nc: true, cc: 'H chạy trên đường tròn đường kính OK', de: ['k108', 'k138', 'k206'] },
        ],
      },'''
chen("\n    ],\n  },\n  {\n    id: 'D',", C5)
D2='''
      {
        id: 'D2', ten: 'Ba tiếp tuyến: tiếp tuyến tại hai đầu đường kính + tiếp tuyến tại M', them: 'Nửa đường tròn (O) đường kính AB; tiếp tuyến Ax, By; M trên nửa đường tròn; tiếp tuyến tại M cắt Ax, By tại C, D. MH ⊥ AB tại H.',
        ghi: 'Gốc ở MH.129 kì 1 (ba tiếp tuyến). Kì 2 hỏi thêm bằng tứ giác nội tiếp và góc nội tiếp — Thùy chọn thêm vào cây MH.129 hay để ở đây.',
        cau: [
          { cm: 'Chứng minh ACMO, BDMO nội tiếp.', cc: 'hai góc vuông đối nhau', de: ['k13', 'k136'] },
          { cm: 'Chứng minh ∠COD = 90° và AC·BD = R².', cc: 'tính chất hai tiếp tuyến cắt nhau (kì 1) · hệ thức lượng', de: [] , ghi: 'Câu nối chuỗi (kì 1).' },
          { cm: 'Chứng minh ∠CAM = ∠ODM; P = CD ∩ AB: PA·PO = PC·PM.', cc: 'góc nội tiếp của hai đường tròn ở câu 1', de: ['k13'] },
          { cm: 'E = AM ∩ BD, F = AC ∩ BM. Chứng minh E, F, P thẳng hàng.', nc: true, cc: '', de: ['k13'] },
          { cm: 'BC cắt MH tại I. Chứng minh I là trung điểm MH (đảo: I trung điểm MH, tiếp tuyến tại A cắt BI tại E ⇒ E, M, D thẳng hàng).', nc: true, cc: 'Thales với MH ∥ AC ∥ BD', de: ['k4', 'k19'] },
        ],
      },'''
chen("\n    ],\n  },\n  {\n    id: 'E',", D2)
F2='''
      {
        id: 'F2', ten: 'Đường tròn đường kính cạnh góc vuông AB, AH ⊥ OC', them: 'Cho △ABC vuông tại A; đường tròn (O) đường kính AB cắt BC tại D; AH ⊥ OC tại H, AH cắt BC tại M.',
        cau: [
          { cm: 'Chứng minh tứ giác ACDH nội tiếp; ∠CHD = ∠ABC.', cc: '∠ADC = ∠AHC = 90°', de: ['k20', 'k149'] },
          { cm: 'Chứng minh OH·OC = R², △OHB ∽ △OBC; CA² = CH·CO = CD·CB.', cc: 'hệ thức lượng trong △OAC, △ABC vuông', de: ['k20', 'k149', 'k30'] },
          { cm: 'Chứng minh HM là phân giác góc BHD; MB·MD = MK·MC (K là trung điểm BD).', nc: true, cc: '∠OHB = ∠OBC = ∠CHD', de: ['k20', 'k149'] },
          { cm: 'AH cắt (O) tại E. Chứng minh CE là tiếp tuyến của (O) và EH² = DE² + DH².', nc: true, cc: 'OC là trung trực của AE', de: ['k30'] },
        ],
      },'''
chen("\n    ],\n  },\n]\n\nexport const NGOAI", F2)
s=s.replace("muc: 'can', mucTen: 'cân nhắc — 2 đề',","muc: 'nen', mucTen: 'nên làm — 10 đề',")
s=s.replace("vs: 'Mô hình cổ của đề vào 10 Hà Nội; đề gần đây chỉ còn 2 bài GK2.',","vs: 'Mô hình cổ của đề vào 10 Hà Nội; kho máy có thêm đề cương + thi thử (F1) và nhánh đường tròn đường kính cạnh AB (F2).',")
open(p,'w',encoding='utf8',newline='\n').write(s)
print('ok C-F')
