import {hinh,cat,pg,chan,giua,vg} from './may.mjs'
const H=[0,0],A=[0,3],B=[-2,0],C=cat(B,H,A,vg(A,A,B)),D=cat(A,pg(H,A,C),H,C),E=chan(D,A,C),K=cat(E,D,A,H),I=giua(K,C),M=cat(A,pg(B,A,H),B,C)
const P={A,B,C,H,D,E,K,I,M},G={tam:'ABC',vuong:'BAC AHB',goc:['HAD DAC'],r:24,cao:300}
hinh('b6-c1',P,'A B C H D E',{...G,doan:'DE AH',do:'AD',net:'HE',vuong:'BAC AHB AED',lam:'AHD',hong:'AED',gachDo:['DH DE','AH AE'],goc:['HAD DAC']})
hinh('b6-c2',P,'A B C H D E',{...G,doan:'DE AH AD',do:'DH DC',gach:['DH DE'],vuong:'BAC AHB DEC'})
hinh('b6-c3',P,'A B C H D E K',{...G,doan:'KE AK AD',lam:'DHK',hong:'DEC',gach:['DH DE'],gachDo:['DK DC','AK AC'],vuong:'BAC AHB DEC'})
hinh('b6-c4',P,'A B C H D K I',{...G,doan:'KC AK DK',do:'AI',gach:['IK IC','AK AC','DK DC'],vuong:'BAC AHB'})
hinh('b6-c5',P,'A B C H D',{...G,doan:'AD AH',do:'BA BD',gachDo:['BA BD']})
hinh('b6-c6',P,'A B C H D M',{...G,doan:'AD AM AH',do:'MD',gach:['BA BD'],gachDo:['CA CM'],goc:['BAM MAH','HAD DAC']})
