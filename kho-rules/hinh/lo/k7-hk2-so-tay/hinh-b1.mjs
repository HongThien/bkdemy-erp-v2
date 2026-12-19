import {hinh,cat,pg,chan} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.6,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C),P={A,B,C,D,E},G={tam:'ABC',vuong:'BAC DEB',goc:['ABD DBE'],r:24}
hinh('b1-c1',P,'A B C D E',{...G,lam:'ABD',hong:'EBD',doan:'BD DE',gachDo:['DA DE','BA BE']})
hinh('b1-c2',P,'A B C D E',{...G,doan:'DE AE',do:'BD',gach:['DA DE','BA BE']})
hinh('b1-c3',P,'A B C D E',{...G,doan:'BD DE',do:'AD DC',gach:['DA DE']})
hinh('b1-c4',P,'A B C D E',{...G,doan:'DE',do:'BA BD BC',gach:['DA DE','BA BE']})
