import {hinh,cat,chan,giua,tren} from './may.mjs'
const g=.42,O=[0,0],x=[3.8,0],y=[3.8*Math.cos(2*g),3.8*Math.sin(2*g)],M=[2*Math.cos(g),2*Math.sin(g)],A=chan(M,O,x),B=chan(M,O,y),D=cat(B,M,O,x),E=cat(A,M,O,y),N=giua(D,E),z=tren(O,M,3.3),P={O,x,y,z,M,A,B,D,E,N}
hinh('c2-c1',P,'O x y z M A B',{doan:'Ox Oy Oz MA MB',lam:'OAM',hong:'OBM',vuong:'MAO MBO',goc:['AOM MOB'],gachDo:['MA MB','OA OB'],r:26})
hinh('c2-c2',P,'O x y z M A B',{doan:'Ox Oy AB MA MB',do:'OM',gach:['MA MB','OA OB'],r:26})
hinh('c2-c3',P,'O x y z M A B D E',{doan:'Ox Oy Oz BD AE DE',lam:'MAD',hong:'MBE',vuong:'MAO MBO',gach:['MA MB','OA OB','AD BE'],gachDo:['MD ME','OD OE']})
hinh('c2-c4',P,'O D E M N',{doan:'OD OE DE MD ME',do:'ON',gach:['OD OE','MD ME'],gachDo:['ND NE'],r:26})
