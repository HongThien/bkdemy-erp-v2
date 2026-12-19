// Lô mẫu (điều phối soạn) — mẫu cách ghi hình lời giải cho các trạm.
import { mid, gl, tam, cc } from '../may-lg.mjs'
export const LG = {
  k204a: ['*ABC BE CF EF v:EBC v:FCB !d:BC .I', ({ B, C }) => ({ I: mid(B, C) })],
  k204b: ['(O) *ABC AD BE CF !EF !AK CK v:DAB v:CAK g1:ABC,AKC,AEF !v:NAE', ({ A, K, E, F }) => ({ N: gl(A, K, E, F) })],
  k204c: ['(O) *ABC AD BE AK CK ~BK ~CH ~HK OB OC ~OM v:EAH v:MOB 1:BM,MC !AH', () => tam(60, 112)],   // ý này thêm BC = R√3 ⇒ dựng lại hình có góc A = 60°
  t16305a: ['(O:A) AB CD AE BE BF v:IAC v:EAB !d:BF .S', ({ B, F }) => ({ S: mid(B, F) })],
  t16305b: ['(O:A) AB CD .F !AE !AC BE BC BD v:IAC v:EAB v:CAB g1:CAI,BDI'],
  t16305c: ['(O:A) AB CD AE BE AC CE !BC ~c:CEF ~JF v:CAB g1:ACF,CEF', ({ C, E, F }) => ({ J: cc(C, E, F) })],
  s56a: ['(O:A) AC AB BC BO CE CD v:DCB v:EBC v:CAB !d:BC .S', ({ B, C }) => ({ S: mid(B, C) })],
  s56b: ['(O:A) AC AB BC BO CD DK KH !CH v:ECB v:CAB g1:OCE,CDE,CBE', undefined, 'E:120'],
  s56c: ['(O:A) AC AB BC BO CD !EK KH CI OI !HF ~AI ~AH v:FAO v:CAB v:AIC v:HAC g1:CDE,IFH,OCE', ({ I }) => ({ J: I }), '', 'J'],   // J trùng I: không vẽ, khai ở mục 4
  t16377a: ['(O:A) MA MB AB MO OA OB v:AMO v:BMO !d:MO !v:HMA .I', ({ M, O }) => ({ I: mid(M, O) }), 'H:130'],
  t16377b: ['(O:A) MA MB AE MO !AD MD OE v:COM v:HMA v:AMO'],
  t16377c: ['(O:A) !MA !MB MO OA OB v:AMO v:BMO g1:AOM,MOB'],
  t16084a: ['(O:C) MC MD OC OD MO v:CMO v:DMO !d:MO .I', ({ M, O }) => ({ I: mid(M, O) })],
  t16084b: ['(O:C) MC CD !MF OC v:CMO v:HMC .E'],
}
