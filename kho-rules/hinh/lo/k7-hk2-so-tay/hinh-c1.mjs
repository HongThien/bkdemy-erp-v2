import {hinh,cat,pg,tren,giua,dx,d} from './may.mjs'
const A=[0,0],B=[1.5,2.2],C=[4.2,0],D=cat(A,pg(B,A,C),B,C),E=tren(A,C,d(A,B)),F=cat(E,D,A,B),I=cat(A,D,B,E),G=giua(A,I,2/3),K=dx(A,G),T={A,B,C,D,E,F,I,G,K},Z={tam:'ABC'}
hinh('c1-c1',T,'A B C D E',{...Z,doan:'AD DE',lam:'ABD',hong:'AED',gach:['AB AE'],goc:['BAD DAE'],gachDo:['DB DE']})
hinh('c1-c2',T,'A B C D E',{...Z,doan:'DE',do:'AD BE',gach:['AB AE','DB DE']})
hinh('c1-c3',T,'A B C D E',{...Z,doan:'AD DE',do:'DB DC',gach:['DB DE']})
hinh('c1-c4',T,'A B C D E F',{...Z,doan:'BF FE',lam:'DBF',hong:'DEC',gach:['AB AE','DB DE'],gachDo:['AF AC']})
hinh('c1-c5',T,'A B C D E F',{...Z,doan:'BF FE',do:'AD FC BE',gach:['AF AC','DF DC']})
hinh('c1-c6',T,'A B C D E F',{...Z,doan:'AD BF',do:'FD DE',gach:['AF AC'],goc:['FAD DAC']})
hinh('c1-c7a',T,'A B C D E I G',{...Z,doan:'AD BE',do:'AG',gach:['IB IE'],vuong:'AIB'})
hinh('c1-c7b',T,'A B C D E I G K',{...Z,doan:'AK BE',do:'GB EK',gach:['AG GK','IB IE','IG IK'],vuong:'AIB'})
hinh('c1-c8',T,'A B C D E F',{...Z,doan:'BF FE DE',do:'DC DB FC BE',gach:['DB DE','AB AE','BF EC']})
