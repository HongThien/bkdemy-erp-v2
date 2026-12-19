import {hinh,cat,chan,giua,dx,quay} from './may.mjs'
const B=[0,0],C=[4,0],A=[1.15,2.7],D=quay(B,A,-1),E=quay(C,A,1),M=giua(B,C),K=dx(A,M),F=cat(A,M,D,E),H=chan(A,B,C),N=cat(A,H,D,E),p=chan(D,A,H),Q=chan(E,A,H),I=cat(C,D,A,B),O=cat(C,D,B,E),P={A,B,C,D,E,M,K,F,H,N,P:p,Q,I,O},G={tam:'ABC',vuong:'DAB EAC',doan:'DA DB EA EC',r:20,cao:290}
hinh('i1-c1',P,'A B C D E',{...G,lam:'ADC',hong:'ABE',do:'CD BE',gach:['AD AB','AC AE'],goc:['DAC BAE']})
hinh('i1-c2',P,'A B C D E I O',{...G,lam:'AID',hong:'OIB',do:'CD BE',gach:['AD AB','AC AE'],r:34,goc:['ADI OBI'],vuongDo:'BOC'})
hinh('i1-c3',P,'A B C D E M K F',{...G,cao:320,lam:'ACK',hong:'EAD',do:'DE AM',net:'MK CK AF',gach:['MB MC','MA MK','AD AB CK','AC AE'],vuongDo:'AFE'})
hinh('i1-c4',P,'A B C D E H P Q N',{...G,vuong:'DAB EAC AHC DPA EQA',doan:'DA DB EA EC NH',net:'DP EQ AQ',do:'DE',lam:'DAP ABH',hong:'EAQ ACH',gach:['AD AB','AC AE'],gachDo:['ND NE'],goc:['DAP ABH','EAQ ACH']})
