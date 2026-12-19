import {hinh,chan,cat} from './may.mjs'
{const A=[0,0],B=[0,2.6],D=[0,-2.6],C=[5,0],K=chan(A,B,C),H=chan(A,C,D),E=chan(B,C,D),I=cat(B,E,A,C),F=chan(I,B,C),T={A,B,C,D,K,H,E,I,F},Z={tam:'BCD'}
hinh('d2-c1',T,'A B C D K H',{...Z,doan:'AC AK AH',lam:'AKC',hong:'AHC',vuong:'AKC AHC',goc:['BCA ACD'],gachDo:['AK AH'],do:'KH'})
hinh('d2-c3',T,'A B C D E I F',{...Z,doan:'BE IF CI',lam:'CEI',hong:'CFI',vuong:'CEI CFI',goc:['ECI ICF'],gachDo:['CE CF'],do:'EF'})
hinh('d2-c4',T,'B C D E I F',{...Z,doan:'BE IF CI',vuong:'CFI',gach:['IE IF'],do:'IE IB'})}
{const A=[0,0],B=[0,3],D=[0,-3],C=[3*Math.sqrt(3),0],E=chan(B,C,D),I=cat(B,E,A,C),F=chan(I,B,C),T={A,B,C,D,E,I,F}
hinh('d2-c5',T,'A B C D E I F',{tam:'BCD',doan:'AC IF',do:'BE EF',vuong:'BEC IFC',gachDo:['FB FE']})}
