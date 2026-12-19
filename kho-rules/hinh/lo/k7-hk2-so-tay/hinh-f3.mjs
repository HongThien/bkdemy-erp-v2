import {hinh,cat,giua,ss} from './may.mjs'
const B=[0,0],C=[5,0],A=[3.5,2.6],D=giua(B,C),E=cat(D,ss(D,A,B),B,ss(B,A,D)),I=cat(A,E,B,D),K=giua(C,E),P={A,B,C,D,E,I,K}
hinh('f3-c1',P,'A B D E',{doan:'AB BD AD DE BE',lam:'ABD',hong:'EDB',goc:['ABD EDB'],gach:['AB ED']})
hinh('f3-c2',P,'A B D E I',{doan:'AE BD AB DE',lam:'IAB',hong:'IED',gach:['AB ED'],gachDo:['IA IE','IB ID']})
hinh('f3-c3a',P,'A B C D E I',{tam:'ACE',doan:'BC',do:'CI',gach:['DB DC','IB ID','IA IE']})
hinh('f3-c3b',P,'A C E D K',{tam:'ACE',do:'AK',gach:['KC KE']})
