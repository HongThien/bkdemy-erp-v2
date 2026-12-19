import {hinh,cat,chan,giua,dx,ss,vg} from './may.mjs'
const A=[0,4.4],B=[-1.7,0],C=[1.7,0],H=chan(A,B,C),D=cat(H,ss(H,A,C),A,B),E=giua(A,C),G=cat(C,D,A,H),Mh=giua(H,C),K=cat(Mh,vg(Mh,H,C),A,C),F=dx(B,E)
const P={A,B,C,H,D,E,G,K,F},Q={tam:'ABC',r:24}
hinh('a2-c1',P,'A B C H',{...Q,lam:'AHB',hong:'AHC',doan:'AH',vuong:'AHB',gach:['AB AC'],gachDo:['HB HC'],gocDo:['BAH CAH']})
hinh('a2-c2',P,'A B C H D',{...Q,doan:'AH HD',goc:['BAH HAC DHA'],gachDo:['DA DH'],do:'DA DH'})
hinh('a2-c3',P,'A B C H D',{...Q,doan:'AH HD',gachDo:['DA DB DH'],gocDo:['DBH DHB']})
hinh('a2-c4',P,'A B C H D G! E',{...Q,doan:'AH CD BE',gach:['DA DB','HB HC','EA EC'],do:'BE'})
hinh('a2-c5',P,'A B C H K',{...Q,doan:'AH',do:'KH',goc:['KHC KCH ABC'],gachDo:['KA KH KC']})
hinh('a2-c6',P,'A B C H E G F',{...Q,doan:'AH AF',net:'EF',do:'BE AB BC AH AC',gach:['EA EC','EF EB']})
