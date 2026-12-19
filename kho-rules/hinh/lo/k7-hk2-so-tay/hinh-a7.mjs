import {hinh,cat,chan} from './may.mjs'
const B=[-2,0],C=[2,0],A=[0,4.5],M=[0,0],D=[-3.6,0],E=[3.6,0],H=chan(B,A,D),K=chan(C,A,E),I=cat(B,H,C,K),Pc=chan(D,A,B),Qc=chan(E,A,C),O=cat(D,Pc,E,Qc)
const P={A,B,C,M,D,E,H,K,I,P:Pc,Q:Qc,O},G={tam:'ABC',cao:300}
hinh('a7-c1',P,'A B C D E',{...G,doan:'AD AE DE',lam:'ABD',hong:'ACE',gach:['BD CE','AB AC'],gachDo:['AD AE'],goc:['ABD ACE']})
hinh('a7-c2',P,'A B C D E M',{...G,doan:'AD AE DE',do:'AM',gach:['BD CE','MB MC'],gocDo:['DAM EAM']})
hinh('a7-c3',P,'A B C D E H K',{...G,doan:'AD AE DE BH CK',vuong:'BHD CKE',lam:'BHD',hong:'CKE',gach:['BD CE'],gachDo:['BH CK','AH AK']})
hinh('a7-c4',P,'A B C D E H K',{...G,doan:'AD AE DE',do:'HK',gach:['AH AK'],gocDo:['AHK ADE']})
hinh('a7-c5',P,'A B C D E H K I M',{...G,doan:'AD AE DE HI KI',do:'AI',gach:['BD CE','MB MC'],gachDo:['IB IC']})
hinh('a7-c6',P,'A B C D E M P Q O',{...G,doan:'AD AE DE DO EO BP CQ',do:'AO',vuong:'DPB EQC',gach:['BD CE','AD AE'],gachDo:['OD OE']})
