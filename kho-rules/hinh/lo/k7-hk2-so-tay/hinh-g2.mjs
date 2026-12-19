import {hinh,cat,chan} from './may.mjs'
// câu 1: tam giác nhọn thường
{const B=[0,0],C=[5,0],A=[1.6,3.4],D=chan(A,B,C),E=chan(B,A,C),H=cat(A,D,B,E),F=chan(C,A,B)
  hinh('g2-c1',{A,B,C,D,E,F,H},'A B C D E F H',{tam:'ABC',doan:'AD BE',do:'CF',vuong:'ADB AEB',vuongDo:'CFB',gocDo:['BAD BCF']})}
// câu 2–5: tam giác cân tại C (AD = BE)
{const A=[-1.8,0],B=[1.8,0],C=[0,3.8],D=chan(A,B,C),E=chan(B,A,C),H=cat(A,D,B,E),M=chan(E,B,C),N=chan(D,A,C),P={A,B,C,D,E,H,M,N},G={tam:'ABC',doan:'AD BE'}
  hinh('g2-c2',P,'A B C D E',{...G,lam:'ABD',hong:'BAE',vuong:'ADB AEB',gach:['AD BE'],gachDo:['CA CB']})
  hinh('g2-c3',P,'A B C D E H',{...G,do:'CH',gach:['CA CB','HA HB']})
  hinh('g2-c4',P,'A B C D E',{...G,lam:'ADC',hong:'BEC',vuong:'ADC BEC',gach:['AD BE','CD CE'],do:'DE'})
  hinh('g2-c5',P,'A B C D E H M N',{tam:'ABC',doan:'AD BE DE',do:'EM DN CH',vuong:'EMC DNC'})}
