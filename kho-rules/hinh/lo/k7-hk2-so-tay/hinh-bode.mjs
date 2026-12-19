// Hình Phần 2 — Bổ đề
import {hinh,chan,giua,dx} from './may.mjs'
const R=Math.PI/180
{const A=[0,2.4],B=[-1.25,0],C=[1.25,0],D=giua(A,B,.7),E=giua(A,C,.7),P={A,B,C,D,E}
 hinh('bd-1a',P,'A B C D E',{tam:'ABC',do:'DE BC',gach:['AB AC'],gachDo:['AD AE'],cao:240})
 hinh('bd-1a-cm',P,'A B C D E',{tam:'ABC',do:'DE',goc:['ADE ABC'],lam:'ADE',cao:240})}
{const A=[0,0],B=[-1.2,-1.7],C=[1.2,-1.7],D=giua(A,B,-.6),E=giua(A,C,-.6),P={A,B,C,D,E};hinh('bd-1b-cm',P,'A B C D E',{doan:'BD CE BC',do:'DE',goc:['ADE ABC'],gocDo:['DAE BAC'],lam:'ADE',hong:'ABC',cao:260});hinh('bd-1b',P,'A B C D E',{doan:'BD CE',do:'BC DE',gach:['AB AC'],gachDo:['AD AE'],cao:260})}
{const A=[-1.3,0],B=[1.3,0],M=[0,1.8],N=[0,-.9],I=[0,0];hinh('bd-2',{A,B,M,N,I},'A B M N',{doan:'AB MA MB NA NB',do:'MN',gach:['MA MB','NA NB'],gachDo:['IA IB'],vuongDo:'MIB'})}
{const A=[-1.3,0],B=[1.3,0],I=[0,0],M=[0,1.7];hinh('nen-c1',{A,B,I,M},'A B M I',{doan:'AB MA MB',net:'MI',gach:['MA MB','IA IB'],vuongDo:'MIA'})}
{const A=[0,2.1],B=[-1.15,0],C=[1.15,0],M=[0,0],P={A,B,C,M}
 hinh('bd-3',P,'A B C M',{tam:'ABC',do:'AM',gach:['AB AC'],gachDo:['MB MC'],gocDo:['BAM CAM'],vuongDo:'AMB'})
 hinh('bd-3b',P,'A B C M',{tam:'ABC',doan:'AM',gach:['MB MC'],vuong:'AMB',gachDo:['AB AC'],lam:'ABM',hong:'ACM',cao:230})
 hinh('bd-3c',P,'A B C M',{tam:'ABC',doan:'AM',goc:['BAM CAM'],vuong:'AMB',gachDo:['AB AC'],lam:'ABM',hong:'ACM',cao:230})
 const E=chan(M,A,B),F=chan(M,A,C);hinh('bd-3d',{...P,E,F},'A B C M E F',{tam:'ABC',doan:'AM',net:'ME MF',goc:['BAM CAM'],gach:['MB MC'],gachDo:['ME MF'],vuongDo:'MEB MFC',lam:'MBE',hong:'MCF',cao:230})
 hinh('nen-c2',P,'A B C M',{tam:'ABC',do:'AM',gach:['AB AC','MB MC'],gocDo:['BAM MAC'],vuongDo:'AMB',lam:'ABM',hong:'ACM'})}
{const g=.4,O=[0,0],x=[2.7,0],y=[2.7*Math.cos(2*g),2.7*Math.sin(2*g)],M=[1.9*Math.cos(g),1.9*Math.sin(g)],A=chan(M,O,x),B=chan(M,O,y),P={O,x,y,M,A,B}
 hinh('bd-4',P,'O x y M A B',{doan:'Ox Oy',do:'OM',vuong:'MAO MBO',gach:['MA MB'],gocDo:['AOM MOB'],r:26,nhat:'MA MB'})
 hinh('nen-c3',P,'O x y M A B',{doan:'Ox Oy OM',do:'MA MB',vuong:'MAO MBO',goc:['AOM BOM'],r:26,lam:'OAM',hong:'OBM'})
 hinh('bd-4b',P,'O x y M A B',{doan:'Ox Oy MA MB',do:'OM',vuong:'MAO MBO',gach:['MA MB'],r:26,lam:'OAM',hong:'OBM'})}
{const B=[0,0],C=[3.6,0],A=[1,2],M=giua(B,C),D=dx(A,M),P={A,B,C,M,D}
 hinh('bd-5',P,'A B C M D',{tam:'ABC',doan:'AM BD',net:'MD',do:'AB CD',gach:['MB MC','MA MD'],gachDo:['AB CD'],cao:260})
 hinh('bd-5-cm',P,'A B C M D',{tam:'ABC',doan:'AM',net:'MD',do:'CD',gach:['MB MC','MA MD'],lam:'AMB',hong:'DMC',cao:260})}
{const A=[0,0],B=[0,2],C=[3,0],M=giua(B,C),D=dx(A,M),P={A,B,C,M,D}
 hinh('bd-6',P,'A B C M',{tam:'ABC',do:'AM',vuong:'BAC',gachDo:['MA MB MC'],cao:230})
 hinh('bd-6-cm',P,'A B C M D',{tam:'ABC',do:'AM',net:'MD CD',vuong:'BAC',vuongDo:'DCA',gach:['MB MC'],gachDo:['AB CD'],cao:240})
 hinh('bd-6b',P,'A B C M',{tam:'ABC',doan:'AM',gach:['MA MB MC'],goc:['MAB ABC','MAC ACB'],cao:230})}
{const A=[0,0],B=[0,-1.5],C=[1.5*Math.tan(60*R),0],D=[0,1.5],P={A,B,C,D}
 hinh('bd-7',P,'A B C',{tam:'ABC',do:'BC',vuong:'BAC',goc:['ABC'],soGoc:[['ABC','60°',.6],['ACB','30°',.85]],cao:230})
 hinh('bd-7-cm',P,'A B C D',{tam:'ABC',net:'AD CD',vuong:'BAC',gach:['AB AD'],goc:['ABC'],soGoc:[['ABC','60°',.6]],cao:270})}
