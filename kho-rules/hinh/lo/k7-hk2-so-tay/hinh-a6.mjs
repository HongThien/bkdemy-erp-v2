import {hinh,cat,chan,giua,dx} from './may.mjs'
const B=[-2,0],C=[2,0],A=[0,5],D=chan(B,A,C),E=chan(C,A,B),H=cat(B,D,C,E),M=giua(B,C),K=dx(B,D),P={A,B,C,D,E,H,M,K},G={tam:'ABC',cao:300}
hinh('a6-c1',P,'A B C D E',{...G,doan:'BD CE',vuong:'ADB AEC',lam:'ABD',hong:'ACE',gach:['AB AC'],gachDo:['BD CE','AD AE']})
hinh('a6-c2',P,'A B C D E',{...G,doan:'BD CE',do:'DE',gach:['AD AE'],gocDo:['AED ABC']})
hinh('a6-c3',P,'A B C D E H',{...G,doan:'BD CE',vuong:'ADB AEC',gach:['BD CE'],gachDo:['HB HC','HD HE']})
hinh('a6-c4',P,'A B C D E H',{...G,doan:'BD CE DE',do:'AH',vuong:'ADB AEC',lam:'AEH',hong:'ADH',gach:['HD HE','AD AE'],gocDo:['BAH CAH']})
hinh('a6-c5',P,'A B C D E H M',{...G,doan:'BD CE',do:'AM',gach:['MB MC','HB HC']})
hinh('a6-c6',P,'A B C D E H K',{...G,doan:'BK CE',net:'CK',vuong:'ADB CDK',gach:['DB DK'],gachDo:['CB CK'],gocDo:['ECB DKC']})
