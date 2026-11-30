// Kiểm GT-2 (Bài 51–87) bằng phân số BigInt
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
class F{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw new Error('div0');if(d<0n){n=-n;d=-d}const g=gcd(n,d)||1n;this.n=n/g;this.d=d/g}
 add(o){o=f(o);return new F(this.n*o.d+o.n*this.d,this.d*o.d)}sub(o){o=f(o);return new F(this.n*o.d-o.n*this.d,this.d*o.d)}
 mul(o){o=f(o);return new F(this.n*o.n,this.d*o.d)}div(o){o=f(o);if(o.n===0n)throw new Error('div0');return new F(this.n*o.d,this.d*o.n)}
 eq(o){o=f(o);return this.n===o.n&&this.d===o.d}z(){return this.n===0n}pow(k){let r=new F(1);for(let i=0;i<k;i++)r=r.mul(this);return r}
 toString(){return this.d===1n?`${this.n}`:`${this.n}/${this.d}`}}
const f=x=>x instanceof F?x:new F(x);
const D=(a,b)=>new F(a,b);
const ok=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)process.exitCode=1};
const R=(lo,hi)=>{const r=[];for(let i=lo;i<=hi;i++)r.push(i);return r};
const nz=(lo,hi)=>R(lo,hi).filter(i=>i!==0);
const safe=fn=>{try{return fn()}catch(e){return null}};
const allEq=(arr)=>arr.every(x=>x&&x.eq(arr[0]));

// 51
{const S=new Set();let c=0;for(const a of R(1,25))for(const b of R(1,25))for(const cc of R(1,25)){const A=f(a),B=f(b),C=f(cc);
 const r=[B.mul(2).add(C).sub(A).div(A),C.mul(2).sub(B).add(A).div(B),A.mul(2).add(B).sub(C).div(C)];
 if(allEq(r)){c++;S.add(safe(()=>A.mul(3).sub(B.mul(2)).mul(B.mul(3).sub(C.mul(2))).mul(C.mul(3).sub(A.mul(2))).div(A.mul(3).sub(C).mul(B.mul(3).sub(A)).mul(C.mul(3).sub(B))))+'')}}
 ok(c>0&&S.size===1&&[...S][0]==='1/8','51 P='+[...S]+' nghiem='+c)}
// 52 & 57 (4 biến)
{const S=new Set(),S2=new Set();let c=0;const V=nz(-6,6);
 for(const x of V)for(const y of V)for(const z of V)for(const t of V){const [X,Y,Z,T]=[x,y,z,t].map(f);
  const r=[X.mul(2).add(Y).add(Z).add(T).div(X),X.add(Y.mul(2)).add(Z).add(T).div(Y),X.add(Y).add(Z.mul(2)).add(T).div(Z),X.add(Y).add(Z).add(T.mul(2)).div(T)];
  if(allEq(r)){c++;const A=safe(()=>X.add(Y).div(Z.add(T)).add(Y.add(Z).div(T.add(X))).add(Z.add(T).div(X.add(Y))).add(T.add(X).div(Y.add(Z))));if(A)S.add(A+'')}}
 ok(c>0&&[...S].sort().join()==='-4,4','52/57 A,M='+[...S]+' nghiem='+c)}
// 53
{const a=D(1,2),b=D(1,5),c=D(1,6),d=D(1,7);const rr=(a,b,c,d)=>[a.mul(2).div(b.mul(5)),b.mul(5).div(c.mul(6)),c.mul(6).div(d.mul(7)),d.mul(7).div(a.mul(2))];
 let r=rr(a,b,c,d);ok(allEq(r)&&r[0].eq(1),'53 k=1 C='+r.reduce((s,x)=>s.add(x),new F(0)));
 const b2=b.mul(-1),d2=d.mul(-1);r=rr(a,b2,c,d2);ok(allEq(r)&&r[0].eq(-1),'53 k=-1 C='+r.reduce((s,x)=>s.add(x),new F(0)));
 // không có k khác: k^4=1 -> k=±1 (kiểm tích)
 }
