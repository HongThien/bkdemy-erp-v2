// Sinh out/bttl.json + kiểm đáp số bằng phân số BigInt
import fs from 'node:fs';
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
class F{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d)||1n;this.n=n/g;this.d=d/g}
 add(o){return new F(this.n*o.d+o.n*this.d,this.d*o.d)}sub(o){return new F(this.n*o.d-o.n*this.d,this.d*o.d)}
 mul(o){return new F(this.n*o.n,this.d*o.d)}div(o){return new F(this.n*o.d,this.d*o.n)}eq(o){return this.n===o.n&&this.d===o.d}
 toString(){return this.d===1n?`${this.n}`:`${this.n}/${this.d}`}}
const f=(a,b=1)=>new F(a,b);
const dec=(s)=>{s=String(s).replace(',','.');const neg=s.startsWith('-');if(neg)s=s.slice(1);const [i,fr=''] =s.split('.');const d=10n**BigInt(fr.length);const r=new F(BigInt(i+fr),d);return neg?new F(-r.n,r.d):r};
let nchk=0;const chk=(name,a,b)=>{nchk++;if(!a.eq(b))throw new Error(`SAI ${name}: ${a} != ${b}`)};

// ---------- KIỂM ĐÁP SỐ ----------
// Bài 1 Dạng 1
chk('d1vd1a',f(8,12).div(f(4,15)),f(5,2)); chk('d1vd1b',dec('4,2').div(dec('7,8')),f(7,13));
chk('d1bt a1',f(7,18).div(f(14,21)),f(7,12)); chk('d1bt b1',dec('0,75').div(dec('2,5')),f(3,10)); chk('d1bt c1',f(-5,3).div(dec('1,5')),f(-10,9));
chk('d1bt a2',f(21,16).div(f(15,20)),f(7,4)); chk('d1bt b2',dec('2,3').div(dec('1,65')),f(46,33)); chk('d1bt c2',f(-11,9).div(dec('2,7')),f(-110,243));
chk('d1vd2a',f(18,24),f(3,4)); chk('d1vd2b',f(8,15).div(f(2,3)),f(4,5)); chk('d1vd2c',dec('2,7').div(dec('3,6')),f(3,4));
chk('d1bt2a',f(-10,-35),f(2,7)); chk('d1bt2b',f(14,11).div(f(49,11)),f(2,7)); chk('d1bt2c',dec('1,8').div(dec('-6,3')),f(-2,7));
// Dạng 2
chk('d2vd',f(18).mul(f(-20)),f(-8).mul(f(45))); chk('d2a',f(-10).mul(f(20)),f(-25).mul(f(8))); chk('d2b',f(-10).mul(f(7)),f(14).mul(f(-5)));
// Dạng 3
chk('d3a',f(15,8).mul(f(6)),f(45,4)); chk('d3vd',f(18,7).mul(f(14)),f(36));
chk('d3b',f(12).mul(f(-8)).div(f(3)),f(-32)); chk('d3c',f(5,12).mul(f(24)),f(10));
chk('d3d',f(-2,5).mul(f(-6)),f(12,5)); // x+2 = 12/5 => x=2/5
chk('d3d x',f(12,5).sub(f(2)),f(2,5));
// e: -5(x-3) = -6(2x-7) => 7x = 27
{const x=f(27,7);chk('d3e',x.sub(f(3)).div(f(-6)),f(2).mul(x).sub(f(7)).div(f(-5)));}
{const x=f(-9,7);chk('d3f',f(4).div(x.add(f(1))),f(-8).div(f(5).mul(x).add(f(7))));}
for(const x of [4,-8]) chk('d3g'+x,f(x+2,-6),f(-6,x+2));
for(const x of [6,-2]) chk('d3h'+x,f(Math.abs(2-x),2),f(8,Math.abs(x-2)));
for(const x of [9,-11]) chk('d3c|'+x,f(Math.abs(x+1),24),f(5,12));
// Dạng 4 chứng minh: ad=bc => đẳng thức đúng với a=2,b=3,c=4,d=6 và a=1,b=5,c=3,d=15
for(const [a,b,c,d] of [[2,3,4,6],[1,5,3,15],[-3,7,-6,14]]){
  chk('cm1',f(a+b,b),f(c+d,d)); chk('cm0',f(a-b,b),f(c-d,d)); chk('cm2',f(a-c,c),f(b-d,d)); chk('cm3',f(b-a,a),f(d-c,c)); chk('cm4',f(a-2*b,b),f(c-2*d,d));}
// Bài 2 bảng
const kk=(cs,ds,rhs)=>{let s=f(0);cs.forEach((c,i)=>{s=s.add(f(c).mul(f(ds[i])))});return rhs.div(s)};
chk('r1',kk([1,1],[3,4],f(14)),f(2)); chk('r2',kk([2,3],[3,4],f(18)),f(1));
chk('r3',kk([2,-4],[3,4],f(-14)),f(7,5)); chk('r4',kk([1,2,3],[3,4,5],f(13)),f(1,2));
chk('r5',kk([1,-4,6],[15,10,6],f(-11)),f(-1)); chk('r6',kk([1,-1,-1],[8,12,15],f(-38)),f(2));
chk('r7',f(13).div(f(13)),f(1)); chk('r8',f(54).div(f(6)),f(9));
// r9: x-1=2k.. ; 5z-3x-4y=50 => 5(6k+5)-3(2k+1)-4(4k-3)=50 => 8k+34=50 => k=2
chk('r9',(f(50).sub(f(34))).div(f(8)),f(2));
// BT dạng 1..9
chk('D1a',kk([1,1],[4,5],f(27)),f(3)); chk('D1b',kk([1,1],[7,5],f(48)),f(4));
chk('D2a',kk([2,3],[3,5],f(63)),f(3)); chk('D2b',kk([5,-2],[4,7],f(12)),f(2));
chk('D3a',kk([3,-1],[2,5],f(4)),f(4)); chk('D3b',kk([2,1],[3,7],f(65)),f(5));
chk('D4a',kk([1,2,1],[2,3,5],f(39)),f(3)); chk('D4b',kk([3,-1,2],[4,6,9],f(48)),f(2));
chk('D5a',kk([1,-2,1],[15,10,6],f(1)),f(1)); chk('D5b',kk([3,1,1],[5,4,10],f(29)),f(1));
chk('D6a',kk([0,-1,1],[8,12,21],f(17)),f(17,9)); chk('D6b',kk([2,-1,-1],[15,6,8],f(12)),f(3,4));
chk('D7a',f(29).div(f(29)),f(1)); chk('D7b',f(100).div(f(25)),f(4));
chk('D8a',f(150).div(f(6)),f(25)); chk('D8b',f(448).div(f(28)),f(16));
// D9a: (x+1)/3=(y-5)/3=(z+4)/6=k ; -x+4y+z=65 => -(3k-1)+4(3k+5)+(6k-4)=65 => 15k+17=65
chk('D9a',f(48).div(f(15)),f(16,5));
{const k=f(16,5);const x=k.mul(f(3)).sub(f(1)),y=k.mul(f(3)).add(f(5)),z=k.mul(f(6)).sub(f(4));
 chk('D9a x',x,f(43,5));chk('D9a y',y,f(73,5));chk('D9a z',z,f(76,5));chk('D9a sum',x.mul(f(-1)).add(f(4).mul(y)).add(z),f(65));}
// D9b: (x-3)/2=(y+2)/5=(z-1)/4=k; x+2y+3z=66 => (2k+3)+2(5k-2)+3(4k+1)=24k+2=66
{const k=f(64,24);chk('D9b k',k,f(8,3));const x=k.mul(f(2)).add(f(3)),y=k.mul(f(5)).sub(f(2)),z=k.mul(f(4)).add(f(1));
 chk('D9b x',x,f(25,3));chk('D9b y',y,f(34,3));chk('D9b z',z,f(35,3));chk('D9b sum',x.add(f(2).mul(y)).add(f(3).mul(z)),f(66));}
// D3-a check
{const x=f(8),y=f(20);chk('D3a x',f(5).mul(x),f(2).mul(y));chk('D3a2',f(3).mul(x).sub(y),f(4));}
{const x=f(15),y=f(35);chk('D3b x',f(7).mul(x),f(3).mul(y));chk('D3b2',f(2).mul(x).add(y),f(65));}
// r3 đáp số
{const x=f(21,5),y=f(28,5);chk('r3 x',f(4).mul(x),f(3).mul(y));chk('r3 y',f(2).mul(x).sub(f(4).mul(y)),f(-14));}
// r5
{const x=f(-15),y=f(-10),z=f(-6);chk('r5a',f(2).mul(x),f(3).mul(y));chk('r5b',f(3).mul(y),f(5).mul(z));chk('r5c',x.sub(f(4).mul(y)).add(f(6).mul(z)),f(-11));}
// D6 đáp số
{const k=f(17,9);const y=k.mul(f(12)),z=k.mul(f(21)),x=k.mul(f(8));chk('D6a x/2=y/3',x.div(f(2)).mul(f(3)),y);chk('D6a y/4=z/7',y.div(f(4)),z.div(f(7)));chk('D6a sum',z.sub(y),f(17));}
{const k=f(3,4);const x=k.mul(f(15)),y=k.mul(f(6)),z=k.mul(f(8));chk('D6b',x.div(f(5)),y.div(f(2)));chk('D6b2',y.div(f(3)),z.div(f(4)));chk('D6b3',f(2).mul(x).sub(y).sub(z),f(12));}
// Bài 3 tl thuận
chk('t_vd1 y=-2x',f(-4).div(f(2)),f(-2));
chk('t_b2',f(-12).div(f(-3)),f(4));
for(const [x,y] of [[3,15],[-4,-20],[8,40],[-7,-35]]) chk('t_vd2',f(y).div(f(x)),f(5));
const rat=(xs,ys)=>new Set(xs.map((x,i)=>f(ys[i]).div(f(x)).toString())).size===1;
if(rat([10,-20,25,-30],[2,-4,5,-5])||rat([8,-4,12,-14],[4,-2,6,7])||rat([2,-3,7,-7],[6,9,21,-21])) throw new Error('bảng 3 phải không tl thuận');
nchk+=3;
// VD4
chk('t_vd4a',f(11,7).mul(f(-7,3)).div(f(11,2)),f(-2,3));
{const k=f(20).div(f(-26)).mul(f(1));chk('t_vd4b k',k,f(-10,13));chk('x1',k.mul(f(-6)),f(60,13));chk('y1',k.mul(f(-4)),f(40,13));chk('4b rel',f(2).mul(f(40,13)).add(f(3).mul(f(60,13))),f(20));}
// Bài 5
chk('t_b5a',f(-20).div(f(15)),f(-4,3)); chk('t_b5b',f(-4,3).mul(dec('1,5')),f(-2)); chk('t_b5c',f(-10).div(f(-4,3)),f(15,2));
// Bài 3-4
chk('t_b4',f(5).mul(f(2)),f(10));
// Dạng 2 thuận
chk('t_d2vd1',f(100).mul(f(75)).div(f(6)),f(1250));
chk('t_d2vd2',f(21,2).div(f(21)),f(1,2)); chk('t_d2vd3 k',f(150).div(f(1)),f(150));
chk('t_d2b1',f(300).mul(f(100)).div(f(60)),f(500)); chk('t_d2b2',f(250).mul(f(3)),f(750)); chk('t_d2b3',kk([1,1,1],[1,2,4],f(84)),f(12));
// Bài 4 tl nghịch
{const a=f(3).mul(f(-4));chk('n_vd1 a',a,f(-12));chk('?',a.div(f(1)),f(-12));chk('6',a.div(f(-2)),f(6));chk('-2/3',a.div(f(18)),f(-2,3));chk('-1',a.div(f(12)),f(-1));chk('12',a.div(f(-1)),f(12));}
chk('n_b1',f(-36).div(f(6)).mul(f(1)),f(-6)); chk('n_b1 b',f(-36).div(f(9)),f(-4)); chk('n_b1c',f(-36).div(f(-4)),f(9));
chk('n_b1d',f(-36).div(f(3)),f(-12)); chk('n_b1e',f(-36).div(f(-2)),f(18)); chk('n_b1f',f(-36).div(f(12)),f(-3));
const tn=(xs,ys)=>new Set(xs.map((x,i)=>f(x).mul(f(ys[i])).toString())).size===1;
if(!tn([20,-10,4,2],[3,-6,15,30])) throw new Error('vd2a'); if(tn([10,-4,50,-100],[10,25,2,-1])) throw new Error('vd2b');
if(tn([9,2,-3,-6],[6,27,-18,8])||tn([8,-4,16,32],[4,-8,-2,1])) throw new Error('n_b2'); nchk+=4;
{const y1=f(-26).div(f(13)).mul(f(2));chk('n_vd3 y1',y1,f(-4));chk('y2',f(-6),f(-26).sub(f(2).mul(y1)).div(f(3)));chk('a',f(3).mul(y1),f(-12));chk('c',f(-12).div(f(-3,2)),f(8));chk('d',f(-12).div(f(-4)),f(3));}
{const y2=f(4).div(f(2));chk('n_b3 y2',y2.mul(f(3)),f(6));chk('y1',y2.mul(f(5)),f(10));chk('a',f(3).mul(f(10)),f(5).mul(f(6)));chk('c',f(30).div(f(-6)),f(-5));chk('d',f(30).div(f(-4)),f(-15,2));}
// hỗn hợp
chk('h_nn',f(16).div(f(20)),f(4,5)); chk('h_tn',f(6).mul(f(16)),f(96)); chk('h_tn2',f(24).div(f(10)),f(12,5));
chk('hl1',f(-10).div(f(15)).mul(f(1)),f(-2,3)); chk('hl2',f(-10).mul(f(15)),f(-150));
// nghịch lời văn
chk('n_d2vd1',f(100).mul(f(12)).div(f(60)),f(20)); chk('n_d2b1',f(125).mul(f(8)).div(f(100)),f(10));
chk('n_d2vd2',kk([0,1,-1],[12,9,4],f(5)),f(1)); // y-z=5
chk('n_d2b2 k',f(5).div(f(15).sub(f(10))),f(1)); chk('xe',f(15).mul(f(10)),f(6).mul(f(25)));
// Ôn tập
chk('o1A',dec('0,2').mul(f(-2,9)),f(1,60).mul(f(-8,3))); chk('o1B',dec('0,25').mul(f(25,3)),f(25,18).mul(dec('1,5')));
chk('o2Aa',dec('1,5').mul(f(20)).div(f(6)),f(5)); chk('o2Ab',f(36),f(36)); chk('o2Ba',f(-8).mul(dec('2,6')).div(dec('3,9')),f(-16,3));
chk('o3B',f(7).mul(f(6)),f(42));
chk('o4Aa',f(3).div(dec('1,6')),f(15,8)); chk('o4Ba',f(60).div(dec('0,45')),f(400,3));
// 5A 5B
chk('5A',kk([1,1,1],[2,3,4],f(180)),f(20)); chk('5B',kk([1,1,1],[3,2,1],f(180)),f(30));
chk('6A',f(10).div(f(15).sub(f(10))),f(2)); chk('6A 2x1',f(2).mul(f(30)),dec('2,5').mul(f(24)));chk('6A3',f(2).mul(f(30)),f(3).mul(f(20)));
chk('6B',f(3).div(f(15).sub(f(12))),f(1)); chk('6B 40',f(40).mul(f(15)),f(60).mul(f(10)));chk('6B50',f(40).mul(f(15)),f(50).mul(f(12)));
console.log('OK',nchk,'phép kiểm');

