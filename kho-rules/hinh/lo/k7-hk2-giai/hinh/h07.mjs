// Hình lời giải trạm h07.
import { mid, ch, gl, dx, tren, song, vg, pg } from '../may-lg.mjs'

// a023.c: hình đặc biệt ABC vuông tại A có góc B = 30 độ (đúng điều kiện tìm được), để các dòng giả sử DK = BH đúng trên hình.
const dacBiet = () => {
  const r3 = Math.sqrt(3), H = [0, 0], B = [-3, 0], C = [1, 0], A = [0, r3], D = [0, -r3], K = mid(A, B), G = gl(D, K, B, C), L = mid(B, D)
  return { A, B, C, H, D, K, G, L }
}

export const LG = {
  'a217.a': ['x:AHB h:AHD *ABC !*ABD AH v:AHB v:AHD 1:HB,HD !2:AB,AD,BD'],
  'a217.b': ['x:AHD h:CED *ABC AE CE !AH v:AHD v:CED 1:DA,DC g1:ADH,CDE !2:AH,CE'],
  'a217.c': ['*ABC AE CE !EH 1:DH,DE !g1:DHE,DCA'],
  'a197.a': ['x:AHB h:AHD *ABC AD AH v:AHB v:AHD 1:HB,HD !2:AB,AD'],
  'a197.b': ['*ABC AF AE CF !DF v:BAC v:AHB v:AEC'],
  'a197.c': ['x:HAB h:HFD *ABC AF BF DF v:AHB 1:HB,HD 2:HA,HF !g1:ABH,FBH'],
  'a197.d': ['x:AHD h:CED *ABC AH CE v:BAC v:AHD v:CED 1:DA,DC 2:HB,DH,DE !AE'],
  'a097.a': ['*ABC v:ACB !AB'],
  'a097.b': ['*ABC !CH !CA !CB v:CHA'],
  'a097.c': ['x:CHD h:CHB *ABC CH CD v:CHA 1:HD,HB 2:CD,CB g2:CDH,CBH !g1:ADC'],
  'a097.d': ['*ABC CD BE DE !CE 1:HD,HB 2:CB,CD 3:EB,ED v:CHA'],
  'a023.a': ['x:CAH h:CDH *ABC AD CD v:BAC v:AHB 1:HA,HD !2:CA,CD'],
  'a023.b': ['*ABC AD !CD !BC v:BAC v:AHB 1:HA,HD'],
  'a023.c': ['*ABC AD BD !DK !BH ~AL v:AHB 1:HA,HD 2:KA,KB 3:LB,LD !g1:ABC .G', dacBiet, '', '', 'Ý tìm điều kiện: hình vẽ đúng ở trường hợp tìm được (góc B bằng 30 độ), hình khác dáng không có DK = BH'],
  'a311.a': ['*ABC v:BAC !g1:ABC !g2:ACB'],
  'a311.b': ['x:AHB h:MHB *ABC AM BM v:BAC v:AHB 1:HA,HM !2:AB,MB'],
  'a311.c': ['x:BAC h:BMC *ABC AM BM CM v:BAC v:AHB 1:HA,HM 2:BA,BM 3:CA,CM !v:BMC'],
  'a311.d': ['x:HAB h:HMN = /MN !MN v:BMC 2:HB,HN !g1:HAB,HMN'],
  'a299.a': ['x:AHC h:MHC *ABC AM CM v:BAC v:AHB 1:HA,HM'],
  'a299.b': ['x:HMD h:HAC = /Mx MD !AM 2:HD,HC'],
  'a335.a': ['*ABC !AB !AC g1:ABC g2:ACB'],
  'a335.b': ['x:ABH h:DBH *ABC AD BD v:AHB 1:HA,HD !g1:ABH,DBH'],
  'a335.c': ['*ACD CH !AM v:AHC 1:HA,HD 2:MC,MD .G'],
  'a226.a': ['x:ABM h:DCM *ABC AD BD CD 1:MB,MC 2:MA,MD'],
  'a226.b': ['x:AMC h:DMB *ABC AD BD CD 1:MB,MC 2:MA,MD !g1:MAC,MDB'],
  'a226.c': ['x:ABM h:DCM *ABC AD CD 1:AB,CD !g1:BAM,CDM !g2:CAM'],
  'a225.a': ['x:EHI h:FKI *DEF DK EH FK v:EHD v:FKD 1:IE,IF !2:IH,IK', null, 'I:60'],
  'a225.b': ['x:IEK h:IFH *DEF DK EK HF 1:IE,IF 2:IH,IK !3:EK,HF !g1:IEK,IFH', null, 'I:60 H:60'],
  'a225.c': ['x:IDE h:INF *DEF DI ~IN ~FN !DE !DF 1:IE,IF 2:ID,IN', ({ D, I }) => ({ N: dx(D, I) })],
  'a171.a': ['x:AMB h:NMC *ABC AN CN 1:MB,MC 2:MA,MN !3:AB,CN'],
  'a171.b': ['x:MKC h:IKA *ABC MI AI 1:KA,KC !2:KM,KI'],
  'a171.c': ['x:HIC h:HNM *ABC AN NI ~IC AI MI .K 1:IC,NM !2:HI,HN'],
  'a004.a': ['*ABC !AB !AC g1:ABC g2:ACB'],
  'a004.b': ['x:AMB h:DMC *ABC AD CD 1:MB,MC 2:MA,MD !3:AB,CD !AC !AD'],
  'a004.c': ['*ABC AD CD AN 1:MB,MC 2:MA,MD 3:NC,ND !CK'],
  'a040.a': ['x:ADC h:MDB *ABC AM BM 1:DB,DC 2:DA,DM !g1:DAC,DMB'],
  'a040.b': ['x:DCN h:DBK *ABC AM BM NK 1:DB,DC !2:DN,DK g1:DCN,DBK'],
  'a040.c': ['*ABC AD CE NI NK AK 1:DB,DC 2:DN,DK 3:IA,IK 4:EA,EB !AD !CE !NI .G', ({ A, D, C, E }) => ({ G: gl(A, D, C, E) })],
  'a135.a': ['x:MAB h:MCD *ABC BD CD v:BAC !v:ACD 1:MA,MC 2:MB,MD !3:AB,CD'],
  'a135.b': ['x:MAB h:MCD *ABC BD CD v:BAC 1:MA,MC 2:MB,MD 3:AB,CD !g1:ABM,CDM !g2:CBM'],
  'a135.c': ['*ABC BD CD DE v:BAC 1:MA,MC 2:MB,MD 3:EB,EC !CI'],
}