// 54
{const x=D(-1,2),y=D(11,6),z=D(7,6);const r=[y.add(z).sub(2).div(x.add(1)),z.add(x).add(1).div(y.sub(1)),x.add(y).sub(3).div(z.sub(2)),new F(1).div(x.add(y).add(z).sub(2))];ok(allEq(r)&&r[0].eq(2),'54 nghiệm đúng, tỉ số='+r[0])}
// 55
{const x=D(7,6),y=D(3,2),z=D(-13,6);const r=[y.add(z).add(3).div(x),x.add(z).add(4).div(y),x.add(y).sub(7).div(z),new F(1).div(x.add(y).add(z))];
 const A=x.mul(6).sub(6).pow(2023).add(y.mul(2).sub(2).pow(2024)).add(z.mul(6).add(12).pow(2025));ok(allEq(r)&&A.eq(1),'55 A='+A+' ratio='+r[0])}
// 56
{const x=D(1,2),y=D(5,6),z=D(-5,6);const r=[y.add(z).add(1).div(x),x.add(z).add(2).div(y),x.add(y).sub(3).div(z),new F(1).div(x.add(y).add(z))];
 const A=x.mul(4048).add(y.pow(2023)).add(z.pow(2023));ok(allEq(r)&&A.eq(2024),'56 A='+A+' ratio='+r[0])}
// 58
{const S=new Set();let c=0;const V=nz(-5,5);for(const a of V)for(const b of V)for(const cc of V)for(const d of V){const [A,B,C,Dd]=[a,b,cc,d].map(f);const s=A.add(B).add(C).add(Dd);if(s.z())continue;
 const rs=[safe(()=>A.div(B.add(C).add(Dd))),safe(()=>B.div(A.add(C).add(Dd))),safe(()=>C.div(A.add(B).add(Dd))),safe(()=>Dd.div(A.add(B).add(C)))];
 if(rs.every(x=>x)&&allEq(rs)){c++;const v=safe(()=>A.add(B).div(C.add(Dd)).add(B.add(C).div(A.add(Dd))).add(C.add(Dd).div(A.add(B))).add(Dd.add(A).div(B.add(C))));if(v)S.add(v+'')}}
 ok(c>0&&[...S].join()==='4','58 A='+[...S]+' nghiem='+c)}
// 59
{const sol=[];for(const a of nz(-12,12))for(const b of nz(-12,12))for(const c of nz(-12,12))if(a+4*b===5*c&&b+4*c===5*a&&c+4*a===5*b)sol.push([a,b,c]);ok(sol.every(s=>s[0]===s[1]&&s[1]===s[2]),'59 hệ chỉ có a=b=c, số nghiệm lưới='+sol.length);
 const a=D(1,12),b=a,c=a;const r=[new F(1).div(a.add(b).add(c)),a.add(b.mul(4)).sub(c).div(c),b.add(c.mul(4)).sub(a).div(a),c.add(a.mul(4)).sub(b).div(b)];
 const P=a.div(b).add(2).mul(b.div(c).add(3)).mul(c.div(a).add(4));ok(allEq(r)&&r[0].eq(4)&&P.eq(60),'59 P='+P)}
// 60
{const S=new Set();let c=0;const V=R(-6,6).filter(i=>i!==0).map(i=>D(i,3));for(const a of V)for(const b of V)for(const cc of V){const s=a.add(b).add(cc);
 const r=[s,a.add(b.mul(2)).sub(cc).div(cc),b.add(cc.mul(2)).sub(a).div(a),cc.add(a.mul(2)).sub(b).div(b)];if(allEq(r)){c++;S.add(a.div(b).add(2).mul(b.div(cc).add(2)).mul(cc.div(a).add(2))+'')}}
 ok(c>0&&[...S].join()==='27','60 P='+[...S]+' nghiem='+c);
 // s=0 vô nghiệm: hệ a+b+c=0,a+2b-c=0,b+2c-a=0 có chỉ a=b=c=0
 let bad=0;for(const a of R(-20,20))for(const b of R(-20,20)){const c=-a-b;if(a+2*b-c===0&&b+2*c-a===0&&c+2*a-b===0&&(a||b||c))bad++}ok(bad===0,'60 TH a+b+c=0 vô nghiệm khác 0')}
