// Ba bài kho đã có lời giải từ trước (a259, a269, a272): viết lại theo khuôn lô này CHỈ để in quyển lời giải đủ 134 bài, không ghi kho.
const tia = ({ x, y }) => ({ x, y })
export const LG = {
  'a259.a': ['x:OAD h:OCB Ox Oy !AD !BC 1:OA,OC', tia],
  'a259.b': ['x:IAB h:ICD Ox Oy AD BC 1:OA,OC !2:AB,CD !g1:OBI,ODI !g2:IAB,ICD', tia],
  'a259.c': ['x:OAI h:OCI Ox Oy AD BC !OI 1:OA,OC 2:IA,IC !g1:AOI,COI', tia],
  'a259.d': ['Ox Oy !AC !BD 1:OA,OC g1:OAC,OBD', tia],
  'a269.a': ['x:ADB h:ADC *ABC !AD 1:AB,AC 2:DB,DC !g1:BAD,CAD'],
  'a269.b': ['x:AKM h:AKN *ABC !AD !MN 1:AM,AN g1:MAK,NAK !v:AKN'],
  'a269.c': ['x:OPM h:ODB *ABC AD !MN DP !PM 1:OB,OM 2:OD,OP g1:OPM,ODB v:AKN v:ADC', undefined, '', 'K'],
  'a272.a': ['x:AMN h:ABC *ABC AM AN MN 1:AB,AM 2:AC,AN g1:MAN,BAC'],
  'a272.b': ['*ABC AM AN !MN !BC g1:AMN,ABC'],
  'a272.c': ['x:AMK h:ABI *ABC AM AN MN !AK !AI 1:AB,AM 2:MK,KN,IB,IC !3:AK,AI g1:AMK,ABI'],
}
