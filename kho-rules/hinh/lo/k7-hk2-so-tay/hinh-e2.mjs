import {hinh,cat,dx,vg,ss} from './may.mjs'
const h=3,b=2,H=[0,0],A=[0,h],B=[-b,0],C=[h*h/b,0],M=dx(A,H),N=cat(A,vg(A,M,C),B,C),P=cat(M,ss(M,A,C),B,C),T={A,B,C,H,M,N,P},Z={tam:'ABC'}
hinh('e2-c1',T,'A B C H M',{...Z,doan:'AM CM',vuong:'BAC AHC',lam:'AHC',hong:'MHC',gach:['HA HM'],gachDo:['CA CM']})
hinh('e2-c2',T,'A B C M',{...Z,doan:'AM BM CM',vuong:'BAC',vuongDo:'BMC',lam:'BAC',hong:'BMC',gach:['BA BM','CA CM']})
hinh('e2-c3a',T,'A B C H M N',{...Z,doan:'AM AN MC',vuong:'BAC',lam:'HMN',hong:'HAB',gach:['HA HM'],gachDo:['HN HB'],do:'MN'})
hinh('e2-c3b',T,'A B C H M P',{...Z,doan:'AM MP PB',vuong:'BAC AHC',lam:'HMP',hong:'HAC',gach:['HA HM'],gachDo:['HP HC'],goc:['HMP HAC']})
hinh('e2-c4',T,'A B C H M',{...Z,doan:'AM BM',do:'MC BC',vuong:'BMC'})