// Loại 4 VD1
{const a=-10,b=-15,c=-25;ok(a+b+c===-50&&(3*a-2*b)===0&&(2*c-5*a)===0&&(5*b-3*c)===0,'VD loại 4')
 let n=0,fnd=[];for(const x of R(-40,40))for(const y of R(-40,40))for(const z of R(-40,40)){if(x+y+z!==-50)continue;const p=3*x-2*y,q=2*z-5*x,r=5*y-3*z; if(p*3===q*5&&q*2===r*3){n++;fnd.push([x,y,z])}}ok(n===1,'VD loại 4 duy nhất '+JSON.stringify(fnd))}
// 61, 62
{let bad=0,cnt=0;const V=[1,2,3,-1,-2,-3];for(const a of V)for(const b of V)for(const c of V)for(const x of R(-6,6))for(const y of R(-6,6))for(const z of R(-6,6)){
 const p=D(2*b*z-3*c*y,a),q=D(3*c*x-a*z,2*b),r=D(a*y-2*b*x,3*c);if(p.eq(q)&&q.eq(r)){cnt++;const u=D(x,a),v=D(y,2*b),w=D(z,3*c);if(!(u.eq(v)&&v.eq(w)))bad++}}ok(bad===0&&cnt>0,'61 prem->concl, cnt='+cnt);
 bad=0;cnt=0;for(const a of V)for(const b of V)for(const c of V)for(const x of R(-6,6))for(const y of R(-6,6))for(const z of R(-6,6)){
 const p=D(b*z-c*y,a),q=D(c*x-a*z,b),r=D(a*y-b*x,c);if(p.eq(q)&&q.eq(r)){cnt++;const u=D(x,a),v=D(y,b),w=D(z,c);if(!(u.eq(v)&&v.eq(w)))bad++}}ok(bad===0&&cnt>0,'62 prem->concl, cnt='+cnt)}
// 63,64,65,67 (lưới nguyên, so sánh chéo)
const grid=(name,cond,lo,hi)=>{const sol=[];for(let x=lo;x<=hi;x++)for(let y=lo;y<=hi;y++)for(let z=lo;z<=hi;z++)if(cond(x,y,z))sol.push([x,y,z]);ok(sol.length===1,name+' '+JSON.stringify(sol));return sol};
grid('63',(x,y,z)=>2*x+3*y-z===40&&(4*z-10*y)*4===(10*x-3*z)*3&&(10*x-3*z)*10===(3*y-4*x)*4,-80,80);
grid('64',(x,y,z)=>x+y+z===48&&(12*x-15*y)*9===(20*z-12*x)*7&&(20*z-12*x)*11===(15*y-20*z)*9,-80,80);
grid('65',(x,y,z)=>3*x-2*y+5*z===96&&(5*z-6*y)*5===(6*x-4*z)*4&&(6*x-4*z)*6===(4*y-5*x)*5,-80,80);
grid('66',(x,y,z)=>x+y+2*z===-31&&(x+3*y)*114===(3*y+9*z)*19&&(3*y+9*z)*115===(5*z+15*x)*114,-60,60);
grid('67',(x,y,z)=>x+y+z===72&&(3*x-2*y)*3===(2*z-4*x)*4&&(2*z-4*x)*2===(4*y-3*z)*3,-80,80);
// 68,69,70, VD loại 5
{const S68=new Set(),S69=new Set(),S70=new Set(),SV=new Set();let c=0;const V=nz(-9,9);
 for(const a of V)for(const b of V)for(const cc of V){const [A,B,C]=[a,b,cc].map(f);
  const r=[safe(()=>A.mul(B).div(A.add(B))),safe(()=>B.mul(C).div(B.add(C))),safe(()=>C.mul(A).div(C.add(A)))];if(!r.every(x=>x)||!allEq(r))continue;c++;
  S68.add(safe(()=>A.pow(2).add(B.pow(2)).add(C.pow(2)).div(A.mul(B).add(B.mul(C)).add(A.mul(C))))+'');
  SV.add(safe(()=>A.mul(B).add(B.mul(C).mul(2)).add(C.mul(A).mul(3)).div(A.pow(2).add(B.pow(2)).add(C.pow(2))))+'');
  S69.add(safe(()=>A.mul(B.pow(2)).add(B.mul(C.pow(2))).add(C.mul(A.pow(2))).div(A.pow(3).add(B.pow(3)).add(C.pow(3))))+'');
  S70.add(safe(()=>{const t1=A.mul(B).div(C.pow(2)).add(B.mul(C).div(A.pow(2))).add(C.mul(A).div(B.pow(2)));const t2=A.pow(2).mul(B).add(B.pow(2).mul(C)).add(C.pow(2).mul(A)).div(A.pow(3).add(B.pow(3)).add(C.pow(3)));return t1.add(t2)})+'')}
 ok(c>0&&[...S68].join()==='1','68 M='+[...S68]+' n='+c);ok([...SV].join()==='2','VD loại 5 M='+[...SV]);ok([...S69].join()==='1','69 P='+[...S69]);ok([...S70].join()==='4','70 M='+[...S70])}
