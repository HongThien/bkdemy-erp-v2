import {hinh,cat,pg,chan,giua} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.2,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C),F=cat(E,D,B,A),M=giua(F,C),P={A,B,C,D,E,F,M},G={tam:'ABC',vuong:'BAC DEB',goc:['ABD DBE'],r:24,cao:300}
hinh('b2-c1',P,'A B C D E F',{...G,doan:'BD EF AF',lam:'ADF',hong:'EDC',gach:['DA DE'],gachDo:['AF EC','DF DC']})
hinh('b2-c2',P,'A B C D E F',{...G,doan:'BD EF FC',do:'BF BC',gach:['BA BE','AF EC']})
hinh('b2-c3',P,'A B C D E F',{...G,doan:'BD EF AF',do:'AE FC',gach:['BA BE','AF EC'],goc:[],gocDo:['BAE BFC']})
hinh('b2-c4',P,'A B C D E F M',{...G,doan:'EF AF FC',do:'BM',gach:['MF MC'],vuongDo:'BMC'})
hinh('b2-c5',P,'A B C D E F',{...G,doan:'BD AF',do:'ED DF',gach:['AF EC','DA DE'],gocDo:['ADF EDC']})
hinh('b2-c6',P,'A B C D E F',{...G,doan:'BD AF',do:'EF EC',gachDo:['DF DC']})
hinh('b2-c8',P,'A B C D E F',{...G,doan:'BD',do:'FE AB AD AF CF',gach:['BA BE','AF EC','DF DC']})
