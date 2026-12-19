import {hinh,cat,giua,dx,vg} from './may.mjs'
const A=[0,0],B=[0,2.4],C=[5,0],D=[0,-2.4],M=giua(C,D),E=dx(B,M),G=cat(B,M,A,C),H=cat(A,E,D,M),N=giua(A,C),Q=cat(N,vg(N,A,C),C,D),T={A,B,C,D,M,E,G,H,N,Q},Z={tam:'BCD'}
hinh('d1-c1',T,'A B C D',{...Z,doan:'CA',vuong:'BAC',lam:'ABC',hong:'ADC',gach:['AB AD'],gachDo:['CB CD'],gocDo:['BCA ACD']})
hinh('d1-c2',T,'A B C D M E',{...Z,doan:'BE DE',lam:'MBC',hong:'MED',gach:['MC MD','MB ME'],gachDo:['DE BC']})
hinh('d1-c3',T,'A B C D M G',{...Z,do:'CA BM',vuong:'BAC',gach:['AB AD','MC MD']})
hinh('d1-c5',T,'A B C D M E H',{...Z,doan:'BE DE AE',do:'BC HM',gach:['AB AD','MB ME','MC MD']})
hinh('d1-c6',T,'A B C D G Q',{...Z,doan:'CA AQ NQ',do:'BQ',vuong:'ANQ',gach:['AN NC','QA QC QD']})
