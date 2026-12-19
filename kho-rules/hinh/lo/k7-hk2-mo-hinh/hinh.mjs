// Hình đề chung của 36 nhóm, dựng bằng toạ độ (không vẽ tay).  import {ve} from './hinh.mjs'; ve('B2') → chuỗi SVG
const P=(x,y)=>[x,y],ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],su=(a,b)=>[a[0]-b[0],a[1]-b[1]],k=(a,t)=>[a[0]*t,a[1]*t],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cr=(a,b)=>a[0]*b[1]-a[1]*b[0],len=a=>Math.hypot(...a),d=(a,b)=>len(su(a,b))
const mid=(a,b)=>k(ad(a,b),.5),lerp=(a,b,t)=>ad(a,k(su(b,a),t)),dx=(a,o)=>su(k(o,2),a),foot=(p,a,b)=>lerp(a,b,dot(su(p,a),su(b,a))/dot(su(b,a),su(b,a)))
const X=(a,b,c,e)=>lerp(a,b,cr(su(c,a),su(e,c))/cr(su(b,a),su(e,c))),perp=(p,a,b)=>{const v=su(b,a);return ad(p,[-v[1],v[0]])},par=(p,a,b)=>ad(p,su(b,a))
const bis=(a,o,b)=>ad(o,ad(k(su(a,o),1/d(a,o)),k(su(b,o),1/d(b,o)))),ref=(p,a,b)=>dx(p,foot(p,a,b)),tren=(o,a,l)=>ad(o,k(su(a,o),l/d(a,o)))
// mỗi hình: p = điểm · s = nét liền · n = nét đứt · v = góc vuông 'XOY' (đỉnh ở giữa) · b = đoạn bằng nhau, mỗi phần tử một nhóm · g = góc bằng nhau, mỗi phần tử một nhóm
const can=(h=1.9)=>({A:P(0,h),B:P(-1,0),C:P(1,0)}),vuong=(c=1.75)=>{const A=P(0,0),B=P(0,1.25),C=P(c*1.25,0),D=X(B,bis(A,B,C),A,C),E=foot(D,B,C);return{A,B,C,D,E}}
const TG='AB BC CA'
const H={
A1(){const q=can(),{A,B,C}=q,M=P(0,0),E=foot(M,A,B),F=foot(M,A,C),D=X(B,perp(B,A,B),C,perp(C,A,C));return{p:{...q,M,E,F,D},s:TG+' AM ME MF',n:'EF BD CD MD',v:'MEA MFA ABD ACD',b:['BM MC'],g:['BAM MAC']}},
A2(){const q=can(),{A,B,C}=q,H=P(0,0),D=mid(A,B),E=mid(A,C),G=X(C,D,A,H);return{p:{...q,H,D,E,G},s:TG+' AH HD CD',n:'BE',v:'AHC',g:['BAH HAC DHA']}},
A3(){const q=can(),{A,B,C}=q,H=P(0,0),E=mid(A,C),G=X(B,E,A,H),F=dx(G,E),K=X(F,H,C,G);return{p:{...q,H,E,G,F,K},s:TG+' AH BF CF',n:'FH CG',v:'AHB',b:['GE EF','AE EC']}},
A4(){const q=can(),{A,B,C}=q,D=lerp(A,C,.55),E=lerp(A,B,.55),I=X(B,D,C,E);return{p:{...q,D,E,I,M:P(0,0)},s:TG+' BD CE',n:'DE AI IM',b:['AD AE']}},
A5(){const q=can(1.5),{A,B,C}=q,M=P(0,0),D=dx(A,M),N=mid(A,B),Q=mid(C,D);return{p:{...q,M,D,N,P:Q},s:TG+' AD CD',n:'BD NP',b:['AM MD','BM MC']}},
A6(){const q=can(1.9),{A,B,C}=q,D=foot(B,A,C),E=foot(C,A,B);return{p:{...q,D,E,H:X(B,D,C,E),M:P(0,0)},s:TG+' BD CE',n:'DE AM',v:'BDC CEB'}},
A7(){const q=can(1.6),{A,B,C}=q,D=P(-1.75,0),E=P(1.75,0),H=foot(B,A,D),K=foot(C,A,E);return{p:{...q,D,E,H,K,M:P(0,0),I:X(H,B,K,C)},s:'AB AC DE AD AE BH CK AM',n:'BI CI MI HK',v:'BHA CKA',b:['DB CE']}},
A8(){const q=can(1.7),{A,B,C}=q,D=P(-.35,0),E=P(1.65,0),M=X(D,P(-.35,1),A,B),N=X(E,P(1.65,1),A,C),I=X(M,N,B,C),O=X(I,perp(I,M,N),A,P(0,0));return{p:{...q,D,E,M,N,I,O,H:P(0,0)},s:'AB AN BE MD EN MN',n:'AO OI OC',v:'MDC NEB OIN',b:['BD CE']}},
B1(){const q=vuong();return{p:q,s:TG+' BD DE',n:'AE',v:'BAC DEB',g:['ABD DBE']}},
B2(){const q=vuong(),{A,B,C,D,E}=q,F=X(E,D,B,A),M=mid(F,C);return{p:{...q,F,M},s:TG+' BD DE DF AF FC',n:'DM AE',v:'BAC DEB',b:['FM MC'],g:['ABD DBE']}},
B3(){const q=vuong(),{A,B,C,D}=q,H=foot(A,B,C);return{p:{...q,H,I:X(A,H,B,D)},s:TG+' BD DE AH AE',n:'IE',v:'DEB AHB',g:['ABD DBE']}},
B4(){const q=vuong(Math.sqrt(3)),{B,C,D,A}=q,K=foot(C,B,D),F=X(C,K,B,A);return{p:{...q,K,F},s:TG+' BK DE CF AF',n:'DF AE',v:'BAC DEB BKC',g:['ABD DBE']}},
B5(){const q=vuong(),{A,B,C,D,E}=q,K=X(E,perp(E,A,E),A,C),M=X(B,D,A,E),I=mid(E,K);return{p:{...q,K,M,I},s:TG+' BD DE AE EK',n:'AI KM',v:'DEB AEK',g:['ABD DBE']}},
B6(){const A=P(0,1.2),B=P(-.85,0),C=P(1.2*1.2/.85,0),H=P(0,0),D=X(A,bis(H,A,C),B,C),E=foot(D,A,C),K=X(E,D,A,H);return{p:{A,B,C,H,D,E,K,I:mid(K,C)},s:TG+' AK AD EK KC',n:'DI',v:'BAC DEA AHB',g:['HAD DAC']}},
C1(){const A=P(-.1,1.7),B=P(-.8,0),C=P(2.1,0),D=X(A,bis(B,A,C),B,C),E=tren(A,C,d(A,B)),F=X(E,D,A,B);return{p:{A,B,C,D,E,F},s:TG+' AD EF BF FC',n:'BE',b:['AB AE'],g:['BAD DAC']}},
C2(){const g=.42,O=P(0,0),x=P(2.6,0),y=k(P(Math.cos(2*g),Math.sin(2*g)),2.6),M=k(P(Math.cos(g),Math.sin(g)),1.5),A=foot(M,O,x),B=foot(M,O,y),D=X(B,M,O,x),E=X(A,M,O,y);return{p:{O,M,A,B,D,E,N:mid(D,E)},tia:{x,y},s:'Ox Oy OM BD AE',n:'DE MN AB',v:'MAO MBO',g:['AOM MOB']}},
C3(){const A=P(.45,1.75),B=P(-.6,0),C=P(2,0),I=X(A,bis(B,A,C),C,bis(A,C,B));return{p:{A,B,C,I,D:foot(I,B,C),E:foot(I,A,C),F:foot(I,A,B)},s:TG+' AI CI ID IE IF',n:'BI',v:'IDC IEA IFB',g:['BAI IAC'],g2:['ACI ICB']}},
D1(){const A=P(0,0),B=P(-1,0),D=P(1,0),C=P(0,1.8),M=mid(C,D);return{p:{A,B,C,D,M,G:X(B,M,A,C)},s:'BD AC BC CD BM',n:'',v:'BAC',b:['AB AD'],b2:['CM MD']}},
D2(){const A=P(0,0),B=P(-1,0),D=P(1,0),C=P(0,1.7),K=foot(A,B,C),Hh=foot(A,C,D),E=foot(B,C,D),I=X(B,E,A,C);return{p:{A,B,C,D,K,H:Hh,E,I,F:foot(I,B,C)},s:'BD AC BC CD AK AH BE IF',n:'EF KH',v:'AKB AHD BEC IFC',b:['AB AD']}},
E1(){const A=P(0,1.1),H=P(0,0),B=P(-.65,0),C=P(1.21/.65,0),D=P(.65,0),E=foot(C,A,D),K=X(A,H,C,E);return{p:{A,B,C,H,D,E,K},s:TG+' AK AE CK',n:'DK',v:'BAC AHB CEA',b:['BH HD']}},
E2(){const A=P(0,1.1),H=P(0,0),B=P(-.65,0),C=P(1.21/.65,0),M=P(0,-1.1),N=P(.65,0),Q=foot(A,M,C);return{p:{A,B,C,H,M,N},phu:{Q},s:TG+' AM MC AQ',n:'MN BM',v:'BAC AHB AQC',b:['AH HM']}},
F1(){const A=P(-.45,1.3),B=P(-1.1,0),C=P(1.3,0),M=mid(B,C);return{p:{A,B,C,M,D:dx(A,M)},s:TG+' AD CD BD',n:'',b:['AM MD','BM MC']}},
F2(){const A=P(.2,1.5),B=P(-1,0),C=P(1.2,0),E=mid(A,C),F=mid(A,B);return{p:{A,B,C,E,F,G:X(B,E,C,F),P:dx(B,E),Q:dx(C,F)},s:TG+' BP CQ PQ',n:'BQ CP',b:['BE EP','CF FQ']}},
F3(){const A=P(-.3,1.5),B=P(-1,0),C=P(1.6,0),D=mid(B,C),E=X(D,par(D,A,B),B,par(B,A,D));return{p:{A,B,C,D,E,I:X(A,E,B,D),K:mid(C,E)},s:TG+' AD DE BE AE',n:'CE DK',b:['BD DC']}},
F4(){const A=P(0,0),B=P(0,1.2),C=P(1.9,0),M=mid(A,C);return{p:{A,B,C,M,D:dx(B,M)},s:TG+' BD CD',n:'',v:'BAC MCD',b:['AM MC','BM MD']}},
F5(){const A=P(0,0),B=P(-.5,-1.05),C=P(1.2,-1.05),M=dx(B,A),N=dx(C,A),I=lerp(B,C,.62);return{p:{A,B,C,M,N,I,K:X(I,A,M,N)},s:'BM CN BC MN',n:'IK NB MC',b:['AB AM','AC AN']}},
F6(){const A=P(0,0),B=P(0,1.3),C=P(2,0),M=mid(B,C),Hh=foot(M,A,C);return{p:{A,B,C,M,D:dx(A,M),H:Hh,G:X(B,Hh,A,M)},s:TG+' AD CD MH',n:'BH',v:'BAC MHC',b:['AM MD BM MC']}},
G1(){const A=P(0,1.6),B=P(-.85,0),C=P(1.15,0),Hh=P(0,0),D=ref(Hh,A,B),E=ref(Hh,A,C);return{p:{A,B,C,H:Hh,D,E,M:X(D,E,A,B),N:X(D,E,A,C)},s:TG+' AH DE HM HN AD AE',n:'DH EH',v:'AHC',g:['MHA AHN']}},
G2(){const A=P(-1,0),B=P(1.1,0),C=P(.3,1.9),D=foot(A,B,C),E=foot(B,A,C),h=X(A,D,B,E);return{p:{A,B,C,D,E,H:h},phu:{Q:foot(C,A,B)},s:TG+' AD BE',n:'CQ',v:'ADB BEA CQB'}},
G3(){const A=P(0,.95),B=P(-1.5,0),C=P(1.9,0),a=mid(A,B),b=mid(A,C),O=X(a,perp(a,A,B),b,perp(b,A,C));return{p:{A,B,C,O,M:X(a,O,B,C),N:X(b,O,B,C)},phu:{Q:a,R:b},s:TG+' OQ OR AM AN',n:'OA OB OC',v:'OQA ORA'}},
H1(){const A=P(.1,1.5),B=P(-.8,0),C=P(1.9,0);return{p:{A,B,C},s:TG,n:'',ghi:'Góc B > góc C thì AC > AB'}},
H2(){const A=P(0,1.5),Hh=P(0,0),B=P(-.9,0),C=P(1.8,0);return{p:{A,H:Hh,B,C},s:TG+' AH',n:'',v:'AHC',ghi:'AH < AB < AC vì HB < HC'}},
H3(){const A=P(.3,1.6),B=P(-.9,0),C=P(1.6,0),O=P(.3,.62);return{p:{A,B,C,O,D:X(A,O,B,C)},s:TG+' AO OC',n:'OD',ghi:'OA + OC < AB + BC'}},
I1(){const A=P(0,0),B=P(-.7,-1.25),C=P(.95,-1.25),q=(p,s)=>[-s*p[1],s*p[0]],D=q(B,-1),E=q(C,1);return{p:{A,B,C,D,E,M:mid(B,C)},s:TG+' AD BD AE CE CD BE',n:'DE AM',v:'BAD CAE',b:['AB AD'],b2:['AC AE']}},
I2(){const A=P(0,1.3),B=P(-1.3,0),C=P(1.3,0),M=P(0,0),D=P(-.5,0),Hh=foot(B,A,D),K=foot(C,A,D);return{p:{A,B,C,M,D,H:Hh,K},s:TG+' AH BH CK',n:'AM MH MK',v:'BAC BHA CKA'}},
I3(){const g=37*Math.PI/180,B=P(0,0),A=k(P(Math.cos(2*g),Math.sin(2*g)),1.5),C=P(A[0]+A[1]/Math.tan(g),0),Hh=P(A[0],0),M=tren(B,dx(A,B),d(B,Hh));return{p:{A,B,C,H:Hh,M,D:X(M,Hh,A,C)},s:TG+' AH BM MD',n:'BD',v:'AHC',b:['BH BM']}}
}
export const MA=Object.keys(H)
export function ve(id,W=330,HH=250){
  const h=H[id](),all={...h.p,...(h.phu||{}),...(h.tia||{})},v=Object.values(all),le=24,xs=v.map(q=>q[0]),ys=v.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min((W-2*le)/(x1-x0),(HH-2*le)/(y1-y0)),ox=(W-s*(x1-x0))/2,oy=(HH-s*(y1-y0))/2
  const T={};for(const[n,q]of Object.entries(all))T[n]=[ox+s*(q[0]-x0),HH-oy-s*(q[1]-y0)]
  const n1=z=>z.toFixed(1),cap=t=>t?t.split(' ').filter(Boolean).map(w=>[T[w[0]],T[w[1]],w]):[],o=[],L=cap(h.s),N=cap(h.n)
  for(const[a,b,w]of[...L,...N])if(!a||!b)throw id+' thiếu điểm '+w
  for(const[a,b]of L)o.push(`<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}"/>`)
  for(const[a,b]of N)o.push(`<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke-dasharray="5 4" stroke-width="1.2"/>`)
  for(const w of(h.v||'').split(' ').filter(Boolean)){const O=T[w[1]],a=tren(O,T[w[0]],8),b=tren(O,T[w[2]],8),c=ad(a,su(b,O));if(Math.abs(dot(su(a,O),su(b,O)))>1)throw id+' không vuông '+w;o.push(`<path d="M${n1(a[0])} ${n1(a[1])}L${n1(c[0])} ${n1(c[1])}L${n1(b[0])} ${n1(b[1])}" fill="none" stroke-width="1"/>`)}
  ;[...(h.b||[]),...(h.b2||[])].forEach((nh,i)=>{const ds=nh.split(' '),l0=d(T[ds[0][0]],T[ds[0][1]]);for(const w of ds){const a=T[w[0]],b=T[w[1]];if(Math.abs(d(a,b)-l0)>.5)throw id+' không bằng '+w;const u=k(su(b,a),1/d(a,b)),m=mid(a,b),so=h.b2&&i===(h.b||[]).length?2:i+1;for(let j=0;j<so;j++){const c=ad(m,k(u,(j-(so-1)/2)*4));o.push(`<line x1="${n1(c[0]-u[1]*5)}" y1="${n1(c[1]+u[0]*5)}" x2="${n1(c[0]+u[1]*5)}" y2="${n1(c[1]-u[0]*5)}" stroke-width="1.2"/>`)}}})
  ;[...(h.g||[]).map(x=>[x,15]),...(h.g2||[]).map(x=>[x,21])].forEach(([nh,r])=>nh.split(' ').forEach((w,i)=>{const O=T[w[1]],R=r+i*3,a=tren(O,T[w[0]],R),b=tren(O,T[w[2]],R);o.push(`<path d="M${n1(a[0])} ${n1(a[1])}A${R} ${R} 0 0 ${cr(su(a,O),su(b,O))>0?1:0} ${n1(b[0])} ${n1(b[1])}" fill="none" stroke-width="1"/>`)}))
  // nhãn: thử 24 hướng, chọn chỗ xa nét và xa nhãn khác nhất
  const doan=[...L,...N],dat=[],kc=(p,a,b)=>{const t=Math.max(0,Math.min(1,dot(su(p,a),su(b,a))/dot(su(b,a),su(b,a))));return d(p,lerp(a,b,t))}
  for(const n of[...Object.keys(h.p),...Object.keys(h.tia||{})]){const q=T[n];let tot=null,td=-1;for(const R of[12,15])for(let i=0;i<24;i++){const c=[q[0]+R*Math.cos(i*Math.PI/12),q[1]+R*Math.sin(i*Math.PI/12)];if(c[0]<7||c[0]>W-7||c[1]<8||c[1]>HH-8)continue;const z=Math.min(11,...doan.map(([a,b])=>kc(c,a,b)),...dat.map(e=>d(c,e)*.7),...Object.entries(T).filter(([m])=>m!==n&&!(h.phu||{})[m]).map(([,e])=>d(c,e)*.8))-(R>12?.8:0);if(z>td){td=z;tot=c}}
    dat.push(tot);if(!(h.tia||{})[n])o.push(`<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="2" fill="currentColor"/>`);o.push(`<text x="${n1(tot[0])}" y="${n1(tot[1]+4.6)}">${n}</text>`);if(td<6)(ve.chat??=[]).push(id+':'+n+' '+td.toFixed(1))}
  return `<svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="Hình nhóm ${id}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${o.join('')}</svg>${h.ghi?`<p class="p giua">${h.ghi.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p>`:''}`
}
