import {hinh,cat,giua,dx,chan} from './may.mjs'
const A=[1,2.8],B=[0,0],C=[4.4,0],M=giua(B,C),D=dx(A,M),T={A,B,C,D,M},ST={tam:'ABC',r:18,cao:300}
hinh('f1-c1',T,'A B C D M',{...ST,doan:'AD CD',lam:'AMB',hong:'DMC',gach:['MA MD','MB MC'],gachDo:['AB CD'],goc:['AMB DMC'],do:'AB CD'})
hinh('f1-c2',T,'A B C D M',{...ST,doan:'AD CD',do:'AB AC AM',gach:['AB CD','MA MD']})
hinh('f1-c3',T,'A B C D M',{...ST,doan:'AD CD',do:'AM',gach:['AB CD']})
const I4=giua(A,B,.4),K4=dx(I4,M),T4={...T,I:I4,K:K4}
hinh('f1-c4',T4,'A B C D M I K',{...ST,doan:'AD CD IK',lam:'MBI',hong:'MCK',gach:['MB MC'],gachDo:['MI MK'],goc:['BMI CMK','MBI MCK']})
const P5=giua(B,D),Q5=giua(A,C),R5=cat(A,P5,B,C),S5=cat(D,Q5,B,C),T5={...T,P:P5,Q:Q5,R:R5,S:S5}
hinh('f1-c5',T5,'A B C D M P Q R S',{...ST,doan:'AD BD CD AP DQ',do:'BR RS SC',gachDo:['BR RS SC']})
const N6=giua(A,C),E6=giua(A,B),K6=cat(N6,M,B,D),I6=giua(A,K6),G6=cat(A,M,C,E6),T6={...T,N:N6,E:E6,K:K6,I:I6,G:G6}
hinh('f1-c6',T6,'A B C D M N K I E G',{...ST,rong:340,doan:'AD BD CD NK AK',do:'AM NI CE',gach:['MN MK']})
const H7=chan(B,A,M),K7=chan(C,A,M),T7={...T,H:H7,K:K7}
hinh('f1-c7',T7,'A B C D M H K',{...ST,doan:'AD CD BH CK',vuong:'BHM CKM',lam:'BHM',hong:'CKM',gach:['MB MC'],gachDo:['BH CK','MH MK'],do:'BK CH'})