// ---------- DỮ LIỆU ----------
const items=[];
const NG='bttl-ti-le.pdf';
const add=(id,tr,mo,loai,nd,da,lg,dang,chac,ly,kiem,ghi='',extra={})=>items.push({id,nguon:`${NG} tr.${tr} ${mo}`,loai_nguon:loai,loai_cau:'tu_luan',noi_dung:nd,dap_an:da,loi_giai:lg,dang_bai:dang,dang_bai_chac:chac,dang_bai_ly_do:ly,kiem_may:kiem,ghi_chu:ghi,...extra});
const R=String.raw;
const K1='kiểm bằng bttl-build.mjs (phân số BigInt)';

// ===== BÀI 1 — TỈ LỆ THỨC =====
add('BTTL-b1-d1-vd1',1,'Bài 1 Dạng 1 Ví dụ 1','vi_du',R`Viết lại tỉ số sau đây bằng tỉ số giữa các số nguyên:
a) $\dfrac{8}{12}:\dfrac{4}{15}$ b) $4,2:7,8$`,
R`a) $\dfrac{5}{2}$ (tức $5:2$); b) $\dfrac{7}{13}$ (tức $7:13$)`,
R`a) $\dfrac{8}{12}:\dfrac{4}{15}=\dfrac{8}{12}.\dfrac{15}{4}=\dfrac{2}{4}.\dfrac{5}{1}=\dfrac{5}{2}$.
b) $4,2:7,8=\dfrac{42}{10}:\dfrac{78}{10}=\dfrac{42}{78}=\dfrac{7}{13}$.
Vậy a) $\dfrac{8}{12}:\dfrac{4}{15}=\dfrac{5}{2}$; b) $4,2:7,8=\dfrac{7}{13}$.`,
'NDB03723','thap','Dạng 1 của tài liệu là nhận biết tỉ số – tỉ lệ thức (rút tỉ số về số nguyên), gần nhất với "nhận biết tỉ lệ thức cùng cặp"; chưa có dạng riêng cho việc đổi tỉ số.',K1);
add('BTTL-b1-d1-bt1',1,'Bài 1 Dạng 1 Bài tập áp dụng (hàng 1)','bai_tap',R`Viết lại tỉ số sau đây bằng tỉ số giữa các số nguyên:
a) $\dfrac{7}{18}:\dfrac{14}{21}$ b) $0,75:2,5$ c) $\dfrac{-5}{3}:1,5$`,
R`a) $\dfrac{7}{12}$; b) $\dfrac{3}{10}$; c) $\dfrac{-10}{9}$`,
R`a) $\dfrac{7}{18}:\dfrac{14}{21}=\dfrac{7}{18}.\dfrac{21}{14}=\dfrac{1}{6}.\dfrac{7}{2}=\dfrac{7}{12}$.
b) $0,75:2,5=\dfrac{75}{100}:\dfrac{25}{10}=\dfrac{75}{100}.\dfrac{10}{25}=\dfrac{3}{10}$.
c) $\dfrac{-5}{3}:1,5=\dfrac{-5}{3}:\dfrac{3}{2}=\dfrac{-5}{3}.\dfrac{2}{3}=\dfrac{-10}{9}$.
Vậy a) $\dfrac{7}{12}$; b) $\dfrac{3}{10}$; c) $\dfrac{-10}{9}$.`,
'NDB03723','thap','Cùng loại với Ví dụ 1 Dạng 1 (đổi tỉ số về số nguyên).',K1,'Đề in 2 hàng a,b,c (hai phiếu); đây là hàng 1.');
add('BTTL-b1-d1-bt2',1,'Bài 1 Dạng 1 Bài tập áp dụng (hàng 2)','bai_tap',R`Viết lại tỉ số sau đây bằng tỉ số giữa các số nguyên:
a) $\dfrac{21}{16}:\dfrac{15}{20}$ b) $2,3:1,65$ c) $\dfrac{-11}{9}:2,7$`,
R`a) $\dfrac{7}{4}$; b) $\dfrac{46}{33}$; c) $\dfrac{-110}{243}$`,
R`a) $\dfrac{21}{16}:\dfrac{15}{20}=\dfrac{21}{16}.\dfrac{20}{15}=\dfrac{7}{4}$.
b) $2,3:1,65=\dfrac{230}{100}:\dfrac{165}{100}=\dfrac{230}{165}=\dfrac{46}{33}$.
c) $\dfrac{-11}{9}:2,7=\dfrac{-11}{9}:\dfrac{27}{10}=\dfrac{-11}{9}.\dfrac{10}{27}=\dfrac{-110}{243}$.
Vậy a) $\dfrac{7}{4}$; b) $\dfrac{46}{33}$; c) $\dfrac{-110}{243}$.`,
'NDB03723','thap','Cùng loại với Ví dụ 1 Dạng 1.',K1,'Hàng 2 của phiếu (đề in "a) 21/16:15/20 b) 2,3:1,65 c) -11/9:2,7").');
add('BTTL-b1-d1-vd2',1,'Bài 1 Dạng 1 Ví dụ 2','vi_du',R`Tìm các tỉ số bằng nhau trong các tỉ số sau rồi lập tỉ lệ thức:
a) $18:24$ b) $\dfrac{8}{15}:\dfrac{2}{3}$ c) $2,7:3,6$`,
R`$18:24=2,7:3,6\ (=\dfrac{3}{4})$`,
R`Ta có: $18:24=\dfrac{18}{24}=\dfrac{3}{4}$.
$\dfrac{8}{15}:\dfrac{2}{3}=\dfrac{8}{15}.\dfrac{3}{2}=\dfrac{4}{5}$.
$2,7:3,6=\dfrac{27}{10}:\dfrac{36}{10}=\dfrac{27}{36}=\dfrac{3}{4}$.
Suy ra $18:24=2,7:3,6=\dfrac{3}{4}$.
Vậy tỉ lệ thức thu được là $18:24=2,7:3,6$.`,
'NDB03723','cao','Rút gọn các tỉ số rồi nhận ra hai tỉ số bằng nhau để lập tỉ lệ thức = nhận biết tỉ lệ thức.',K1);
add('BTTL-b1-d1-bt3',1,'Bài 1 Dạng 1 Bài tập áp dụng (tìm tỉ số bằng nhau)','bai_tap',R`Tìm các tỉ số bằng nhau trong các tỉ số sau rồi lập tỉ lệ thức:
a) $(-10):(-35)$ b) $\dfrac{14}{11}:\dfrac{49}{11}$ c) $1,8:(-6,3)$`,
R`$(-10):(-35)=\dfrac{14}{11}:\dfrac{49}{11}\ (=\dfrac{2}{7})$; tỉ số c) bằng $-\dfrac{2}{7}$ nên không bằng hai tỉ số kia`,
R`Ta có: $(-10):(-35)=\dfrac{-10}{-35}=\dfrac{2}{7}$.
$\dfrac{14}{11}:\dfrac{49}{11}=\dfrac{14}{11}.\dfrac{11}{49}=\dfrac{2}{7}$.
$1,8:(-6,3)=\dfrac{18}{10}:\dfrac{-63}{10}=\dfrac{18}{-63}=\dfrac{-2}{7}$.
Suy ra $(-10):(-35)=\dfrac{14}{11}:\dfrac{49}{11}=\dfrac{2}{7}$, còn $1,8:(-6,3)=-\dfrac{2}{7}$ khác $\dfrac{2}{7}$.
Vậy ta lập được tỉ lệ thức $(-10):(-35)=\dfrac{14}{11}:\dfrac{49}{11}$.`,
'NDB03723','cao','Như Ví dụ 2 Dạng 1: rút gọn các tỉ số rồi tìm các tỉ số bằng nhau.',K1,'Tài liệu không in đáp án; tự giải: chỉ a) và b) bằng nhau.');

// Dạng 2
add('BTTL-b1-d2-vd',2,'Bài 1 Dạng 2 Ví dụ','vi_du',R`Lập tất cả các tỉ lệ thức có thể thu được từ đẳng thức: $18.(-20)=(-8).45$.`,
R`$\dfrac{18}{-8}=\dfrac{45}{-20};\ \dfrac{18}{45}=\dfrac{-8}{-20};\ \dfrac{-8}{18}=\dfrac{-20}{45};\ \dfrac{45}{18}=\dfrac{-20}{-8}$`,
R`Từ $18.(-20)=(-8).45$ ta lập được các tỉ lệ thức sau:
+) Gốc: $\dfrac{18}{-8}=\dfrac{45}{-20}$; $\dfrac{18}{45}=\dfrac{-8}{-20}$.
+) Đảo từ gốc: $\dfrac{-8}{18}=\dfrac{-20}{45}$; $\dfrac{45}{18}=\dfrac{-20}{-8}$.
Vậy có 4 tỉ lệ thức như trên.`,
'NDB03724','cao','Từ đẳng thức tích cho trước lập bốn tỉ lệ thức.',K1);
add('BTTL-b1-d2-bt',2,'Bài 1 Dạng 2 Bài tập áp dụng','bai_tap',R`Lập tất cả các tỉ lệ thức có thể thu được từ đẳng thức:
a) $(-10).20=(-25).8$ b) $-10.7=14.(-5)$`,
R`a) $\dfrac{-10}{-25}=\dfrac{8}{20};\ \dfrac{-10}{8}=\dfrac{-25}{20};\ \dfrac{20}{-25}=\dfrac{8}{-10};\ \dfrac{20}{8}=\dfrac{-25}{-10}$
b) $\dfrac{-10}{14}=\dfrac{-5}{7};\ \dfrac{-10}{-5}=\dfrac{14}{7};\ \dfrac{7}{14}=\dfrac{-5}{-10};\ \dfrac{7}{-5}=\dfrac{14}{-10}$`,
R`a) Từ $(-10).20=(-25).8$ ta có: $\dfrac{-10}{-25}=\dfrac{8}{20}$; $\dfrac{-10}{8}=\dfrac{-25}{20}$; $\dfrac{20}{-25}=\dfrac{8}{-10}$; $\dfrac{20}{8}=\dfrac{-25}{-10}$.
b) Từ $(-10).7=14.(-5)$ ta có: $\dfrac{-10}{14}=\dfrac{-5}{7}$; $\dfrac{-10}{-5}=\dfrac{14}{7}$; $\dfrac{7}{14}=\dfrac{-5}{-10}$; $\dfrac{7}{-5}=\dfrac{14}{-10}$.
Vậy mỗi đẳng thức lập được 4 tỉ lệ thức như trên.`,
'NDB03724','cao','Lập các tỉ lệ thức từ đẳng thức tích.',K1,'Đề in ý b) "-10.7=14.(-5)" hiểu là $(-10).7=14.(-5)$ (cả hai vế đều $-70$). Không in đáp án.');

// Dạng 3
add('BTTL-b1-d3-vd',2,'Bài 1 Dạng 3 Ví dụ','vi_du',R`Tìm $x$ biết: $\dfrac{x}{14}=\dfrac{18}{7}$.`,R`$x=36$`,
R`Ta có: $\dfrac{x}{14}=\dfrac{18}{7}$
$\Rightarrow x=\dfrac{18.14}{7}=36$.
Vậy $x=36$.`,'NDB03725','cao','Tìm x trong tỉ lệ thức dùng tính chất nhân chéo.',K1,'Đề in ghi "Tìm x: x/6=15/8" nhưng lời giải in giải $\dfrac{x}{14}=\dfrac{18}{7}$ (đáp số 36) — nghi in sai đề; đã lấy đề theo lời giải. Bài $\dfrac{x}{6}=\dfrac{15}{8}$ xem BTTL-b1-d3-bt.');
add('BTTL-b1-d3-bt',2,'Bài 1 Dạng 3 Bài tập áp dụng','bai_tap',R`Tìm $x$ trong các tỉ lệ thức sau:
a) $\dfrac{x}{6}=\dfrac{15}{8}$ b) $\dfrac{12}{x}=\dfrac{3}{-8}$ c) $\dfrac{|x+1|}{24}=\dfrac{5}{12}$ d) $\dfrac{x+2}{-6}=\dfrac{-2}{5}$
e) $\dfrac{x-3}{-6}=\dfrac{2x-7}{-5}$ f) $\dfrac{4}{x+1}=\dfrac{-8}{5x+7}$ g) $\dfrac{x+2}{-6}=\dfrac{-6}{x+2}$ h) $\dfrac{|2-x|}{2}=\dfrac{8}{|x-2|}$`,
R`a) $x=\dfrac{45}{4}$; b) $x=-32$; c) $x=9$ hoặc $x=-11$; d) $x=\dfrac{2}{5}$; e) $x=\dfrac{27}{7}$; f) $x=-\dfrac{9}{7}$; g) $x=4$ hoặc $x=-8$; h) $x=6$ hoặc $x=-2$`,
R`a) $\dfrac{x}{6}=\dfrac{15}{8}\Rightarrow x=\dfrac{6.15}{8}=\dfrac{45}{4}$.
b) $\dfrac{12}{x}=\dfrac{3}{-8}\Rightarrow x=\dfrac{12.(-8)}{3}=-32$.
c) $\dfrac{|x+1|}{24}=\dfrac{5}{12}\Rightarrow|x+1|=\dfrac{24.5}{12}=10$.
Trường hợp 1: $x+1=10\Rightarrow x=9$. Trường hợp 2: $x+1=-10\Rightarrow x=-11$.
d) $\dfrac{x+2}{-6}=\dfrac{-2}{5}\Rightarrow x+2=\dfrac{(-6).(-2)}{5}=\dfrac{12}{5}\Rightarrow x=\dfrac{12}{5}-2=\dfrac{2}{5}$.
e) $\dfrac{x-3}{-6}=\dfrac{2x-7}{-5}\Rightarrow(x-3).(-5)=(2x-7).(-6)$
$\Rightarrow-5x+15=-12x+42\Rightarrow-5x+12x=42-15\Rightarrow7x=27\Rightarrow x=\dfrac{27}{7}$.
f) Điều kiện $x\ne-1$, $x\ne-\dfrac{7}{5}$. $\dfrac{4}{x+1}=\dfrac{-8}{5x+7}\Rightarrow4.(5x+7)=-8.(x+1)$
$\Rightarrow20x+28=-8x-8\Rightarrow28x=-36\Rightarrow x=-\dfrac{9}{7}$ (thoả mãn điều kiện).
g) Điều kiện $x\ne-2$. $\dfrac{x+2}{-6}=\dfrac{-6}{x+2}\Rightarrow(x+2).(x+2)=(-6).(-6)\Rightarrow(x+2)^2=36=6^2$.
Suy ra $x+2=6$ hoặc $x+2=-6$, tức $x=4$ hoặc $x=-8$.
h) Điều kiện $x\ne2$. Vì $|2-x|=|x-2|$ nên $\dfrac{|x-2|}{2}=\dfrac{8}{|x-2|}\Rightarrow|x-2|.|x-2|=2.8=16\Rightarrow|x-2|=4$.
Suy ra $x-2=4$ hoặc $x-2=-4$, tức $x=6$ hoặc $x=-2$.
Vậy a) $x=\dfrac{45}{4}$; b) $x=-32$; c) $x\in\{9;-11\}$; d) $x=\dfrac{2}{5}$; e) $x=\dfrac{27}{7}$; f) $x=-\dfrac{9}{7}$; g) $x\in\{4;-8\}$; h) $x\in\{6;-2\}$.`,
'NDB03725','cao','Tìm x trong tỉ lệ thức bằng tính chất nhân chéo (kể cả có trị tuyệt đối, ẩn ở mẫu).',K1,'Tài liệu không in đáp án; tự giải, thế lại từng nghiệm trong script. Ý g, h có hai nghiệm.');

