// Hình lời giải 5 bài mẫu. Mỗi ý: nét [, điểm thêm, đặt tên, tên không vẽ]. x: / h: tô nền hai tam giác bằng nhau, ! đỏ = điều chứng minh, ~ đường kẻ thêm.
import { gl } from '../may-lg.mjs'
export const LG = {
  'a245.a': ['x:ABD h:ACE *ABC BD CE v:BDA v:CEA 1:AB,AC'],
  'a245.b': ['*ABC BD CE !DE v:BDA v:CEA !1:AD,AE'],
  'a245.c': ['x:AEH h:ADH *ABC BD CE DE !AH v:BDA v:CEA 1:AD,AE 2:HD,HE'],
  'a245.d': ['*ABC BK CE CK v:BDC v:CEB 1:DB,DK !g1:ECB,DBC,DKC'],
  'a221.a': ['x:AEB h:HEB *ABC BE EH v:BAC v:EHB g1:ABE,CBE'],
  'a221.b': ['*ABC !BE EH AH v:BAC v:EHB 1:BA,BH 2:EA,EH'],
  'a221.c': ['*ABC BE !EH !EK AK v:BAC v:EHB 1:EA,EH'],
  'a221.d': ['x:AEK h:HEC *ABC !BE HK AK CK v:EAK v:EHC 1:BA,BH 2:EA,EH 3:AK,HC'],
  'a184.a': ['x:ACE h:AKE *ABC !AE EK CK v:ACB v:EKA g1:CAE,BAE !1:AC,AK'],
  'a184.b': ['x:EKA h:EKB *ABC AE EK v:ACB v:EKA g1:CAE,BAE,EBA !1:KA,KB'],
  'a184.c': ['*ABC AE EK !EB !AC v:ACB v:EKB 1:AC,KA,KB'],
  'a184.d': ['*ABE !AC BC !BD !KE AD ~Cz ~Dz ~Ez v:ACB v:EKB v:ADB', ({ A, C, B, D }) => ({ z: gl(A, C, B, D) })],
  'a184.e': ['*ABC AE !EK CM ~BM ~ME v:ACB v:EKA 1:CA,CM 2:KA,KB'],
  'a218.a': ['x:AEM h:CFM *ABC BF AE CF v:BAC v:AEB v:CFB 1:MA,MC !2:ME,MF'],
  'a218.b': ['*ABC !BF AE CF v:BAC v:AEB v:CFB 1:MA,MC 2:ME,MF'],
  'a218.c': ['*ABC !BM BF AE CF !AB v:BAC v:AEB v:CFB 2:ME,MF'],
  'a233.a': ['*ABC !AD !AB !BD DH v:BAC v:DHC 1:HA,HC g1:DAC,DCA'],
  'a233.b': ['x:ABI h:DBI *ABC AD DI BI !IA !IC !ID v:BAC v:DHC 1:HA,HC g1:ABI,CBI 2:BA,BD'],
  'a233.c': ['*ABC AD DI BI !IE !IF AF !IK v:BAC v:DHC v:IEB v:IFB v:IKD g1:ABI,CBI'],
  'a233.d': ['*ABC AD DI AI BI v:BAC v:DHC 1:IA,ID g1:BAD,ADI !g2:DAI'],
}
