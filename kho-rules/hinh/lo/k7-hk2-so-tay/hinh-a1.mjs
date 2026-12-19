import {hinh,cat,chan,giua,dx,vg} from './may.mjs'
const A=[0,4.6],B=[-1.8,0],C=[1.8,0],M=giua(B,C),E=chan(M,A,B),F=chan(M,A,C),I=cat(F,M,A,B),K=cat(E,M,A,C),D=cat(B,vg(B,A,B),C,vg(C,A,C)),Q=chan(B,A,C),J=cat(B,Q,A,M),R=cat(C,J,A,B),Pp=cat(B,Q,M,E),S=dx(F,M),N=giua(A,M,.55)
const P={A,B,C,M,E,F,I,K,D,Q,J,R,P:Pp,S,N},G={tam:'ABC',r:24}
hinh('a1-c1',P,'A B C M',{...G,lam:'ABM',hong:'ACM',doan:'AM',do:'AM',gach:['AB AC','MB MC'],gocDo:['BAM CAM'],vuongDo:'AMB'})
hinh('a1-c2',P,'A B C M E F',{...G,lam:'BEM',hong:'CFM',doan:'AM ME MF',vuong:'AEM AFM',gach:['MB MC'],goc:['EBM FCM'],gachDo:['ME MF','BE CF']})
hinh('a1-c3',P,'A B C M E F',{...G,doan:'ME MF',vuong:'AEM AFM',do:'EF AM',gach:['ME MF','BE CF'],gachDo:['AE AF']})
hinh('a1-c4',P,'A B C M E F',{...G,doan:'ME MF AM',vuong:'AMB',do:'EF',gach:['AE AF']})
hinh('a1-c5',P,'A B C M E F I K',{...G,lam:'AMI',hong:'AMK',doan:'AM FI EK BI CK',gach:['ME MF'],gachDo:['MI MK','AI AK'],do:'IK'})
hinh('a1-c6',P,'A B C M D',{...G,doan:'BD CD',vuong:'ABD ACD',do:'AD',gach:['AB AC'],gachDo:['DB DC']})
hinh('a1-c7a',P,'A B C M E Q J R',{...G,doan:'BQ AM ME',net:'JR',do:'CJ',vuong:'AEM AQB',vuongDo:'ARC',gach:['AB AC'],goc:['ABJ ACJ']})
hinh('a1-c7b',P,'A B C M E Q P',{...G,doan:'BQ ME',vuong:'AEM AQB',do:'PB PM',gocDo:['PBM PMB']})
hinh('a1-c8',P,'A B C M E',{...G,doan:'AM',vuong:'AEM',do:'ME MB MA'})
hinh('a1-c9',P,'A B C M E F S',{...G,doan:'FS ME BS',do:'ES',gach:['ME MF MS','BE CF BS']})
hinh('a1-c10',P,'A B C M N',{...G,doan:'AM NB NC',vuong:'AMB',do:'NB NC',gachDo:['NB NC']})
