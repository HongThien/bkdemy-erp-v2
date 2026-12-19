import {hinh,cat,giua,dx,chan} from './may.mjs'
const A=[0,0],B=[0,3],C=[4.6,0],M=giua(A,C),D=dx(B,M),T={A,B,C,D,M},ST={tam:'ABC',vuong:'BAC',r:18,cao:300}
hinh('f4-c1',T,'A B C D M',{...ST,doan:'BD CD',lam:'MAB',hong:'MCD',gach:['MA MC','MB MD'],gachDo:['AB CD'],vuongDo:'ACD',do:'CD'})
hinh('f4-c2',T,'A B C D M',{...ST,doan:'BD CD',do:'BC CD AB BM',gach:['AB CD']})
hinh('f4-c3',T,'A B C D M',{...ST,doan:'BD CD',do:'BM',gach:['AB CD','MA MC']})
const K4=giua(B,M,2/3),N4=cat(A,K4,B,C),G4=cat(D,N4,A,C),T4={...T,K:K4,N:N4,G:G4}
hinh('f4-c4',T4,'A B C D M K N G',{...ST,doan:'BD CD AN DN',do:'AC MG',gach:['MA MC','MB MD']})
const E5=dx(A,C),I5=cat(B,C,D,E5),T5={...T,E:E5,I:I5}
hinh('f4-c5',T5,'A B C D E I',{...ST,vuong:'BAC DCE',doan:'CD CE DE CI',lam:'ABC',hong:'CDE',gach:['AB CD','CA CE'],gachDo:['ID IE'],do:'DI IE'})
const H6=chan(A,B,M),K6=chan(C,B,M),T6={...T,H:H6,K:K6}
hinh('f4-c6',T6,'A B C D M H K',{...ST,vuong:'BAC AHM CKM',doan:'BD CD AH CK',lam:'MAH',hong:'MCK',gach:['MA MC'],gachDo:['MH MK'],do:'BH BK'})