// Dạng 4
add('BTTL-b1-d4-vd1',2,'Bài 1 Dạng 4 Ví dụ 1','vi_du',R`Cho tỉ lệ thức $\dfrac{a}{b}=\dfrac{c}{d}$. Chứng minh rằng ta có tỉ lệ thức: $\dfrac{a-b}{b}=\dfrac{c-d}{d}$.`,
'Chứng minh xong',
R`Từ $\dfrac{a}{b}=\dfrac{c}{d}$ suy ra $a.d=b.c$ (1).
Để chứng minh $\dfrac{a-b}{b}=\dfrac{c-d}{d}$ ta chứng minh $d.(a-b)=b.(c-d)$.
Ta có: $d.(a-b)=a.d-b.d$ và $b.(c-d)=b.c-b.d$.
Theo (1), $a.d=b.c$ nên $a.d-b.d=b.c-b.d$, tức $d.(a-b)=b.(c-d)$.
Suy ra $\dfrac{a-b}{b}=\dfrac{c-d}{d}$ (đpcm).`,
'NDB03745','cao','Từ tỉ lệ thức suy ra a.d=b.c rồi nhân chéo biểu thức cần chứng minh, khai triển, rút gọn.','kiểm bằng script với các bộ số thoả ad=bc','');
const cm=(n,eq,gt,lg)=>add(`BTTL-b1-d4-b${n}`,2,`Bài 1 Dạng 4 Bài tập áp dụng Bài ${n}`,'bai_tap',R`Cho tỉ lệ thức $\dfrac{a}{b}=\dfrac{c}{d}$. Chứng minh rằng ta có tỉ lệ thức: $${eq}$.`.replace('$$','$'),'Chứng minh xong',lg,'NDB03745','cao','Từ a.d=b.c nhân chéo biểu thức cần chứng minh rồi khai triển, rút gọn.','kiểm bằng script với các bộ số thoả ad=bc','Điều kiện: các mẫu khác 0.');
cm(1,R`\dfrac{a+b}{b}=\dfrac{c+d}{d}`,'',R`Từ $\dfrac{a}{b}=\dfrac{c}{d}$ suy ra $a.d=b.c$ (1).
Ta có $d.(a+b)=a.d+b.d$ và $b.(c+d)=b.c+b.d$.
Theo (1), $a.d+b.d=b.c+b.d$, nên $d.(a+b)=b.(c+d)$.
Suy ra $\dfrac{a+b}{b}=\dfrac{c+d}{d}$ (đpcm).`);
cm(2,R`\dfrac{a-c}{c}=\dfrac{b-d}{d}`,'',R`Từ $\dfrac{a}{b}=\dfrac{c}{d}$ suy ra $a.d=b.c$ (1).
Ta có $d.(a-c)=a.d-c.d$ và $c.(b-d)=b.c-c.d$.
Theo (1), $a.d-c.d=b.c-c.d$, nên $d.(a-c)=c.(b-d)$.
Suy ra $\dfrac{a-c}{c}=\dfrac{b-d}{d}$ (đpcm).`);
cm(3,R`\dfrac{b-a}{a}=\dfrac{d-c}{c}`,'',R`Từ $\dfrac{a}{b}=\dfrac{c}{d}$ suy ra $a.d=b.c$ (1).
Ta có $c.(b-a)=b.c-a.c$ và $a.(d-c)=a.d-a.c$.
Theo (1), $b.c-a.c=a.d-a.c$, nên $c.(b-a)=a.(d-c)$.
Suy ra $\dfrac{b-a}{a}=\dfrac{d-c}{c}$ (đpcm).`);
cm(4,R`\dfrac{a-2b}{b}=\dfrac{c-2d}{d}`,'',R`Từ $\dfrac{a}{b}=\dfrac{c}{d}$ suy ra $a.d=b.c$ (1).
Ta có $d.(a-2b)=a.d-2b.d$ và $b.(c-2d)=b.c-2b.d$.
Theo (1), $a.d-2b.d=b.c-2b.d$, nên $d.(a-2b)=b.(c-2d)$.
Suy ra $\dfrac{a-2b}{b}=\dfrac{c-2d}{d}$ (đpcm).`);

// ===== BÀI 2 — DÃY TỈ SỐ BẰNG NHAU: bảng 9 mẫu =====
const T='Bài 2 Bảng tổng hợp mẫu';
add('BTTL-b2-m1',3,`${T} 1`,'giai_mau',R`Tìm $x,y$ biết: $\dfrac{x}{3}=\dfrac{y}{4}$; $x+y=14$.`,R`$x=6;\ y=8$`,
R`Áp dụng tính chất của dãy tỉ số bằng nhau, ta có: $\dfrac{x}{3}=\dfrac{y}{4}=\dfrac{x+y}{3+4}=\dfrac{14}{7}=2$.
$\dfrac{x}{3}=2\Rightarrow x=6$; $\dfrac{y}{4}=2\Rightarrow y=8$.
Vậy $x=6$; $y=8$.`,'NDB03726','cao','Dãy hai tỉ số bằng nhau cho tổng hai ẩn.',K1);
add('BTTL-b2-m2',3,`${T} 2`,'giai_mau',R`Tìm $x,y$ biết: $\dfrac{x}{3}=\dfrac{y}{4}$; $2x+3y=18$.`,R`$x=3;\ y=4$`,
R`Ta có: $\dfrac{x}{3}=\dfrac{y}{4}=\dfrac{2x}{6}=\dfrac{3y}{12}$.
Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{2x}{6}=\dfrac{3y}{12}=\dfrac{2x+3y}{6+12}=\dfrac{18}{18}=1$.
Suy ra $\dfrac{x}{3}=1\Rightarrow x=3$; $\dfrac{y}{4}=1\Rightarrow y=4$.
Vậy $x=3$; $y=4$.`,'NDB03726','cao','Dãy tỉ số cho tổng có hệ số của hai ẩn.',K1);
add('BTTL-b2-m3',3,`${T} 3`,'giai_mau',R`Tìm $x,y$ biết: $4x=3y$; $2x-4y=-14$.`,R`$x=\dfrac{21}{5};\ y=\dfrac{28}{5}$`,
R`Từ $4x=3y$ suy ra $\dfrac{x}{3}=\dfrac{y}{4}$.
Ta có: $\dfrac{x}{3}=\dfrac{y}{4}=\dfrac{2x}{6}=\dfrac{4y}{16}$.
Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{2x}{6}=\dfrac{4y}{16}=\dfrac{2x-4y}{6-16}=\dfrac{-14}{-10}=\dfrac{7}{5}$.
Suy ra $\dfrac{x}{3}=\dfrac{7}{5}\Rightarrow x=\dfrac{21}{5}$; $\dfrac{y}{4}=\dfrac{7}{5}\Rightarrow y=\dfrac{28}{5}$.
Vậy $x=\dfrac{21}{5}$; $y=\dfrac{28}{5}$.`,'NDB03726','trung','Đưa tích 4x=3y về tỉ lệ rồi dùng tính chất dãy tỉ số cho hiệu hai ẩn; 2 ẩn nên xếp nhóm "cho tổng hiệu".',K1,
'NGHI IN SAI: lời giải in trong tài liệu dùng $2x-3y$ ở tử, mẫu $6-12$ và ra $x=\\dfrac{21}{2},y=14$ (không thoả $2x-4y=-14$; cũng $\\dfrac{-14}{-6}\\ne\\dfrac{7}{2}$). Đã giải theo đề in $2x-4y=-14$ (thử lại đúng).');
add('BTTL-b2-m4',4,`${T} 4`,'giai_mau',R`Tìm $x,y,z$ biết: $\dfrac{x}{3}=\dfrac{y}{4}=\dfrac{z}{5}$; $x+2y+3z=13$.`,R`$x=\dfrac{3}{2};\ y=2;\ z=\dfrac{5}{2}$`,
R`Ta có: $\dfrac{x}{3}=\dfrac{y}{4}=\dfrac{z}{5}=\dfrac{x}{3}=\dfrac{2y}{8}=\dfrac{3z}{15}$.
Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{x}{3}=\dfrac{2y}{8}=\dfrac{3z}{15}=\dfrac{x+2y+3z}{3+8+15}=\dfrac{13}{26}=\dfrac{1}{2}$.
Suy ra $x=3.\dfrac{1}{2}=\dfrac{3}{2}$; $y=4.\dfrac{1}{2}=2$; $z=5.\dfrac{1}{2}=\dfrac{5}{2}$.
Vậy $x=\dfrac{3}{2}$; $y=2$; $z=\dfrac{5}{2}$.`,'NDB03726','cao','Dãy ba tỉ số bằng nhau cho tổng có hệ số.',K1);
add('BTTL-b2-m5',4,`${T} 5`,'giai_mau',R`Tìm $x,y,z$ biết: $2x=3y=5z$; $x-4y+6z=-11$.`,R`$x=-15;\ y=-10;\ z=-6$`,
R`Ta có: $2x=3y=5z\Rightarrow\dfrac{2x}{30}=\dfrac{3y}{30}=\dfrac{5z}{30}\Rightarrow\dfrac{x}{15}=\dfrac{y}{10}=\dfrac{z}{6}$ (chia cả ba vế cho $\text{BCNN}(2;3;5)=30$).
Suy ra $\dfrac{x}{15}=\dfrac{4y}{40}=\dfrac{6z}{36}$.
Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{x}{15}=\dfrac{4y}{40}=\dfrac{6z}{36}=\dfrac{x-4y+6z}{15-40+36}=\dfrac{-11}{11}=-1$.
Suy ra $x=15.(-1)=-15$; $y=10.(-1)=-10$; $z=6.(-1)=-6$.
Vậy $x=-15$; $y=-10$; $z=-6$.`,'NDB03729','cao','2x=3y=5z: ba ẩn cho dưới dạng tích bằng nhau.',K1,'Tài liệu in $z=-15$ ở dòng cuối (nhầm), đúng là $z=-6$ (thử lại: $2x=3y=5z=-30$).');
add('BTTL-b2-m6',4,`${T} 6`,'giai_mau',R`Tìm $x,y,z$ biết: $\dfrac{x}{2}=\dfrac{y}{3}$; $\dfrac{y}{4}=\dfrac{z}{5}$; $x-y-z=-38$.`,R`$x=16;\ y=24;\ z=30$`,
R`Ta có: $\dfrac{x}{2}=\dfrac{y}{3}=\dfrac{x}{2.4}=\dfrac{y}{3.4}$ và $\dfrac{y}{4}=\dfrac{z}{5}=\dfrac{y}{4.3}=\dfrac{z}{5.3}$ (đưa về cùng giá trị $y$ ở hai dãy: BCNN của $3$ và $4$ là $12$).
Suy ra $\dfrac{x}{8}=\dfrac{y}{12}=\dfrac{z}{15}$.
Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{x}{8}=\dfrac{y}{12}=\dfrac{z}{15}=\dfrac{x-y-z}{8-12-15}=\dfrac{-38}{-19}=2$.
Suy ra $x=16$; $y=24$; $z=30$.
Vậy $x=16$; $y=24$; $z=30$.`,'NDB03728','cao','Cho hai dãy tỉ số theo cặp dạng thương, cần "xây cầu" qua $y$.',K1);
add('BTTL-b2-m7',4,`${T} 7`,'giai_mau',R`Tìm $x,y$ biết: $\dfrac{x}{2}=\dfrac{y}{3}$; $x^2+y^2=13$.`,R`$(x;y)\in\{(2;3);(-2;-3)\}$`,
R`Cách 1 (đặt $k$): Đặt $\dfrac{x}{2}=\dfrac{y}{3}=k$, suy ra $x=2k$; $y=3k$.
Thay vào $x^2+y^2=13$: $(2k)^2+(3k)^2=13\Rightarrow4k^2+9k^2=13\Rightarrow13k^2=13\Rightarrow k^2=1\Rightarrow k=\pm1$.
Với $k=1$: $x=2$; $y=3$. Với $k=-1$: $x=-2$; $y=-3$.
Cách 2 (biến đổi trực tiếp): $\dfrac{x}{2}=\dfrac{y}{3}\Rightarrow\dfrac{x^2}{4}=\dfrac{y^2}{9}=\dfrac{x^2+y^2}{4+9}=\dfrac{13}{13}=1$.
Suy ra $x^2=4\Rightarrow x=\pm2$; $y^2=9\Rightarrow y=\pm3$. Vì $\dfrac{x}{2}=\dfrac{y}{3}$ nên $x,y$ cùng dấu.
Vậy $x=2;y=3$ hoặc $x=-2;y=-3$.`,'NDB03731','cao','Dãy tỉ số cho tổng bình phương hai ẩn (luỹ thừa) — đặt ẩn phụ $k$ hoặc bình phương dãy tỉ số.',K1,'Tài liệu nêu hai cách; lời giải ghi cả hai (cột đặt k in nhầm dòng k=-1 thành k=1 nhưng kết quả đúng).');
add('BTTL-b2-m8',4,`${T} 8`,'giai_mau',R`Tìm $x,y$ biết: $\dfrac{x}{2}=\dfrac{y}{3}$; $x.y=54$.`,R`$(x;y)\in\{(6;9);(-6;-9)\}$`,
R`Cách 1 (đặt $k$): Đặt $\dfrac{x}{2}=\dfrac{y}{3}=k$, suy ra $x=2k$; $y=3k$.
Thay vào $x.y=54$: $2k.3k=54\Rightarrow6k^2=54\Rightarrow k^2=9\Rightarrow k=\pm3$.
Với $k=3$: $x=6$; $y=9$. Với $k=-3$: $x=-6$; $y=-9$.
Cách 2: $\dfrac{x}{2}=\dfrac{y}{3}\Rightarrow\dfrac{x^2}{4}=\dfrac{y^2}{9}=\dfrac{x.y}{6}=\dfrac{54}{6}=9$ nên $x^2=36$, $y^2=81$, $x,y$ cùng dấu.
Vậy $x=6;y=9$ hoặc $x=-6;y=-9$.`,'NDB03730','cao','Dãy tỉ số cho tích hai ẩn — đặt ẩn phụ $k$.',K1,'Tài liệu in cách 2 dùng lại dòng của bài 7 (chép trùng); lời giải ở đây viết cách 2 đúng cho tích.');
add('BTTL-b2-m9',5,`${T} 9`,'giai_mau',R`Tìm $x,y,z$ biết: $\dfrac{x-1}{2}=\dfrac{y+3}{4}=\dfrac{z-5}{6}$ và $5z-3x-4y=50$.`,R`$x=5;\ y=5;\ z=17$`,
R`Ta có: $\dfrac{x-1}{2}=\dfrac{y+3}{4}=\dfrac{z-5}{6}=\dfrac{-3.(x-1)}{-3.2}=\dfrac{-4.(y+3)}{-4.4}=\dfrac{5.(z-5)}{5.6}$
$=\dfrac{-3x+3-4y-12+5z-25}{-6-16+30}=\dfrac{(5z-3x-4y)+3-12-25}{8}=\dfrac{50+3-12-25}{8}=\dfrac{16}{8}=2$.
Suy ra $\dfrac{x-1}{2}=2\Rightarrow x=5$; $\dfrac{y+3}{4}=2\Rightarrow y=5$; $\dfrac{z-5}{6}=2\Rightarrow z=17$.
Vậy $x=5$; $y=5$; $z=17$.`,'NDB03726','trung','Dãy tỉ số có biến cộng số, cho tổng có hệ số: nhân từng tỉ số với hệ số rồi dùng tính chất cho tổng.',K1,'Biến thể có tịnh tiến biến; không có dạng riêng nên xếp nhóm "cho tổng hiệu".');

