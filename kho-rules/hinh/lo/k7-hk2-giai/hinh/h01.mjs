// Hình lời giải trạm h01 (nhóm A1, A2 — tam giác cân).
import { mid, ch, dx } from '../may-lg.mjs'
export const LG = {
  'a223.a': ['x:ABH h:ACH *ABC AH v:AHB v:AHC 1:AB,AC'],
  'a223.b': ['*ABC AH v:AHB !1:HB,HC'],
  'a223.c': ['x:MHB h:MHC *ABC AH MB MC v:AHB v:AHC 1:HB,HC !2:MB,MC !g1:BMH,CMH'],
  'a223.d': ['*ABC AH !MB !AB v:AHB'],

  'a021.a': ['x:ABM h:ACM *ABC AM 1:AB,AC 2:MB,MC'],
  'a021.b': ['x:AEM h:AFM *ABC AM ME MF v:MEA v:MFA g1:EAM,FAM !1:ME,MF !AM'],
  'a021.c': ['x:AMI h:AMK *ABC !AM FI EK BI CK !IK g1:IAM,KAM g2:AMI,AMK'],

  'a042.a': ['x:ADE h:ADF *ABC AD DE DF v:DEA v:DFA g1:EAD,FAD'],
  'a042.b': ['*ABC !AD DE DF !EF v:DEA v:DFA 1:AE,AF 2:DE,DF'],
  'a042.c': ['*ABC AD DE BH !CI !DE v:ADB v:BHA v:DEA 1:AB,AC g1:BAD,CAD'],

  'dc24.5.a': ['x:ABM h:ACM *ABC AM 1:AB,AC 2:MB,MC'],
  'dc24.5.b': ['x:BHM h:CKM *ABC AM MH MK v:MHA v:MKA 1:MB,MC g1:HBM,KCM !2:BH,CK'],
  'dc24.5.c': ['*ABC MH BP v:MHA v:BPA g1:ABC,ACB !IB !IM !g2:IBM,IMB'],

  'a166.a': ['x:AMB h:AMC *ABC AM 1:AB,AC 2:MB,MC'],
  'a166.b': ['x:AEM h:AFM *ABC AM ME MF v:MEA v:MFA g1:EAM,FAM !1:AE,AF !2:ME,MF !EF'],
  'a166.c': ['x:ABD h:ACD *ABC !AD BD CD v:ABD v:ACD 1:AB,AC 2:MB,MC !3:DB,DC'],

  'a308.a': ['x:ABM h:ACM *ABC BM CM AM v:ABM v:ACM 1:AB,AC'],
  'a308.b': ['*ABC BM CM AM v:ABM v:ACM 1:AB,AC !2:MB,MC'],
  'a308.c': ['*ABC BM CM !AM 1:AB,AC 2:MB,MC 3:IB,IC'],

  'a210.a': ['x:ABH h:ACH *ABC AH v:AHB v:AHC 1:AB,AC !g1:BAH,CAH !2:HB,HC'],
  'a210.b': ['x:AMH h:ANH *ABC AH HM HN MN v:HMA v:HNA g1:MAH,NAH !1:AM,AN'],
  'a210.c': ['x:BHM h:BHP *ABC AH HM HN HP BP MP v:HMA v:HNA 1:HM,HN,HP !g1:MHB,PHB g2:AHM,AHN !2:BM,BP !BC'],
  'a210.d': ['*ABC HM HN HP MP NK !AH !MN !DP v:AHB 1:HN,HP 2:KM,KP 3:IM,IN .I', ({ M, N }) => ({ I: mid(M, N) })],

  'a001.a': ['x:ABD h:ACD *ABC AD 1:AB,AC 2:DB,DC !g1:BAD,CAD'],
  'a001.b': ['x:AMD h:AND *ABC AD DM DN MN v:DMA !v:DNA 1:AM,AN g1:MAD,NAD'],
  'a001.c': ['x:KNE h:KCD *ABC AD DM DN DE !MN !NE v:ADB 1:AM,AN 2:KN,KC 3:KD,KE'],

  'dc25.4.a': ['x:AHB h:AHC *ABC AH 1:HB,HC 2:AB,AC'],
  'dc25.4.b': ['x:BMH h:CNH *ABC HM HN v:HMA v:HNA 1:HB,HC g1:MBH,NCH !2:HM,HN'],
  'dc25.4.c': ['*ABC !AH HM HN !MN !BC v:HMA v:HNA v:AHB 1:HM,HN 2:AM,AN'],
  'dc25.4.d': ['*ABC BE CF AI HE HF HM HN EF MN MI NI v:HMA v:HNA 1:IE,IF,IM,IN !g1:NMH,IMH !g2:MIH,NIH', ({ E, F }) => ({ J: mid(E, F) }), '', 'J', 'đề ngầm định góc A nhọn: A vuông thì HN song song AB, không có E, F; A tù thì H nằm ngoài tam giác MNI, không còn là điểm cách đều ba cạnh theo nghĩa giao ba đường phân giác'],

  'a228c.a': ['x:AHB h:AHC *ABC AH v:AHB v:AHC 1:AB,AC !2:HB,HC'],
  'a228c.b': ['*ABC AH HN !BH !HN !HC v:AHB v:HNA 1:HB,HC'],
  'a228c.c': ['*ABC AH HD v:AHB g1:BAH,CAH g2:ABC,ACB !HD !1:DA,DB,DH'],

  'a118.a': ['x:ABM h:ACM *ABC AM g1:BAM,CAM 1:AB,AC'],
  'a118.b': ['*ABC AM MK g1:BAM,CAM g2:ABC,ACB !1:KA,KM,KB'],
  'a118.c': ['x:AEF h:CEB *ABC AM CK BE .H ~EF ~AF !AB !BC 1:EA,EC 2:EB,EF 3:KA,KB 4:MB,MC', ({ B, E }) => ({ F: dx(B, E) })],

  'a255.a': ['x:AHB h:AHC *ABC AH v:AHB v:AHC 1:AB,AC'],
  'a255.b': ['*ABC AH HD v:AHB g1:BAH,CAH !1:DA,DH'],
  'a255.c': ['*ABC AH HD CD !BE v:AHB 1:DA,DH,DB 2:HB,HC 3:EA,EC g1:ABC,ACB .G'],
  'a255.d': ['x:AEF h:CEB *ABC AH CD BE ~EF ~AF !BG !AH 1:EA,EC 2:EB,EF v:AHB', ({ B, E }) => ({ F: dx(B, E) })],

  'a298.a': ['x:ABD h:ACD *ABC AD g1:BAD,CAD 1:AB,AC'],
  'a298.b': ['*ABC AD HE DE v:EHC 1:HD,HC !2:ED,EC'],
  'a298.c': ['*ABC !AD !BE DE v:ADC 1:DB,DC 2:EA,ED,EC g1:EDC,ECD .G'],

  'a329.a': ['x:ABM h:ACM *ABC AM 1:AB,AC 2:MB,MC'],
  'a329.b': ['x:NMB h:NMC *ABC AM BN CN v:AMB v:AMC 1:MB,MC !2:NB,NC'],
  'a329.c': ['*ABC BN CH BH HM !CI 1:NC,NH 2:MB,MC 3:IB,IH .K'],
}
