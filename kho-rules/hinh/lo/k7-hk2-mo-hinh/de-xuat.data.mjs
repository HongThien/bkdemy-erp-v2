// Dữ liệu trang đề xuất mô hình Hình 7 HK2. Sửa ở đây rồi chạy dung.mjs. Bài nguồn của từng câu KHÔNG ghi ở đây: lấy từ xep.txt.
// nhóm: [mã, tên, đề đầy đủ, [[câu, dựng thêm, công cụ, cờ?]...], cách cho khác?]
// Chỉ tính bài từ 3 ý trở lên (Thùy 19/12). dung.mjs (trang cũ) chỉ chạy với bản dữ liệu ở commit b3a0b057.
// cờ: 'nc' = nâng cao cuối chuỗi · 'le' = chỉ một bài hỏi, đề xuất chuyển sang sách bài tập
const GOC=[
{id:'A',ten:'Tam giác cân tại A',nhom:[
['A1','Hình chiếu của trung điểm đáy lên hai cạnh bên','Cho △ABC cân tại A, M là trung điểm của BC. Kẻ ME ⊥ AB tại E, MF ⊥ AC tại F.',[
['△ABM = △ACM; AM là tia phân giác góc BAC và AM ⊥ BC.','','(c.c.c) hoặc (c.g.c)'],
['ME = MF; BE = CF.','E, F','điểm trên tia phân giác cách đều hai cạnh · (ch - gn)'],
['AE = AF; AM là đường trung trực của EF.','','hai điểm cách đều E và F'],
['EF ∥ BC.','','cùng vuông góc với AM'],
['Đường thẳng FM cắt AB tại I, EM cắt AC tại K: AM là đường trung trực của IK, IK ∥ BC.','I, K','(g.c.g) · tam giác cân AIK'],
['Đường vuông góc với AB tại B và đường vuông góc với AC tại C cắt nhau tại D: ba điểm A, M, D thẳng hàng.','D','D cách đều B và C nên thuộc trung trực của BC'],
['Đường cao BQ cắt AM tại J và cắt ME tại P: CJ ⊥ AB, CJ ∥ ME, △PBM cân.','Q, J, P','ba đường cao đồng quy'],
['So sánh ME với MB và MA.','','đường vuông góc ngắn hơn đường xiên'],
['P đối xứng với F qua M: BC là đường trung trực của EP.','P','ME = MF = MP, hai góc bằng nhau'],
['N bất kì trên đoạn AM: NB = NC và NB < AB.','N','trung trực · đường xiên và hình chiếu']],'M là chân đường cao, hoặc chân đường phân giác của góc A, thay cho trung điểm.'],
['A2','Từ chân đường cao kẻ song song với cạnh bên','Cho △ABC cân tại A, đường cao AH. Qua H kẻ đường thẳng song song với AC, cắt AB tại D. CD cắt AH tại G. Gọi E là trung điểm của AC.',[
['△AHB = △AHC.','','(ch - cgv)'],
['△ADH cân tại D (DA = DH).','D','góc so le trong · tia phân giác'],
['△DBH cân; D là trung điểm của AB.','','góc đồng vị'],
['G là trọng tâm △ABC; B, G, E thẳng hàng.','G, E','hai trung tuyến CD, AH'],
['Cách dựng khác: đường trung trực của HC cắt AC tại D′. Khi đó D′H ∥ AB và D′ là trung điểm của AC.','D′','△D′HC cân · góc đồng vị'],
['AB + BC > 2BE; AH + BE > 3/2·AB; chu vi △ABC lớn hơn AH + 3BG.','','bất đẳng thức tam giác · tính chất trọng tâm','nc']],'Kẻ HD ∥ AB cắt AC (đổi vai B và C).'],
['A3','Trọng tâm của tam giác cân và điểm đối xứng của nó','Cho △ABC cân tại A, đường cao AH và đường trung tuyến BE cắt nhau tại G. Trên tia đối của tia EG lấy điểm F sao cho EF = EG.',[
['H là trung điểm của BC; G là trọng tâm △ABC.','','hai trung tuyến · AG = 2/3·AH'],
['GB = GC.','','G thuộc trung trực của BC'],
['CF ∥ AH; CF ⊥ BC; CF = AG.','F','△AEG = △CEF (c.g.c)'],
['FH cắt CG tại K: K là trọng tâm △BCF; BK đi qua trung điểm của CF; GK = 1/3·GF.','K','G là trung điểm của BF'],
['Trên tia đối của tia HG lấy P sao cho HP = HG: CP = BG, CP ∥ BG.','P','(c.g.c)','le'],
['Gọi I là trung điểm của AB, N là trung điểm của AH: GI < (BC + AG)/4; 3BC < 2AC + 4CN.','I, N','bất đẳng thức tam giác · tính chất trọng tâm','nc']],'AH là đường phân giác hoặc trung tuyến; kẻ CF ∥ AH cắt BE tại F.'],
['A4','Hai đoạn bằng nhau trên hai cạnh bên','Cho △ABC cân tại A. Lấy D trên cạnh AC, E trên cạnh AB sao cho AD = AE. BD cắt CE tại I.',[
['BD = CE.','','△ABD = △ACE (c.g.c)'],
['△IBC cân; △IBE = △ICD.','I','hai góc đáy bằng nhau'],
['DE ∥ BC.','','hai góc đồng vị của hai tam giác cân chung đỉnh'],
['AI là tia phân giác góc BAC, AI ⊥ BC; AI đi qua trung điểm M của BC.','M','A và I cùng cách đều B, C'],
['Khi D, E là trung điểm: 2AB + BC > AM + 2BD.','','bất đẳng thức tam giác','nc'],
['Lấy D, E trên tia đối của tia CA, BA (CD = BE): các kết luận trên vẫn đúng.','','làm lại câu 1 đến câu 4']],'D, E là hai trung điểm (BD, CE là trung tuyến), hoặc BD, CE là hai đường phân giác; góc xOy có OA = OC, OB = OD.'],
['A5','Kéo dài trung tuyến của tam giác cân','Cho △ABC cân tại A, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA.',[
['AB ∥ CD; CD = CA (△ACD cân).','D','△ABM = △DCM (c.g.c)'],
['N, P là trung điểm của AB và CD: N, M, P thẳng hàng.','N, P','△BMN = △CMP, hai góc đối đỉnh'],
['E là trung điểm của AC, trên tia BE lấy Q sao cho EQ = EB: AQ ∥ BC, CQ ∥ AB, CQ = CA.','E, Q','(c.g.c)'],
['Trên tia đối của tia BC lấy K sao cho BK = BC: B là trọng tâm △ADK; AB đi qua trung điểm của DK.','K','KB = 2/3·KM'],
['Trên tia đối của tia CA lấy R sao cho CR = CA: CQ đi qua trung điểm của BR.','R','CQ ∥ AB (câu 3) · hai tam giác bằng nhau'],
['Trên tia đối của tia AB lấy S sao cho AS = AB: SC ⊥ BC, SC ∥ AM.','S','hai tam giác cân, tổng ba góc']]],
['A6','Hai đường cao BD, CE cắt nhau ở H','Cho △ABC cân tại A (góc A nhọn). Các đường cao BD, CE cắt nhau tại H.',[
['BD = CE; △ADE cân.','','(ch - gn)'],
['DE ∥ BC.','','hai góc đồng vị'],
['△HBC cân; HD = HE.','H','hai góc phụ với hai góc bằng nhau'],
['AH là tia phân giác góc BAC; AH ⊥ BC; AH là trung trực của DE.','','(ch - cgv), hoặc H là trực tâm'],
['M là trung điểm của BC: A, H, M thẳng hàng.','M','cùng thuộc trung trực của BC'],
['Trên tia đối của tia DB lấy K sao cho DK = DB: △BCK cân; góc ECB = góc DKC.','K','CD là trung trực của BK'],
['HB > BC/2.','','cạnh huyền lớn nhất','le']],'Cho D, E là hình chiếu của B, C; hoặc kẻ DE ∥ BC trước.'],
['A7','Hai đoạn bằng nhau trên đường thẳng chứa đáy','Cho △ABC cân tại A, M là trung điểm của BC. Trên tia đối của tia BC lấy D, trên tia đối của tia CB lấy E sao cho BD = CE. Kẻ BH ⊥ AD tại H, CK ⊥ AE tại K.',[
['△ADE cân.','D, E','△ABD = △ACE (c.g.c), hai góc kề bù'],
['AM là tia phân giác góc DAE.','','M là trung điểm của DE'],
['BH = CK; AH = AK.','H, K','(ch - gn)'],
['HK ∥ BC.','','hai góc đồng vị'],
['HB, KC và AM đồng quy.','I = HB ∩ KC','I cách đều B và C'],
['Kẻ DP ⊥ AB, EQ ⊥ AC; DP cắt EQ tại O: △ODE cân; A, M, O thẳng hàng.','P, Q, O','tương tự câu 5']],'D, E nằm trong cạnh BC với BD = CE.'],
['A8','Một điểm trong, một điểm ngoài đáy (học sinh giỏi)','Cho △ABC cân tại A. Lấy D trên cạnh BC, E trên tia đối của tia CB sao cho BD = CE. Đường vuông góc với BC tại D cắt AB ở M, tại E cắt đường thẳng AC ở N. MN cắt BC tại I.',[
['DM = EN; BM = CN.','','△BDM = △CEN (g.c.g)','nc'],
['I là trung điểm của MN.','I','△DIM = △EIN','nc'],
['BC < MN; chu vi △ABC nhỏ hơn chu vi △AMN.','','hình chiếu ngắn hơn đường xiên','nc'],
['Đường vuông góc với MN tại I cắt đường cao AH tại O: OM = ON, OB = OC, OC ⊥ AC.','O','△OBM = △OCN (c.c.c)','nc'],
['O là điểm cố định khi D thay đổi.','','O là giao của hai đường cố định','nc']]]]},
{id:'B',ten:'Tam giác vuông tại A, phân giác BD, kẻ DE ⊥ BC',nhom:[
['B1','Chuỗi gốc','Cho △ABC vuông tại A (AB < AC), tia phân giác của góc B cắt AC tại D. Kẻ DE ⊥ BC tại E.',[
['△ABD = △EBD; DA = DE; BA = BE.','E','(ch - gn)'],
['BD là đường trung trực của AE.','','B, D cùng cách đều A và E'],
['AD < DC.','','△DEC vuông tại E nên DE < DC'],
['BA < BD < BC; BC − BA > DC − DA.','','góc tù · bất đẳng thức tam giác']],'Cho E trên BC với BE = BA, rồi chứng minh DE ⊥ BC.'],
['B2','Kéo dài ED cắt BA tại F','Cho △ABC vuông tại A (AB < AC), phân giác BD. Kẻ DE ⊥ BC tại E. Đường thẳng ED cắt đường thẳng BA tại F. Gọi M là trung điểm của CF.',[
['AF = EC; DF = DC.','F','△ADF = △EDC (g.c.g)'],
['△BFC cân tại B.','','BA + AF = BE + EC'],
['AE ∥ FC.','','hai góc đồng vị của hai tam giác cân'],
['BD ⊥ FC; B, D, M thẳng hàng.','M','B, D, M cùng thuộc trung trực của FC'],
['Chiều ngược: trên tia đối của tia AB lấy F sao cho AF = EC. Chứng minh E, D, F thẳng hàng.','','hai góc kề có tổng 180°'],
['So sánh DF với DE; EC với DF.','','cạnh huyền lớn nhất'],
['K là trung điểm của BC, FK cắt BD tại G: GF = 2GK.','K, G','G là trọng tâm △BFC','le'],
['AB > (FE − EC)/2; AD + AF > CF/2.','','bất đẳng thức tam giác','nc']],'Cho F trên tia BA với BF = BC.'],
['B3','Thêm đường cao AH','Cho △ABC vuông tại A (AB < AC), phân giác BD, DE ⊥ BC tại E. Kẻ đường cao AH, AH cắt BD tại I.',[
['AH ∥ DE.','H','cùng vuông góc với BC'],
['AE là tia phân giác góc HAC.','','△DAE cân, góc so le trong'],
['△AID cân (AI = AD).','I','hai góc phụ với hai góc bằng nhau'],
['IE ∥ AC.','','△ABI = △EBI (c.g.c)'],
['HE < EC; AB + AC < BC + AH.','','điểm trên phân giác, đường vuông góc · bất đẳng thức tam giác'],
['Trên tia đối của tia HA lấy K sao cho HK = HA: EK = EA; với M = BD ∩ AE, KM cắt BC tại trọng tâm △AKE.','K, M','hai trung tuyến EH và KM']]],
['B4','Trường hợp góc B bằng 60°','Cho △ABC vuông tại A, góc B = 60°, phân giác BD, DE ⊥ BC tại E. Kẻ CK ⊥ BD tại K, CK cắt BA tại F.',[
['△ABE đều.','','tam giác cân có góc 60°'],
['△DBC cân; E là trung điểm của BC; BC = 2AB.','','góc DBC = góc DCB = 30°'],
['DC > AB.','','DC = DB, cạnh huyền của △ABD'],
['△FBC đều; F, D, E thẳng hàng.','K, F','ba đường cao đồng quy']],'Cho góc C = 30°.'],
['B5','Kẻ thêm đường qua E hoặc qua A','Cho △ABC vuông tại A (AB < AC), phân giác BD, DE ⊥ BC tại E. Đường thẳng qua E vuông góc với AE cắt AC tại K.',[
['EK ∥ BD; △DEK cân; DK < BE.','K','cùng vuông góc với AE · góc so le trong, đồng vị'],
['D là trung điểm của AK. Kẻ qua A đường thẳng song song với BD cắt ED tại N: D là trung điểm của EN.','N','DA = DE = DK'],
['M = BD ∩ AE, I là trung điểm của EK: AI, KM, ED đồng quy.','M, I','ba trung tuyến của △AEK'],
['Trên tia đối của tia DB lấy P sao cho DP = DB. Đường vuông góc với AC kẻ từ P cắt AC tại N, cắt BC tại Q: PN = AB; △QBP cân; EN ∥ BD; AE ⊥ EN.','P, N, Q','(ch - gn) · tam giác cân','nc']]],
['B6','Phân giác của góc HAC','Cho △ABC vuông tại A (AB < AC), đường cao AH. Tia phân giác góc HAC cắt BC tại D. Kẻ DE ⊥ AC tại E. ED cắt đường thẳng AH tại K.',[
['△AHD = △AED; AD là đường trung trực của HE.','E','(ch - gn)'],
['DH < DC.','','DH = DE'],
['DK = DC; △AKC cân.','K','△DHK = △DEC (g.c.g)'],
['I là trung điểm của KC: A, D, I thẳng hàng.','I','cùng thuộc trung trực của KC'],
['△BAD cân tại B.','','hai góc phụ với hai góc bằng nhau'],
['Phân giác góc BAH cắt BC tại M: CA = CM; MD = AB + AC − BC.','M','dùng câu 5 cho cả hai phía','nc']],'Cho E trên AC với AE = AH, kẻ DE ⊥ AC. Bốn câu đầu chính là B2 áp dụng cho △AHC, chỉ đổi tên điểm.']]},
{id:'C',ten:'Tam giác thường có đường phân giác',nhom:[
['C1','Phân giác AD, lấy AE = AB trên cạnh AC','Cho △ABC có AB < AC, phân giác AD. Trên cạnh AC lấy E sao cho AE = AB. ED cắt đường thẳng AB tại F.',[
['△ABD = △AED; DB = DE.','E','(c.g.c)'],
['AD ⊥ BE; AD là đường trung trực của BE.','','A, D cùng cách đều B và E'],
['DB < DC.','','góc DEC là góc ngoài của △ADE, lớn hơn góc C'],
['△DBF = △DEC; AF = AC.','F','(g.c.g)'],
['AD ⊥ FC; AD là trung trực của FC; BE ∥ FC.','','tam giác cân AFC'],
['Chiều ngược: lấy F trên tia AB sao cho AF = AC. Chứng minh F, D, E thẳng hàng.','','hai góc kề có tổng 180°'],
['I = AD ∩ BE, G trên AI với AG = 2/3·AI, K trên tia AI với GK = GA: G là trọng tâm △ABE; GB = EK.','I, G, K','tính chất trọng tâm · (c.g.c)'],
['DC − DB < AC − AB; CF − BE < 2(AC − AB).','','bất đẳng thức tam giác','nc']]],
['C2','Một điểm trên tia phân giác, hai hình chiếu','Cho góc nhọn xOy có tia phân giác Oz, M trên Oz. Kẻ MA ⊥ Ox tại A, MB ⊥ Oy tại B. BM cắt Ox tại D, AM cắt Oy tại E.',[
['MA = MB; OA = OB.','','(ch - gn)'],
['OM là đường trung trực của AB.','','O, M cùng cách đều A và B'],
['MD = ME; △ODE cân.','D, E','△MAD = △MBE (g.c.g)'],
['N là trung điểm của DE: O, M, N thẳng hàng.','N','cùng thuộc trung trực của DE']],'Cho tam giác ABC, phân giác AD, hai hình chiếu của D.'],
['C3','Giao điểm ba đường phân giác','Cho △ABC, các tia phân giác của góc A và góc C cắt nhau tại I. Kẻ ID ⊥ BC, IE ⊥ AC, IF ⊥ AB.',[
['ID = IE = IF; CD = CE; BI là tia phân giác góc B.','D, E, F','điểm cách đều hai cạnh'],
['Khi AB < AC < BC: trên đoạn DC lấy P sao cho DP = AE, AP cắt DE tại K. Chứng minh K là trung điểm của AP.','P, K','kẻ qua P đường song song với AC','nc'],
['B, I, K thẳng hàng.','','BA = BP','nc']]]]},
{id:'D',ten:'Tam giác vuông tại A, lấy D trên tia đối của tia AB với AD = AB',nhom:[
['D1','Hai trung tuyến CA và BM của △BCD','Cho △ABC vuông tại A. Trên tia đối của tia AB lấy D sao cho AD = AB. Gọi M là trung điểm của CD, BM cắt AC tại G.',[
['△CBD cân tại C; CA là tia phân giác góc BCD.','D','(c.g.c)'],
['Trên tia đối của tia MB lấy E sao cho ME = MB: DE = BC; BC + BD > BE.','M, E','(c.g.c) · bất đẳng thức tam giác'],
['G là trọng tâm △BCD; CG = 2/3·CA.','G','hai trung tuyến'],
['DG đi qua trung điểm của BC.','','trung tuyến thứ ba','le'],
['AE cắt DM tại H: BC = 6HM.','H','H là trọng tâm △BDE'],
['Đường trung trực của AC cắt CD tại Q: B, G, Q thẳng hàng.','Q','Q là trung điểm của CD'],
['Qua A kẻ đường thẳng song song với CD, cắt BC tại K: D, G, K thẳng hàng.','K','K là trung điểm của BC','le']]],
['D2','Các đường vuông góc với hai cạnh CB, CD','Cho △ABC vuông tại A. Trên tia đối của tia AB lấy D sao cho AD = AB. Kẻ AK ⊥ BC tại K, AH ⊥ CD tại H. Kẻ BE ⊥ CD tại E, BE cắt CA tại I, kẻ IF ⊥ BC tại F.',[
['AK = AH; △CHK cân; HK ∥ BD.','K, H','A thuộc tia phân giác góc BCD'],
['HA cắt BC tại N, KA cắt CD tại P, O là trung điểm của NP: C, A, O thẳng hàng.','N, P, O','cùng thuộc trung trực của NP','le'],
['△CEF cân; EF ∥ BD.','E, I, F','I thuộc tia phân giác góc BCD'],
['IE < IB.','','IE = IF, đường vuông góc ngắn hơn đường xiên'],
['Tìm điều kiện của △ABC để △BEF cân tại F (đáp số: góc ABC = 60°).','','BE vừa là phân giác vừa là đường cao của △BCD','nc']]]]},
{id:'E',ten:'Tam giác vuông tại A, đường cao AH, lấy điểm đối xứng qua H',nhom:[
['E1','Lấy D trên tia HC sao cho HD = HB','Cho △ABC vuông tại A (AB < AC), đường cao AH. Trên tia HC lấy D sao cho HD = HB. Kẻ CE ⊥ AD tại E. AH cắt CE tại K.',[
['△ABD cân.','D','(c.g.c)'],
['Góc DAH = góc ACB.','','cùng phụ với hai góc bằng nhau'],
['CB là tia phân giác góc ACE.','E','hai góc phụ với hai góc bằng nhau'],
['KD ∥ AB.','K','D là trực tâm △ACK'],
['AC > CD.','','góc ADC là góc tù'],
['Khi góc C = 30°: △ABD đều; D là trung điểm của BC; AH = CE; EH ∥ AC.','','tam giác cân có góc 60°']]],
['E2','Lấy M đối xứng với A qua H','Cho △ABC vuông tại A (AB < AC), đường cao AH. Trên tia đối của tia HA lấy M sao cho HM = HA. Đường thẳng qua A vuông góc với MC cắt BC tại N.',[
['△ACM cân; BC là đường trung trực của AM.','M','(c.g.c)'],
['Góc BMC = 90°.','','△BAC = △BMC (c.c.c)'],
['HN = HB; MN ∥ AB. Kẻ MP ∥ AC (P thuộc BC): HP = HC.','N, P','N là trực tâm △ACM'],
['MC < BC.','','cạnh huyền lớn nhất']]]]},
{id:'F',ten:'Kéo dài đường trung tuyến',nhom:[
['F1','Kéo dài trung tuyến AM của tam giác thường','Cho △ABC có AB < AC, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA.',[
['△AMB = △DMC; AB = CD; AB ∥ CD.','D','(c.g.c)'],
['AB + AC > 2AM.','','bất đẳng thức tam giác trong △ACD'],
['Góc BAM > góc CAM.','','góc đối diện cạnh lớn hơn trong △ACD'],
['Một đường thẳng qua M cắt AB tại I, cắt CD tại K: M là trung điểm của IK.','I, K','(g.c.g)'],
['P, Q là trung điểm của BD và AC; AP, DQ cắt BC tại R, S: BR = RS = SC.','P, Q, R, S','trọng tâm △ABD và △ACD'],
['N là trung điểm của AC, NM cắt BD tại K, I là trung điểm của AK, E là trung điểm của AB: AM, NI, CE đồng quy.','N, K, I, E','hai tam giác có chung trọng tâm','nc'],
['H, K là hình chiếu của B, C trên đường thẳng AM: BH = CK; MH = MK; BK ∥ CH.','H, K','(ch - gn)']]],
['F2','Kéo dài hai đường trung tuyến','Cho △ABC, E là trung điểm của AC, F là trung điểm của AB, BE cắt CF tại G. Trên tia đối của tia EB lấy P sao cho EP = EB, trên tia đối của tia FC lấy Q sao cho FQ = FC.',[
['AP = BC, AQ = BC; AP ∥ BC, AQ ∥ BC.','P, Q','(c.g.c)'],
['P, A, Q thẳng hàng; A là trung điểm của PQ.','','hai đường cùng đi qua A và song song với BC'],
['BQ ∥ AC, CP ∥ AB. PC cắt QB tại R: AR, BP, CQ đồng quy.','R','trọng tâm'],
['D là trung điểm của BC. Trên tia đối của tia DG lấy K, trên tia đối của tia EG lấy H sao cho DK = DG, EH = EG: G là trung điểm của AK; AH = BK, AH ∥ BK.','D, K, H','AG = 2GD','le']]],
['F3','Kẻ hai đường song song để dựng lại trung tuyến','Cho △ABC, trung tuyến AD. Qua D kẻ đường thẳng song song với AB, qua B kẻ đường thẳng song song với AD, hai đường này cắt nhau tại E. AE cắt BD tại I.',[
['△ABD = △EDB; DE = AB.','E','(g.c.g)'],
['I là trung điểm của AE và BD.','I','(g.c.g)'],
['D là trọng tâm △ACE. K là trung điểm của CE: A, D, K thẳng hàng.','K','CD = 2/3·CI'],
['AB + AD > 2AI.','','bất đẳng thức tam giác trong △ADE','le']]],
['F4','Tam giác vuông, kéo dài trung tuyến BM','Cho △ABC vuông tại A, M là trung điểm của AC. Trên tia đối của tia MB lấy D sao cho MD = MB.',[
['CD = AB; CD ⊥ AC; CD ∥ AB.','D','(c.g.c)'],
['BC > CD; AB + BC > 2BM.','','cạnh huyền · bất đẳng thức tam giác'],
['Góc ABM > góc CBM.','','góc đối diện cạnh lớn hơn trong △BCD'],
['K trên BM với BK = 2/3·BM, AK cắt BC tại N, DN cắt AC tại G: AC = 6MG.','K, N, G','trọng tâm △ABC và △BCD'],
['Trên tia đối của tia CA lấy E sao cho CE = CA, BC cắt DE tại I: I là trung điểm của DE.','E, I','(g.c.g)'],
['H, K là hình chiếu của A, C trên BM: MH = MK; BH + BK = 2BM.','H, K','(ch - gn)']]],
['F5','Lấy đối xứng hai đỉnh qua đỉnh A','Cho △ABC. Trên tia đối của tia AB lấy M sao cho AM = AB, trên tia đối của tia AC lấy N sao cho AN = AC.',[
['△AMN = △ABC.','M, N','(c.g.c)'],
['MN ∥ BC; NB = MC.','','góc so le trong'],
['I trên BC, IA cắt MN tại K: A là trung điểm của IK.','I, K','(g.c.g)']]],
['F6','Tam giác vuông, trung tuyến AM ứng với cạnh huyền','Cho △ABC vuông tại A, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA. Kẻ MH ⊥ AC tại H.',[
['CD ⊥ AC; △ABC = △CDA.','D','(c.g.c)'],
['AM = BC/2.','','AD = BC'],
['Trên tia đối của tia MH lấy K sao cho MK = MH: BK ∥ AC, BK = AH. H là trung điểm của AC.','H, K','(c.g.c) · △MAC cân'],
['BH cắt AM tại G, I là trung điểm của AB: C, G, I thẳng hàng; AD = 3AG.','G, I','trọng tâm △ABC'],
['N là trung điểm của AC: NB = ND. BN cắt AD tại E, DN cắt BC tại F: △NEF cân.','N, E, F','(c.g.c) · (g.c.g)'],
['GA + GC > GB.','','bất đẳng thức tam giác · tính chất trọng tâm','nc'],
['Kẻ BP ⊥ AD, CQ ⊥ AD: BP = CQ; AP + AQ = BC.','P, Q','(ch - gn)','nc']]]]},
{id:'G',ten:'Đường trung trực và trực tâm',nhom:[
['G1','Lấy đối xứng chân đường cao qua hai cạnh','Cho △ABC nhọn, đường cao AH. Lấy D, E sao cho AB là đường trung trực của HD, AC là đường trung trực của HE. DE cắt AB, AC tại M, N.',[
['AD = AE (△ADE cân).','D, E','tính chất đường trung trực'],
['Góc DAE = 2·góc BAC.','','hai tam giác cân AHD, AHE'],
['HA là tia phân giác góc MHN.','M, N','△AMD = △AMH (c.c.c)'],
['BN ⊥ AC; CM ⊥ AB; AH, BN, CM đồng quy.','','phân giác trong và ngoài của △HMN','nc'],
['H chạy trên BC: tìm vị trí để DE ngắn nhất.','','△ADE cân có góc ở đỉnh không đổi','nc']]],
['G2','Hai đường cao và trực tâm','Cho △ABC nhọn, các đường cao AD, BE cắt nhau tại H.',[
['CH ⊥ AB; góc BAD = góc BCH.','H','ba đường cao đồng quy'],
['Nếu AD = BE thì △ABC cân tại C.','','(ch - cgv)'],
['Khi đó CH là đường trung trực của AB.','','tam giác cân'],
['Khi đó DE ∥ AB.','','hai góc đồng vị'],
['Chứng minh ba đường thẳng đồng quy bằng cách nhận ra ba đường cao của một tam giác.','','ba đường cao đồng quy']]],
['G3','Giao điểm các đường trung trực','Cho △ABC có góc A tù. Đường trung trực của AB và của AC cắt nhau tại O, lần lượt cắt BC tại M, N.',[
['OA = OB = OC.','O','tính chất đường trung trực'],
['AO là tia phân giác góc MAN; tính góc MAN theo góc A.','M, N','△OAM = △OBM (c.c.c), △OBC cân']]]]},
{id:'I',ten:'Học sinh giỏi: tam giác vuông cân và góc gấp đôi',nhom:[
['I1','Vẽ ra ngoài hai tam giác vuông cân','Cho △ABC nhọn. Vẽ ra phía ngoài △ABD vuông cân tại A và △ACE vuông cân tại A. Gọi M là trung điểm của BC, AH là đường cao.',[
['CD = BE.','D, E','△ADC = △ABE (c.g.c)','nc'],
['CD ⊥ BE.','','hai tam giác có một cặp góc bằng nhau, một cặp góc đối đỉnh','nc'],
['DE = 2AM; AM ⊥ DE.','M','kéo dài AM một đoạn bằng chính nó','nc'],
['AH đi qua trung điểm của DE.','','kẻ DP, EQ vuông góc với AH','nc'],
['Vẽ △ABE vuông cân tại B ra phía ngoài. Trên tia đối của tia AH lấy F sao cho AF = BC: BF = CE, BF ⊥ CE.','E, F','(c.g.c)','le']]],
['I2','Tam giác vuông cân, hai hình chiếu bằng nhau','Cho △ABC vuông cân tại A, M là trung điểm của BC. D là một điểm trên BC. Kẻ BH ⊥ AD, CK ⊥ AD.',[
['△AMB vuông cân; MA = MB = MC.','','tam giác vuông cân'],
['BH = AK.','H, K','△ABH = △CAK (ch - gn)'],
['MH = MK; △MHK vuông cân.','','△MBH = △MAK (c.g.c)','nc'],
['Đường vuông góc với AD tại A cắt đường vuông góc với BC tại B và C ở E, F: △DEF vuông cân; EF ≥ BC.','E, F','(g.c.g) · hình chiếu','nc'],
['P trên AB, Q trên AC, MP ⊥ MQ: MP + MQ ≥ AP + AQ.','P, Q','△BMP = △AMQ, đường vuông góc ngắn nhất','nc']]],
['I3','Góc B gấp đôi góc C','Cho △ABC nhọn có góc B = 2·góc C, đường cao AH. Trên tia đối của tia BA lấy M sao cho BM = BH. MH cắt AC tại D.',[
['△BHM cân; góc AMH = góc ACB; △DHC cân.','M, D','góc ngoài','nc'],
['D là trung điểm của AC.','','△DAH cân','nc'],
['AM = HC.','','lấy điểm đối xứng với B qua H','nc'],
['BD < (AB + BC)/2.','','kéo dài trung tuyến BD','nc'],
['Phân giác góc A cắt BC tại I: AC = AB + BI.','I','lấy E trên AC với AE = AB','nc']]]]}]
// Thùy 19/12: nhóm có nhiều nhất 1 đề kì hỏi gộp vào "Mô hình khác", đứng sau F. Mã nhóm giữ nguyên để khớp xep.txt, đánh số lại khi viết sổ tay
export const KHAC=['C2','F2','F3','G1','G2','G3']
const mo=GOC.map(m=>({...m,nhom:m.nhom.filter(n=>!KHAC.includes(n[0]))})).filter(m=>m.nhom.length)
mo.splice(mo.findIndex(m=>m.id==='I'),0,{id:'K',ten:'Mô hình khác',nhom:GOC.flatMap(m=>m.nhom).filter(n=>KHAC.includes(n[0]))})
export const MO_HINH=mo
// Thùy 19/12: chỉ tính bài Hình từ 3 ý. Nhóm H không còn là nhóm của sổ tay (chỉ còn xuất hiện như ý mở đầu của bài dài), giữ lại để dịch mã H trong xep.txt
export const MO_DAU={id:'H',ten:'So sánh góc, cạnh, đường xiên; bất đẳng thức tam giác (nền, học trước)',nhom:[
['H1','Góc và cạnh đối diện','Cho tam giác biết số đo góc hoặc độ dài cạnh.',[
['Biết hai góc, so sánh ba cạnh.','','tổng ba góc · cạnh đối diện góc lớn hơn'],
['Biết ba cạnh, so sánh ba góc.','','góc đối diện cạnh lớn hơn'],
['Tam giác cân biết một góc: tính góc còn lại rồi so sánh cạnh.','','tam giác cân']]],
['H2','Đường vuông góc và đường xiên','Cho một điểm nằm ngoài một đường thẳng, kẻ đường vuông góc và các đường xiên.',[
['Chỉ ra đường ngắn nhất (cả bài thực tế).','','đường vuông góc ngắn hơn đường xiên'],
['So sánh hai đường xiên qua hình chiếu.','','hình chiếu lớn hơn thì đường xiên lớn hơn'],
['So sánh tổng hai đoạn bằng cách cộng hai bất đẳng thức.','','cộng từng vế','le']]],
['H3','Bất đẳng thức tam giác','Cho ba độ dài, hoặc một điểm trong tam giác.',[
['Ba độ dài đã cho có là ba cạnh của một tam giác không?','','bất đẳng thức tam giác'],
['Biết hai cạnh, cạnh thứ ba là số nguyên: tìm cạnh thứ ba.','','hiệu < cạnh < tổng'],
['Tam giác cân biết hai độ dài: tìm cạnh bên, tính chu vi.','','xét hai trường hợp'],
['O nằm trong △ABC: OA + OC < AB + BC.','kéo dài AO','bất đẳng thức tam giác hai lần','nc'],
['Tìm điểm trên đường thẳng để tổng hai khoảng cách nhỏ nhất.','điểm đối xứng','trung trực · bất đẳng thức tam giác','nc']]]]}
export const HOI=[
['Chín mô hình (A đến I) và các nhóm bên dưới đã đúng ý chưa?','Đề xuất: giữ nguyên.'],
['Chín câu nhãn "chuyển sách bài tập" (mỗi câu chỉ một bài hỏi, không câu nào sau dùng lại) có bỏ khỏi sổ tay không?','Đề xuất: bỏ khỏi sổ tay, bài gốc vẫn nằm trong sách bài tập.'],
['Bốn câu đầu của B6 chính là B2 đổi tên điểm. Giữ riêng hay gộp?','Đề xuất: giữ riêng vì học sinh khó nhận ra; lời giải chỉ rõ về B2.'],
['Mô hình I và nhóm A8 (học sinh giỏi) in chung hay để phần riêng cuối sổ?','Đề xuất: để phần riêng cuối sổ, ghi nâng cao.'],
['Thứ tự dạy H → A → B → C → D → E → F → G → I có hợp không?','Đề xuất: theo thứ tự này. H là kiến thức giữa kì, G cần đủ bốn loại đường đồng quy.']]
