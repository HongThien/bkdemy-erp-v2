import {hinh,cat,giua,tren,dx} from './may.mjs'
const B=[-2,0],C=[2,0],A=[0,5],D=tren(A,C,3.4),E=tren(A,B,3.4),I=cat(B,D,C,E),M=giua(B,C),P={A,B,C,D,E,I,M},G={tam:'ABC',cao:300}
const D5=giua(A,C),E5=giua(A,B),F5=dx(B,D5),P5={A,B,C,D:D5,E:E5,M,F:F5}
const D6=giua(A,C,1.5),E6=giua(A,B,1.5),I6=cat(B,D6,C,E6),P6={A,B,C,D:D6,E:E6,I:I6,M}
hinh('a4-c1',P,'A B C D E',{...G,doan:'BD CE',lam:'ABD',hong:'ACE',gach:['AB AC','AD AE'],gachDo:['BD CE']})
hinh('a4-c2',P,'A B C D E I',{...G,doan:'BD CE',lam:'IBE',hong:'ICD',gach:['BE CD'],gachDo:['IB IC']})
hinh('a4-c3',P,'A B C D E',{...G,do:'DE',gach:['AD AE'],gocDo:['AED ABC']})
hinh('a4-c4',P,'A B C D E I M',{...G,doan:'BD CE',do:'AM',vuongDo:'AMB',gach:['AB AC','IB IC','MB MC']})
hinh('a4-c5',P5,'A B C D E M F',{...G,nhat:'CE',net:'DF AF',do:'BD AM',gach:['AD DC','BD DF','MB MC']})
hinh('a4-c6',P6,'A B C D E I M',{...G,doan:'BD CE BE CD',do:'DE AI',gach:['AB AC','BE CD'],gachDo:['BD CE','IB IC']})
