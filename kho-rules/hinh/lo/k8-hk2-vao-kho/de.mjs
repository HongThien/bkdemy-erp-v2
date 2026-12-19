// 9 bài mới của sách bài tập Hình 8 HK2: đề đã gõ để ghi kho (mỗi ý một câu) + bản vẽ MỘT hình cho cả bài. Nhóm, toạ độ, nguồn lấy từ sách.
// "Biết … = … cm" chỉ của một ý thì đặt SAU câu hỏi ("Tính …, biết …") để máy không chuyển số liệu đó xuống ý sau.
const T = '=AB =BC =CA', V = T + ' #ABC -AH #HAC'
export const DE = {
  w02: { dan: 'Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$ ($H\\in BC$). Từ $H$ kẻ $HM$ vuông góc với $AC$ tại $M$.', y: [
    'Chứng minh $\\triangle AHM\\backsim\\triangle ACH$ và $AH^2=AM\\cdot AC$.',
    'Gọi $I$ là trung điểm của đoạn thẳng $HM$. Đường thẳng $CI$ cắt $AH$ và $AB$ lần lượt tại $E$ và $K$. Chứng minh $\\dfrac{AK}{AB}=\\dfrac{1}{2}$.',
    'Chứng minh ba điểm $B$, $E$, $M$ thẳng hàng.'] },
  w05: { dan: 'Cho tam giác $MNP$ nhọn có $MN<MP$. Gọi $A$, $B$ lần lượt là trung điểm của $MP$ và $NP$.', y: [
    'Tính $MN$, biết $AB=7{,}5\\text{ cm}$.',
    'Tia phân giác của góc $P$ cắt $MN$ tại $C$. Chứng minh $CM\\cdot PB=CN\\cdot PA$.',
    'Đường thẳng qua $C$ song song với $NA$ cắt $MP$ tại $G$. Gọi $I$ là giao điểm của $NA$ và $CP$. Chứng minh $\\dfrac{IP}{IC}=1+\\dfrac{MP}{NP}$.'],
    ve: ['=MN =NP =PM -AB -PC -NA -CG <PMC/30 <PCN/34 |NB |BP .I', { d: 'M:90 N:200 P:-20 A:40 B:-90 C:160 G:40 I:80' }] },
  w08: { dan: 'Cho tam giác $ABC$ và các điểm $M$, $N$ lần lượt nằm trên các cạnh $AB$, $AC$ sao cho $\\widehat{AMN}=\\widehat{ACB}$.', y: [
    'Chứng minh $\\triangle AMN\\backsim\\triangle ACB$.', 'Chứng minh $\\triangle ABN\\backsim\\triangle ACM$.',
    'Gọi $O$ là giao điểm của $BN$ và $CM$. Chứng minh $\\triangle OMN\\backsim\\triangle OBC$.'] },
  w09: { dan: 'Cho tam giác $ABC$ nhọn có hai đường cao $BM$ và $CN$ cắt nhau tại $H$.', y: [
    'Chứng minh tam giác $ABM$ đồng dạng với tam giác $ACN$ và $AM\\cdot AC=AN\\cdot AB$.',
    'Phân giác của góc $BAC$ cắt $MN$ và $BC$ lần lượt tại $E$ và $F$. Chứng minh $\\dfrac{EN}{FC}=\\dfrac{EM}{FB}$.',
    'Trên hai đường cao $BM$ và $CN$ lần lượt lấy các điểm $P$ và $Q$ sao cho $\\widehat{APC}=\\widehat{AQB}=90^\\circ$. Chứng minh tam giác $APQ$ cân.'],
    ve: [T + ' -BM -CN #MBC #NCB -MN -AF <ABF/24 <AFC/24 -AP -CP -AQ -BQ #PAC #QAB .H .E', { d: 'M:50 N:160 H:-100 E:60 F:-90 P:200 Q:-20', cao: 400 }] },
  w10: { dan: 'Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$.', y: [
    'Tính $AC$, biết $AB=6\\text{ cm}$, $BC=10\\text{ cm}$.',
    'Gọi $M$, $N$ lần lượt là trung điểm của $AH$ và $HC$. Chứng minh $\\triangle HMN\\backsim\\triangle ABC$.',
    '$BM$ cắt $AN$ tại $K$. Chứng minh $4MB\\cdot MK=AH^2$.'],
    ve: [V + ' -MN -BK -AN |AM |MH 2|HN 2|NC', { d: 'H:-90 N:-90 M:160 K:40', ten: { M: ['M', -5, -3] } }] },
  w11: { dan: 'Cho $\\triangle ABC$ vuông tại $A$ ($AB<AC$). Kẻ $AH$ vuông góc với cạnh $BC$ tại $H$.', y: [
    'Chứng minh $\\triangle ABC\\backsim\\triangle HAC$.', 'Chứng minh $AH^2=HB\\cdot HC$.',
    'Gọi $I$ là trung điểm của $AC$. Kẻ $IN$ vuông góc với $BC$ tại $N$. Chứng minh $AB^2=NB^2-NC^2$.'] },
  'c06-4': { dan: 'Cho $\\triangle ABC$ vuông tại $A$, đường phân giác $BD$ ($D\\in AC$). Kẻ $CK$ vuông góc với đường thẳng $BD$ tại $K$.', y: [
    'Chứng minh $\\triangle ADB\\backsim\\triangle KDC$.', 'Chứng minh $DA\\cdot DC=DB\\cdot DK$.',
    'Gọi $I$ là giao điểm của $AB$ và $CK$. Chứng minh $AB\\cdot BI+AC\\cdot DC=BC^2$.'] },
  'c07-2': { dan: 'Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$.', y: [
    'Chứng minh $\\triangle BAH\\backsim\\triangle BCA$.', 'Chứng minh $AH^2=BH\\cdot CH$.',
    'Gọi $M$, $N$ lần lượt là trung điểm của $AH$ và $BH$. Chứng minh $\\triangle ANB\\backsim\\triangle CMA$.'],
    ve: [V + ' -AN -CM |AM |MH 2|BN 2|NH', { d: 'H:-90 N:-90 M:180', ten: { M: ['M', -3, 2] } }] },
  'g17-4': { dan: 'Cho tam giác $ABC$ vuông tại $A$. Kẻ tia phân giác góc $ABC$ cắt $AC$ tại $D$.', y: [
    'Tính $BC$ và $DC$, biết $AC=8\\text{ cm}$, $AB=6\\text{ cm}$.',
    'Qua $D$ kẻ $DH$ vuông góc với $BC$ tại $H$. Vẽ $AE$ vuông góc với $BC$ tại $E$. Chứng minh $\\dfrac{CH}{HE}=\\dfrac{CD}{DA}$ và $CH\\cdot AB=HE\\cdot BC$.',
    'Gọi giao điểm của $BD$ và $AH$ là $O$. Qua $B$ kẻ đường thẳng song song với $AH$ cắt các tia $CO$ và $CA$ lần lượt tại $M$ và $N$. Chứng minh $M$ là trung điểm của $BN$.'],
    ve: [T + ' #ABC -BD <BAD/24 <BDC/24 -DH #HDC -AE #EAC -AH -BN -AN -CM .O', { d: 'D:60 H:-90 E:-90 O:-60 M:170 N:90 A:30', cao: 400 }] },
}