// Bài tập áp dụng bảng 9 dạng
const BT='Bài 2 Bài tập áp dụng';
add('BTTL-b2-bt1',5,`${BT} Dạng 1`,'bai_tap',R`Tìm $x,y$ biết:
a) $\dfrac{x}{4}=\dfrac{y}{5}$; $x+y=27$ b) $\dfrac{x}{7}=\dfrac{y}{5}$; $x+y=48$`,R`a) $x=12;\ y=15$; b) $x=28;\ y=20$`,
R`a) Áp dụng tính chất của dãy tỉ số bằng nhau: $\dfrac{x}{4}=\dfrac{y}{5}=\dfrac{x+y}{4+5}=\dfrac{27}{9}=3$. Suy ra $x=12$; $y=15$.
b) $\dfrac{x}{7}=\dfrac{y}{5}=\dfrac{x+y}{7+5}=\dfrac{48}{12}=4$. Suy ra $x=28$; $y=20$.
Vậy a) $x=12;y=15$; b) $x=28;y=20$.`,'NDB03726','cao','Dãy tỉ số cho tổng.',K1);
add('BTTL-b2-bt2',5,`${BT} Dạng 2`,'bai_tap',R`Tìm $x,y$ biết:
a) $\dfrac{x}{3}=\dfrac{y}{5}$; $2x+3y=63$ b) $\dfrac{x}{4}=\dfrac{y}{7}$; $5x-2y=12$`,R`a) $x=9;\ y=15$; b) $x=8;\ y=14$`,
R`a) $\dfrac{x}{3}=\dfrac{y}{5}=\dfrac{2x}{6}=\dfrac{3y}{15}=\dfrac{2x+3y}{6+15}=\dfrac{63}{21}=3$. Suy ra $x=9$; $y=15$.
b) $\dfrac{x}{4}=\dfrac{y}{7}=\dfrac{5x}{20}=\dfrac{2y}{14}=\dfrac{5x-2y}{20-14}=\dfrac{12}{6}=2$. Suy ra $x=8$; $y=14$.
Vậy a) $x=9;y=15$; b) $x=8;y=14$.`,'NDB03726','cao','Dãy tỉ số cho tổng/hiệu có hệ số.',K1);
add('BTTL-b2-bt3',5,`${BT} Dạng 3`,'bai_tap',R`Tìm $x,y$ biết:
a) $5x=2y$; $3x-y=4$ b) $7x=3y$; $2x+y=65$`,R`a) $x=8;\ y=20$; b) $x=15;\ y=35$`,
R`a) Từ $5x=2y$ suy ra $\dfrac{x}{2}=\dfrac{y}{5}$. Ta có $\dfrac{x}{2}=\dfrac{y}{5}=\dfrac{3x}{6}=\dfrac{y}{5}=\dfrac{3x-y}{6-5}=\dfrac{4}{1}=4$. Suy ra $x=8$; $y=20$.
b) Từ $7x=3y$ suy ra $\dfrac{x}{3}=\dfrac{y}{7}$. Ta có $\dfrac{x}{3}=\dfrac{y}{7}=\dfrac{2x}{6}=\dfrac{y}{7}=\dfrac{2x+y}{6+7}=\dfrac{65}{13}=5$. Suy ra $x=15$; $y=35$.
Vậy a) $x=8;y=20$; b) $x=15;y=35$.`,'NDB03726','trung','Đổi tích về tỉ lệ rồi dùng tính chất cho tổng/hiệu hai ẩn.',K1,'Hai ẩn, cho dưới dạng tích — xếp nhóm "cho tổng hiệu" (NDB03729 là ba ẩn).');
add('BTTL-b2-bt4',5,`${BT} Dạng 4`,'bai_tap',R`Tìm $x,y,z$ biết:
a) $\dfrac{x}{2}=\dfrac{y}{3}=\dfrac{z}{5}$; $x+2y+z=39$ b) $\dfrac{x}{4}=\dfrac{y}{6}=\dfrac{z}{9}$; $3x-y+2z=48$`,R`a) $x=6;\ y=9;\ z=15$; b) $x=8;\ y=12;\ z=18$`,
R`a) $\dfrac{x}{2}=\dfrac{y}{3}=\dfrac{z}{5}=\dfrac{x}{2}=\dfrac{2y}{6}=\dfrac{z}{5}=\dfrac{x+2y+z}{2+6+5}=\dfrac{39}{13}=3$. Suy ra $x=6$; $y=9$; $z=15$.
b) $\dfrac{x}{4}=\dfrac{y}{6}=\dfrac{z}{9}=\dfrac{3x}{12}=\dfrac{y}{6}=\dfrac{2z}{18}=\dfrac{3x-y+2z}{12-6+18}=\dfrac{48}{24}=2$. Suy ra $x=8$; $y=12$; $z=18$.
Vậy a) $x=6;y=9;z=15$; b) $x=8;y=12;z=18$.`,'NDB03726','cao','Dãy ba tỉ số bằng nhau cho tổng/hiệu có hệ số.',K1);
add('BTTL-b2-bt5',5,`${BT} Dạng 5`,'bai_tap',R`Tìm $x,y,z$ biết:
a) $2x=3y=5z$; $x-2y+z=1$ b) $4x=5y=2z$; $3x+y+z=29$`,R`a) $x=15;\ y=10;\ z=6$; b) $x=5;\ y=4;\ z=10$`,
R`a) $2x=3y=5z\Rightarrow\dfrac{x}{15}=\dfrac{y}{10}=\dfrac{z}{6}$ (chia cho $30$). Ta có $\dfrac{x}{15}=\dfrac{2y}{20}=\dfrac{z}{6}=\dfrac{x-2y+z}{15-20+6}=\dfrac{1}{1}=1$. Suy ra $x=15$; $y=10$; $z=6$.
b) $4x=5y=2z\Rightarrow\dfrac{x}{5}=\dfrac{y}{4}=\dfrac{z}{10}$ (chia cho $20$). Ta có $\dfrac{x}{5}=\dfrac{y}{4}=\dfrac{z}{10}=\dfrac{3x}{15}=\dfrac{y}{4}=\dfrac{z}{10}=\dfrac{3x+y+z}{15+4+10}=\dfrac{29}{29}=1$. Suy ra $x=5$; $y=4$; $z=10$.
Vậy a) $x=15;y=10;z=6$; b) $x=5;y=4;z=10$.`,'NDB03729','cao','Ba ẩn cho dưới dạng tích bằng nhau.',K1);
add('BTTL-b2-bt6',5,`${BT} Dạng 6`,'bai_tap',R`Tìm $x,y,z$ biết:
a) $\dfrac{x}{2}=\dfrac{y}{3}$; $\dfrac{y}{4}=\dfrac{z}{7}$; $-y+z=17$ b) $\dfrac{x}{5}=\dfrac{y}{2}$; $\dfrac{y}{3}=\dfrac{z}{4}$; $2x-y-z=12$`,
R`a) $x=\dfrac{136}{9};\ y=\dfrac{68}{3};\ z=\dfrac{119}{3}$; b) $x=\dfrac{45}{4};\ y=\dfrac{9}{2};\ z=6$`,
R`a) $\dfrac{x}{2}=\dfrac{y}{3}\Rightarrow\dfrac{x}{8}=\dfrac{y}{12}$; $\dfrac{y}{4}=\dfrac{z}{7}\Rightarrow\dfrac{y}{12}=\dfrac{z}{21}$. Suy ra $\dfrac{x}{8}=\dfrac{y}{12}=\dfrac{z}{21}=\dfrac{-y+z}{-12+21}=\dfrac{17}{9}$.
Suy ra $x=8.\dfrac{17}{9}=\dfrac{136}{9}$; $y=12.\dfrac{17}{9}=\dfrac{68}{3}$; $z=21.\dfrac{17}{9}=\dfrac{119}{3}$.
b) $\dfrac{x}{5}=\dfrac{y}{2}\Rightarrow\dfrac{x}{15}=\dfrac{y}{6}$; $\dfrac{y}{3}=\dfrac{z}{4}\Rightarrow\dfrac{y}{6}=\dfrac{z}{8}$. Suy ra $\dfrac{x}{15}=\dfrac{y}{6}=\dfrac{z}{8}=\dfrac{2x}{30}=\dfrac{y}{6}=\dfrac{z}{8}=\dfrac{2x-y-z}{30-6-8}=\dfrac{12}{16}=\dfrac{3}{4}$.
Suy ra $x=15.\dfrac{3}{4}=\dfrac{45}{4}$; $y=6.\dfrac{3}{4}=\dfrac{9}{2}$; $z=8.\dfrac{3}{4}=6$.
Vậy a) $x=\dfrac{136}{9};y=\dfrac{68}{3};z=\dfrac{119}{3}$; b) $x=\dfrac{45}{4};y=\dfrac{9}{2};z=6$.`,'NDB03728','cao','Hai dãy tỉ số theo cặp dạng thương, cần "xây cầu" qua $y$.',K1,'Đáp số ý a) không nguyên (đã đối chiếu lại đề trên ảnh phóng to: "−y+z=17").');
add('BTTL-b2-bt7',5,`${BT} Dạng 7`,'bai_tap',R`Tìm $x,y$ biết:
a) $\dfrac{x}{2}=\dfrac{y}{5}$; $x^2+y^2=29$ b) $\dfrac{x}{3}=\dfrac{y}{4}$; $x^2+y^2=100$`,R`a) $(2;5)$ hoặc $(-2;-5)$; b) $(6;8)$ hoặc $(-6;-8)$`,
R`a) Đặt $\dfrac{x}{2}=\dfrac{y}{5}=k$, suy ra $x=2k$; $y=5k$. Thay vào: $4k^2+25k^2=29\Rightarrow29k^2=29\Rightarrow k^2=1\Rightarrow k=\pm1$. Với $k=1$: $x=2;y=5$. Với $k=-1$: $x=-2;y=-5$.
b) Đặt $\dfrac{x}{3}=\dfrac{y}{4}=k$, suy ra $x=3k$; $y=4k$. Thay vào: $9k^2+16k^2=100\Rightarrow25k^2=100\Rightarrow k^2=4\Rightarrow k=\pm2$. Với $k=2$: $x=6;y=8$. Với $k=-2$: $x=-6;y=-8$.
Vậy a) $(x;y)\in\{(2;5);(-2;-5)\}$; b) $(x;y)\in\{(6;8);(-6;-8)\}$.`,'NDB03731','cao','Dãy tỉ số cho tổng bình phương.',K1);
add('BTTL-b2-bt8',5,`${BT} Dạng 8`,'bai_tap',R`Tìm $x,y$ biết:
a) $\dfrac{x}{2}=\dfrac{y}{3}$; $x.y=150$ b) $\dfrac{x}{4}=\dfrac{y}{7}$; $x.y=448$`,R`a) $(10;15)$ hoặc $(-10;-15)$; b) $(16;28)$ hoặc $(-16;-28)$`,
R`a) Đặt $\dfrac{x}{2}=\dfrac{y}{3}=k$, suy ra $x=2k$; $y=3k$. Thay vào: $2k.3k=150\Rightarrow6k^2=150\Rightarrow k^2=25\Rightarrow k=\pm5$. Với $k=5$: $x=10;y=15$. Với $k=-5$: $x=-10;y=-15$.
b) Đặt $\dfrac{x}{4}=\dfrac{y}{7}=k$, suy ra $x=4k$; $y=7k$. Thay vào: $4k.7k=448\Rightarrow28k^2=448\Rightarrow k^2=16\Rightarrow k=\pm4$. Với $k=4$: $x=16;y=28$. Với $k=-4$: $x=-16;y=-28$.
Vậy a) $(x;y)\in\{(10;15);(-10;-15)\}$; b) $(x;y)\in\{(16;28);(-16;-28)\}$.`,'NDB03730','cao','Dãy tỉ số cho tích hai ẩn.',K1);
add('BTTL-b2-bt9',5,`${BT} Dạng 9`,'bai_tap',R`Tìm $x,y,z$ biết:
a) $\dfrac{x+1}{3}=\dfrac{y-5}{3}=\dfrac{z+4}{6}$; $-x+4y+z=65$ b) $\dfrac{x-3}{2}=\dfrac{y+2}{5}=\dfrac{z-1}{4}$; $x+2y+3z=66$`,
R`a) $x=\dfrac{43}{5};\ y=\dfrac{73}{5};\ z=\dfrac{76}{5}$; b) $x=\dfrac{25}{3};\ y=\dfrac{34}{3};\ z=\dfrac{35}{3}$`,
R`a) Ta có $\dfrac{x+1}{3}=\dfrac{y-5}{3}=\dfrac{z+4}{6}=\dfrac{-(x+1)}{-3}=\dfrac{4(y-5)}{12}=\dfrac{z+4}{6}=\dfrac{-x-1+4y-20+z+4}{-3+12+6}=\dfrac{(-x+4y+z)-17}{15}=\dfrac{65-17}{15}=\dfrac{16}{5}$.
Suy ra $x+1=3.\dfrac{16}{5}=\dfrac{48}{5}\Rightarrow x=\dfrac{43}{5}$; $y-5=\dfrac{48}{5}\Rightarrow y=\dfrac{73}{5}$; $z+4=6.\dfrac{16}{5}=\dfrac{96}{5}\Rightarrow z=\dfrac{76}{5}$.
b) Ta có $\dfrac{x-3}{2}=\dfrac{y+2}{5}=\dfrac{z-1}{4}=\dfrac{x-3}{2}=\dfrac{2(y+2)}{10}=\dfrac{3(z-1)}{12}=\dfrac{x-3+2y+4+3z-3}{2+10+12}=\dfrac{(x+2y+3z)-2}{24}=\dfrac{66-2}{24}=\dfrac{8}{3}$.
Suy ra $x-3=2.\dfrac{8}{3}=\dfrac{16}{3}\Rightarrow x=\dfrac{25}{3}$; $y+2=5.\dfrac{8}{3}=\dfrac{40}{3}\Rightarrow y=\dfrac{34}{3}$; $z-1=4.\dfrac{8}{3}=\dfrac{32}{3}\Rightarrow z=\dfrac{35}{3}$.
Vậy a) $x=\dfrac{43}{5};y=\dfrac{73}{5};z=\dfrac{76}{5}$; b) $x=\dfrac{25}{3};y=\dfrac{34}{3};z=\dfrac{35}{3}$.`,'NDB03726','trung','Dãy tỉ số có biến cộng số, cho tổng có hệ số (như mẫu 9).',K1,'Đáp số không nguyên; đã thử lại điều kiện cho cả hai ý. Đề in "Tìm x,y biết" nhưng có ba ẩn x,y,z.');

