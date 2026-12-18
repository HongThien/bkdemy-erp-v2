// Kiểm ĐÚNG/SAI từng ý của quyển bài tập mô hình A bằng toạ độ (nhiều tam giác ngẫu nhiên đúng điều kiện đề). Chỉ tính, không đụng DB.
// node kho-rules/hinh/lo/k9-hk2-quyen-bai-tap/kiem-so.mjs
import fs from 'node:fs'
const V=(x,y)=>[x,y],s=(a,b)=>[a[0]-b[0],a[1]-b[1]],p=(a,b)=>[a[0]+b[0],a[1]+b[1]],k=(a,t)=>[a[0]*t,a[1]*t],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cr=(a,b)=>a[0]*b[1]-a[1]*b[0]
const d=(a,b)=>Math.hypot(...s(a,b)),mid=(a,b)=>k(p(a,b),.5),per=a=>[-a[1],a[0]]
const gl=(a,b,c,e)=>{const u=s(b,a),v=s(e,c);return p(a,k(u,cr(s(c,a),v)/cr(u,v)))}           // ab ∩ ce
const ch=(x,a,b)=>{const u=s(b,a);return p(a,k(u,dot(s(x,a),u)/dot(u,u)))}                       // chân vuông góc
const cc=(a,b,c)=>gl(mid(a,b),p(mid(a,b),per(s(b,a))),mid(a,c),p(mid(a,c),per(s(c,a))))          // tâm ngoại tiếp
const lai=(a,b,o)=>{const h=ch(o,a,b);return s(k(h,2),a)}                                        // a trên (o): ab cắt lại
const goc=(a,b,c)=>Math.acos(Math.max(-1,Math.min(1,dot(s(a,b),s(c,b))/d(a,b)/d(c,b))))
const E=1e-7,eq=(a,b)=>Math.abs(a-b)<E*(1+Math.abs(a)),th=(a,b,c)=>Math.abs(cr(s(b,a),s(c,a)))<E,ss=(a,b,c,e)=>Math.abs(cr(s(b,a),s(e,c)))<E,vg=(a,b,c,e)=>Math.abs(dot(s(b,a),s(e,c)))<E
const nt=(a,b,c,...r)=>{const o=cc(a,b,c);return r.every(x=>eq(d(o,x),d(o,a)))},tr=(a,b)=>d(a,b)<E
const dx=(a,b,c,x,y,z)=>eq(d(a,b)/d(x,y),d(b,c)/d(y,z))&&eq(d(a,b)/d(x,y),d(a,c)/d(x,z)),eg=(a,b,c,x,y,z)=>eq(goc(a,b,c),goc(x,y,z))
const pgc=(a,b,c)=>p(b,p(k(s(a,b),1/d(a,b)),k(s(c,b),1/d(c,b))))
// kieu: '<' AB<AC · 'R3' BC=R√3 · '60' góc A=60 · 'nho' A trên cung nhỏ · '>' AB>AC
function tam(kieu=''){for(;;){const r=()=>Math.random()*2*Math.PI;const a=kieu==='R3'||kieu==='60'?Math.PI/3:(.5+Math.random()*.9)
 const O=V(0,0),B=V(-Math.sin(a),-Math.cos(a)),C=V(Math.sin(a),-Math.cos(a)),t=r(),A=V(Math.cos(t),Math.sin(t))
 const g=[goc(B,A,C),goc(A,B,C),goc(A,C,B)];if(kieu==='nho'){if(!(A[1]<B[1]-.05&&d(A,B)<d(A,C)-.05))continue}
 else{if(Math.max(...g)>1.5||Math.min(...g)<.3)continue;if(kieu==='>'?d(A,B)<d(A,C)+.06:d(A,B)>d(A,C)-.06)continue}
 const D=ch(A,B,C),E_=ch(B,A,C),F=ch(C,A,B);return{O,A,B,C,D,E:E_,F,H:gl(A,D,B,E_),K:k(A,-1),M:mid(B,C),T:gl(E_,F,B,C),BC:d(B,C)}}}
