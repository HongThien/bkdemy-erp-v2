import {hinh,cat,chan,giua,dxd,tren,ss,d} from './may.mjs'
const B=[0,0],C=[5,0],A=[2,3.6],H=chan(A,B,C),D=dxd(H,A,B),E=dxd(H,A,C),M=cat(D,E,A,B),N=cat(D,E,A,C),T=giua(M,H,1.4),P={A,B,C,H,D,E,M,N,T},G={tam:'ABC'}
hinh('g1-c1',P,'A B C H D E',{...G,doan:'AH HD HE DE',do:'AD AE',gach:['AH AD AE']})
hinh('g1-c2',P,'A B C H D E',{...G,doan:'AH AD AE',goc:['DAB BAH','HAC CAE']})
hinh('g1-c3',P,'A B C H D E M N',{...G,doan:'AH DE HM HN',lam:'AMD',hong:'AMH',gach:['MD MH'],gocDo:['AHM AHN']})
hinh('g1-c4',P,'A B C H D E M N T',{...G,doan:'AH DE MT HN',do:'BN CM'})
// câu 5: H chạy trên BC (không còn là chân đường cao); K là chân đường cao
{const B=[0,0],A=[4,2.8],C=[5.3,0],K=chan(A,B,C),H=[1.4,0],D=dxd(H,A,B),E=dxd(H,A,C),X=tren(A,D,d(A,K)),Y=tren(A,E,d(A,K)),F=cat(D,E,X,ss(X,A,E))
  hinh('g1-c5',{A,B,C,H,K,D,E,X,Y,F},'A B C H K D E X Y F',{...G,doan:'AD AE AH AK',do:'DE',net:'XY XF XE',gach:['AK AX AY'],rong:360,vuong:'AKC'})}
