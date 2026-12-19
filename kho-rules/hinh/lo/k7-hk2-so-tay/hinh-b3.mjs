import {hinh,cat,pg,chan,giua,dx} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.6,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C),H=chan(A,B,C),I=cat(A,H,B,D),L=chan(E,A,C),K=dx(A,H),M=cat(B,D,A,E),Gt=cat(K,M,B,C),P={A,B,C,D,E,H,I,L,K,M,G:Gt},G={tam:'ABC',r:24,cao:300}
hinh('b3-c1',P,'A B C D E H',{...G,doan:'BD',do:'AH DE',vuong:'BAC DEB AHB',goc:['ABD DBE']})
hinh('b3-c2',P,'A B C D E H',{...G,doan:'AH DE BD',do:'AE',gach:['DA DE'],gocDo:['HAE EAC'],vuong:'BAC DEB AHB'})
hinh('b3-c3',P,'A B C D H I',{...G,doan:'AH BD',gachDo:['AI AD'],goc:['ABD IBH'],vuong:'BAC AHB'})
hinh('b3-c4',P,'A B C D E H I',{...G,doan:'AH BD',do:'IE AC',lam:'ABI',hong:'EBI',gach:['BA BE'],goc:['ABI EBI'],vuong:'BAC AHB'})
hinh('b3-c5',P,'A B C E H L',{...G,doan:'AE',net:'EL',do:'HE EC AB AC AH BC',gach:['EH EL'],goc:['HAE EAL'],vuong:'BAC AHE ALE'})
hinh('b3-c6a',P,'A B C E H K',{...G,doan:'AK AE',do:'EK',gachDo:['EA EK'],gach:['HA HK'],vuong:'BAC AHE'})
hinh('b3-c6b',P,'A B C D E H K M G!',{...G,doan:'AK AE KE BD',do:'KM EH',gach:['HA HK','MA ME'],vuong:'BAC AHE'})