// ===== BÀI 3 — TỈ LỆ THUẬN =====
const B3='Bài 3 Dạng 1';
add('BTTL-b3-d1-b1',6,`${B3} Bài 1`,'bai_tap',R`Trong các biểu thức sau, những biểu thức nào biểu thị hai đại lượng tỉ lệ thuận?
1) $y=2x+1$ 2) $y=3x$ 3) $x=3y$ 4) $\dfrac{x}{y}=4$ 5) $x.y=6$`,R`Các biểu thức 2), 3), 4)`,
R`Hai đại lượng $x,y$ tỉ lệ thuận khi $y=a.x$ ($a\ne0$).
1) $y=2x+1$: không có dạng $y=ax$ nên không phải.
2) $y=3x$: có dạng $y=ax$ với $a=3$ nên là tỉ lệ thuận.
3) $x=3y\Rightarrow y=\dfrac{1}{3}x$: tỉ lệ thuận (hệ số $\dfrac{1}{3}$).
4) $\dfrac{x}{y}=4\Rightarrow x=4y\Rightarrow y=\dfrac{1}{4}x$: tỉ lệ thuận (hệ số $\dfrac{1}{4}$).
5) $x.y=6\Rightarrow y=\dfrac{6}{x}$: không phải tỉ lệ thuận (đây là tỉ lệ nghịch).
Vậy các biểu thức 2), 3), 4) biểu thị hai đại lượng tỉ lệ thuận.`,'NDB03732','cao','Nhận biết quan hệ tỉ lệ thuận từ công thức.','suy luận theo định nghĩa y=ax','Tài liệu không in đáp án (cột trống).');
add('BTTL-b3-d1-vd1',6,`${B3} Ví dụ 1`,'vi_du',R`Cho biết $x$ và $y$ là hai đại lượng tỉ lệ thuận. Điền số thích hợp vào bảng sau rồi viết công thức mô tả mối quan hệ phụ thuộc giữa hai đại lượng $x$ và $y$:
| $x$ | 2 | 3 | 7 | ? | ? | ? |
| $y$ | -4 | ? | ? | -10 | 12 | -2 |`,
R`$y=-2x$; $y$: $-6;\ -14$; $x$: $5;\ -6;\ 1$`,
R`Vì $x$ và $y$ tỉ lệ thuận nên $y=a.x$. Khi $x=2$ thì $y=-4$ nên $a=\dfrac{-4}{2}=-2$. Vậy $y=-2x$ (hay $x=-\dfrac{1}{2}y$).
Khi $x=3$: $y=-2.3=-6$. Khi $x=7$: $y=-2.7=-14$.
Khi $y=-10$: $x=\dfrac{-10}{-2}=5$. Khi $y=12$: $x=\dfrac{12}{-2}=-6$. Khi $y=-2$: $x=\dfrac{-2}{-2}=1$.
Vậy bảng hoàn chỉnh: $x$: $2;3;7;5;-6;1$ và $y$: $-4;-6;-14;-10;12;-2$.`,
'NDB03733','cao','Xác định hệ số tỉ lệ, công thức và điền giá trị còn thiếu của đại lượng tỉ lệ thuận.',K1,'NGHI IN SAI: tài liệu viết $\\dfrac{x}{y}=\\dfrac{2}{-4}=-2$ (đúng là $-\\dfrac12$) và điền $x=6$ khi $y=12$; đúng phải $x=-6$ (vì $y=-2x$).');
add('BTTL-b3-d1-b2',7,`${B3} Bài 2`,'bai_tap',R`Cho biết $x$ và $y$ là hai đại lượng tỉ lệ thuận. Điền số thích hợp vào bảng sau rồi viết công thức mô tả mối quan hệ phụ thuộc giữa $x$ và $y$:
| $x$ | -3 | -4 | 2 | ? | ? | ? |
| $y$ | -12 | ? | ? | 16 | -20 | 24 |`,
R`$y=4x$; $y$: $-16;\ 8$; $x$: $4;\ -5;\ 6$`,
R`Vì $x,y$ tỉ lệ thuận nên $y=a.x$. Khi $x=-3$ thì $y=-12$ nên $a=\dfrac{-12}{-3}=4$. Vậy $y=4x$.
Khi $x=-4$: $y=4.(-4)=-16$. Khi $x=2$: $y=4.2=8$.
Khi $y=16$: $x=\dfrac{16}{4}=4$. Khi $y=-20$: $x=\dfrac{-20}{4}=-5$. Khi $y=24$: $x=\dfrac{24}{4}=6$.
Vậy bảng: $x$: $-3;-4;2;4;-5;6$ và $y$: $-12;-16;8;16;-20;24$.`,'NDB03733','cao','Như Ví dụ 1 Dạng 1.',K1);
add('BTTL-b3-d1-vd2',7,`${B3} Ví dụ 2`,'vi_du',R`Theo bảng giá trị dưới đây, hai đại lượng $x$ và $y$ có phải là hai đại lượng tỉ lệ thuận không?
| $x$ | 3 | -4 | 8 | -7 |
| $y$ | 15 | -20 | 40 | -35 |`,R`Có, hệ số tỉ lệ $\dfrac{y}{x}=5$`,
R`Ta có: $\dfrac{3}{15}=\dfrac{-4}{-20}=\dfrac{8}{40}=\dfrac{-7}{-35}=\dfrac{1}{5}$.
Tỉ số giữa hai giá trị tương ứng của $x$ và $y$ luôn không đổi.
Vậy $x$ và $y$ là hai đại lượng tỉ lệ thuận.`,'NDB03732','cao','Nhận biết tỉ lệ thuận từ bảng giá trị bằng tỉ số không đổi.',K1);
add('BTTL-b3-d1-b3',7,`${B3} Bài 3`,'bai_tap',R`Theo bảng giá trị dưới đây, hai đại lượng có phải là hai đại lượng tỉ lệ thuận không?
a) | $a$ | 10 | -20 | 25 | -30 |
   | $b$ | 2 | -4 | 5 | -5 |
b) | $a$ | 8 | -4 | 12 | -14 |
   | $b$ | 4 | -2 | 6 | 7 |
c) | $x$ | 2 | -3 | 7 | -7 |
   | $y$ | 6 | 9 | 21 | -21 |`,R`a) Không; b) Không; c) Không`,
R`a) $\dfrac{2}{10}=\dfrac{-4}{-20}=\dfrac{5}{25}=\dfrac{1}{5}$ nhưng $\dfrac{-5}{-30}=\dfrac{1}{6}\ne\dfrac{1}{5}$. Vậy không tỉ lệ thuận.
b) $\dfrac{4}{8}=\dfrac{-2}{-4}=\dfrac{6}{12}=\dfrac{1}{2}$ nhưng $\dfrac{7}{-14}=-\dfrac{1}{2}\ne\dfrac{1}{2}$. Vậy không tỉ lệ thuận.
c) $\dfrac{6}{2}=3$; $\dfrac{21}{7}=\dfrac{-21}{-7}=3$ nhưng $\dfrac{9}{-3}=-3\ne3$. Vậy không tỉ lệ thuận.
Vậy ở cả ba bảng, hai đại lượng đều không tỉ lệ thuận.`,'NDB03732','cao','Nhận biết tỉ lệ thuận từ bảng giá trị.',K1,'Tài liệu để trống đáp án; tự giải (cả ba bảng đều có đúng một cặp lệch).');
add('BTTL-b3-d1-vd3',8,`${B3} Ví dụ 3`,'vi_du',R`Cho biết $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $3$, $y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $-4$. Hỏi $x$ tỉ lệ thuận với $z$ không? Nếu có thì hệ số tỉ lệ là bao nhiêu?`,R`Có, hệ số tỉ lệ $-12$ ($x=-12z$)`,
R`Vì $x$ tỉ lệ thuận với $y$ theo hệ số $3$ nên $x=3y$, suy ra $y=\dfrac{x}{3}$.
Vì $y$ tỉ lệ thuận với $z$ theo hệ số $-4$ nên $y=-4z$.
Suy ra $\dfrac{x}{3}=-4z\Rightarrow x=3.(-4).z=-12z$.
Vậy $x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $-12$.`,'NDB03740','trung','Quan hệ bắc cầu giữa ba đại lượng (thuận – thuận).',K1,'Trùng nội dung với mục "2.1 Thuận – Thuận Ví dụ 1" (tr.13) — giữ bản này.');
add('BTTL-b3-d1-b4',8,`${B3} Bài 4`,'bai_tap',R`Cho biết $m$ tỉ lệ thuận với $n$ theo hệ số tỉ lệ $5$, $n$ tỉ lệ thuận với $p$ theo hệ số tỉ lệ $2$. Hỏi $m$ tỉ lệ thuận với $p$ không? Nếu có thì hệ số tỉ lệ là bao nhiêu?`,R`Có, hệ số tỉ lệ $10$`,
R`Vì $m$ tỉ lệ thuận với $n$ theo hệ số $5$ nên $m=5n$.
Vì $n$ tỉ lệ thuận với $p$ theo hệ số $2$ nên $n=2p$.
Suy ra $m=5.2p=10p$.
Vậy $m$ tỉ lệ thuận với $p$ theo hệ số tỉ lệ $10$.`,'NDB03740','trung','Bắc cầu giữa ba đại lượng thuận – thuận.',K1);
add('BTTL-b3-d1-vd4',8,`${B3} Ví dụ 4`,'vi_du',R`Giả sử $x;y$ là hai đại lượng tỉ lệ thuận với nhau; $x_1;x_2$ là hai giá trị tương ứng của $x$, $y_1;y_2$ là hai giá trị tương ứng của $y$.
a) Tính $x_2$ biết $x_1=1\dfrac{4}{7};\ y_1=5\dfrac{1}{2};\ y_2=-2\dfrac{1}{3}$.
b) Tìm $x_1;y_1$ biết $2y_1+3x_1=20;\ x_2=-6;\ y_2=-4$.`,
R`a) $x_2=-\dfrac{2}{3}$; b) $x_1=\dfrac{60}{13};\ y_1=\dfrac{40}{13}$`,
R`a) Vì $x,y$ tỉ lệ thuận nên $\dfrac{x_1}{y_1}=\dfrac{x_2}{y_2}$.
Ta có $x_1=\dfrac{11}{7}$; $y_1=\dfrac{11}{2}$; $y_2=-\dfrac{7}{3}$. Suy ra $\dfrac{11}{7}:\dfrac{11}{2}=x_2:\dfrac{-7}{3}\Rightarrow\dfrac{2}{7}=x_2.\dfrac{-3}{7}\Rightarrow x_2=\dfrac{2}{7}:\dfrac{-3}{7}=-\dfrac{2}{3}$.
b) Vì $x,y$ tỉ lệ thuận nên $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\dfrac{3x_1}{3x_2}=\dfrac{2y_1}{2y_2}=\dfrac{2y_1+3x_1}{2y_2+3x_2}=\dfrac{20}{2.(-4)+3.(-6)}=\dfrac{20}{-26}=-\dfrac{10}{13}$.
Với $\dfrac{x_1}{-6}=-\dfrac{10}{13}\Rightarrow x_1=\dfrac{60}{13}$. Với $\dfrac{y_1}{-4}=-\dfrac{10}{13}\Rightarrow y_1=\dfrac{40}{13}$.
Vậy a) $x_2=-\dfrac{2}{3}$; b) $x_1=\dfrac{60}{13}$; $y_1=\dfrac{40}{13}$.`,'NDB03735','cao','Biết giá trị ở hai trường hợp của hai đại lượng tỉ lệ thuận, tính các giá trị còn lại.',K1);
add('BTTL-b3-d1-b5',9,`${B3} Bài 5`,'bai_tap',R`Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận với nhau. Biết hai giá trị $x_1$ và $x_2$ của $x$ có tổng bằng $15$ và hai giá trị tương ứng $y_1$ và $y_2$ của $y$ có tổng bằng $-20$.
a) Tìm hệ số tỉ lệ của $y$ đối với $x$.
b) Tính giá trị của $y$ khi $x=1,5$.
c) Tính giá trị của $x$ khi $y=-10$.`,R`a) $-\dfrac{4}{3}$; b) $y=-2$; c) $x=\dfrac{15}{2}$`,
R`a) Vì $x,y$ tỉ lệ thuận nên $\dfrac{y_1}{x_1}=\dfrac{y_2}{x_2}=\dfrac{y_1+y_2}{x_1+x_2}=\dfrac{-20}{15}=-\dfrac{4}{3}$.
Vậy hệ số tỉ lệ của $y$ đối với $x$ là $-\dfrac{4}{3}$, tức $y=-\dfrac{4}{3}x$.
b) Khi $x=1,5$ thì $y=-\dfrac{4}{3}.1,5=-2$.
c) Khi $y=-10$ thì $x=-10:\left(-\dfrac{4}{3}\right)=\dfrac{15}{2}$.
Vậy a) $-\dfrac{4}{3}$; b) $y=-2$; c) $x=\dfrac{15}{2}$.`,'NDB03733','trung','Xác định hệ số tỉ lệ (ý a) rồi tính giá trị theo hệ số (ý b, c).',K1,'Nhiều ý khác dạng nhỏ (a: hệ số; b, c: NDB03734).');