// 71
{const x=D(1,2),y=D(1,4),z=D(1,5);ok(x.mul(y).div(x.add(y)).eq(D(1,6))&&y.mul(z).div(y.add(z)).eq(D(1,9))&&x.mul(z).div(x.add(z)).eq(D(1,7)),'71 nghiệm đúng')}
// 72
{let mx=0;const V=R(1,25);for(const x of V)for(const y of V)for(const z of V)for(const t of V){const m=x/(x+y+z)+y/(x+y+t)+z/(y+z+t)+t/(x+z+t);if(m>mx)mx=m}ok(mx<2&&Math.pow(mx,10)<1025,'72 max M lưới='+mx)}
// 73, 87
{let good=true;const T=[[1,2,4],[3,-5,7],[10,3,-8],[2,9,5]];for(const [a,b,c] of T){const [A,B,C]=[a,b,c].map(f);
 const L=B.sub(C).div(A.sub(B).mul(A.sub(C))).add(C.sub(A).div(B.sub(A).mul(B.sub(C)))).add(A.sub(B).div(C.sub(A).mul(C.sub(B))));
 const Q=new F(1).div(A.sub(B)).add(new F(1).div(B.sub(C))).add(new F(1).div(C.sub(A)));if(!L.eq(Q.mul(2)))good=false}ok(good,'73/87 LHS = 2Q (4 bộ), suy ra Q=2024/2=1012')}
// 74
{let good=true,cnt=0;for(const b of nz(-9,9))for(const c of nz(-9,9)){const a=-b-c;if(!a)continue;cnt++;const [A,B,C]=[a,b,c].map(f);const L=A.div(B.mul(C)).add(B.div(C.mul(A))).add(C.div(A.mul(B)));const M=new F(1).div(A).add(new F(1).div(B)).add(new F(1).div(C));if(!L.eq(M.mul(-2)))good=false}ok(good,'74 L=-2M, cnt='+cnt);
 // tồn tại thực: c=1, 7b^2+7b+1=0
 const b=(-7+Math.sqrt(21))/14,c=1,a=-b-c;console.log('   74 tồn tại: a,b,c =',a,b,c,'L=',a/(b*c)+b/(c*a)+c/(a*b),'M=',1/a+1/b+1/c)}
// 75, 76 (đồng nhất thức + tồn tại)
{let good=true;for(const [a,b,c] of [[1,2,4],[3,-5,7],[10,3,-8]]){const [A,B,C]=[a,b,c].map(f);const S=A.add(B).add(C);
 const T=new F(1).div(B.add(C)).add(new F(1).div(C.add(A))).add(new F(1).div(A.add(B)));const E=A.div(B.add(C)).add(B.div(C.add(A))).add(C.div(A.add(B)));if(!S.mul(T).eq(E.add(3)))good=false}ok(good,'75/76 S.T = Σ a/(b+c)+3');
 const find=(S,T)=>{ // tìm u1,u2,u3 thực khác 0: Σu=2S, Σ1/u=T
  const sum=2*S;for(let t=-200;t<=200;t+=0.37){if(Math.abs(t)<1e-9)continue;const p=sum-t,q=T-1/t;if(Math.abs(q)<1e-12)continue;const prod=p/q;const disc=p*p-4*prod;if(disc>=0){const u1=(p+Math.sqrt(disc))/2,u2=(p-Math.sqrt(disc))/2;if(Math.abs(u1)>1e-9&&Math.abs(u2)>1e-9)return [t,u1,u2]}}return null};
 const S75=41/7,S76=6167/9;const s1=find(S75,0.7),s2=find(S76,9/2022);console.log('   75 tồn tại u:',s1,'76 tồn tại u:',s2);
 if(s1){const [u1,u2,u3]=s1;const a=S75-u1,b=S75-u2,c=S75-u3;console.log('   75 a,b,c=',a,b,c,'T=',11*(1/(b+c)+1/(c+a)+1/(a+b)),'RHS2=',7*(a/(b+c)+b/(c+a)+c/(a+b)))}
 if(s2){const [u1,u2,u3]=s2;const x=S76-u1,y=S76-u2,z=S76-u3;console.log('   76 x,y,z=',x,y,z,'A=',101*(1/(x+y)+1/(y+z)+1/(z+x)),'B=',9*(x/(y+z)+y/(z+x)+z/(x+y)),'909/2022=',909/2022)}
 ok(!!s1&&!!s2,'75/76 tồn tại nghiệm thực')}
