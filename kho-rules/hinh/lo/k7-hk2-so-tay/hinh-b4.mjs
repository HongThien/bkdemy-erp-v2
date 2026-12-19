import {hinh,cat,pg,chan} from './may.mjs'
const A=[0,0],B=[0,3],C=[3*Math.sqrt(3),0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C),K=chan(C,B,D),F=cat(C,K,B,A),P={A,B,C,D,E,K,F},G={tam:'ABC',vuong:'BAC DEB',goc:['ABD DBE'],r:24,cao:300}
hinh('b4-c1',P,'A B C D E',{...G,doan:'BD DE',do:'AE',gachDo:['BA BE AE']})
hinh('b4-c2',P,'A B C D E',{...G,doan:'BD DE',gachDo:['DB DC','EB EC']})
hinh('b4-c3',P,'A B C D',{...G,vuong:'BAC',goc:[],doan:'BD',do:'DC AB',gach:['DB DC']})
hinh('b4-c4',P,'A B C D E F K',{...G,doan:'BK',do:'BF FC BC FE',goc:['FBK KBC'],vuong:'BAC DEB BKC',gach:['DB DC']})