// Dạng 2 lời văn thuận
const T2='Bài 3 Dạng 2';
add('BTTL-b3-d2-vd1',9,`${T2} Ví dụ 1`,'vi_du',R`Một đoạn dây thép dài $6$ m nặng $75$ gam. Để bán $100$ m dây thép này thì người bán cần phải cân cho khách hàng bao nhiêu gam?`,R`$1250$ gam`,
R`Gọi khối lượng $100$ m dây thép là $x$ (gam), $x>0$.
Vì chiều dài của dây thép tỉ lệ thuận với khối lượng của nó nên $\dfrac{6}{100}=\dfrac{75}{x}$.
Suy ra $x=\dfrac{100.75}{6}=1250$ (gam).
Vậy người bán cần cân cho khách $1250$ gam dây thép.`,'NDB03741','cao','Toán lời văn dùng hai đại lượng tỉ lệ thuận.',K1);
add('BTTL-b3-d2-vd2',9,`${T2} Ví dụ 2`,'vi_du',R`Một vị tỉ phú chia gia tài trị giá $10,5$ tỉ đồng cho ba người con sao cho số tiền ba người con nhận được tỉ lệ thuận với $6;7;8$. Hỏi mỗi người con được chia bao nhiêu tiền?`,R`$3$ tỉ đồng; $3,5$ tỉ đồng; $4$ tỉ đồng`,
R`Gọi số tiền ba người con được chia lần lượt là $x;y;z$ (tỉ đồng; $0<x;y;z<10,5$).
Vì tổng gia tài là $10,5$ tỉ đồng nên $x+y+z=10,5$.
Vì số tiền ba người nhận được tỉ lệ thuận với $6;7;8$ nên $\dfrac{x}{6}=\dfrac{y}{7}=\dfrac{z}{8}$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{6}=\dfrac{y}{7}=\dfrac{z}{8}=\dfrac{x+y+z}{6+7+8}=\dfrac{10,5}{21}=\dfrac{1}{2}$.
Suy ra $x=3$; $y=3,5$; $z=4$ (thoả mãn).
Vậy ba người con được chia lần lượt $3$ tỉ đồng, $3,5$ tỉ đồng và $4$ tỉ đồng.`,'NDB03741','cao','Chia một tổng theo tỉ lệ thuận.',K1);
add('BTTL-b3-d2-vd3',10,`${T2} Ví dụ 3`,'vi_du',R`Hai bình nước cùng có dạng hình hộp chữ nhật với đáy là những hình chữ nhật bằng nhau. Chiều cao của cốc nhỏ bằng $\dfrac{2}{3}$ chiều cao của cốc to và dung tích cốc nhỏ bé hơn dung tích cốc lớn là $150$ ml. Tính dung tích của mỗi cốc.`,R`Cốc to $450$ ml; cốc nhỏ $300$ ml`,
R`Gọi thể tích của cốc to và cốc nhỏ lần lượt là $x$ và $y$ ($x>y>0$; ml).
Vì hai hình hộp chữ nhật có đáy bằng nhau nên chiều cao và thể tích là hai đại lượng tỉ lệ thuận.
Vì chiều cao cốc nhỏ bằng $\dfrac{2}{3}$ chiều cao cốc to nên $y=\dfrac{2}{3}x$, suy ra $\dfrac{x}{3}=\dfrac{y}{2}$.
Vì dung tích cốc nhỏ bé hơn cốc lớn $150$ ml nên $x-y=150$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{3}=\dfrac{y}{2}=\dfrac{x-y}{3-2}=\dfrac{150}{1}=150$.
Suy ra $x=450$; $y=300$ (thoả mãn).
Vậy dung tích cốc to là $450$ ml, cốc nhỏ là $300$ ml.`,'NDB03741','cao','Tỉ lệ thuận chiều cao – thể tích, cho hiệu.',K1);
add('BTTL-b3-d2-b1',10,`${T2} Bài 1`,'bai_tap',R`Cứ xay $100$ kg thóc thì được $60$ kg gạo. Hỏi muốn có $3$ tạ gạo thì phải xay bao nhiêu tạ thóc?`,R`$5$ tạ thóc`,
R`Đổi $3$ tạ $=300$ kg. Gọi khối lượng thóc cần xay là $x$ (kg), $x>0$.
Vì khối lượng thóc và khối lượng gạo là hai đại lượng tỉ lệ thuận nên $\dfrac{100}{x}=\dfrac{60}{300}$.
Suy ra $x=\dfrac{100.300}{60}=500$ (kg) $=5$ tạ.
Vậy muốn có $3$ tạ gạo phải xay $5$ tạ thóc.`,'NDB03741','cao','Toán lời văn tỉ lệ thuận.',K1);
add('BTTL-b3-d2-b2',10,`${T2} Bài 2`,'bai_tap',R`Hai bức tranh hình chữ nhật có chiều rộng bằng nhau nhưng chiều dài bức tranh lớn gấp $3$ chiều dài bức tranh nhỏ. Biết để sơn toàn bộ bề mặt của bức tranh nhỏ cần dùng $250$ ml sơn, tính lượng sơn cần dùng để sơn toàn bộ bề mặt của bức tranh lớn.`,R`$750$ ml`,
R`Gọi lượng sơn để sơn bức tranh lớn là $x$ (ml), $x>0$.
Hai bức tranh có chiều rộng bằng nhau nên diện tích tỉ lệ thuận với chiều dài; lượng sơn tỉ lệ thuận với diện tích, nên lượng sơn tỉ lệ thuận với chiều dài.
Chiều dài bức tranh lớn gấp $3$ lần nên $\dfrac{x}{250}=3\Rightarrow x=750$ (ml).
Vậy cần $750$ ml sơn.`,'NDB03741','cao','Toán lời văn tỉ lệ thuận (diện tích – chiều dài – lượng sơn).',K1);
add('BTTL-b3-d2-b3',10,`${T2} Bài 3`,'bai_tap',R`Bác An chia $84$ chiếc bút chì vào ba hộp cỡ nhỏ, trung bình và lớn. Biết số bút chì trong ba hộp nhỏ, trung bình và lớn tương ứng tỉ lệ thuận với $1;2;4$; tính số bút chì có trong mỗi hộp.`,R`$12$; $24$; $48$ chiếc`,
R`Gọi số bút chì ở hộp nhỏ, trung bình, lớn lần lượt là $x;y;z$ (chiếc; $x,y,z\in\mathbb{N}^*$).
Ta có $x+y+z=84$ và $\dfrac{x}{1}=\dfrac{y}{2}=\dfrac{z}{4}$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{1}=\dfrac{y}{2}=\dfrac{z}{4}=\dfrac{x+y+z}{1+2+4}=\dfrac{84}{7}=12$.
Suy ra $x=12$; $y=24$; $z=48$ (thoả mãn).
Vậy ba hộp có lần lượt $12$, $24$, $48$ chiếc bút chì.`,'NDB03741','cao','Chia một tổng theo tỉ lệ thuận.',K1);

// ===== BÀI 4 — TỈ LỆ NGHỊCH =====
const B4='Bài 4 Dạng 1';
add('BTTL-b4-d1-vd1',11,`${B4} Ví dụ 1`,'vi_du',R`Cho biết $x$ và $y$ là hai đại lượng tỉ lệ nghịch. Điền số thích hợp vào bảng sau rồi viết công thức mô tả mối quan hệ phụ thuộc giữa hai đại lượng $x$ và $y$:
| $x$ | 3 | 1 | -2 | ? | ? | ? |
| $y$ | -4 | ? | ? | 18 | 12 | -1 |`,
R`$x.y=-12$ (hay $y=\dfrac{-12}{x}$); $y$: $-12;\ 6$; $x$: $-\dfrac{2}{3};\ -1;\ 12$`,
R`Vì $x,y$ tỉ lệ nghịch nên $x.y=a$. Khi $x=3$ thì $y=-4$ nên $a=3.(-4)=-12$. Vậy $x.y=-12$, tức $y=\dfrac{-12}{x}$ và $x=\dfrac{-12}{y}$.
Khi $x=1$: $y=\dfrac{-12}{1}=-12$. Khi $x=-2$: $y=\dfrac{-12}{-2}=6$.
Khi $y=18$: $x=\dfrac{-12}{18}=-\dfrac{2}{3}$. Khi $y=12$: $x=\dfrac{-12}{12}=-1$. Khi $y=-1$: $x=\dfrac{-12}{-1}=12$.
Vậy bảng: $x$: $3;1;-2;-\dfrac{2}{3};-1;12$ và $y$: $-4;-12;6;18;12;-1$.`,'NDB03737','cao','Xác định hệ số tỉ lệ nghịch, công thức, điền giá trị.',K1);
add('BTTL-b4-d1-b1',12,`${B4} Bài 1`,'bai_tap',R`Cho biết $a$ và $b$ là hai đại lượng tỉ lệ nghịch. Điền số thích hợp vào bảng sau rồi viết công thức mô tả mối quan hệ phụ thuộc giữa hai đại lượng $a$ và $b$:
| $a$ | 6 | 9 | -4 | ? | ? | ? | ? |
| $b$ | -6 | ? | ? | 3 | ? | -2 | 12 |`,
R`$a.b=-36$; $b$: $-4;\ 9$; $a$: $-12;\ 18;\ -3$ (cột thứ 5 hai ô đều trống nên không xác định được)`,
R`Vì $a,b$ tỉ lệ nghịch nên $a.b=k$. Khi $a=6$ thì $b=-6$ nên $k=6.(-6)=-36$. Vậy $a.b=-36$, tức $b=\dfrac{-36}{a}$.
Khi $a=9$: $b=\dfrac{-36}{9}=-4$. Khi $a=-4$: $b=\dfrac{-36}{-4}=9$.
Khi $b=3$: $a=\dfrac{-36}{3}=-12$. Khi $b=-2$: $a=\dfrac{-36}{-2}=18$. Khi $b=12$: $a=\dfrac{-36}{12}=-3$.
Vậy $a.b=-36$ và các giá trị điền được như trên.`,'NDB03737','cao','Xác định hệ số tỉ lệ nghịch, công thức, điền giá trị.',K1,'NGHI IN SAI: bảng in có 7 cột, cột thứ 5 cả $a$ lẫn $b$ đều để trống nên không điền được; ghi lại đúng nguyên đề, cần Thùy sửa (xoá cột hoặc cho một ô) trước khi vào kho.');
add('BTTL-b4-d1-vd2',12,`${B4} Ví dụ 2`,'vi_du',R`Theo bảng giá trị dưới đây, hai đại lượng $x$ và $y$ có phải là hai đại lượng tỉ lệ nghịch không?
a) | $x$ | 20 | -10 | 4 | 2 |
   | $y$ | 3 | -6 | 15 | 30 |
b) | $x$ | 10 | -4 | 50 | -100 |
   | $y$ | 10 | 25 | 2 | -1 |`,R`a) Có; b) Không`,
R`a) Ta có: $20.3=(-10).(-6)=4.15=30.2=60$ nên $x,y$ là hai đại lượng tỉ lệ nghịch.
b) Ta có: $10.10=50.2=(-100).(-1)=100$ nhưng $(-4).25=-100\ne100$ nên $x,y$ không là hai đại lượng tỉ lệ nghịch.
Vậy a) có; b) không.`,'NDB03736','cao','Nhận biết tỉ lệ nghịch từ bảng bằng tích không đổi.',K1,'Tài liệu in ý b) viết $10.10=50.2=100.1$ — đúng là $(-100).(-1)=100$; chỉ lỗi in nhỏ, đáp số "không" vẫn đúng.');
add('BTTL-b4-d1-b2',12,`${B4} Bài 2`,'bai_tap',R`Theo bảng giá trị dưới đây, hai đại lượng $a$ và $b$ có phải là hai đại lượng tỉ lệ nghịch không?
a) | $a$ | 9 | 2 | -3 | -6 |
   | $b$ | 6 | 27 | -18 | 8 |
b) | $a$ | 8 | -4 | 16 | 32 |
   | $b$ | 4 | -8 | -2 | 1 |`,R`a) Không; b) Không`,
R`a) Ta có $9.6=2.27=-3.(-18)=54$ nhưng $(-6).8=-48\ne54$. Vậy không tỉ lệ nghịch.
b) Ta có $8.4=(-4).(-8)=32.1=32$ nhưng $16.(-2)=-32\ne32$. Vậy không tỉ lệ nghịch.
Vậy ở cả hai bảng, $a$ và $b$ không tỉ lệ nghịch.`,'NDB03736','cao','Nhận biết tỉ lệ nghịch từ bảng.',K1,'Tài liệu để trống đáp án; tự giải.');
add('BTTL-b4-d1-vd3',13,`${B4} Ví dụ 3`,'vi_du',R`Cho $x$ và $y$ là hai đại lượng tỉ lệ nghịch. Gọi $x_1,x_2$ là hai giá trị của $x$ và $y_1,y_2$ là hai giá trị tương ứng của $y$. Biết $x_1=3;\ x_2=2$ và $2y_1+3y_2=-26$.
a) Tính $y_1,y_2$. Viết công thức liên hệ giữa $x$ và $y$.
b) Biểu diễn $y$ theo $x$.
c) Tính giá trị của $x$ khi $y=-\dfrac{3}{2}$.
d) Tính giá trị của $y$ khi $x=-4$.`,
R`a) $y_1=-4;\ y_2=-6$; $x.y=-12$; b) $y=\dfrac{-12}{x}$; c) $x=8$; d) $y=3$`,
R`a) Vì $x,y$ tỉ lệ nghịch nên $\dfrac{y_1}{y_2}=\dfrac{x_2}{x_1}=\dfrac{2}{3}$, suy ra $\dfrac{y_1}{2}=\dfrac{y_2}{3}$.
Ta có $\dfrac{y_1}{2}=\dfrac{y_2}{3}=\dfrac{2y_1}{4}=\dfrac{3y_2}{9}=\dfrac{2y_1+3y_2}{4+9}=\dfrac{-26}{13}=-2$. Suy ra $y_1=-4$; $y_2=-6$.
Hệ số tỉ lệ: $a=x_1.y_1=3.(-4)=-12$. Công thức: $x.y=-12$.
b) $y=\dfrac{-12}{x}$.
c) Khi $y=-\dfrac{3}{2}$: $x.\left(-\dfrac{3}{2}\right)=-12\Rightarrow x=-12:\left(-\dfrac{3}{2}\right)=8$.
d) Khi $x=-4$: $(-4).y=-12\Rightarrow y=-12:(-4)=3$.
Vậy a) $y_1=-4;y_2=-6$, $x.y=-12$; b) $y=\dfrac{-12}{x}$; c) $x=8$; d) $y=3$.`,'NDB03739','trung','Biết giá trị ở hai trường hợp của đại lượng tỉ lệ nghịch (tên dạng trong bản đồ ghi "tỉ lệ thuận", hiểu là tỉ lệ nghịch) rồi tính tiếp.',K1,'Nhiều ý: a) hai trường hợp (NDB03739); b–d) tính theo công thức (NDB03738).');
add('BTTL-b4-d1-b3',13,`${B4} Bài 3`,'bai_tap',R`Cho $x$ và $y$ là hai đại lượng tỉ lệ nghịch. Gọi $x_1,x_2$ là hai giá trị của $x$ và $y_1,y_2$ là hai giá trị tương ứng của $y$. Biết $x_1=3,x_2=5,y_1-y_2=4$, hãy:
a) Tính $y_1;y_2$.
b) Biểu diễn $y$ theo $x$.
c) Tính giá trị của $x$ khi $y=-6$.
d) Tính giá trị của $y$ khi $x=-4$.`,R`a) $y_1=10;\ y_2=6$; b) $y=\dfrac{30}{x}$; c) $x=-5$; d) $y=-\dfrac{15}{2}$`,
R`a) Vì $x,y$ tỉ lệ nghịch nên $\dfrac{y_1}{y_2}=\dfrac{x_2}{x_1}=\dfrac{5}{3}$, suy ra $\dfrac{y_1}{5}=\dfrac{y_2}{3}$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{y_1}{5}=\dfrac{y_2}{3}=\dfrac{y_1-y_2}{5-3}=\dfrac{4}{2}=2$. Suy ra $y_1=10$; $y_2=6$.
b) Hệ số tỉ lệ $a=x_1.y_1=3.10=30$ nên $y=\dfrac{30}{x}$.
c) Khi $y=-6$: $x=\dfrac{30}{-6}=-5$.
d) Khi $x=-4$: $y=\dfrac{30}{-4}=-\dfrac{15}{2}$.
Vậy a) $y_1=10;y_2=6$; b) $y=\dfrac{30}{x}$; c) $x=-5$; d) $y=-\dfrac{15}{2}$.`,'NDB03739','trung','Như Ví dụ 3 (hai trường hợp rồi tính theo công thức).',K1);

