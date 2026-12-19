import {hinh,cat,giua,vg} from './may.mjs'
const B=[0,0],C=[5,0],A=[2.2,1.7],mB=giua(A,B),mC=giua(A,C),O=cat(mB,vg(mB,A,B),mC,vg(mC,A,C)),M=cat(mB,vg(mB,A,B),B,C),N=cat(mC,vg(mC,A,C),B,C),P={A,B,C,O,M,N},G={tam:'ABC'}
hinh('g3-c1',P,'A B C O M N',{...G,doan:'OM ON',do:'OA OB OC',gachDo:['OA OB OC']})
hinh('g3-c2',P,'A B C O M N',{...G,doan:'OM ON AM AN',do:'AO',gach:['MA MB','NA NC'],gocDo:['MAO OAN']})
