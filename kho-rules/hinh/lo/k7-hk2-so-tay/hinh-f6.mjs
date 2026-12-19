import {hinh,cat,giua,dx,chan} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.6,0],M=giua(B,C),D=dx(A,M),T={A,B,C,D,M},ST={tam:'ABC',vuong:'BAC',r:18,cao:300}
hinh('f6-c1',T,'A B C D M',{...ST,doan:'AD CD',lam:'MAB',hong:'MDC',gach:['MA MD','MB MC'],gachDo:['AB CD'],vuongDo:'ACD',do:'CD'})
hinh('f6-c2',T,'A B C D M',{...ST,doan:'AD CD',do:'AM',gachDo:['MA MB MC']})
const H=chan(M,A,C),K3=dx(H,M),T3={...T,H,K:K3}
hinh('f6-c3',T3,'A B C M:30 H K',{...ST,vuong:'BAC MHA',doan:'HK BK',lam:'MHC',hong:'MKB',gach:['MH MK','MB MC'],gachDo:['AH HC BK'],do:'BK'})
const G4=cat(A,M,B,H),I4=giua(A,B),T4={...T,H,G:G4,I:I4}
hinh('f6-c4',T4,'A B C D M H G I',{...ST,doan:'AD CD BH',do:'CI'})
const N=giua(A,C),T5a={...T,N}
hinh('f6-c5a',T5a,'A B C D N',{...ST,vuong:'BAC ACD',doan:'CD BN DN',lam:'NAB',hong:'NCD',gach:['NA NC','AB CD'],gachDo:['NB ND']})
const E5=cat(B,N,A,D),F5=cat(D,N,B,C),T5b={...T,N,E:E5,F:F5}
hinh('f6-c5b',T5b,'A B C D N E F',{...ST,doan:'AD CD BN DN',lam:'NAE',hong:'NCF',gach:['NA NC'],gachDo:['NE NF'],do:'NE NF EF'})
const E6=dx(G4,H),T6={...T,H,G:G4,E:E6}
hinh('f6-c6',T6,'A B C M H G E',{...ST,doan:'AM BH',net:'HE CE',do:'GA GC GB',gach:['HA HC','HG HE']})
const P7=chan(B,A,D),Q7=chan(C,A,D),T7={...T,P:P7,Q:Q7}
hinh('f6-c7',T7,'A B C D M P Q',{...ST,doan:'AD CD BP CQ',vuong:'BAC BPM CQM',lam:'MBP',hong:'MCQ',gach:['MB MC','MP MQ'],gachDo:['BP CQ']})