// Dạng 2: hỗn hợp
const H='Bài 4 Dạng 2';
add('BTTL-b4-d2-21',13,`${H} mục 2.1 Thuận – Thuận Ví dụ 1`,'vi_du',R`Cho biết $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $3$, $y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $-4$. Hỏi $x$ tỉ lệ thuận với $z$ không? Nếu có thì hệ số tỉ lệ là bao nhiêu?`,R`Có, hệ số tỉ lệ $-12$`,
R`Vì $x$ tỉ lệ thuận với $y$ theo hệ số $3$ nên $x=3y$, suy ra $y=\dfrac{x}{3}$.
Vì $y$ tỉ lệ thuận với $z$ theo hệ số $-4$ nên $y=-4z$.
Suy ra $\dfrac{x}{3}=-4z\Rightarrow x=-12z$.
Vậy $x$ tỉ lệ thuận với $z$ theo hệ số $-12$.`,'NDB03740','trung','Quan hệ bắc cầu giữa ba đại lượng thuận – thuận.',K1,'Trùng đề Bài 3 Dạng 1 Ví dụ 3 (tr.8) — giữ một, ở đây là bản trùng.',{trung_voi:'BTTL-b3-d1-vd3'});
add('BTTL-b4-d2-22',14,`${H} mục 2.2 Nghịch – Nghịch`,'vi_du',R`Cho biết $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $20$, $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $16$. Hỏi $y$ tỉ lệ thuận hay tỉ lệ nghịch với $z$ và hệ số tỉ lệ bằng bao nhiêu?`,R`$y$ tỉ lệ thuận với $z$ theo hệ số $\dfrac{5}{4}$ (hay $z=\dfrac{4}{5}y$)`,
R`Vì $y$ tỉ lệ nghịch với $x$ theo hệ số $20$ nên $x.y=20\Rightarrow x=\dfrac{20}{y}$.
Vì $x$ tỉ lệ nghịch với $z$ theo hệ số $16$ nên $x.z=16\Rightarrow x=\dfrac{16}{z}$.
Suy ra $\dfrac{20}{y}=\dfrac{16}{z}\Rightarrow z=\dfrac{16.y}{20}=\dfrac{4}{5}y$, tức $y=\dfrac{5}{4}z$.
Vậy $y$ và $z$ là hai đại lượng tỉ lệ thuận ($y$ theo $z$ với hệ số $\dfrac{5}{4}$; $z$ theo $y$ với hệ số $\dfrac{4}{5}$).`,'NDB03740','trung','Quan hệ giữa ba đại lượng nghịch – nghịch.',K1);
add('BTTL-b4-d2-23a',14,`${H} mục 2.3 Thuận – Nghịch (ví dụ thứ nhất)`,'vi_du',R`Cho biết $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $6$, $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $16$. Hỏi $y$ tỉ lệ thuận hay tỉ lệ nghịch với $z$ và hệ số tỉ lệ bằng bao nhiêu?`,R`$y$ tỉ lệ nghịch với $z$ theo hệ số $96$`,
R`Vì $y$ tỉ lệ thuận với $x$ theo hệ số $6$ nên $y=6x\Rightarrow x=\dfrac{y}{6}$.
Vì $x$ tỉ lệ nghịch với $z$ theo hệ số $16$ nên $x.z=16\Rightarrow x=\dfrac{16}{z}$.
Suy ra $\dfrac{y}{6}=\dfrac{16}{z}\Rightarrow y.z=16.6=96$.
Vậy $y$ và $z$ là hai đại lượng tỉ lệ nghịch theo hệ số $96$.`,'NDB03740','trung','Quan hệ giữa ba đại lượng thuận – nghịch.',K1);
add('BTTL-b4-d2-23b',14,`${H} mục 2.3 Thuận – Nghịch (ví dụ thứ hai)`,'vi_du',R`Cho biết $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $10$, $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $24$. Hỏi $y$ tỉ lệ thuận hay tỉ lệ nghịch với $z$ và hệ số tỉ lệ bằng bao nhiêu?`,R`$y$ tỉ lệ nghịch với $z$ theo hệ số $\dfrac{12}{5}$`,
R`Vì $x$ tỉ lệ thuận với $y$ theo hệ số $10$ nên $x=10y$.
Vì $x$ tỉ lệ nghịch với $z$ theo hệ số $24$ nên $x.z=24\Rightarrow x=\dfrac{24}{z}$.
Suy ra $10y=\dfrac{24}{z}\Rightarrow y.z=\dfrac{24}{10}=\dfrac{12}{5}$.
Vậy $y$ và $z$ là hai đại lượng tỉ lệ nghịch theo hệ số $\dfrac{12}{5}$.`,'NDB03740','trung','Quan hệ giữa ba đại lượng thuận – nghịch.',K1,'NGHI IN SAI: đề in "x tỉ lệ thuận với y hệ số 10" nhưng lời giải in lại dùng "y tỉ lệ thuận với x hệ số 6, x.z=24" ⇒ ra $y.z=4$. Đã giải theo đề in (hệ số $10$) ⇒ $\\dfrac{12}{5}$.');
add('BTTL-b4-d2-bt1',15,`${H} Bài tập luyện tập Bài 1`,'bai_tap',R`Cho biết $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $-10$, $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $15$. Hỏi $y$ tỉ lệ thuận hay tỉ lệ nghịch với $z$ và hệ số tỉ lệ bằng bao nhiêu?`,R`$y$ tỉ lệ thuận với $z$ theo hệ số $-\dfrac{2}{3}$`,
R`Vì $y$ tỉ lệ nghịch với $x$ theo hệ số $-10$ nên $x.y=-10\Rightarrow x=\dfrac{-10}{y}$.
Vì $x$ tỉ lệ nghịch với $z$ theo hệ số $15$ nên $x.z=15\Rightarrow x=\dfrac{15}{z}$.
Suy ra $\dfrac{-10}{y}=\dfrac{15}{z}\Rightarrow-10z=15y\Rightarrow y=-\dfrac{2}{3}z$.
Vậy $y$ tỉ lệ thuận với $z$ theo hệ số $-\dfrac{2}{3}$.`,'NDB03740','trung','Ba đại lượng nghịch – nghịch.',K1);
add('BTTL-b4-d2-bt2',15,`${H} Bài tập luyện tập Bài 2`,'bai_tap',R`Cho biết $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $-10$, $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $15$. Hỏi $y$ tỉ lệ thuận hay tỉ lệ nghịch với $z$ và hệ số tỉ lệ bằng bao nhiêu?`,R`$y$ tỉ lệ nghịch với $z$ theo hệ số $-150$`,
R`Vì $y$ tỉ lệ thuận với $x$ theo hệ số $-10$ nên $y=-10x\Rightarrow x=\dfrac{y}{-10}$.
Vì $x$ tỉ lệ nghịch với $z$ theo hệ số $15$ nên $x.z=15\Rightarrow x=\dfrac{15}{z}$.
Suy ra $\dfrac{y}{-10}=\dfrac{15}{z}\Rightarrow y.z=15.(-10)=-150$.
Vậy $y$ tỉ lệ nghịch với $z$ theo hệ số $-150$.`,'NDB03740','trung','Ba đại lượng thuận – nghịch.',K1);

