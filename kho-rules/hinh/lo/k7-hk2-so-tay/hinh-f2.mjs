import {hinh,cat,giua,dx} from './may.mjs'
const B=[0,0],C=[4.4,0],A=[1.2,3.8],E=giua(A,C),F=giua(A,B),D=giua(B,C),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],Pp=dx(B,E),Qq=dx(C,F),R=cat(Pp,C,Qq,B),P={A,B,C,D,E,F,G,P:Pp,Q:Qq,R}
hinh('f2-c1',P,'A B C E F P Q',{tam:'ABC',doan:'BP CQ AP AQ',do:'AP AQ',lam:'AEP',hong:'CEB',gach:['EA EC','EP EB','FA FB','FQ FC']})
hinh('f2-c2',P,'A B C P Q',{tam:'ABC',do:'PQ',gach:['AP AQ BC']})
hinh('f2-c3a',P,'A B C E F P Q',{tam:'ABC',doan:'CQ BP',do:'BQ CP',lam:'FAC',hong:'FBQ',gach:['FA FB','FC FQ','EA EC','EB EP']})
hinh('f2-c3b',P,'A B C D E F G P Q R',{tam:'ABC',doan:'BR CR',do:'AR BP CQ',gach:['DB DC']})
