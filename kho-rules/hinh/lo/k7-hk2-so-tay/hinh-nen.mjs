import {hinh,chan} from './may.mjs'
{const A=[-1.3,0],B=[1.3,0],I=[0,0],M=[0,1.7];hinh('nen-c1',{A,B,I,M},'A B M I',{doan:'AB MA MB',net:'MI',gach:['MA MB','IA IB'],vuongDo:'MIA'})}
{const A=[0,2.1],B=[-1.15,0],C=[1.15,0],M=[0,0];hinh('nen-c2',{A,B,C,M},'A B C M',{tam:'ABC',do:'AM',gach:['AB AC','MB MC'],gocDo:['BAM MAC'],vuongDo:'AMB'})}
{const g=.4,O=[0,0],x=[2.7,0],y=[2.7*Math.cos(2*g),2.7*Math.sin(2*g)],M=[1.9*Math.cos(g),1.9*Math.sin(g)],A=chan(M,O,x),B=chan(M,O,y);hinh('nen-c3',{O,x,y,M,A,B},'O x y M A B',{doan:'Ox Oy OM',do:'MA MB',vuong:'MAO MBO',goc:['AOM MOB'],gachDo:['MA MB'],r:26})}
