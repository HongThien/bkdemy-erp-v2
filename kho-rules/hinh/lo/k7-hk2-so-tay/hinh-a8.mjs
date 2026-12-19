import {hinh,cat,vg,chan,giua,ad,su} from './may.mjs'
const A=[0,3],B=[-2,0],C=[2,0],D=giua(B,C,.29),E=ad(C,su(D,B)),M=cat(D,vg(D,B,C),A,B),N=cat(E,vg(E,B,C),A,C),I=cat(M,N,B,C),H=chan(A,B,C),O=cat(I,vg(I,M,N),A,H),P={A,B,C,D,E,M,N,I,H,O},G={tam:'ABC',vuong:'MDC NEC',r:20,cao:300}
hinh('a8-c1',P,'A B C D E M N',{...G,doan:'CE CN DM EN',lam:'BDM',hong:'CEN',gach:['BD CE'],gachDo:['DM EN','BM CN'],goc:['MBD NCE']})
hinh('a8-c2',P,'A B C D E M N I',{...G,doan:'CE CN DM EN',lam:'DIM',hong:'EIN',do:'MN',gach:['DM EN'],gachDo:['IM IN'],goc:['DIM EIN']})
hinh('a8-c3',P,'A B C D E M N I',{...G,doan:'CE CN DM EN',do:'BC MN',gach:['BD CE','BM CN']})
hinh('a8-c4',P,'A B C D E M N I H O',{...G,vuong:'MDC NEC OIM AHB',doan:'CE CN DM EN MN AO OI',do:'OM ON OB OC',gach:['BM CN'],vuongDo:'OCA'})
hinh('a8-c5',P,'A B C D E M N I H O!',{...G,vuong:'MDC NEC OIM AHB OCA',doan:'CE CN DM EN MN OI',do:'AO OC'})
