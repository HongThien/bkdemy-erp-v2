import {hinh,cat,pg,chan,tren,ss,d} from './may.mjs'
const B=[0,0],C=[5,0],A=[1.7,2.9],I=cat(A,pg(B,A,C),C,pg(A,C,B)),D=chan(I,B,C),E=chan(I,A,C),F=chan(I,A,B),Pp=tren(D,C,d(A,E)),K=cat(A,Pp,D,E),Q=cat(Pp,ss(Pp,A,C),D,E),P={A,B,C,I,D,E,F,P:Pp,K,Q},G={tam:'ABC',vuong:'IDC IEC IFB',goc:['BAI IAC','BCI ICA'],r:22}
hinh('c3-c1',P,'A B C I D E F',{...G,doan:'AI CI',do:'BI ID IE IF',lam:'CID',hong:'CIE',gachDo:['ID IE IF','CD CE'],gocDo:['ABI IBC']})
hinh('c3-c2',P,'A B C I D E P K Q',{...G,vuong:'IDC IEC',goc:['CDE CED'],doan:'ID IE DE',do:'AP',net:'PQ',lam:'KAE',hong:'KPQ',gach:['DP AE'],gachDo:['KA KP']})
hinh('c3-c3',P,'A B C I D E F P K',{...G,goc:[],doan:'ID IE IF DE AP AI',do:'BK',gach:['AF AE DP','BF BD','KA KP']})
