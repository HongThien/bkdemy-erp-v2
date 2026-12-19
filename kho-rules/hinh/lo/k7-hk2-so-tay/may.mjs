// Máy vẽ + phép dựng cho Sổ tay Hình 7 học kì 2. Mỗi câu khai MỘT dòng hinh(...); máy tự thử số mọi kí hiệu (góc vuông, gạch bằng nhau, cung góc) — sai là dừng.
import { ve, DO, XANH } from '../../../../scripts/so-tay/ve-hinh.mjs'
export const ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],su=(a,b)=>[a[0]-b[0],a[1]-b[1]],nh=(a,t)=>[a[0]*t,a[1]*t],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cr=(a,b)=>a[0]*b[1]-a[1]*b[0]
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])                                     // độ dài
export const goc=(a,o,b)=>Math.acos(Math.max(-1,Math.min(1,dot(su(a,o),su(b,o))/d(a,o)/d(b,o))))*180/Math.PI   // góc AOB (độ)
export const giua=(a,b,t=.5)=>ad(a,nh(su(b,a),t))                                          // trung điểm; t = tỉ lệ đi từ a tới b (t>1: kéo dài qua b)
export const dx=(a,o)=>su(nh(o,2),a)                                                       // đối xứng của a qua điểm o
export const chan=(p,a,b)=>giua(a,b,dot(su(p,a),su(b,a))/dot(su(b,a),su(b,a)))             // chân đường vuông góc từ p xuống đường thẳng ab
export const cat=(a,b,c,e)=>giua(a,b,cr(su(c,a),su(e,c))/cr(su(b,a),su(e,c)))              // giao của đường thẳng ab và ce
export const ss=(p,a,b)=>ad(p,su(b,a))                                                     // điểm thứ hai của đường qua p song song ab
export const vg=(p,a,b)=>ad(p,[a[1]-b[1],b[0]-a[0]])                                       // điểm thứ hai của đường qua p vuông góc ab
export const pg=(a,o,b)=>ad(o,ad(nh(su(a,o),1/d(a,o)),nh(su(b,o),1/d(b,o))))               // điểm thứ hai của tia phân giác góc aob
export const dxd=(p,a,b)=>dx(p,chan(p,a,b))                                                // đối xứng của p qua đường thẳng ab
export const tren=(o,a,l)=>ad(o,nh(su(a,o),l/d(a,o)))                                      // điểm trên tia oa cách o một khoảng l
export const quay=(p,o,s)=>ad(o,[-s*(p[1]-o[1]),s*(p[0]-o[0])])                            // quay p quanh o 90° (s=1 ngược chiều kim đồng hồ, s=-1 cùng chiều)

export const HINH={},DIEM={},HIEN={},LO={}   // LO[id] = kí hiệu đặt trên đoạn chưa vẽ
const LAM='#cfe3f7',HONG='#f9d5da',ds=s=>(s||'').trim().split(/\s+/).filter(Boolean)
/** hinh(id, P, 'A B C E!', kieu) — P: mọi điểm của nhóm; chuỗi tên: điểm HIỆN trên hình (thêm "!" ⇒ tên đỏ, ":góc" ⇒ hướng đặt tên, độ, 0 = phải, 90 = lên)
 * kieu: tam 'ABC' (tam giác chính, nét đậm) · doan 'BD DE' · nhat '…' (phần đề câu này không dùng) · do '…' (điều phải chứng minh) · net '…' (kẻ thêm, đứt đỏ)
 *       vuong 'BAC' / vuongDo '…' (đỉnh ở giữa) · gach ['BA BE','MB MC'] / gachDo [...] (mỗi phần tử một nhóm đoạn bằng nhau) · goc ['ABD DBE'] / gocDo [...]
 *       lam '…' / hong '…' (tô nền tam giác) · so [['AB','6 cm']] · soGoc [['ABC','70°',khoảng cách tới đỉnh]] · cao (mặc định 270) */
