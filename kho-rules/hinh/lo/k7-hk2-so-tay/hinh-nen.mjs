// Hình Phần 1 — Lý thuyết cơ bản
import {hinh,chan,giua,dx,cat,vg,d,pg} from './may.mjs'
const R=Math.PI/180
// 1.2 tam giác cân
{const A=[0,2.2],h=2.2*Math.tan(20*R),B=[-h,0],C=[h,0];hinh('lt-can1',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC'],goc:['BAC'],gocDo:['ABC ACB'],soGoc:[['BAC','40°',.72],['ABC','70°',.5],['ACB','70°',.5]],r:20,rong:260})}
{const A=[0,2.2],B=[-1.1,0],C=[1.1,0];hinh('lt-can0',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC'],goc:['ABC ACB'],cao:220})}
{const h=2*Math.tan(40*R),A=[0,2],B=[-h,0],C=[h,0];hinh('lt-can3',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC'],goc:['ABC ACB'],gocDo:['BAC'],soGoc:[['BAC','80°',.5],['ABC','50°',.62],['ACB','50°',.62]],r:20,cao:230})}
{const B=[-1.2,0],C=[1.2,0],A=[0,1.2*Math.sqrt(3)];hinh('lt-deu',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC BC'],goc:['BAC ABC ACB'],soGoc:[['BAC','60°',.62],['ABC','60°',.62],['ACB','60°',.62]],cao:210})}
{const A=[0,2.4],B=[-1.2,0],C=[1.2,0],D=giua(A,B,.55),E=giua(A,C,.55);hinh('lt-can2',{A,B,C,D,E},'A B C D E',{tam:'ABC',do:'DE BC',gach:['AD AE'],goc:['ADE AED ABC ACB'],cao:240})}
// 1.3 thẳng hàng
{const A=[0,2.6],B=[-1.5,0],C=[1.5,0],D=[0,0],I=[0,1],P={A,B,C,D,I}
 hinh('lt-th1',P,'A B C I D',{doan:'AB AC',do:'AD',gocDo:['BAI CAI'],cao:230,r:24})
 hinh('lt-vd1',P,'A B C I D',{tam:'ABC',doan:'IB IC',do:'AD',gach:['AB AC','IB IC'],gocDo:['BAI CAI'],cao:230,r:24})
 hinh('lt-th2',P,'A B C I D',{doan:'BC',do:'AD',gach:['DB DC'],vuong:'ADC',cao:230})
 hinh('lt-vd2',P,'A B C I D',{tam:'ABC',doan:'IB IC',do:'AD',gach:['AB AC','IB IC','DB DC'],cao:230})}
{const B=[0,0],C=[3.6,0],A=[1,2],M=giua(B,C),D=dx(A,M),P={A,B,C,M,D}
 hinh('lt-th3',P,'A B C M D',{doan:'BC',do:'AD',goc:['AMB CMD'],cao:260})
 hinh('lt-vd3a',P,'A B C M D',{doan:'BC MA MD',goc:['AMB CMD'],cao:260})
 hinh('lt-vd3',P,'A B C M D',{tam:'ABC',doan:'CD',do:'AD',gach:['AB CD','MB MC'],goc:['ABM DCM'],lam:'ABM',hong:'DCM',cao:260})}
{const B=[0,0],C=[3,0],A=[1,3],M=giua(A,B),N=giua(A,C),D=dx(C,M),E=dx(B,N),P={A,B,C,M,N,D,E}
 hinh('lt-th4',P,'A B C D E',{doan:'BC',do:'DE',rong:260,cao:200})
 hinh('lt-vd4',P,'A B C M N D E',{tam:'ABC',doan:'CD BE',do:'DE',gach:['MA MB','MD MC','NA NC','NE NB'],rong:330})}
{const B=[-1.9,0],C=[1.9,0],M=[0,0],A=[-1,1.7],D=[1,1.7];hinh('lt-th3s',{A,B,C,M,D},'A B C M D',{doan:'BC MA MD',goc:['AMB CMD'],cao:220})}
{const A=[0,1.1],D=[0,2.3],E=[0,-.8],m=[-1.6,0],n=[1.8,0],H=[0,0],P={A,D,E,d:n,m,H};hinh('lt-th4v',P,'D A E d',{doan:'md',do:'DE',vuong:'AHd',them:'m',cao:240})}
{const O=[0,0],u=t=>[Math.cos(t*R),Math.sin(t*R)],n=(p,k)=>[p[0]*k,p[1]*k],x=n(u(0),3.5),y=n(u(56),3.5),A=n(u(0),2.3),B=n(u(56),2.3),M=n(u(28),2.3/Math.cos(28*R)),I=giua(A,B);hinh('lt-vd1b',{O,x,y,A,B,M,I},'O x y A B M I',{doan:'Ox Oy MA MB AB',do:'OM',gach:['OA OB','IA IB'],vuong:'MAO MBO',cao:260})}
{const A=[0,3],B=[-1.45,0],C=[1.45,0],M=[0,0],E=chan(B,A,C),F=chan(C,A,B),H=cat(B,E,C,F);hinh('lt-vd2b',{A,B,C,M,E,F,H},'A B C M E F H',{tam:'ABC',doan:'BE CF',do:'AM',gach:['AB AC','MB MC'],vuong:'BEC CFB',cao:270})}
{const A=[0,0],B=[0,2.2],C=[3,0],D=[-1.1,1.1],E=[1.5,-1.5];hinh('lt-vd3c',{A,B,C,D,E},'A:225 B C D E',{tam:'ABC',doan:'BD CE',do:'DE',gach:['DA DB','EA EC'],vuong:'ADB AEC BAC',soGoc:[['DAB','45°',.75],['CAE','45°',.8]],cao:270})}
{const A=[1,2],B=[0,0],C=[3.2,0],D=[-.9,2],E=[3.3,2];hinh('lt-vd4a',{A,B,C,D,E},'A B C D E',{tam:'ABC',do:'DE',goc:['DAB ABC','EAC ACB'],cao:210})}
{const A=[0,0],C=[3,0],B=[0,2],M=[1.5,0],D=[3,-2],E=[3,1.5];hinh('lt-vd4c',{A,B,C,M,D,E},'A B C M D E',{tam:'ABC',doan:'BD',do:'DE',gach:['MA MC','MB MD'],vuong:'BAC ACE',lam:'MAB',hong:'MCD',cao:270})}
// 1.4 góc – cạnh
{const B=[0,0],C=[3.6,0],A=[.9,2];hinh('lt-gc1',{A,B,C},'A B C',{doan:'AB BC',do:'AC',goc:['ACB'],gocDo:['ABC'],cao:210})}
{const A=[0,0],B=[0,1.9],C=[3,0];hinh('lt-gc2',{A,B,C},'A B C',{doan:'AB AC',do:'BC',vuong:'BAC',cao:210})}
{const B=[0,0],C=[2.2,0],A=[.8,1.9],x=[3.5,0];hinh('lt-gc3',{A,B,C,x},'A B C x',{doan:'AB AC Bx',goc:['ABC','BAC'],gocDo:['ACx'],cao:210})}
{const A=[0,0],B=[-1.3,-1.1],C=[2.3,-1.1];hinh('lt-gc2b',{A,B,C},'A B C',{doan:'AB AC',do:'BC',goc:['BAC'],cao:190})}
{const c=4*Math.sin(40*R)/Math.sin(80*R),B=[0,0],C=[4,0],A=[c*Math.cos(60*R),c*Math.sin(60*R)];hinh('lt-vdgc1',{A,B,C},'A B C',{tam:'ABC',goc:['BAC','ABC'],gocDo:['ACB'],soGoc:[['BAC','80°',.75],['ABC','60°',.75]],cao:230})}
{const B=[0,0],C=[6,0],A=[2.25,Math.sqrt(16-2.25**2)];hinh('lt-vdgc2',{A,B,C},'A B C',{tam:'ABC',so:[['AB','4 cm'],['AC','5 cm'],['BC','6 cm']],cao:230})}
{const A=[0,0],B=[0,2.1],C=[3,0],D=cat(B,pg(A,B,C),A,C),E=chan(D,B,C);hinh('lt-vdgc3',{A,B,C,D,E},'A B C D E',{tam:'ABC',doan:'BD',do:'DA DC',net:'DE',vuong:'BAC DEC',goc:['ABD EBD'],lam:'ABD',hong:'EBD',cao:240})}
// 1.5 đường xiên
{const H=[0,0],A=[0,2],B=[-1,0],C=[1.9,0],m=[-1.7,0],n=[2.6,0],P={A,H,B,C,d:n,m};hinh('lt-xien',P,'A H B C d',{doan:'md AB AC',do:'AH',vuong:'AHC',cao:230,them:'m'})}
{const H=[0,0],A=[0,2.2],B=[-1,0],C=[2.2,0],M=[1.1,0];hinh('lt-vdxien',{A,B,C,H,M},'A B C H M',{tam:'ABC',doan:'AH',do:'AM',vuong:'AHC',cao:230})}
// 1.6 ba cạnh
{const B=[0,0],C=[3.4,0],A=[1,1.7];hinh('lt-ba',{A,B,C},'A B C',{doan:'AB AC',do:'BC',cao:200})}
{const B=[0,0],C=[4,0],A=[2,Math.sqrt(77)];hinh('lt-vdba1',{A,B,C},'A B C',{tam:'ABC',gach:['AB AC'],so:[['BC','4 cm'],['AB','9 cm'],['AC','9 cm']],cao:270})}
{const B=[0,0],C=[4,0],A=[1.2,2.9],M=[1.9,1],I=cat(B,M,A,C);hinh('lt-vdba2',{A,B,C,M,I},'A B C M I',{tam:'ABC',do:'MB MC',net:'MI',cao:250})}
// 1.7 trọng tâm
{const B=[0,0],C=[3.8,0],A=[1.2,2.7],M=giua(B,C),N=giua(A,C),P_=giua(A,B),G=cat(A,M,B,N);hinh('lt-tt',{A,B,C,M,N,P:P_,G},'A B C M N P G!',{tam:'ABC',doan:'BN CP',do:'AM',gach:['MB MC','NA NC','PA PB'],cao:250})}
{const B=[0,0],C=[10,0],M=[5,0],A=[5+9*Math.cos(110*R),9*Math.sin(110*R)],G=giua(A,M,2/3);hinh('lt-vdtt1',{A,B,C,M,G},'A B C M G',{tam:'ABC',do:'AM',gach:['MB MC'],cao:250})}
{const B=[0,0],C=[3.8,0],A=[1.2,2.7],M=giua(B,C),N=giua(A,C),P_=giua(A,B),G=cat(A,M,B,N);hinh('lt-vdtt2',{A,B,C,M,N,P:P_,G},'A B C M N P G',{tam:'ABC',doan:'BN CP',do:'AM',gach:['MB MC','NA NC','PA PB'],cao:250})}
// 1.8 phân giác
{const g=24*R,O=[0,0],x=[2.9,0],y=[2.9*Math.cos(2*g),2.9*Math.sin(2*g)],M=[2*Math.cos(g),2*Math.sin(g)],A=chan(M,O,x),B=chan(M,O,y);hinh('lt-pg1',{O,x,y,M,A,B},'O x y M A B',{doan:'Ox Oy OM',do:'MA MB',vuong:'MAO MBO',goc:['AOM BOM'],gachDo:['MA MB'],r:26,cao:240})}
{const B=[0,0],C=[4,0],A=[1.2,2.8],a=d(B,C),b=d(C,A),c=d(A,B),s=a+b+c,I=[(a*A[0]+b*B[0]+c*C[0])/s,(a*A[1]+b*B[1]+c*C[1])/s],D=chan(I,B,C),E=chan(I,C,A),F=chan(I,A,B);hinh('lt-pg2',{A,B,C,I,D,E,F},'A B C I! D E F',{tam:'ABC',doan:'IA IB IC',do:'ID IE IF',vuong:'IDC IEA IFB',gachDo:['ID IE IF'],cao:250})}
{const B=[0,0],C=[4,0],A=[1.2,2.8],a=d(B,C),b=d(C,A),c=d(A,B),s=a+b+c,I=[(a*A[0]+b*B[0]+c*C[0])/s,(a*A[1]+b*B[1]+c*C[1])/s],D=chan(I,B,C),E=chan(I,C,A),F=chan(I,A,B);hinh('lt-vdpg',{A,B,C,I,D,E,F},'A B C I D E F',{tam:'ABC',doan:'IB IC ID IE IF',do:'AI',vuong:'IDC IEA IFB',goc:['ABI CBI','ACI BCI'],cao:250})}
// 1.9 trung trực
{const A=[-1.4,0],B=[1.4,0],I=[0,0],M=[0,1.7],u=[0,2.3],v=[0,-.6],P={A,B,M,d:u,v,I};hinh('lt-trt1',P,'A B M d',{doan:'AB dv',do:'MA MB',gach:['IA IB'],gachDo:['MA MB'],vuong:'MIB',them:'v',cao:250})}
{const B=[0,0],C=[3.8,0],A=[1.4,3],M=giua(B,C),N=giua(A,C),K=giua(A,B),O=cat(M,vg(M,B,C),N,vg(N,A,C));hinh('lt-trt2',{A,B,C,M,N,K,O},'A B C M N K O!',{tam:'ABC',doan:'OM ON OK',do:'OA OB OC',vuong:'OMC ONA OKB',gach:['MB MC','NA NC','KA KB'],cao:260})}
{const B=[0,0],C=[3.8,0],A=[1.4,3],M=giua(B,C),N=giua(A,C),K=giua(A,B),O=cat(M,vg(M,B,C),N,vg(N,A,C));hinh('lt-vdtrt',{A,B,C,N,K,O},'A B C O',{tam:'ABC',doan:'ON OK',do:'OA OB OC',vuong:'ONA OKB',gach:['KA KB','NA NC'],cao:260})}
// 1.10 đường cao
{const B=[0,0],C=[3.8,0],A=[1.3,2.9],D=chan(A,B,C),E=chan(B,A,C),F=chan(C,A,B),H=cat(A,D,B,E);hinh('lt-cao1',{A,B,C,D,E,F,H},'A B C D E F H!',{tam:'ABC',doan:'AD BE CF',vuong:'ADC BEC CFB',cao:250})}
{const B=[0,0],C=[3.8,0],A=[1.3,2.9],D=chan(A,B,C),E=chan(B,A,C),F=chan(C,A,B),H=cat(A,D,B,E);hinh('lt-vdcao',{A,B,C,E,F,H,D},'A B C E F H',{tam:'ABC',doan:'BE CF',do:'AH',vuong:'BEC CFB',cao:250})}
{const B=[0,0],C=[3.6,0],A=[1.5,1.15],D=chan(A,B,C),E=chan(B,A,C),F=chan(C,A,B),H=cat(A,D,B,E);hinh('lt-cao2',{A,B,C,D,E,F,H},'A B C D E F H!',{tam:'ABC',doan:'AD BH CH',net:'AH AE AF',vuong:'ADC BEC CFB',cao:270})}
