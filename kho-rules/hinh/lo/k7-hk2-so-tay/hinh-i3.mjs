import {hinh,cat,pg,dx,tren,d} from './may.mjs'
const g=37*Math.PI/180,H=[0,0],A=[0,3],C=[3/Math.tan(g),0],B=[-3/Math.tan(2*g),0],M=tren(B,dx(A,B),d(B,H)),D=cat(M,H,A,C),N=dx(B,H),F=dx(B,D),I=cat(A,pg(B,A,C),B,C),E=tren(A,C,d(A,B)),P={A,B,C,H,M,D,N,F,I,E},G={tam:'ABC',vuong:'AHC',doan:'AH BM MD',gach:['BM BH'],r:20,cao:290}
hinh('i3-c1',P,'A B C H M D',{...G,lam:'BHM',hong:'DHC',gocDo:['BMH ACB DHC']})
hinh('i3-c2',P,'A B C H M D',{...G,lam:'DAH',hong:'DHC',goc:['DHC DCH','DAH DHA'],gachDo:['DA DC DH']})
hinh('i3-c3',P,'A B C H M D N',{...G,net:'AN',do:'AM HC',gach:['BM BH HN','AB AN NC']})
hinh('i3-c4',P,'A B C H M D F',{...G,net:'DF CF',do:'BD AB BC',lam:'ADB',hong:'CDF',gach:['DA DC','DB DF','AB CF']})
hinh('i3-c5',P,'A B C I E',{tam:'ABC',r:20,doan:'AI',net:'IE',do:'AC AB BI',lam:'ABI',hong:'AEI',goc:['BAI IAC','EIC ACB'],gach:['AB AE','BI IE EC']})
