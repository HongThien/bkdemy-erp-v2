import {hinh,cat,chan,giua,vg} from './may.mjs'
const A=[0,3],B=[-3,0],C=[3,0],M=giua(B,C),D=giua(B,C,.28),H=chan(B,A,D),K=chan(C,A,D),a=vg(A,A,D),E=cat(A,a,B,vg(B,B,C)),F=cat(A,a,C,vg(C,B,C)),p=giua(A,B,.27),Q=cat(M,vg(M,M,p),A,C),N=chan(M,A,B),P={A,B,C,M,D,H,K,E,F,P:p,Q,N},G={tam:'ABC',vuong:'BAC',gach:['AB AC'],r:20}
hinh('i2-c1',P,'A B C M',{...G,lam:'AMB',doan:'AM',gachDo:['MA MB MC'],vuongDo:'AMB'})
hinh('i2-c2',P,'A B C D H K',{...G,vuong:'BAC BHA CKA',doan:'AH CK BH',lam:'ABH',hong:'CAK',gachDo:['BH AK'],goc:['ABH CAK']})
hinh('i2-c3',P,'A B C M D H K',{...G,vuong:'BAC BHA CKA AMC',doan:'AH BH CK AM',do:'MH MK HK',lam:'MBH',hong:'MAK',gach:['MA MB','BH AK'],gachDo:['MH MK'],goc:['MBH MAK'],vuongDo:'HMK'})
hinh('i2-c4',P,'A B C M D E F',{...G,vuong:'BAC EBC FCB EAD AMC',doan:'AD BE CF',net:'AM',do:'DE DF EF BC',lam:'ABE',hong:'ACD',goc:['BAE CAD'],gachDo:['AE AD AF'],vuongDo:'EDF'})
hinh('i2-c5',P,'A B C M P Q N',{...G,gach:['MA MB'],vuong:'BAC MNA',doan:'AM',net:'MN',do:'MP MQ',lam:'BMP',hong:'AMQ',vuongDo:'PMQ',gachDo:['BP AQ'],goc:['BMP AMQ']})
