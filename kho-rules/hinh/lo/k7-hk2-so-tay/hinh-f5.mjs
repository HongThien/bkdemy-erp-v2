import {hinh,cat,giua,dx} from './may.mjs'
const A=[1.3,2.6],B=[0,0],C=[4.4,0],M=dx(B,A),N=dx(C,A),T={A,B,C,M,N},ST={tam:'ABC',r:18,cao:300}
hinh('f5-c1',T,'A B C M N',{...ST,doan:'AM AN MN',lam:'ABC',hong:'AMN',gach:['AB AM','AC AN'],goc:['BAC MAN']})
hinh('f5-c2',T,'A B C M N',{...ST,doan:'AM AN',do:'MN NB MC',gach:['AB AM','AC AN'],gachDo:['NB MC']})
const I3=giua(B,C,.35),K3=cat(I3,A,M,N),T3={...T,I:I3,K:K3}
hinh('f5-c3',T3,'A B C M N I K',{...ST,doan:'AM AN MN IK',lam:'ABI',hong:'AMK',gach:['AB AM'],gachDo:['AI AK'],goc:['ABI AMK','BAI MAK']})
