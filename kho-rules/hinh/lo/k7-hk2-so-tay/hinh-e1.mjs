import {hinh,chan,cat} from './may.mjs'
{const h=3,b=2,H=[0,0],A=[0,h],B=[-b,0],C=[h*h/b,0],D=[b,0],E=chan(C,A,D),K=cat(A,H,C,E),T={A,B,C,D,E,H,K},Z={tam:'ABC'}
hinh('e1-c1',T,'A B C D H',{...Z,doan:'AH AD',vuong:'BAC AHB',lam:'AHB',hong:'AHD',gach:['HB HD'],gachDo:['AB AD']})
hinh('e1-c2',T,'A B C D H',{...Z,doan:'AH AD',vuong:'BAC AHB',gach:['HB HD'],gocDo:['DAH ACB']})
hinh('e1-c3',T,'A B C D E H',{...Z,doan:'AE CE AH',vuong:'BAC AHB CED',gocDo:['ACB BCE']})
hinh('e1-c4',T,'A B C D E H K',{...Z,doan:'AK CK AE',vuong:'BAC AHC CED',do:'KD'})
hinh('e1-c5',T,'A C D H',{doan:'AH HD AD',vuong:'AHD',do:'AC CD'})}
{const h=3,b=h/Math.sqrt(3),H=[0,0],A=[0,h],B=[-b,0],C=[h*h/b,0],D=[b,0],E=chan(C,A,D),T={A,B,C,D,E,H}
hinh('e1-c6',T,'A B C D E H',{tam:'ABC',doan:'AE CE AH',vuong:'BAC AHD CED',lam:'AHD',hong:'CED',gach:['AB AD DB DC'],gachDo:['AH CE'],do:'EH'})}