// 77
{const sol=[];const V=nz(-40,40);for(const a of V)for(const b of V){const c=3-a-b;if(!c)continue;const [A,B,C]=[a,b,c].map(f);const X=A.div(B).add(B.div(C)).add(C.div(A));const Y=B.div(A).add(C.div(B)).add(A.div(C));if(X.eq(3)&&Y.eq(3))sol.push([a,b,c])}ok(sol.length===1&&sol[0].join()==='1,1,1','77 '+JSON.stringify(sol))}
// 78
{const out=[];const perms=[[35,210,12],[35,12,210],[210,35,12],[210,12,35],[12,35,210],[12,210,35]];
 for(let a=1;a<=9;a++)for(let b=0;b<=9;b++){const S=a+b,Df=Math.abs(a-b),P=a*b;if(!Df||!P)continue;
  for(const p of perms){if(S*p[1]===Df*p[0]&&Df*p[2]===P*p[1])out.push(['thuan',p.join(':'),10*a+b])}
  // tỉ lệ nghịch 1/35:1/210:1/12 : S*35=Df*210=P*12
  if(S*35===Df*210&&Df*210===P*12)out.push(['nghich-đúng thứ tự',10*a+b])}
  console.log('   78 kết quả:',JSON.stringify(out));
 const nghich=[];for(let a=1;a<=9;a++)for(let b=0;b<=9;b++){const S=a+b,Df=Math.abs(a-b),P=a*b;if(Df&&P&&S*35===Df*210&&Df*210===P*12)nghich.push(10*a+b)}
 ok(nghich.sort().join()==='57,75','78 tỉ lệ nghịch: '+nghich);ok(out.filter(o=>o[0]==='thuan').length===0,'78 tỉ lệ thuận (mọi hoán vị): không có số');
 }
// 79
{const a=D(-9,4),b=D(3,4);ok(a.sub(b).eq(-3)&&a.div(b).eq(-3)&&a.add(b).mul(2).eq(-3),'79 a=-9/4,b=3/4')}
// 80
{let good=true;for(const b of [1,2,5,-7,10]){const a=b+13;const [A,B]=[a,b].map(f);const v=A.mul(3).sub(B).div(A.mul(2).add(13)).sub(B.mul(3).sub(A).div(B.mul(2).sub(13)));if(!v.z())good=false}ok(good,'80 B=0')}
// 81
{ok((2+(-1))*((-1)+(-1))*((-1)+2)===-2&&2*(-1)*(-1)===2,'81 ví dụ x=2,y=z=-1: B=-2');let good=true;for(const x of nz(-9,9))for(const y of nz(-9,9)){const z=-x-y;if((x+y)*(y+z)*(z+x)!==-x*y*z)good=false}ok(good,'81 B=-xyz')}
// 82
{const a=D(2),b=D(3),c=D(-6,5);ok(a.mul(b).add(b.mul(c)).add(c.mul(a)).z()&&a.pow(2).mul(b.add(c)).eq(b.pow(2).mul(a.add(c)))&&a.pow(2).mul(b.add(c)).eq(a.mul(b).mul(c).mul(-1))&&c.pow(2).mul(a.add(b)).eq(a.pow(2).mul(b.add(c))),'82 ví dụ a=2,b=3,c=-6/5: A=-abc=a^2(b+c)');
 // khai triển (a-b)(ab+bc+ca)
 let good=true;for(const [x,y,z] of [[1,2,3],[-2,5,7],[3,-4,9]]){const lhs=(x-y)*(x*y+y*z+z*x);const rhs=x*x*(y+z)-y*y*(x+z);if(lhs!==rhs)good=false}ok(good,'82 khai triển (a-b)(ab+bc+ca)=a^2(b+c)-b^2(a+c)');
 // tồn tại thực với abc=-2013 : 1/a+1/b+1/c=0, p q (p+q)=1/2013 ; p=1/a q=1/b
 const p=0.05;const qq=(()=>{ // q^2 p+ q p^2 -1/2013=0
  const A=p,B=p*p,C=-1/2013;const d=B*B-4*A*C;return (-B+Math.sqrt(d))/(2*A)})();const aa=1/p,bb=1/qq,cc=-1/(p+qq);console.log('   82 tồn tại a,b,c=',aa,bb,cc,'a^2(b+c)=',aa*aa*(bb+cc),'b^2(a+c)=',bb*bb*(aa+cc),'A=',cc*cc*(aa+bb))}
