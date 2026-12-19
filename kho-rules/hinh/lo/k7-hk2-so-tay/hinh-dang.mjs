// Hình Phần 4 — Các dạng câu hỏi chính (hình nhỏ trong bảng cách làm; mã dạng xx-1 để bảng @@ đọc được)
import {hinh,chan,giua,dx,cat,vg,pg,d} from './may.mjs'
const R=Math.PI/180,u=t=>[Math.cos(t*R),Math.sin(t*R)]
// song song
{const A=[0,1.6],B=[2.4,1.6],C=[1.2,0],D=[3.6,0];hinh('so-1',{A,B,C,D},'A B C D',{doan:'BC',do:'AB CD',goc:['ABC BCD'],cao:200})}
{const E=[0,0],F=[3.4,0],A=[1,1.8],B=[1,0],C=[2.4,1.8],D=[2.4,0];hinh('so-2',{A,B,C,D,E,F},'A B C D E F',{doan:'EF',do:'AB CD',vuong:'ABF CDF',cao:200})}
{const A=[0,2.2],B=[-1.3,0],C=[1.3,0],D=giua(A,B,.6),E=giua(A,C,.6);hinh('so-3',{A,B,C,D,E},'A B C D E',{doan:'AB AC',do:'DE BC',gach:['AD AE','DB EC'],cao:210})}
// vuông góc
const CAN={A:[0,2.1],B:[-1.4,0],C:[1.4,0],M:[0,0]}
hinh('vg-1',CAN,'A B C M',{doan:'BC',do:'AM',gocDo:['AMB AMC'],cao:200})
hinh('vg-2',CAN,'A B C M',{tam:'ABC',do:'AM',gach:['AB AC','MB MC'],vuongDo:'AMB',cao:210})
{const A=[-1.4,0],B=[1.4,0],M=[0,1.5],N=[0,-.8],I=[0,0];hinh('vg-3',{A,B,M,N,I},'A B M N',{doan:'AB MA MB NA NB',do:'MN',gach:['MA MB','NA NB'],vuongDo:'MIB',cao:210})}
{const E=[0,0],F=[3.4,0],A=[1,1.8],B=[1,0],C=[2.4,1.8],D=[2.4,0];hinh('vg-4',{A,B,C,D,E,F},'A B C D E F',{doan:'EF AB',do:'CD',vuong:'ABF',vuongDo:'CDF',cao:200})}
{const B=[0,0],C=[3.8,0],A=[1.3,2.7],E=chan(B,A,C),F=chan(C,A,B),H=cat(B,E,C,F);hinh('vg-5',{A,B,C,E,F,H},'A B C E F H',{tam:'ABC',doan:'BE CF',do:'AH',vuong:'BEC CFB',cao:220})}
{const B=[0,0],C=[3.6,0],A=[3.6*Math.cos(56*R)**2,3.6*Math.cos(56*R)*Math.sin(56*R)];hinh('vg-6',{A,B,C},'A B C',{doan:'BC',do:'AB AC',goc:['ABC','ACB'],vuongDo:'BAC',cao:190})}
{const A=[0,0],B=[0,1.5],C=[2.8,0],M=giua(A,C),D=dx(B,M);hinh('vg-7',{A,B,C,D,M},'A B C D M',{doan:'AB AC BD',do:'CD',vuong:'BAC',vuongDo:'DCA',gach:['MA MC','MB MD'],lam:'MAB',hong:'MCD',cao:210})}
{const B=[0,0],C=[3.6,0],M=[1.8,0],A=[1.8+1.8*u(110)[0],1.8*u(110)[1]];hinh('vg-8',{A,B,C,M},'A B C M',{doan:'BC AM',do:'AB AC',gach:['MA MB MC'],vuongDo:'BAC',cao:200})}
// tam giác cân, đều
hinh('ca-1',CAN,'A B C',{doan:'BC',do:'AB AC',goc:['ABC ACB'],cao:200})
hinh('ca-2',CAN,'A B C',{doan:'BC',do:'AB AC',gach:['AB AC'],cao:200})
{const B=[-1.2,0],C=[1.2,0],A=[0,1.2*Math.sqrt(3)];hinh('ca-3',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC'],goc:['ABC'],soGoc:[['ABC','60°',.6]],cao:200})}
// trung trực, phân giác
{const A=[-1.4,0],B=[1.4,0],M=[0,1.5],N=[0,-.8];hinh('tt-1',{A,B,M,N},'A B M N',{doan:'AB MA MB NA NB',do:'MN',gach:['MA MB','NA NB'],cao:210})}
{const A=[-1.4,0],B=[1.4,0],M=[0,1.5],I=[0,0],N=[0,-.6];hinh('tt-2',{A,B,M,I,N},'A B M I',{doan:'AB',do:'MN',gach:['IA IB'],vuong:'MIB',cao:200})}
{const O=[0,0],x=[3,0],y=[3*u(56)[0],3*u(56)[1]],M=[2.6*u(28)[0],2.6*u(28)[1]];hinh('pg-1',{O,x,y,M},'O x y M',{doan:'Ox Oy',do:'OM',goc:['xOM yOM'],r:26,cao:210})
 const N=[2*u(28)[0],2*u(28)[1]],A=chan(N,O,x),B=chan(N,O,y);hinh('pg-3',{O,x,y,M:N,A,B},'O x y M A B',{doan:'Ox Oy MA MB',do:'OM',vuong:'MAO MBO',gach:['MA MB'],cao:210})}
hinh('pg-2',CAN,'A B C M',{tam:'ABC',do:'AM',gach:['AB AC','MB MC'],gocDo:['BAM CAM'],cao:210,r:22})
// trung điểm
{const A=[-1.5,0],B=[1.5,0],M=[0,0],C=[-.9,1.3],D=dx(C,M);hinh('td-1',{A,B,M,C,D},'A B M C D',{doan:'AB CD AC BD',gachDo:['MA MB'],goc:['ACM BDM'],gach:['AC BD'],lam:'MAC',hong:'MBD',cao:210})}
{const A=[-1.5,0],B=[1.5,0],M=[0,0],C=[1.5*u(115)[0],1.5*u(115)[1]];hinh('td-2',{A,B,M,C},'A B M C',{doan:'AB MC',gach:['MA MC MB'],cao:190})}
hinh('td-3',CAN,'A B C M',{tam:'ABC',doan:'AM',vuong:'AMB',gach:['AB AC'],gachDo:['MB MC'],cao:210})
{const B=[0,0],C=[3.8,0],A=[1.2,2.7],M=giua(B,C),N=giua(A,C),P_=giua(A,B),G=cat(A,M,B,N),P={A,B,C,M,N,P:P_,G}
 hinh('td-4',P,'A B C M G',{tam:'ABC',do:'AM',gachDo:['MB MC'],cao:220})
 hinh('gt-1',P,'A B C M N G!',{tam:'ABC',doan:'AM BN',gach:['MB MC','NA NC'],cao:220})
 hinh('gt-2',P,'A B C M G!',{tam:'ABC',doan:'AM',gach:['MB MC'],cao:220})
 hinh('dq-1',P,'A B C M N P G!',{tam:'ABC',do:'AM BN CP',gach:['MB MC','NA NC','PA PB'],cao:220})}
{const B=[0,0],C=[3.8,0],A=[1.3,2.7],D=chan(A,B,C),E=chan(B,A,C),F=chan(C,A,B),H=cat(A,D,B,E);hinh('dq-2',{A,B,C,D,E,F,H},'A B C D E F H!',{tam:'ABC',do:'AD BE CF',vuong:'ADC BEC CFB',cao:220})}
// so sánh
{const B=[0,0],C=[3.6,0],A=[.9,2];hinh('sh-1',{A,B,C},'A B C',{doan:'BC AB',do:'AC',goc:['ACB'],gocDo:['ABC'],cao:200})}
{const A=[0,0],B=[0,1.9],C=[3,0];hinh('sh-2',{A,B,C},'A B C',{doan:'AB AC',do:'BC',vuong:'BAC',cao:200})}
{const A=[0,0],B=[0,2.1],C=[3,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C);hinh('sh-3',{A,B,C,D,E},'A B C D E',{tam:'ABC',doan:'BD DE',do:'DA DC',gach:['DA DE'],vuong:'DEC',cao:210})}
{const A=[0,2],H=[0,0],B=[-.9,0],C=[2,0];hinh('sh-4',{A,B,C,H},'A B C H',{doan:'BC AH',do:'AB AC',vuong:'AHC',cao:200})}
{const B=[0,0],C=[3.6,0],A=[1,1.8];hinh('sh-5',{A,B,C},'A B C',{doan:'AB AC',do:'BC',cao:190})}
{const B=[0,0],C=[3.4,0],A=[1,1.9],M=giua(B,C),D=dx(A,M);hinh('sh-6',{A,B,C,M,D},'A B C M D',{tam:'ABC',doan:'AM',net:'MD CD',gach:['MB MC','MA MD','AB CD'],cao:250})}

// ba đường trong tam giác: thẳng hàng loại 3, tia phân giác cách 4, đồng quy cách 3 – 4
{const B=[0,0],C=[3.8,0],A=[1.2,2.8],M=giua(B,C),N=giua(A,C),P_=giua(A,B),G=cat(A,M,B,N)
 const ia=pg(B,A,C),ib=pg(A,B,C),ic=pg(A,C,B),I=cat(A,ia,B,ib),DD=cat(A,ia,B,C),EE=cat(B,ib,A,C),FF=cat(C,ic,A,B)
 const D=chan(A,B,C),E=chan(B,A,C),F=chan(C,A,B),H=cat(A,D,B,E),O=cat(M,vg(M,B,C),N,vg(N,A,C)),K=[1.9,-1]
 hinh('tg-1',{A,B,C,M,N,P:P_,G},'A B C M N P G',{tam:'ABC',doan:'BN CP',do:'AM',gach:['MB MC','NA NC','PA PB'],cao:230})
 hinh('tg-2',{A,B,C,I,D:DD},'A B C I D',{tam:'ABC',doan:'BI CI',do:'AD',goc:['ABI IBC','ACI ICB'],cao:230,r:24})
 hinh('tg-3',{A,B,C,D,E,F,H},'A B C D E F H',{tam:'ABC',doan:'BE CF',do:'AD',vuong:'BEC CFB ADC',cao:230})
 hinh('tg-4',{A,B,C,O,M,K,N,P:P_},'A B C O M K',{tam:'ABC',doan:'ON OP KB KC',do:'OK',vuong:'ONA OPA',gach:['MB MC','KB KC','NA NC','PA PB'],cao:270})
 hinh('pg-4',{A,B,C,I},'A B C I',{tam:'ABC',doan:'BI CI',do:'AI',goc:['ABI IBC','ACI ICB'],cao:220,r:24})
 hinh('dq-3',{A,B,C,I,D:DD,E:EE,F:FF},'A B C D E F I!',{tam:'ABC',do:'AD BE CF',goc:['ABE EBC','ACF FCB','BAD DAC'],cao:220,r:22})
 const q=(m,u,v)=>{const t=vg(m,u,v),L=d(m,t);return[giua(m,t,-.45/L),giua(m,t,.45/L)]},xa=(m,o,k)=>giua(m,o,1+k/d(m,o)),aa=xa(M,O,.7),bb=xa(N,O,.7),cc=xa(P_,O,.7)
 hinh('dq-4',{A,B,C,M,N,P:P_,O,a:aa,b:bb,c:cc},'A B C O! a b c',{tam:'ABC',do:'Ma Nb Pc',vuong:'OMC ONA OPA',gach:['MB MC','NA NC','PA PB'],cao:230})
 hinh('lt-vdtg3',{A,B,C,D,E,F,H},'A B C D E F H',{tam:'ABC',doan:'BE CF',do:'AD',vuong:'BEC CFB HDC',cao:250})
 hinh('lt-vdtg4',{A,B,C,O,M,K,N,P:P_},'A B C O M K',{tam:'ABC',doan:'ON OP KB KC',do:'OK',vuong:'ONA OPA',gach:['MB MC','KB KC','NA NC','PA PB'],cao:300})}
{const A=[0,2.8],B=[-1.5,0],C=[1.5,0],M=[0,0],I=cat(A,M,B,pg(A,B,C));hinh('lt-vdtg2',{A,B,C,M,I},'A B C I M',{tam:'ABC',doan:'BI CI',do:'AM',gach:['AB AC','MB MC'],goc:['ABI IBC ACI ICB'],cao:260,r:26})}
// thẳng hàng, phương pháp 4: hai góc trùng nhau
{const B=[0,0],A=[2.8,0],M=[1.6*u(48)[0],1.6*u(48)[1]],N=[3*u(48)[0],3*u(48)[1]],X=[2.2*u(-48)[0],2.2*u(-48)[1]]
 hinh('lt-th6',{A,B,M,N},'A B M N',{doan:'AB',do:'BN',goc:['ABM ABN'],cao:220,r:26})
 hinh('lt-th6s',{A,B,M,N:X},'A B M N',{doan:'AB BM BN',goc:['ABM ABN'],cao:230,r:26})}
{const A=[0,0],B=[0,1.7],C=[1.7*Math.sqrt(3),0],E=giua(B,C);hinh('lt-vd6',{A,B,C,E},'A B C E',{doan:'AB AC AE',do:'BC',vuong:'BAC',gach:['AB AE EB'],soGoc:[['ACB','30°',.75]],cao:240})}