export function hinh(id,P,ten,k={}){
  if(HINH[id])throw Error('trùng id '+id)
  const T=ds(ten).map(x=>x.split(':')),hien=T.map(x=>x[0].replace('!','')),co=n=>{if(!P[n])throw Error(`${id}: chưa dựng điểm ${n}`);return P[n]},Q={}
  for(const n of hien)Q[n]=co(n)
  const loi=m=>{throw Error(`${id}: ${m}`)}
  const cap=s=>ds(s).map(w=>{if(w.length!==2)loi('đoạn phải hai chữ: '+w);return[co(w[0]),co(w[1])]})
  const b=ve(Q,{cao:k.cao??270,rong:k.rong??300,them:ds(k.them).map(co)})
  for(const[m,s]of[[LAM,k.lam],[HONG,k.hong]])for(const w of ds(s))b.vung([...w].map(co),m)
  for(const w of ds(k.tam))b.daGiac([...w].map(co))
  for(const[p,q]of cap(k.nhat))b.nhat(p,q)
  for(const[p,q]of cap(k.doan))b.doan(p,q)
  for(const[p,q]of cap(k.net))b.net(p,q)
  for(const[p,q]of cap(k.do))b.do(p,q)
  for(const[m,s]of[[XANH,k.vuong],[DO,k.vuongDo]])for(const w of ds(s)){if(Math.abs(goc(co(w[0]),co(w[1]),co(w[2]))-90)>1e-6)loi('không vuông '+w);b.vuong(co(w[1]),co(w[0]),co(w[2]),m,m===DO?8:7)}
  let n=0;for(const[m,l]of[[XANH,k.gach],[DO,k.gachDo]])for(const nhom of l||[]){n++;const c=cap(nhom),l0=d(...c[0]);for(const[p,q]of c){if(Math.abs(d(p,q)-l0)>1e-6)loi('không bằng nhau '+nhom);n>3?b.cheo(p,q,m):b.gach(p,q,n,m)}}
  n=0;for(const[m,l]of[[XANH,k.goc],[DO,k.gocDo]])for(const nhom of l||[]){n++;const w=ds(nhom),g0=goc(co(w[0][0]),co(w[0][1]),co(w[0][2]));w.forEach((x,i)=>{if(Math.abs(goc(co(x[0]),co(x[1]),co(x[2]))-g0)>1e-5)loi('góc không bằng nhau '+nhom);b.goc(co(x[1]),co(x[0]),co(x[2]),n>3?3:n,m,(k.r??17)+(i%2)*4)})}
  for(const[w,chu,r=.3]of k.soGoc||[]){const o=co(w[1]),u=pg(co(w[0]),o,co(w[2]));b.ten(tren(o,u,r),chu,null)}
  for(const[w,chu]of k.so||[])b.ten(giua(co(w[0]),co(w[1])),chu,null)
  // kí hiệu phải nằm trên nét đã vẽ
  const net=[...ds(k.tam).flatMap(w=>[[w[0],w[1]],[w[1],w[2]],[w[2],w[0]]]),...[k.nhat,k.doan,k.net,k.do].flatMap(ds).map(w=>[w[0],w[1]])].map(([x,y])=>[co(x),co(y)])
  const tren1=x=>net.some(([p,q])=>Math.abs(d(p,x)+d(x,q)-d(p,q))<1e-7),lo=[]
  for(const w of[...(k.gach||[]),...(k.gachDo||[])].flatMap(ds))if(!tren1(giua(co(w[0]),co(w[1]))))lo.push('gạch trên '+w+' mà chưa vẽ')
  for(const w of[...ds(k.vuong),...ds(k.vuongDo),...[...(k.goc||[]),...(k.gocDo||[])].flatMap(ds)])for(const e of[w[0],w[2]])if(!tren1(giua(co(w[1]),co(e),.02)))lo.push('góc '+w+' thiếu cạnh '+w[1]+e)
  if(lo.length)LO[id]=lo
  b.diem(ds(ten).join(' '));HINH[id]=b.xong();DIEM[id]=P;HIEN[id]=new Set(hien);HIEN[id].tam=ds(k.tam)[0]
}