// vị trí A tối ưu trên cung lớn BC: hàm f(A) ⇒ trả true nếu chỗ lớn nhất ổn định (không ở biên)
const quet=(f)=>{let b=-1,bt=0;const a=Math.PI/3;for(let t=-Math.PI/2+a+.001;t<Math.PI*1.5-a;t+=.0005){const A=V(Math.cos(t),Math.sin(t)),B=V(-Math.sin(a),-Math.cos(a)),C=V(-B[0],B[1]);if(Math.max(goc(A,B,C),goc(A,C,B))>=Math.PI/2)continue;const v=f(A,B,C);if(v>b){b=v;bt=A}}return[b,bt]}
const dtAEH=()=>{const[,A]=quet((A,B,C)=>{const E=ch(B,A,C),H=gl(B,E,A,ch(A,B,C));return d(A,E)*d(E,H)});return Math.abs(A[0])<.999&&Math.abs(A[1])<.999}
const hhd=()=>{const[,A]=quet((A,B,C)=>{const D=ch(A,B,C),H=gl(A,D,B,ch(B,A,C));return d(D,H)*d(D,A)});return Math.abs(A[0])<.002}
const W={
k153:['',t=>[nt(t.A,t.E,t.H,t.F),nt(t.B,t.C,t.E,t.F)]],
k96:['<',({A,B,C,D,E,F,H})=>{const X=p(D,s(E,F)),I=gl(D,X,A,B),J=gl(D,X,C,F);return[nt(A,E,H,F),eg(E,D,A,A,D,F),tr(mid(I,J),D)]}],
k69:['<',({O,A,B,C,D,E,F})=>{const M=lai(A,D,O),N=lai(B,E,O);return[nt(A,B,D,E),ss(M,N,D,E)&&vg(O,C,M,N),eq(d(A,E)*d(A,C)*d(C,E),d(C,D)*d(A,B)*d(E,F))]}],
k110:['',({O,A,B,C,E,F,H})=>{const M=lai(B,E,O),N=lai(C,F,O);return[nt(B,C,E,F),eq(d(A,E)*d(A,C),d(A,F)*d(A,B))&&ss(E,F,M,N),d(M,N)/d(A,H)<2]}],
k184:['',({O,A,B,C,E,F})=>{const M=lai(B,E,O),N=lai(C,F,O);return[nt(B,C,E,F),ss(E,F,M,N)&&vg(E,F,O,A),dtAEH()]}],
k168:['<',({A,B,C,D,E,F,H,M:o})=>{const I=mid(A,H),M=lai(C,I,o),K=gl(E,F,A,D);return[nt(B,C,E,F),vg(I,E,E,o),th(B,K,M)]}],
k102:['<',({O,A,B,C,E,F,H,M:K})=>{const x=pgc(F,H,B),M=gl(H,x,A,B),N=gl(H,x,A,C),I=mid(M,N),J=mid(A,H);return[dx(A,E,F,A,B,C),vg(O,A,E,F),nt(A,F,H,I)&&th(I,J,K)]}],
k190:['<',({O,A,B,C,E,F,H})=>{const x=pgc(F,H,B),M=gl(H,x,A,B),N=gl(H,x,A,C),I=mid(M,N),J=mid(A,H);return[nt(A,E,H,F),eq(d(A,E)*d(A,C),d(A,F)*d(A,B))&&eg(A,E,F,A,B,C),nt(A,F,H,I)&&ss(I,J,A,O)]}],
d021291:['<',({A,B,C,E,F,H,M:I})=>{const G=mid(E,F),N=gl(A,G,B,C),K=gl(A,I,E,F);return[nt(B,C,E,F),eg(A,E,F,A,B,C)&&eq(d(G,E)*d(A,I),d(A,G)*d(B,I)),ss(K,N,A,H)]}],
k68:['<',({O,A,B,C,D,E,H})=>{const K=mid(A,H),N=gl(K,p(K,per(s(K,B))),A,C),M=k(B,-1);return[nt(H,D,C,E),eq(d(A,H)*d(A,D),d(A,E)*d(A,C)),eg(K,N,B,E,C,B),eq(d(N,M),d(N,C))]}],
g34:['',({O,A,B,C,D,E,H,K})=>[nt(E,C,D,H),eq(d(A,B)*d(A,C),d(A,D)*d(A,K)),eg(A,B,O,D,A,C)]],
k160:['',({O,A,B,C,D,E,F,H,K:M,BC})=>{const I=lai(B,E,O),J=lai(C,F,O);const al=Math.asin(BC/2);return[nt(A,E,H,F)&&nt(B,C,E,F),tr(mid(B,C),mid(H,M))&&eq(d(A,B)*d(A,C),d(A,M)*d(A,D)),eq(d(I,J),2*Math.sin(Math.PI-2*al))]}],
g52:['<',({O,A,B,C,D,E,F,H,K,M})=>[nt(B,C,E,F),tr(mid(B,C),mid(H,K))&&eq(d(A,H),2*d(O,M)),eg(F,E,H,H,E,D)&&eg(F,M,B,F,E,D)]],
g15:['',({O,A,B,C,D,E,F,H,K})=>[nt(A,B,D,E),eq(d(D,B)*d(D,C),d(D,H)*d(D,A))&&tr(gl(H,K,B,C),mid(B,C)),eq(d(A,H)/d(A,D)+d(B,H)/d(B,E)+d(C,H)/d(C,F),2)]],
k204:['R3',({O,A,B,C,D,E,F,H,K})=>[nt(B,C,E,F),dx(A,D,B,A,C,K)&&vg(A,K,E,F),eq(d(A,H),1)&&dtAEH()]],
g29:['',({O,A,B,C,D,E,F,H,K:Q})=>{const P=gl(E,F,A,D),I=gl(A,Q,B,C);return[nt(B,C,E,F),eg(B,A,D,Q,A,C)&&eq(d(A,E)*d(A,Q),d(A,B)*d(A,H)),ss(P,I,H,Q)]}],
g65:['<',({A:B,B:A,C,O,D:I,E,F:N,H,K})=>{/* đỉnh B của đề = A của hình mẫu */const e=ch(A,B,C),n=ch(C,A,B),i=ch(B,A,C),Q=gl(B,K,A,C),P=gl(B,H,e,n);return[nt(B,e,H,n),eg(i,B,A,C,B,Q),dx(B,e,P,B,A,Q)&&ss(P,Q,H,K)]}],
k43:['',({A,B,C,D,E,F,H,K:M,M:K})=>{const P=gl(E,F,A,D),I=gl(A,M,B,C);return[nt(A,F,H,E),eq(d(A,D)*d(A,M),d(A,B)*d(A,C)),th(H,K,M)&&ss(P,I,H,K)]}],
g4:['',({O,A,B,C,E,F,H,K:I,M})=>{const N=mid(E,F);return[nt(B,C,E,F),tr(mid(B,C),mid(H,I))&&eq(d(A,H),2*d(O,M)),eq(1,d(A,M)*d(O,M)/d(A,N))]}],
b15:['<',({O,A,B,C,D,H,K,M})=>{const I=mid(A,H),N=gl(B,O,A,D),q=p(I,per(s(I,O))),P=gl(I,q,A,B);return[ss(B,H,C,K)&&tr(mid(B,C),mid(H,K)),ss(I,M,O,A)&&eq(d(A,B)/d(A,K),d(B,D)/d(B,H)),eg(O,I,H,O,M,H)&&nt(O,I,P,N)]}],
g31:['<',({A,B,C,D,E,K})=>{const F=ch(B,A,K);return[nt(A,E,D,B),eq(d(A,B)*d(A,C),d(A,K)*d(A,D)),vg(D,F,A,C)]}],
k210:['nho',({A,B,C,D,K,M:I})=>{const E=ch(B,A,K);return[nt(A,B,D,E),ss(D,E,K,C),eq(d(I,D),d(I,E))]}],
k146:['',({A,B,C,D,E,F,H,K})=>{const M=ch(C,A,K);return[nt(A,E,H,F),eq(d(A,B)*d(A,C),d(A,D)*d(A,K))&&ss(M,D,B,K),dtAEH()]}],
g27:['<',({A,B,C,D,E,K,M})=>{const F=ch(B,A,K);return[nt(A,B,D,E,F),eq(d(A,B)*d(A,C),d(A,K)*d(A,D))&&ss(D,F,B,E),th(E,F,M)]}],
k214:['<',({O,A,B,C,D,E,F,K:T,M})=>{const I=ch(C,A,T);return[nt(A,B,D,E),eq(d(A,B)*d(A,C),d(A,D)*d(A,T))&&eg(D,E,F,C,O,T),th(F,I,M)]}],
k145:['<',({A:B,B:A,C,K:D})=>{const H=ch(A,B,C),K=ch(A,B,D),I=mid(A,C);return[nt(A,B,H,K),vg(A,B,A,D)&&eq(d(A,B)**2,d(B,K)*d(B,D)),eg(A,H,K,A,C,D)&&th(H,K,I)]}],
k207:['<',({O,A,B,C,D:H,F,K})=>{const M=ch(C,A,K),I=ch(O,B,C);return[nt(A,H,M,C),ss(H,M,B,K)&&eq(d(A,H)*d(A,C),d(A,M)*d(A,B)),th(F,I,M)]}],
k46:['<',({O,A,B,C,D,K,M})=>{const E=ch(C,A,K),F=ch(B,A,K);return[nt(C,E,M,O),eq(d(A,D)*d(A,K),d(A,B)*d(A,C))&&eq(d(M,D),d(M,E)),tr(cc(D,E,F),M)]}],
k18:['<',({A,B,C,D,K,M})=>{const E=ch(B,A,K),F=ch(C,A,K);return[nt(A,D,F,C),eq(d(A,B)*d(A,C),d(A,D)*2)&&ss(D,F,B,K),eq(d(M,D),d(M,F))&&tr(cc(D,E,F),M)]}],
k33:['<',({A,B,C,E:K,F:D,H,K:M,M:m})=>{const E=ch(C,A,M),F=gl(D,E,B,M);return[nt(A,D,E,C),eg(A,B,H,D,E,A)&&eq(d(D,E)*d(B,C),d(D,C)*d(B,M)),th(D,F,m)&&ss(K,F,A,M)]}],
g21:['<',({O,A,B,C,E,F,T:K})=>{const M=lai(A,K,O);return[nt(B,C,E,F),eq(d(K,B)*d(K,C),d(K,E)*d(K,F)),eq(d(K,E)*d(K,F),d(K,A)*d(K,M))]}],
k187:['<',({A,B,C,D,E,F,T:M})=>{const x=p(B,s(C,A)),P=gl(B,x,A,D),Q=gl(B,x,A,M);return[nt(B,C,E,F),eq(d(M,F)*d(M,E),d(M,B)*d(M,C)),eg(E,F,C,C,F,D)&&eq(d(B,P),d(B,Q))&&eq(d(A,Q)+d(Q,M),d(A,M))]}],
d021293:['<',({A,B,C,D,E,F,T:I,M:J})=>{const x=p(D,s(E,F)),M=gl(D,x,A,B),N=gl(D,x,A,C);return[nt(B,C,E,F),eq(d(I,B)*d(I,C),d(I,E)*d(I,F)),eq(d(D,F),d(D,M))&&eg(M,I,J,M,N,J)]}],
g43:['<',({A,B,C,D,E,F,T:K,M})=>[nt(A,F,D,C),eg(D,F,B,B,F,K)&&eq(d(K,D)*d(K,M),d(K,E)*d(K,F)),vg(M,F,F,cc(K,D,F))]],
k176:['<',({A,B,C,D,E,F,T:M,M:N})=>{const x=p(D,s(E,F)),P=gl(D,x,A,B),Q=gl(D,x,A,C);return[nt(B,C,E,F)&&eg(B,P,Q,B,C,Q),eq(d(D,F),d(D,P)),eq(d(M,F)*d(M,E),d(M,D)*d(M,N)),nt(M,P,Q,N)]}],
k131:['<',({O,A,B,C,E,F,H,T:K})=>{const o=mid(A,H),I=s(k(ch(A,O,o),2),A);return[nt(A,E,H,F),dx(I,B,C,I,F,E),th(A,I,K)]}],
k45:['<',({O,A,B,C,E,F,H,K:S,T:K,M:N})=>{const M=lai(A,K,O);return[nt(B,C,E,F),vg(A,S,E,F)&&nt(A,E,F,M),vg(N,H,A,K)&&vg(A,H,N,K)]}],
k179:['<',({O,A,B,C,D,E,F,H,M})=>{const K=s(k(ch(A,O,mid(A,H)),2),A);return[nt(B,C,E,F),dx(A,E,F,A,B,C)&&eg(F,D,H,H,D,E),th(K,H,M)]}],
k8:['',({O,A,B,C,D:N,E:e,F:K,H})=>{const I=mid(B,H),E=mid(A,C),M=s(k(ch(B,O,I),2),B);return[nt(B,K,H,N),eg(K,B,H,K,C,A)&&vg(K,E,K,I),vg(B,M,M,E)]}],
g54:['<',({O,A,B,C,D,E,F,H,M})=>{const o=mid(A,H),G=s(k(ch(A,O,o),2),A),T=lai(G,B,o);return[nt(A,E,H,F),eq(d(A,E)*d(A,C),d(A,H)*d(A,D))&&eq(goc(A,G,M),Math.PI/2),th(T,F,D)]}],
k120:['<',({A,B,C,E:N,F:M,H,M:O})=>{const D_=mid(M,N),E=gl(M,N,C,p(C,per(s(C,O)))),K=gl(C,p(C,s(B,N)),A,B);return[nt(A,M,H,N),eq(d(M,A)*d(M,B),d(M,H)*d(M,C)),eg(N,D_,C,E,O,C)&&th(O,E,K)]}],
b39:['<',({A,B,C,D:I,E:D_,F:E,H})=>{const x=p(I,s(D_,E)),M=gl(I,x,A,B),N=gl(I,x,C,H);return[nt(A,E,H,D_),eq(d(A,B)*d(B,E),d(B,I)*d(B,C))&&eq(d(A,B)*d(B,E)+d(A,C)*d(C,D_),d(B,C)**2),eq(d(I,N),d(I,M))]}],
k41:['60',({A,B,C,D,E,F,H,M:O})=>{const I=mid(A,H);return[eq(d(I,F),d(I,A))&&eq(d(I,E),d(I,A)),eq(d(B,F)*d(B,A),d(B,D)*d(B,C))&&eq(d(B,F)*d(B,A)+d(C,E)*d(C,A),d(B,C)**2),vg(I,E,E,O)&&vg(I,F,F,O)]}],
k185:['<',({O,A,B,C,E,F,H,M})=>{const K=s(k(ch(A,O,mid(A,H)),2),A);return[nt(B,C,E,F),eq(d(C,E)*d(C,A)+d(B,F)*d(B,A),d(B,C)**2),th(K,M,H)]}],
k200:['',({A,B,C,E:D_,F:E,H,M:O})=>{const r=d(O,B),c=r*r/d(O,A),u=k(s(A,O),1/d(O,A)),h=Math.sqrt(r*r-c*c),M=p(p(O,k(u,c)),k(per(u),h)),N=s(p(O,k(u,c)),k(per(u),h));return[nt(A,E,H,D_),eq(d(A,B)*d(A,E),d(A,C)*d(A,D_))&&vg(A,H,B,C),vg(A,M,M,O)&&th(M,H,N)]}],
k127:['',({A,B,C,D:E,E:F,F:N,H,M:o})=>{const M=lai(F,E,o);let al=0,bd=9;for(let a=.3;a<1.5;a+=1e-4){const z=Math.abs(2*Math.cos(a)-2*Math.sin(a));if(z<bd){bd=z;al=a}}return[nt(C,E,H,F),eq(d(B,M),d(B,N)),Math.abs(al-Math.PI/4)<1e-3]}],
b56:['<',({A,B,C,D,E,F,H,M:O})=>{const I=mid(A,H),r=d(O,B),M=p(D,k(s(A,D),Math.sqrt(r*r-d(O,D)**2)/d(A,D))),N=gl(M,p(M,per(s(M,O))),B,C);return[nt(A,E,H,F),vg(A,H,B,C)&&eq(d(O,D)*d(O,N),r*r),vg(I,E,E,O)&&th(E,N,F)]}],
w12:['',({A,B,C,D:K,E:N,F:M,H})=>[nt(A,M,H,N),dx(B,K,H,A,K,C),d(K,M)+d(K,N)<=d(B,C)+E]],
b46:['>',({O,A,B,C,D,E,H})=>{const K=lai(A,D,O),N=lai(K,E,O),M=lai(N,p(N,s(E,B)),O),I=gl(M,N,A,B),J=gl(M,N,A,D);return[nt(A,E,D,B),eq(d(B,H),d(B,K))&&tr(D,mid(H,K)),eg(M,A,I,K,E,D)&&eq(d(M,I),d(I,J))]}],
k29:['',({O,A,B,C,D:M,E:D_,F:E,H})=>{const K=lai(A,M,O),Q=lai(K,D_,O);return[nt(B,E,D_,C),eq(d(A,E)*d(A,B),d(A,D_)*d(A,C)),dx(H,M,D_,E,B,D_)&&th(B,Q,mid(D_,E))]}],
b37:['<',({O,A,B,C,D,E,H,M:N})=>{const G=lai(A,D,O),M=mid(A,H);return[nt(A,B,D,E),eg(H,B,C,C,B,G)&&eq(d(C,H)*d(A,D),d(C,D)*d(A,B)),ss(O,N,M,G)&&eq(d(M,O),d(N,G))&&!ss(M,O,N,G)]}],
k172:['R3',({O,A,B,C,D,E,H})=>{const F=lai(B,E,O),o=cc(C,D,E),M=gl(E,p(E,per(s(E,o))),A,B);return[nt(B,D,E,A),eq(d(A,H),d(A,F)),tr(M,mid(A,B)),hhd()]}],
b29:['<',({O,A,B,C,D,E,F,H})=>{const K=lai(B,E,O),I=lai(K,D,O),M=gl(A,I,D,F);return[nt(A,B,D,E),eg(E,D,A,A,D,F)&&eq(d(E,H),d(E,K)),eq(d(H,D)*d(F,A),d(H,E)*d(F,D))&&tr(M,mid(D,F))]}],
b7:['<',({O,A,B,C,D:F,E:D_,F:E,H,M:K,T:N})=>{const M=lai(B,D_,O);return[nt(A,D_,H,E),eq(d(C,M),d(C,H))&&eq(d(A,H),2*d(O,K)),eq(d(B,N)*d(C,F),d(C,N)*d(B,F))]}],
k25:['<',({O,A,B,C,D:H,K:D_,M})=>{const E=ch(B,A,D_),G=lai(A,H,O),N=gl(H,E,A,C),K=mid(A,B),I=gl(K,M,H,E);return[nt(A,B,H,E),ss(G,D_,B,C)&&vg(H,N,A,C),eq(d(A,B)*d(E,I),d(A,E)*d(E,M))]}],
k87:['<',({O,A,B,C,D,H,K:a})=>{const E=lai(A,D,O),K=ch(E,A,B),S=gl(A,O,B,C),I=mid(A,B);return[nt(E,D,B,K),eg(C,E,A,A,E,K)&&eq(d(A,B)*d(A,C),d(A,E)*d(A,S)),vg(S,I,H,K)]}],
k216:['<',({O,A,B,C,D,E,F,H,M})=>{const K=lai(A,p(A,s(C,B)),O),N=s(k(D,2),M),I=mid(E,F),J=s(k(ch(H,E,F),2),I),P=lai(A,D,O);return[nt(B,C,E,F)&&eq(d(H,B)*d(H,E),d(H,C)*d(H,F)),tr(mid(A,M),mid(K,N)),dx(P,B,C,H,F,E)&&eg(F,A,J,B,K,N)]}],
w10:['>',({O,A,B,C,D:d0,E,F,H,M:m,BC})=>{const D=gl(E,p(E,per(s(C,O))),B,C),u=k(s(E,D),1/d(E,D)),q=dot(D,u),M=p(D,k(u,-q+Math.sqrt(q*q-dot(D,D)+1))),K=p(d0,k(s(A,d0),Math.sqrt(BC*BC/4-d(m,d0)**2)/d(A,d0)));return[nt(B,C,E,F)&&eq(d(C,H)*d(C,F),d(C,E)*d(C,A)),th(A,H,D),eq(d(C,K),d(C,M))]}],
w11:['',({A,B,C,D,E,F,H,M:m})=>{const M=s(k(ch(D,A,B),2),F);return[nt(A,E,H,F),eq(d(A,E)*d(A,C),d(A,F)*d(A,B)),dot(s(M,B),s(A,B))<0&&ss(M,D,E,F)&&nt(D,E,F,m)]}],
w34:['<',({O,A,B,C,E:D,F:E,H,M:I})=>{const P=k(I,1/dot(I,I)),x=p(P,s(D,E)),M=gl(P,x,A,C),J=mid(A,H),N=gl(J,I,D,E);return[nt(B,E,D,C),eq(d(A,E)*d(A,B),d(A,D)*d(A,C)),vg(P,C,C,O)&&eq(d(P,M),d(P,C))&&th(A,N,P)]}],
g25:['<',({O,A,B,C,E,F,H})=>{const P=lai(B,E,O),Q=lai(C,F,O);return[nt(B,C,E,F),dx(H,E,F,H,C,B)&&ss(E,F,P,Q),d(P,Q)/d(A,H)<2]}],
k180:['R3',({O,A,B,C,D,E,H,K:M})=>{const F=lai(B,E,O),I=ch(O,B,C);return[nt(D,H,E,C),tr(I,mid(H,M))&&eq(d(A,F),1),hhd()]}],
g40:['<',({A,B,C,D:M,E:N,F:P,H,K:Q})=>{const E=gl(N,P,A,M),I=gl(A,Q,B,C);return[nt(B,C,N,P),dx(B,A,M,Q,A,C)&&eq(d(A,N)*d(A,Q),d(A,B)*d(A,H)),ss(E,I,H,Q)]}],
g2:['<',({O,A,B,C,D,E,K,M})=>{const F=ch(B,A,K);return[nt(A,E,D,B),dx(A,D,B,A,C,K)&&eq(d(A,B)*d(A,C),2*d(A,D)),nt(B,O,F,M)&&th(E,F,M)]}],
w13:['<',({O,A,B,C,E:M,F:N,H,T:P,M:I})=>{const K=lai(A,P,O);return[nt(B,N,M,C),eq(d(P,B)*d(P,C),d(P,N)*d(P,M))&&dx(P,K,N,P,M,A),th(K,H,I)]}],
g17:['<',({O,A,B,C,D,E,F,T:M,M:I})=>{const G=lai(A,p(A,s(C,B)),O),H=lai(G,D,O),K=lai(H,M,O);return[nt(B,C,E,F),eq(d(M,F)*d(M,E),d(M,B)*d(M,C))&&eg(F,E,I,B,A,C),th(A,I,K)]}],
b22:['',({O,A,B,C,D:N,F:K,H})=>{const I=mid(B,H),E=mid(A,C),M=s(k(ch(B,O,I),2),B);return[nt(B,K,H,N),eq(d(A,N)*d(N,H),d(N,B)*d(C,N))&&eg(K,B,H,K,C,A),vg(K,E,K,I)&&vg(B,M,M,E)]}],
// ---- thêm 19/12: đề vào 10 các tỉnh + bài chuyên cuối chuỗi (trích từ bài giới thiệu đề trên thcs.toanmath.com)
t9982:['',({A,B,C,D,E,H})=>{const I=mid(C,H);return[nt(C,D,H,E)&&eq(d(I,D),d(I,C)),eq(d(H,A)*d(H,D),d(H,B)*d(H,E)),vg(I,E,E,cc(B,D,E))]}],
t14:['60',({O,A,B,C,E,F,M:I})=>[eg(B,C,F,B,E,F),eq(d(I,E),d(E,F))&&eq(d(I,F),d(E,F)),ss(I,mid(E,F),O,A)]],
t7279:['',({A,B,C,D:K,E,F,H,M:N})=>{const I=mid(A,H);return[nt(A,E,H,F),vg(N,E,E,I),eq(d(C,I)**2-d(I,E)**2,d(C,K)*d(C,B))]}],
t7180:['',({O,A,B,C,E,F,M})=>{const K=k(M,1/dot(M,M)),D=lai(A,K,O);return[nt(B,F,E,C),dx(K,B,D,K,A,B)&&eq(d(A,B)*d(C,D),d(A,C)*d(B,D)),th(A,K,mid(E,F))]}],
t17035:['',({O,A,B,C,D,E,H})=>{const I=mid(H,C);return[nt(C,D,H,E)&&vg(O,C,D,E),vg(I,D,D,cc(B,E,D)),eq(d(D,E),d(A,B)*Math.sqrt(1-d(A,B)**2/4))]}],
t17182:['<',({O,A,B,C,D,E,F,H})=>{const h=ch(O,E,F),u=k(s(F,E),1/d(E,F)),M=p(h,k(u,Math.sqrt(1-dot(h,h))));return[eg(E,D,A,A,D,F),eq(d(H,D)/d(A,D)+d(H,E)/d(B,E)+d(H,F)/d(C,F),1),vg(A,M,cc(B,M,F),cc(C,M,E))]}],
t10464:['<',({O,A,B,C,D,E,F,H,K})=>{const P=gl(E,F,A,H),M=gl(A,K,B,C),I=mid(A,H);return[nt(B,C,E,F),eq(d(E,F)*d(B,O),d(B,C)*d(A,I)),ss(P,M,H,K)]}],
t7457:['<',({A,B,C,D,E,F,H,M:K})=>{const I=mid(E,F);return[eq(d(A,I)/d(A,K),d(H,I)/d(H,K)),vg(A,H,H,cc(I,H,K)),ss(D,ch(H,E,F),A,I)]}],
t12773:['<',({O,A,B,C,H,K,M})=>{const T=k(M,2),x=d(A,H),y=d(B,H),z=d(C,H);return[tr(mid(B,C),mid(H,K))&&eq(Math.abs(cr(s(B,A),s(C,A)))/2,d(A,B)*d(B,C)*d(C,A)/4),tr(T,cc(H,B,C))&&eq(x*x+d(B,C)**2,4),eq(4,x*x+y*y+z*z+x*y*z)&&4*1.5**3-7*1.5-3===0]}], // R tổng quát: 4R³ − (tổng bình phương)·R − tích = 0 ⇒ 4R³ − 7R − 3 = 0 ⇒ R = 3/2
t12334:['>',({A,B,C,D,E,K:P,M:m})=>{const F=ch(B,A,P),M=mid(E,F),N=mid(C,P);return[nt(B,E,D,F)&&ss(D,F,B,E)&&eq(d(B,D),d(E,F)),th(E,F,m),vg(B,M,M,N)]}],
t10707:['R3',({A,B,C,D:E,E:F,H,K:D,T:K})=>[nt(C,E,H,F),tr(mid(B,C),mid(H,D))&&eq(d(A,H),1),eq(d(B,K)*d(C,E),d(B,E)*d(C,K))]],
t10673:['<',({A,B,C,D,E,F,H,M:O,T:M})=>[nt(A,E,H,F),eg(F,A,D,O,F,C)&&eq(d(O,C)**2,d(O,D)*d(O,M)),vg(M,H,A,O)]],
t16901:['<',({O,A,B,C,D,E,F,M:I,T:S})=>{const K=lai(A,D,O),R=lai(K,S,O),L=lai(R,I,O);return[nt(B,C,E,F)&&eq(goc(B,I,F),2*goc(B,C,F))&&eq(goc(C,I,E),2*goc(C,B,E)),nt(D,I,E,F)&&eq(d(S,D)*d(S,I),d(S,B)*d(S,C)),ss(A,L,B,C)&&eq(d(A,B)*d(C,R),d(A,C)*d(B,R))]}],
t14083:['<',({O,A,B,C,E:D,F:E,H,M:I})=>{const F=k(I,1/dot(I,I)),M=gl(F,B,D,E),N=gl(F,C,D,E),K=s(k(ch(A,O,mid(A,H)),2),A),S=cc(F,M,N),r=d(S,F);return[eq(d(M,E),d(M,B))&&eg(F,M,I,I,M,N),th(H,I,K),nt(F,M,N,K),eq(d(O,S),Math.abs(1-r))||eq(d(O,S),1+r)]}],
t7297:['',({A,B,C,D,E,F,H,M:O})=>{const r=d(O,B),K=p(O,k(s(A,O),r*r/d(O,A)**2)),P=p(D,k(s(A,D),Math.sqrt(r*r-d(O,D)**2)/d(A,D)));return[nt(C,D,H,E),eq(d(O,F),r)&&eg(E,D,A,A,D,F),th(B,C,cc(O,P,K))]}],
t4660:['',({A,B,C,D,E,F,H,M})=>{const o=cc(A,E,F);return[nt(A,E,H,F),vg(M,E,E,o)&&vg(M,F,F,o),d(D,E)+d(D,F)<=d(B,C)+1e-7]}],
t10622:['<',({A,B,C,D,E,F,H,M:O})=>{const r=d(O,B),c=r*r/d(O,A),u=k(s(A,O),1/d(O,A)),h=Math.sqrt(r*r-c*c),g=p(O,k(u,c)),w=k(per(u),h);let P=p(g,w),Q=s(g,w);if(cr(s(D,A),s(P,A))*cr(s(D,A),s(F,A))<0)[P,Q]=[Q,P];return[eq(d(A,P)**2,d(A,B)*d(A,F))&&nt(A,P,D,O,Q),th(H,P,Q),th(A,D,gl(P,F,Q,E))]}],
t7440:['',({O,A,B,C,D,E:M,F:N,H})=>{const P=lai(A,D,O),I=cc(A,M,N),F=gl(I,M,A,B);return[nt(A,M,H,N),eg(M,B,C,C,B,P),vg(I,M,M,cc(B,C,M)),eq(d(F,M)**2,d(F,N)*d(F,B))]}],
t1960:['<',({O,A,B,C,D:d0,E,F,H,K:D,M,T:L})=>{const K=lai(A,d0,O),P=gl(A,C,K,D),o=cc(E,F,K),T=s(k(ch(K,O,o),2),K);return[nt(E,H,K,P)&&th(B,C,cc(E,H,K)),eq(d(A,H),2*d(O,M)),eq(d(O,T),1)&&th(L,K,T)]}],
t10765:['<',({O,A,B,C,D,E,H})=>{const M=mid(A,H),N=gl(M,p(M,per(s(M,B))),A,C),K=lai(A,D,O),T=lai(K,N,O);return[nt(B,M,E,N)&&eg(M,B,N,K,A,C),eq(d(B,H),d(B,K))&&th(B,O,T)]}],
t7363:['>',({O,A,B,C,D:H})=>{const D=lai(A,H,O),M=ch(D,A,B),N=ch(D,A,C);return[nt(B,M,H,D)&&eg(M,D,A,A,D,C),th(M,H,N),eq(d(A,B)**2+d(A,C)**2+d(C,D)**2+d(B,D)**2,8)]}], // P = 8R²
t7564:['<',({O,A,B,C,D:K,E,F})=>{const M=lai(A,K,O),N=lai(B,E,O),P=lai(C,F,O),S=ch(K,A,B),Q=ch(K,A,C),G=gl(Q,S,B,C),J=lai(A,G,O),sh=(a,b,c)=>Math.abs(cr(s(b,a),s(c,a)))/2;return[ss(E,F,P,N),eq(sh(A,E,O)+sh(A,F,O),d(E,F)/2),eq(d(A,M)/d(A,K)+d(B,N)/d(B,E)+d(C,P)/d(C,F),4),th(cc(B,C,Q),K,J)]}], // tổng = 4
// ---- thêm 19/12 (2): chỉ lấy bài từ năm học 2024–2025 trở đi (Thùy: sách mới) — thay 23 bài năm cũ
t16353:['<',({O,A,B,C,D,E,F,H})=>{const I=lai(A,D,O),K=lai(I,E,O);return[nt(B,F,E,C)&&eq(d(B,H)*d(B,E),d(B,D)*d(B,C)),dx(B,F,E,D,H,E),th(B,mid(E,F),K)]}],
s51:['<',({O,A,B,C,E,F,M})=>{const K=mid(E,F),I=lai(A,K,O),N=gl(A,M,E,F),D=ch(N,B,C),Q=gl(A,p(A,per(A)),B,C);return[nt(B,C,E,F),eg(A,F,E,A,I,B)&&dx(A,B,I,A,M,C),eq(d(Q,B)*d(D,C),d(Q,C)*d(D,B))]}],
v37:['<',({O,A,B,C,D,E,F,H,M:m})=>{const K=k(m,1/dot(m,m)),x=p(K,s(E,F)),M=gl(K,x,A,B),N=gl(K,x,A,C);return[nt(C,D,H,E),eg(E,F,C,E,B,C)&&eq(d(H,E)*d(D,B),d(H,F)*d(D,E)),vg(A,M,B,N)]}],
t17049:['<',({O,A,B,C,D,E:M,F:N,H})=>{const E=s(k(N,2),D),K=gl(A,D,M,N),P=gl(E,K,A,B);return[nt(B,N,M,C)&&eg(A,C,B,A,H,M),th(M,N,mid(H,P))]}],
s55:['<',({O,A,B,C,D,E,F,H,M})=>{const I=gl(B,E,D,F),h=ch(O,E,F),P=p(h,k(s(F,E),Math.sqrt(1-dot(h,h))/d(E,F)));return[nt(B,C,E,F),eg(D,F,C,C,F,E)&&eq(d(H,I)*d(B,E),d(H,E)*d(B,I)),eq(d(A,P)**2,2*d(A,D)*d(O,M))]}],
s71:['<',({O,A,B,C,D,E,F,H,K:M,M:I})=>{const P=gl(A,M,C,F),K=gl(A,I,E,F),N=ch(K,B,C);return[nt(B,C,E,F),dx(A,B,D,A,M,C)&&eq(d(A,P)*d(B,H),d(A,H)*d(C,P)),th(A,N,mid(E,F))]}],
t19347:['<',({O,A,B,C,D,E,F,H,K,M})=>{const h=ch(O,E,F),u=k(s(F,E),Math.sqrt(1-dot(h,h))/d(E,F)),P=p(h,u),Q=s(h,u),L=gl(K,Q,B,C),X=gl(A,L,H,Q);return[eg(O,A,C,B,A,H),eq(d(A,P)**2,2*d(A,D)*d(O,M)),nt(A,E,F,X)]}],
t16303:['<',({A,B,C,D,K,M})=>{const E=ch(B,A,K),F=ch(C,A,K),N=mid(A,C);return[nt(A,D,F,C),eg(B,A,D,C,A,K),vg(M,N,D,F)&&tr(cc(D,E,F),M)]}],
t16932:['<',({A,B,C,D:H,K:D,M})=>{const E=ch(B,A,D);return[nt(A,B,H,E),ss(H,E,D,C),eq(d(A,B)*d(H,E)/d(A,E)/d(H,M),2)]}], // = 2
t20026:['<',({A:C,B:A,C:B,D,K:I,M})=>{const E=ch(B,C,I),F=ch(A,C,I);return[nt(B,C,D,E),eq(d(C,D)*d(C,I),d(C,A)*d(C,B))&&ss(D,E,A,I),tr(cc(D,E,F),M)]}],
s59:['<',({B,C,D,E,F,T:K,M})=>[nt(B,C,E,F),eq(d(K,B)*d(K,C),d(K,E)*d(K,F))&&eg(K,F,B,B,F,D),vg(cc(D,F,K),F,M,F)]],
l194231:['<',({O,A,B,C,D:M,E:N,F:P,H})=>{const K=mid(A,B),I=mid(C,H),Q=s(k(ch(C,O,I),2),C);return[nt(H,M,C,N),vg(K,M,M,I),eq(d(H,Q)*d(H,K),2*d(H,I)*d(H,P))]}],
t17096:['<',({A,B,C,D,E,F,H,T:S,M})=>{const N=mid(E,F),I=mid(A,H),J=gl(A,H,E,F),P=s(k(ch(N,B,C),2),N);return[eq(d(S,B)*d(S,C),d(S,E)*d(S,F))&&eq(d(S,E)*d(S,F),d(S,J)*d(S,N)),vg(I,J,B,C)&&vg(B,J,I,C),eg(B,I,P,C,I,M)]}],
k151:['',({A:S_,B:A,C:B,E:M,F:N,H})=>[vg(S_,H,A,B),eq(d(H,M)*d(H,A),d(H,N)*d(H,B))]],
s37:['<',({A,B,C,E:D,F:E,H,M:O})=>{const r=d(O,B),c=r*r/d(O,A),u=k(s(A,O),1/d(O,A)),h=Math.sqrt(r*r-c*c),g=p(O,k(u,c)),w=k(per(u),h);return[nt(A,D,H,E),eq(d(A,H)*d(B,D),d(A,D)*d(B,C)),th(p(g,w),H,s(g,w))]}],
s92:['<',({A,B,C,E:D,F:E,H,M:I})=>{const K=s(k(I,2),H);return[nt(A,E,D,H),vg(A,C,C,K),eq(d(B,E)*d(B,A)+d(C,D)*d(C,A),4*d(I,C)**2)]}],
s89:['<',({A,B,C,E:D,F:E,H,M:I})=>{const O=mid(A,H),S=gl(O,p(O,per(s(I,A))),D,E);return[nt(B,D,C,E)&&d(E,D)<d(B,C),eq(d(A,E)*d(A,B),d(A,D)*d(A,C))&&vg(O,E,E,I),ss(S,A,B,C)]}],
t16024:['<',({O,A,B,C,E,H,M})=>{const N=ch(H,A,M),K=lai(B,E,O);return[nt(A,H,N,E),eg(H,C,E,E,C,K),eq(d(M,B)**2,d(M,N)*d(M,A))]}],
t17176:['<',({O,A,B,C,D:H,K:D})=>{const E=gl(A,D,B,C),F=lai(A,H,O),K=ch(D,B,C),I=lai(F,K,O),J=gl(A,K,E,I),S=gl(A,p(A,per(A)),B,C),X=gl(S,D,E,I);return[eq(d(F,H),d(D,K)),eq(d(J,E)*d(J,I),d(J,A)*d(J,K)),eq(d(O,X),1)]}],
t17064:['<',({O,A,B,C,D,E,F,H})=>{const K=lai(A,D,O),I=lai(C,A,cc(C,H,K)),J=lai(B,A,cc(B,H,K));return[tr(mid(H,K),D)&&vg(H,K,B,C),ss(I,J,E,F),nt(C,mid(A,I),F,K)]}],
t19530:['<',({O,A,B,C,D,E,F,H,M})=>{const I=mid(A,H),P=lai(A,D,O),K=gl(A,D,E,F),S=gl(O,I,A,p(A,s(C,B)));return[nt(M,D,I,E,F),eq(d(A,K)*d(A,P),d(A,H)*d(A,D)),th(S,K,M)]}],
}
const md=fs.readFileSync(new URL('./a.md',import.meta.url),'utf8');const bai=[...md.matchAll(/^=== (\S+)[^\n]*\n([\s\S]*?)(?=^===|^\+\+\+|^## |$(?![\s\S]))/gm)].map(m=>[m[1],(m[2].match(/^[a-d]\)/gm)||[]).length])
let hong=0,soY=0
for(const[id,n]of bai){if(!W[id]){console.log('CHƯA KIỂM',id);hong++;continue}
 const[kieu,f]=W[id];const sai=Array(n).fill(0);let L=12;for(let i=0;i<L;i++){const r=f(tam(kieu));if(r.length!==n){console.log('lệch số ý',id,r.length,n);hong++;break}r.forEach((x,j)=>{if(!x)sai[j]++})}
 soY+=n;if(sai.some(Boolean)){hong++;console.log('SAI',id,sai.join(' '),'/',L)}}
console.log(bai.length,'bài',soY,'ý ·',hong?hong+' bài cần xem':'mọi ý đúng')
