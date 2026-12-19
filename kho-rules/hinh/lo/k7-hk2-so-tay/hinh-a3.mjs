import {hinh,cat,chan,giua,dx} from './may.mjs'
const A=[0,4.2],B=[-2,0],C=[2,0],H=chan(A,B,C),E=giua(A,C),G=cat(A,H,B,E),F=dx(G,E),K=cat(F,H,C,G),I=giua(A,B),N=giua(A,H)
const P={A,B,C,H,E,G,F,K,I,N},Q={tam:'ABC',r:24}
hinh('a3-c1',P,'A B C H E G!',{...Q,doan:'AH BE',vuong:'AHB',gach:['EA EC'],gachDo:['HB HC']})
hinh('a3-c2',P,'A B C H G',{...Q,doan:'AH GB GC',vuong:'AHB',gach:['HB HC'],gachDo:['GB GC'],do:'GB GC'})
hinh('a3-c3',P,'A B C H E G F',{...Q,lam:'AEG',hong:'CEF',doan:'AH BF',vuongDo:'BCF',do:'CF',gach:['EA EC','EG EF'],gachDo:['AG CF']})
hinh('a3-c4',P,'A B C H E G F K!',{...Q,doan:'BF CG FH CF',do:'GK',gach:['GB GC GF']})
hinh('a3-c6',P,'A B C H G I N',{...Q,doan:'AH CI CN',vuong:'AHB',do:'GI BC AG AC CN'})