// Dạng 2 lời văn nghịch
const L='Bài 4 Dạng 2 (bài toán tỉ lệ nghịch)';
add('BTTL-b4-d2-vd1',15,`${L} Ví dụ 1`,'vi_du',R`Giá mỗi kg gạo loại II bằng $60\%$ giá mỗi kg gạo loại I. Hỏi với cùng số tiền để mua $12$ kg gạo loại I có thể mua bao nhiêu kg gạo loại II?`,R`$20$ kg`,
R`Gọi số kg gạo loại II có thể mua được là $x$ (kg), $x>0$.
Vì cùng số tiền nên số kg gạo mua được tỉ lệ nghịch với giá tiền một kg. Ta có $x.60\%=12.100\%$.
Suy ra $x=\dfrac{100\%.12}{60\%}=20$.
Vậy với cùng số tiền để mua $12$ kg gạo loại I có thể mua $20$ kg gạo loại II.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (cùng số tiền, giá và khối lượng).',K1);
add('BTTL-b4-d2-b1',15,`${L} Bài 1`,'bai_tap',R`Giá mỗi chai nước lớn bằng $125\%$ giá mỗi chai nước nhỏ. Hỏi với cùng số tiền để mua $8$ chai nước lớn có thể mua bao nhiêu chai nước nhỏ?`,R`$10$ chai`,
R`Gọi số chai nước nhỏ mua được là $x$ (chai), $x>0$.
Vì cùng số tiền nên số chai tỉ lệ nghịch với giá tiền một chai: $x.100\%=8.125\%$.
Suy ra $x=\dfrac{8.125\%}{100\%}=10$.
Vậy có thể mua $10$ chai nước nhỏ.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (cùng số tiền).',K1);
add('BTTL-b4-d2-vd2',15,`${L} Ví dụ 2`,'vi_du',R`Ba đội công nhân sửa ba đoạn đường có cùng chiều dài. Đội thứ nhất sửa xong trong $3$ ngày, đội thứ hai trong $4$ ngày và đội thứ ba trong $9$ ngày. Biết đội thứ hai có nhiều hơn đội thứ ba là $5$ người, tính số công nhân của mỗi đội (năng suất các công nhân như nhau).`,R`$12$; $9$; $4$ công nhân`,
R`Gọi số công nhân ở mỗi đội lần lượt là $x;y;z$ ($x;y;z\in\mathbb{N}^*$; công nhân).
Vì năng suất mỗi công nhân như nhau và đoạn đường cùng chiều dài nên số công nhân và thời gian làm xong là hai đại lượng tỉ lệ nghịch. Ta có:
$x.3=y.4=z.9\Rightarrow\dfrac{x.3}{36}=\dfrac{y.4}{36}=\dfrac{z.9}{36}\Rightarrow\dfrac{x}{12}=\dfrac{y}{9}=\dfrac{z}{4}$.
Vì đội thứ hai nhiều hơn đội thứ ba $5$ người nên $y-z=5$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{12}=\dfrac{y}{9}=\dfrac{z}{4}=\dfrac{y-z}{9-4}=\dfrac{5}{5}=1$.
Suy ra $x=12$; $y=9$; $z=4$ (thoả mãn).
Vậy số công nhân của ba đội lần lượt là $12$, $9$, $4$ người.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (số người – thời gian), cho hiệu.',K1);
add('BTTL-b4-d2-b2',15,`${L} Bài 2`,'bai_tap',R`Ba xe khởi hành cùng một lúc để chở nguyên liệu từ kho đến phân xưởng. Thời gian ba xe di chuyển lần lượt là $10$ giờ, $15$ giờ và $25$ giờ. Biết vận tốc xe thứ nhất lớn hơn vận tốc xe thứ hai là $5$ km/h, tính vận tốc của mỗi xe.`,R`$15$ km/h; $10$ km/h; $6$ km/h`,
R`Gọi vận tốc ba xe lần lượt là $v_1;v_2;v_3$ (km/h; $v_i>0$).
Cùng quãng đường nên vận tốc và thời gian là hai đại lượng tỉ lệ nghịch: $10v_1=15v_2=25v_3$.
Chia cho $\text{BCNN}(10;15;25)=150$: $\dfrac{v_1}{15}=\dfrac{v_2}{10}=\dfrac{v_3}{6}$.
Vì $v_1-v_2=5$ nên $\dfrac{v_1}{15}=\dfrac{v_2}{10}=\dfrac{v_3}{6}=\dfrac{v_1-v_2}{15-10}=\dfrac{5}{5}=1$.
Suy ra $v_1=15$; $v_2=10$; $v_3=6$ (thoả mãn).
Vậy vận tốc ba xe lần lượt là $15$ km/h, $10$ km/h, $6$ km/h.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (vận tốc – thời gian), cho hiệu.',K1);

// ===== ÔN TẬP CHƯƠNG VI =====
const O='Ôn tập chương VI';
add('BTTL-ot-1A',16,`${O} 1A`,'bai_tap',R`Lập tất cả các tỉ lệ thức có thể được từ bốn số sau: $0,2;\ \dfrac{1}{60};\ \dfrac{-2}{9};\ \dfrac{-8}{3}$.`,
R`$0,2:\dfrac{1}{60}=\dfrac{-8}{3}:\dfrac{-2}{9}$; $0,2:\dfrac{-8}{3}=\dfrac{1}{60}:\dfrac{-2}{9}$; $\dfrac{-2}{9}:\dfrac{1}{60}=\dfrac{-8}{3}:0,2$; $\dfrac{-2}{9}:\dfrac{-8}{3}=\dfrac{1}{60}:0,2$`,
R`Ta có $0,2=\dfrac{1}{5}$. Xét các tích: $0,2.\dfrac{-2}{9}=\dfrac{-2}{45}$ và $\dfrac{1}{60}.\dfrac{-8}{3}=\dfrac{-8}{180}=\dfrac{-2}{45}$. Suy ra $0,2.\dfrac{-2}{9}=\dfrac{1}{60}.\dfrac{-8}{3}$.
Từ đẳng thức này lập được các tỉ lệ thức:
$\dfrac{0,2}{1/60}=\dfrac{-8/3}{-2/9}$; $\dfrac{0,2}{-8/3}=\dfrac{1/60}{-2/9}$; $\dfrac{-2/9}{1/60}=\dfrac{-8/3}{0,2}$; $\dfrac{-2/9}{-8/3}=\dfrac{1/60}{0,2}$.
Vậy ta lập được 4 tỉ lệ thức như trên.`,'NDB03724','cao','Từ bốn số chọn hai cặp có tích bằng nhau rồi lập các tỉ lệ thức.',K1,'Tài liệu để trống đáp án; tự giải. Đề in 1A/1B (hai phiếu).');
add('BTTL-ot-1B',16,`${O} 1B`,'bai_tap',R`Lập tất cả các tỉ lệ thức có thể được từ bốn số sau: $0,25;\ \dfrac{25}{18};\ 1,5;\ \dfrac{25}{3}$.`,
R`$0,25:\dfrac{25}{18}=1,5:\dfrac{25}{3}$; $0,25:1,5=\dfrac{25}{18}:\dfrac{25}{3}$; $\dfrac{25}{3}:\dfrac{25}{18}=1,5:0,25$; $\dfrac{25}{3}:1,5=\dfrac{25}{18}:0,25$`,
R`Xét các tích: $0,25.\dfrac{25}{3}=\dfrac{25}{12}$ và $\dfrac{25}{18}.1,5=\dfrac{25}{18}.\dfrac{3}{2}=\dfrac{25}{12}$. Suy ra $0,25.\dfrac{25}{3}=\dfrac{25}{18}.1,5$.
Từ đẳng thức này lập được các tỉ lệ thức:
$\dfrac{0,25}{25/18}=\dfrac{1,5}{25/3}$; $\dfrac{0,25}{1,5}=\dfrac{25/18}{25/3}$; $\dfrac{25/3}{25/18}=\dfrac{1,5}{0,25}$; $\dfrac{25/3}{1,5}=\dfrac{25/18}{0,25}$.
Vậy ta lập được 4 tỉ lệ thức như trên.`,'NDB03724','cao','Như 1A.',K1);
add('BTTL-ot-2A',16,`${O} 2A`,'bai_tap',R`Tìm thành phần chưa biết $x$ trong các tỉ lệ thức sau:
a) $\dfrac{x}{20}=\dfrac{1,5}{6}$; b) $\dfrac{-9}{x}=\dfrac{x}{-4}$.`,R`a) $x=5$; b) $x=6$ hoặc $x=-6$`,
R`a) $\dfrac{x}{20}=\dfrac{1,5}{6}\Rightarrow x=\dfrac{20.1,5}{6}=5$.
b) Điều kiện $x\ne0$. $\dfrac{-9}{x}=\dfrac{x}{-4}\Rightarrow x.x=(-9).(-4)\Rightarrow x^2=36=6^2$. Suy ra $x=6$ hoặc $x=-6$.
Vậy a) $x=5$; b) $x=6$ hoặc $x=-6$.`,'NDB03725','cao','Tìm x trong tỉ lệ thức (ý b là $x^2$).',K1);
add('BTTL-ot-2B',16,`${O} 2B`,'bai_tap',R`Tìm thành phần chưa biết $x$ trong các tỉ lệ thức sau:
a) $\dfrac{x}{2,6}=\dfrac{-8}{3,9}$; b) $\dfrac{25}{x}=\dfrac{x}{4}$.`,R`a) $x=-\dfrac{16}{3}$; b) $x=10$ hoặc $x=-10$`,
R`a) $\dfrac{x}{2,6}=\dfrac{-8}{3,9}\Rightarrow x=\dfrac{(-8).2,6}{3,9}=\dfrac{-20,8}{3,9}=-\dfrac{16}{3}$.
b) Điều kiện $x\ne0$. $\dfrac{25}{x}=\dfrac{x}{4}\Rightarrow x.x=25.4\Rightarrow x^2=100=10^2$. Suy ra $x=10$ hoặc $x=-10$.
Vậy a) $x=-\dfrac{16}{3}$; b) $x=10$ hoặc $x=-10$.`,'NDB03725','cao','Như 2A.',K1);
add('BTTL-ot-3A',17,`${O} 3A`,'bai_tap',R`Từ tỉ lệ thức $\dfrac{a}{4}=\dfrac{b}{5}$ (với $a,b$ khác $0$) có thể suy ra những tỉ lệ thức nào?`,
R`$\dfrac{a}{b}=\dfrac{4}{5};\ \dfrac{a}{4}=\dfrac{b}{5};\ \dfrac{5}{4}=\dfrac{b}{a};\ \dfrac{5}{b}=\dfrac{4}{a}$`,
R`Từ $\dfrac{a}{4}=\dfrac{b}{5}$ suy ra $a.5=4.b$.
Từ đẳng thức $a.5=4.b$ ta lập được: $\dfrac{a}{4}=\dfrac{b}{5}$; $\dfrac{a}{b}=\dfrac{4}{5}$; $\dfrac{5}{4}=\dfrac{b}{a}$; $\dfrac{5}{b}=\dfrac{4}{a}$.
Vậy từ tỉ lệ thức đã cho suy ra các tỉ lệ thức: $\dfrac{a}{b}=\dfrac{4}{5}$; $\dfrac{5}{4}=\dfrac{b}{a}$; $\dfrac{5}{b}=\dfrac{4}{a}$ (và chính nó).`,'NDB03724','cao','Từ tỉ lệ thức suy ra các tỉ lệ thức khác (tính chất hoán vị).',K1,'Đề in 3A/3B (hai phiếu).');
add('BTTL-ot-3B',17,`${O} 3B`,'bai_tap',R`Từ tỉ lệ thức $\dfrac{x}{7}=\dfrac{6}{y}$ (với $x,y$ khác $0$) có thể suy ra những tỉ lệ thức nào?`,
R`$\dfrac{x}{6}=\dfrac{7}{y};\ \dfrac{y}{7}=\dfrac{6}{x};\ \dfrac{y}{6}=\dfrac{7}{x}$`,
R`Từ $\dfrac{x}{7}=\dfrac{6}{y}$ suy ra $x.y=7.6=42$.
Từ đẳng thức $x.y=7.6$ ta lập được: $\dfrac{x}{7}=\dfrac{6}{y}$; $\dfrac{x}{6}=\dfrac{7}{y}$; $\dfrac{y}{7}=\dfrac{6}{x}$; $\dfrac{y}{6}=\dfrac{7}{x}$.
Vậy từ tỉ lệ thức đã cho suy ra các tỉ lệ thức: $\dfrac{x}{6}=\dfrac{7}{y}$; $\dfrac{y}{7}=\dfrac{6}{x}$; $\dfrac{y}{6}=\dfrac{7}{x}$ (và chính nó).`,'NDB03724','cao','Như 3A.',K1);
add('BTTL-ot-4A',17,`${O} 4A`,'bai_tap',R`Dặm là tên của một đơn vị chiều dài trong Hệ đo lường Anh. Biết rằng $1$ dặm $\approx1,6$ km.
a) Hỏi một con đường dài $3$ km sẽ có chiều dài là bao nhiêu dặm (làm tròn kết quả đến hàng phần trăm)?
b) Độ dài của một vật thể tính theo km có tỉ lệ thuận với độ dài của vật thể đó tính theo dặm không? Nếu có thì hệ số tỉ lệ là bao nhiêu?`,
R`a) $\approx1,88$ dặm; b) Có, hệ số tỉ lệ $1,6$ (km theo dặm)`,
R`a) Gọi chiều dài con đường theo dặm là $x$ (dặm). Vì độ dài theo km và theo dặm là hai đại lượng tỉ lệ thuận nên $\dfrac{1}{x}=\dfrac{1,6}{3}$, suy ra $x=\dfrac{3}{1,6}=1,875\approx1,88$ (dặm).
b) Gọi $y$ là độ dài theo km, $x$ là độ dài theo dặm. Vì $1$ dặm $\approx1,6$ km nên $y=1,6.x$. Vậy $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $1,6$ (và $x$ tỉ lệ thuận với $y$ theo hệ số $\dfrac{1}{1,6}=\dfrac{5}{8}$).
Vậy a) khoảng $1,88$ dặm; b) có, hệ số tỉ lệ là $1,6$.`,'NDB03741','trung','Toán lời văn đổi đơn vị theo quan hệ tỉ lệ thuận.',K1,'Đề in 4A/4B (hai phiếu). Ý b) cũng là nhận biết tỉ lệ thuận (NDB03732).');
add('BTTL-ot-4B',18,`${O} 4B`,'bai_tap',R`Pound (đọc là pao và viết tắt là lb) là tên một đơn vị khối lượng trong Hệ đo lường Anh. Biết rằng $1$ lb $\approx0,45$ kg.
a) Hỏi một người có khối lượng $60$ kg sẽ có khối lượng là bao nhiêu pound (làm tròn kết quả đến hàng đơn vị)?
b) Khối lượng của một người tính theo kg có tỉ lệ thuận với khối lượng của người đó tính theo pound không? Nếu có thì hệ số tỉ lệ là bao nhiêu?`,
R`a) $\approx133$ lb; b) Có, hệ số tỉ lệ $0,45$ (kg theo lb)`,
R`a) Gọi khối lượng người đó theo pound là $x$ (lb). Vì khối lượng theo kg và theo pound là hai đại lượng tỉ lệ thuận nên $\dfrac{1}{x}=\dfrac{0,45}{60}$, suy ra $x=\dfrac{60}{0,45}=\dfrac{400}{3}\approx133$ (lb).
b) Gọi $y$ là khối lượng theo kg, $x$ là khối lượng theo pound. Vì $1$ lb $\approx0,45$ kg nên $y=0,45.x$. Vậy $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $0,45$.
Vậy a) khoảng $133$ lb; b) có, hệ số tỉ lệ là $0,45$.`,'NDB03741','trung','Như 4A.',K1);
add('BTTL-ot-5A',18,`${O} 5A`,'bai_tap',R`Số đo ba góc $\widehat{A},\widehat{B},\widehat{C}$ của tam giác $ABC$ tỉ lệ với $2;3;4$. Tính số đo ba góc của tam giác đó.`,R`$\widehat{A}=40^\circ;\ \widehat{B}=60^\circ;\ \widehat{C}=80^\circ$`,
R`Theo đề bài, $\dfrac{\widehat{A}}{2}=\dfrac{\widehat{B}}{3}=\dfrac{\widehat{C}}{4}$. Tổng ba góc của tam giác bằng $180^\circ$ nên $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{\widehat{A}}{2}=\dfrac{\widehat{B}}{3}=\dfrac{\widehat{C}}{4}=\dfrac{\widehat{A}+\widehat{B}+\widehat{C}}{2+3+4}=\dfrac{180^\circ}{9}=20^\circ$.
Suy ra $\widehat{A}=40^\circ$; $\widehat{B}=60^\circ$; $\widehat{C}=80^\circ$.
Vậy ba góc của tam giác $ABC$ là $40^\circ$, $60^\circ$, $80^\circ$.`,'NDB03741','cao','Chia tổng ba góc theo tỉ lệ thuận.',K1);
add('BTTL-ot-5B',18,`${O} 5B`,'bai_tap',R`Số đo ba góc $\widehat{D},\widehat{E},\widehat{F}$ của tam giác $DEF$ tỉ lệ nghịch với $2;3;6$. Tính số đo ba góc của tam giác đó.`,R`$\widehat{D}=90^\circ;\ \widehat{E}=60^\circ;\ \widehat{F}=30^\circ$`,
R`Vì ba góc tỉ lệ nghịch với $2;3;6$ nên $2\widehat{D}=3\widehat{E}=6\widehat{F}$.
Chia cho $\text{BCNN}(2;3;6)=6$: $\dfrac{\widehat{D}}{3}=\dfrac{\widehat{E}}{2}=\dfrac{\widehat{F}}{1}$. Tổng ba góc bằng $180^\circ$ nên $\widehat{D}+\widehat{E}+\widehat{F}=180^\circ$.
Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{\widehat{D}}{3}=\dfrac{\widehat{E}}{2}=\dfrac{\widehat{F}}{1}=\dfrac{180^\circ}{3+2+1}=30^\circ$.
Suy ra $\widehat{D}=90^\circ$; $\widehat{E}=60^\circ$; $\widehat{F}=30^\circ$.
Vậy ba góc của tam giác $DEF$ là $90^\circ$, $60^\circ$, $30^\circ$.`,'NDB03742','cao','Chia tổng ba góc theo tỉ lệ nghịch.',K1);
add('BTTL-ot-6A',18,`${O} 6A`,'bai_tap',R`Ba đội xe tải cùng vận chuyển một lượng hàng hoá như nhau. Đội thứ nhất vận chuyển xong trong $2$ giờ, đội thứ hai $2,5$ giờ và đội thứ ba trong $3$ giờ. Biết đội thứ nhất có nhiều hơn đội thứ ba là $10$ xe, tính số xe của mỗi đội (lượng hàng hoá mỗi xe chở được là như nhau).`,R`$30$; $24$; $20$ xe`,
R`Gọi số xe của ba đội lần lượt là $x;y;z$ (xe; $x,y,z\in\mathbb{N}^*$).
Cùng một lượng hàng, mỗi xe chở như nhau nên số xe và thời gian là hai đại lượng tỉ lệ nghịch: $2x=2,5y=3z$.
Chia cho $30$: $\dfrac{2x}{30}=\dfrac{2,5y}{30}=\dfrac{3z}{30}\Rightarrow\dfrac{x}{15}=\dfrac{y}{12}=\dfrac{z}{10}$.
Vì $x-z=10$ nên $\dfrac{x}{15}=\dfrac{y}{12}=\dfrac{z}{10}=\dfrac{x-z}{15-10}=\dfrac{10}{5}=2$.
Suy ra $x=30$; $y=24$; $z=20$ (thoả mãn).
Vậy số xe của ba đội lần lượt là $30$, $24$, $20$ xe.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (số xe – thời gian), cho hiệu.',K1);
add('BTTL-ot-6B',19,`${O} 6B`,'bai_tap',R`Ba nhóm thợ thực hiện xây các ngôi nhà giống nhau. Nhóm thứ nhất xây xong trong $40$ ngày, nhóm thứ hai trong $60$ ngày và nhóm thứ ba trong $50$ ngày. Biết nhóm thứ ba có ít hơn nhóm thứ nhất là $3$ người thợ, tính số người thợ của mỗi nhóm (năng suất các người thợ như nhau).`,R`$15$; $10$; $12$ người`,
R`Gọi số thợ của ba nhóm lần lượt là $x;y;z$ (người; $x,y,z\in\mathbb{N}^*$).
Cùng khối lượng công việc, năng suất như nhau nên số thợ và thời gian là hai đại lượng tỉ lệ nghịch: $40x=60y=50z$.
Chia cho $600$: $\dfrac{x}{15}=\dfrac{y}{10}=\dfrac{z}{12}$.
Vì $x-z=3$ nên $\dfrac{x}{15}=\dfrac{y}{10}=\dfrac{z}{12}=\dfrac{x-z}{15-12}=\dfrac{3}{3}=1$.
Suy ra $x=15$; $y=10$; $z=12$ (thoả mãn).
Vậy số thợ của ba nhóm lần lượt là $15$, $10$, $12$ người.`,'NDB03742','cao','Toán lời văn tỉ lệ nghịch (số thợ – thời gian), cho hiệu.',K1);

const out={nguon_tep:'bttl-ti-le.pdf',items,bo_qua:[],bao_cao:''};
fs.writeFileSync('C:/Users/Admin/bk-kho-lam-viec/tlt/out/bttl.json',JSON.stringify(out,null,1),'utf8');
const cnt={};items.forEach(i=>{const k=i.dang_bai||'null';cnt[k]=(cnt[k]||0)+1});
console.log('items',items.length,JSON.stringify(cnt));
console.log('loai',JSON.stringify(items.reduce((a,i)=>(a[i.loai_nguon]=(a[i.loai_nguon]||0)+1,a),{})));
