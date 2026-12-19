import {hinh,cat,pg,chan,giua,dx,vg,ss} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.6,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C),K=cat(A,C,E,vg(E,A,E)),M=cat(B,D,A,E),I=giua(E,K)
const N2=cat(A,ss(A,B,D),E,D),Pp=dx(B,D),N4=chan(Pp,A,C),Q=cat(Pp,N4,B,C)
const P1={A,B,C,D,E,K,M,I},P2={...P1,N:N2},P4={A,B,C,D,E,P:Pp,N:N4,Q},G={tam:'ABC',vuong:'BAC DEB',goc:['ABD DBE'],r:24,cao:300}
hinh('b5-c1',P1,'A B C D E K',{...G,doan:'BD AE DE',do:'EK BD DK BE',vuong:'BAC DEB AEK',goc:[]})
hinh('b5-c2a',P1,'A B C D E K',{...G,doan:'BD AE EK DE',gachDo:['DA DE DK'],vuong:'BAC DEB AEK',goc:[]})
hinh('b5-c2b',P2,'A B C D E K N',{...G,doan:'BD AE EK',net:'AN',do:'DE DN',gachDo:['DE DN'],gach:['DA DK'],vuong:'BAC DEB AEK',goc:[]})
hinh('b5-c3',P1,'A B C D E K M I',{...G,doan:'BD AE EK',do:'AI KM ED',gach:['MA ME','IE IK','DA DK'],vuong:'BAC DEB AEK',goc:[]})
hinh('b5-c4',P4,'A B C D E P N Q',{...G,doan:'BP AE PQ DE',do:'EN',vuongDo:'AEN',gachDo:['PN AB','QB QP'],vuong:'BAC DEB PND',goc:[]})
