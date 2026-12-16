import re
exec(open('va-k.py',encoding='utf8').read().split('# ---- A')[0])
K=lambda s:['k%s'%x for x in s.split()]
j=cau_lines('A1')[0]; L[j]=L[j].replace(", 'k86'","")
them('A4',3,K('42'))
them('A1',3,K('102'))
them('A1',5,K('102'))
moi('A1',8,'Phân giác góc FHB cắt AB, AC tại M, N; I là trung điểm MN, J là trung điểm AH. Chứng minh △AMN cân, AFHI nội tiếp và IJ ∥ AO.','∠AMN = ∠ANM (góc ngoài) · OA ⊥ EF (câu 5)',K('190 102'),nc=True)
open(p,'w',encoding='utf8',newline='\n').write('\n'.join(L))
s=open(p,encoding='utf8').read()
i=s.index('export const NGOAI'); j=s.index('export const HOI')
NG='''export const NGOAI = [
  { nhom: 'Độ dài cung · diện tích quạt / viên phân / vành khuyên · bài thực tế đường tròn', de: ['g3', 'g6', 'g8', 'g10', 'g11', 'g13', 'g16', 'g18', 'g20', 'g22', 'g24', 'g28', 'g30', 'g32', 'g36', 'g39', 'g41', 'g44', 'g46', 'g50', 'g55', 'g57', 'g58', 'g60', 'g62', 'g64', 'g68'], ghi: 'Không phải bài chứng minh — thuộc Hình học (bài học), không vào Hình luyện. (Kho máy chỉ trích bài chứng minh nên phần này chỉ đếm đề DB.)' },
  { nhom: 'Thuộc mô hình kì 1 (tiếp tuyến, hệ thức lượng — công cụ kì 1 là đủ)', de: ['w4', 'k115', 'w29', 'k126', 'k134', 'k39', 'k75'], ghi: 'w4 = vào 10 Hà Nội 2021, k115 là cùng bài trong đề cương CK2 Ngọc Lâm · w29 tiếp tuyến + dây EM ⊥ AO · k126, k134 hai tiếp tuyến + CK ⊥ AB / đường tròn đường kính MC · k39, k75 không có đường tròn.' },
  { nhom: 'Ba tiếp tuyến mở rộng (đường qua C vuông góc CD, D trên OA)', de: ['w27'], ghi: 'CK2 Hà Đông 2024–2025 (kho máy có cùng đề) — gần D2 / MH.129.' },
  { nhom: 'Cấu hình riêng, một đề', de: ['g51', 'k24', 'k34', 'k67', 'k97', 'k100', 'k148'], ghi: 'g51 OM ⊥ BC cắt AB, AC (có thể ghép A2) · k24 D trung điểm AC, DH ⊥ AB · k34 tam giác cân, hình chiếu của A lên BD · k67 hình chiếu của M lên AB, BC (gần B4) · k97, k100 tam giác vuông nội tiếp, dựng hình bình hành / tiếp tuyến tại D · k148 không có đường tròn (phân giác AO).' },
  { nhom: 'Bài ngắn một bước trong đề cương (định lý, bài mẫu)', de: ['k152', 'k154', 'k155', 'k156', 'k164', 'k167', 'k94'], ghi: 'Phương tích MA·MB = MC·MD · ngũ giác đều · BC = 2R·sin A · hình vuông ngoại tiếp đường tròn… — dùng làm câu lý thuyết / ví dụ, không thành chuỗi.' },
  { nhom: 'Đề chuyên (vòng 2, chuyên Toán / Tin, ĐHSP, KHTN)', de: ['g66', 'k35', 'k50', 'k51', 'k53', 'k54', 'k55', 'k56', 'k57', 'k58', 'k59', 'k60', 'k83', 'k84', 'k85', 'k86', 'k89', 'k90', 'k91', 'k92', 'k213'], ghi: 'Ngoài phạm vi Hình luyện đại trà. k54 (IB² = ID·IA) đã dùng ở B6; k213 CK2 chuyên. Một số tệp chỉ có lời giải nên giả thiết ghi "?".' },
]

'''
s=s[:i]+NG+s[j:]
open(p,'w',encoding='utf8',newline='\n').write(s); print('ok')