// 83, 84, 85
{let good=true;for(const [a,b,c,k] of [[1,2,3,2],[5,-1,4,3],[2,7,-3,-5]]){const [A,B,C,K]=[a,b,c,k].map(f);
 const x=K.mul(A.add(B.mul(2)).add(C)),y=K.mul(A.mul(2).add(B).sub(C)),z=K.mul(A.mul(4).sub(B.mul(4)).add(C));
 const r=[A.div(x.add(y.mul(2)).add(z)),B.div(x.mul(2).add(y).sub(z)),C.div(x.mul(4).sub(y.mul(4)).add(z))];if(!allEq(r))good=false}ok(good,'83');
 good=true;for(const [a,b,c,k] of [[1,2,3,2],[5,-1,4,3],[2,7,-3,-5]]){const [A,B,C,K]=[a,b,c,k].map(f);
 // 84: 2y+2z-x=ka ...
 const s=K.mul(A.add(B).add(C)).div(3);const x=s.mul(2).sub(K.mul(A)).div(3),y=s.mul(2).sub(K.mul(B)).div(3),z=s.mul(2).sub(K.mul(C)).div(3);
 const chk=[y.mul(2).add(z.mul(2)).sub(x).div(A),z.mul(2).add(x.mul(2)).sub(y).div(B),x.mul(2).add(y.mul(2)).sub(z).div(C)];if(!allEq(chk)||!chk[0].eq(K))good=false;
 const r=[x.div(B.mul(2).add(C.mul(2)).sub(A)),y.div(C.mul(2).add(A.mul(2)).sub(B)),z.div(A.mul(2).add(B.mul(2)).sub(C))];if(!allEq(r)||!r[0].eq(K.div(9)))good=false}ok(good,'84 (và = k/9)');
 good=true;for(const [a,b,c,k] of [[1,2,3,2],[5,-1,4,3],[2,7,-3,-5]]){const [A,B,C,K]=[a,b,c,k].map(f);
 const x=K.mul(A.sub(B.mul(2)).add(C)),y=K.mul(A.mul(2).sub(B).sub(C)),z=K.mul(A.mul(4).add(B.mul(4)).add(C));
 const r=[A.div(x.add(y.mul(2)).add(z)),B.div(z.sub(y).sub(x.mul(2))),C.div(x.mul(4).sub(y.mul(4)).add(z))];if(!allEq(r))good=false}ok(good,'85')}
// 86
{const x=D(3,5),y=D(4,5),a=D(9),b=D(16);const L=x.pow(2000).div(a.pow(1000)).add(y.pow(2000).div(b.pow(1000)));const Rr=new F(2).div(a.add(b).pow(1000));ok(x.pow(2).add(y.pow(2)).eq(1)&&b.mul(x.pow(2)).eq(a.mul(y.pow(2)))&&L.eq(Rr),'86 ví dụ x=3/5,y=4/5,a=9,b=16')}
