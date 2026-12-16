# Vá de-xuat.data.mjs: thêm nguồn k# (kho máy) vào câu có sẵn + chèn câu mới. Chạy một lần.
import re,json
p='de-xuat.data.mjs'; L=open(p,encoding='utf8').read().split('\n')
def cau_lines(bt):
    i=next(j for j,l in enumerate(L) if re.search(r"id: '%s', ten:"%bt,l))
    out=[]
    for j in range(i+1,len(L)):
        if re.search(r"^\s+id: '[A-Z]\d', ten:",L[j]) or re.match(r"^  \{$|^\]$",L[j]): break
        if L[j].strip().startswith('{ cm:'): out.append(j)
    return out
def them(bt,n,ks):
    j=cau_lines(bt)[n-1]; l=L[j]
    m=re.search(r"de: \[([^\]]*)\]",l)
    cur=[x.strip().strip("'") for x in m.group(1).split(',') if x.strip()]
    new=cur+[k for k in ks if k not in cur]
    L[j]=l[:m.start()]+"de: ["+', '.join("'%s'"%x for x in new)+"]"+l[m.end():]
def q(s): return s.replace("\\","\\\\").replace("'","\\'")
def moi(bt,sau,cm,cc,de,nc=False,them_=None,ghi=None):
    j=cau_lines(bt)[sau-1] if sau>0 else None
    ind=re.match(r"^(\s*)",L[cau_lines(bt)[0]]).group(1)
    s=ind+"{ cm: '%s',%s%s cc: '%s', de: [%s]%s },"%(q(cm),' nc: true,' if nc else '',(" them: '%s',"%q(them_)) if them_ else '',q(cc),', '.join("'%s'"%x for x in de),(", ghi: '%s'"%q(ghi)) if ghi else '')
    L.insert(j+1,s)
K=lambda s:['k%s'%x for x in s.split()]
# ---- A
them('A1',1,K('5 8 9 10 25 27 36 52 66 73 74 77 81 86 96 99 110 153 169 190 194 203 216'))
them('A1',2,K('190 216'))
them('A1',3,K('179'))
them('A1',4,K('143 179 187'))
them('A1',5,K('184 204'))
them('A1',6,K('184 160'))
them('A1',7,K('168 182'))
them('A2',1,K('114 144 160 204 214'))
them('A2',2,K('144 214'))
them('A2',4,K('114 160 180'))
them('A2',5,K('114 144'))
them('A3',1,K('2 7 15 18 33 71 103 122 145 195 207 214'))
them('A3',2,K('195 122'))
them('A3',3,K('195 207 122 146'))
them('A3',5,K('195 207 214 145 71'))
them('A4',1,K('16 22 45 93 176 187'))
them('A4',3,K('131 143 179 185 203'))
them('A4',4,K('176'))
them('A5',1,K('120 127 137'))
them('A5',2,K('185 120'))
them('A6',1,K('172 29 31'))
moi('A1',7,'Cho BC cố định, BC = R√3: tính AH (= 2·OM = R). Tìm vị trí của A trên cung lớn BC để diện tích △AEH lớn nhất / để DH·DA lớn nhất.','AH = 2·OM (A2 câu 4) · △AEH vuông tại E, cạnh huyền AH = R · DH·DA = DB·DC ≤ BC²/4',K('146 184 204 172 180'),nc=True)
moi('A4',4,'Qua D kẻ đường thẳng song song với EF cắt AB, AC tại P, Q. Chứng minh △DFP cân tại D; đường tròn ngoại tiếp △TPQ (T = EF ∩ BC) luôn đi qua một điểm cố định.','góc nội tiếp + TD·TM = TE·TF (câu 4)',K('176'),nc=True)
moi('A5',3,'FE cắt đường tròn (M) đường kính BC tại X. Chứng minh BX = BF. Biết AH = BC: tính ∠BAC (= 45°).','cung bằng nhau · △AHE = △BCE',K('127'),nc=True)
# ---- B
them('B1',1,K('1 125 139 188 174'))
them('B1',2,K('125 174 139 188 1'))
them('B1',3,K('174 118 98'))
them('B1',4,K('125 1 106'))
moi('B1',2,'Chứng minh EA là phân giác góc CED (cùng vai: MA là phân giác góc CMD).','A là điểm chính giữa cung CD',K('139 188'))
moi('B1',5,'Tìm vị trí của E trên cung để tổng EC + ED + EB lớn nhất (H là trung điểm OA, △BCD đều).','trên EB lấy điểm X với EX = EC ⇒ EB = EC + ED',K('125'),nc=True)
them('B2',1,K('111 118 98 166 189 171 70 88 141 165 1'))
them('B2',2,K('166 189 118 98 88 141 165 202'))
them('B2',3,K('202 118 98'))
them('B2',4,K('76'))
them('B2',5,K('1 171'))
moi('B2',5,'Chứng minh HK·HP = HC² (= HA·HB); tìm vị trí của E để HK·HP… / KE·KA lớn nhất.','HC² = HA·HB · KE·KA = KC·KD ≤ (CD/2)²',K('166 189'),nc=True)
moi('B2',8,'Cho A, B (đầu dây), C (trên đường thẳng dây) cố định, (O) thay đổi luôn đi qua hai đầu dây: đường thẳng nối điểm trên đường tròn với đầu đường kính luôn đi qua một điểm cố định.','câu 5: KC·PD = KD·PC ⇒ điểm chia cố định',K('70 171'),nc=True)
them('B3',1,K('26'))
them('B4',1,K('129 80 105 28 135 151 199 186 106 109 130'))
them('B4',2,K('186 199'))
them('B4',3,K('129 80 105'))
them('B4',4,K('80 105'))
moi('B4',1,'Chứng minh AE·AC + BE·BD = AB² = 4R².','AE·AC = AH·AB, BE·BD = BH·BA (câu 1) rồi cộng',K('109 135'))
moi('B4',5,'Biến thể điểm ở NGOÀI: S nằm ngoài đường tròn, SA, SB cắt (O) tại M, N; H = AN ∩ BM. Chứng minh SH ⊥ AB; tiếp tuyến tại M (hoặc N) đi qua trung điểm của SH.','H là trực tâm △SAB · trung tuyến ứng với cạnh huyền',K('151 130 199 28'),them_='S ngoài (O)')
them('B5',1,K('12 14 17 32 101 104 124 133 181 183 198'))
them('B5',2,K('14 183'))
them('B5',4,K('124'))
moi('B5',6,'CH ⊥ AM tại H (M trên cung nhỏ BC): chứng minh A, C, H, O cùng thuộc một đường tròn, OH ∥ DM, OH là phân giác góc COM; MD cắt BC tại X: CNXM nội tiếp, NX ∥ AB.','góc nội tiếp chắn cung 90°',K('124 133'))
moi('B5',7,'Trên tia đối của tia CA lấy M; kẻ CH ⊥ BM. Chứng minh BOCH nội tiếp; HO là phân giác góc BHC; E = CB ∩ OH: CE·CH = HM·EB; đường tròn (MHC) cắt (O) tại K: E, K, M thẳng hàng.','∠CHB = ∠COB = 90° · góc nội tiếp',K('32 101 181 198'),them_='M trên tia đối tia CA, CH ⊥ BM',ghi='Bốn đề cùng một đề (đổi tên điểm).')
open(p,'w',encoding='utf8',newline='\n').write('\n'.join(L))
print('ok A,B')
