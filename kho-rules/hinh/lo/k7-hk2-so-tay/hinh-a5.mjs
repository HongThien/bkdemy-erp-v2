import {hinh,cat,giua,dx} from './may.mjs'
const A=[0,2.2],B=[-2.5,0],C=[2.5,0],M=[0,0],D=dx(A,M),N=giua(A,B),Pc=giua(C,D),E=giua(A,C),Q=dx(B,E),K=dx(C,B),L=giua(D,K),R=dx(A,C),S=dx(B,A),T=cat(C,Q,B,R)
const P={A,B,C,M,D,N,P:Pc,E,Q,K,L,R,S,T},G={tam:'ABC',cao:270}
hinh('a5-c1',P,'A B C M D',{...G,doan:'AD CD',lam:'ABM',hong:'DCM',gach:['MA MD','MB MC'],gachDo:['CD CA'],gocDo:['BAM CDM']})
hinh('a5-c2',P,'A B C M D N P',{...G,doan:'CD',do:'NP',lam:'BMN',hong:'CMP',gach:['BN CP','MB MC']})
hinh('a5-c3',P,'A B C E Q',{...G,doan:'BQ',do:'AQ CQ',lam:'AEB',hong:'CEQ',gach:['EA EC','EB EQ']})
hinh('a5-c4',P,'A B C M D K L',{...G,doan:'AD DK KC',do:'AL',gach:['KB BC','MA MD']})
hinh('a5-c5',P,'A B C M D E Q R T',{...G,doan:'AD DQ AR BR',net:'BD',nhat:'BQ',lam:'TBD',hong:'TRC',gach:['MA MD','MB MC'],gachDo:['TB TR']})
hinh('a5-c6',P,'A B C M S',{...G,doan:'AM BS',do:'SC',vuongDo:'SCB',gach:['AB AC AS']})
