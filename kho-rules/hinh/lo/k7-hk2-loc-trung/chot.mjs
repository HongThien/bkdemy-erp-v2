// Chốt danh sách bài sau khi ĐỌC: sửa dấu chép sai, tách bài máy gộp nhầm, gộp bài trùng hẳn máy bỏ sót.  node k7-hk2-loc-trung/chot.mjs
import fs from 'node:fs'
const B=JSON.parse(fs.readFileSync(new URL('../k7-hk2-gom/bai.json',import.meta.url))),b=id=>B.find(x=>x.id===id)
// 1. Lớp chữ PDF mất dấu < >, trạm đoán ngược. a111, a112 đã xem ảnh trang gốc; a149 thử toạ độ (HB là cạnh huyền của tam giác HBM).
const SUA=[['a111','AH+BD<','AH+BD>'],['a112','(AH+BD)<AB','(AH+BD)>AB'],['a149','HB<','HB>']]
for(const[id,x,y]of SUA){const o=b(id);const i=o.y.findIndex(s=>s.includes(x));if(i<0)throw id+' không thấy '+x;o.y[i]=o.y[i].replace(x,y);o.sua='Dấu bất đẳng thức đã sửa lại theo đề gốc'}
b('a149').sua='Dấu < đổi thành > vì HB là cạnh huyền; chưa xem ảnh trang gốc'
// 2. Máy gộp nhầm ⇒ tách. de = mã đề nguồn của bài tách.
const TACH=[
 ['a284','a032b','Cho tam giác $ABC$ vuông tại $A$ có $AB<AC$, kẻ tia phân giác $BD$ của góc $B$. Trên $BC$ lấy điểm $E$ sao cho $BA=BE$.',['a) Chứng minh $\\triangle ABD=\\triangle EBD$.','b) So sánh $AD$ và $DC$.','c) Tia $BA$ cắt tia $ED$ tại $F$. Chứng minh $AE\\parallel CF$.']],
 ['a279','a091','Cho $\\triangle ABC$ vuông tại $A$, tia phân giác của $\\widehat{B}$ cắt $AC$ tại $D$. Kẻ $DH\\perp BC$ ($H\\in BC$).',['a) Chứng minh: $AB=BH$ và $BD\\perp AH$.','b) Chứng minh: $DC>AD$.','c) Gọi $I$ là giao điểm của đường thẳng $BA$ và đường thẳng $HD$, $M$ là trung điểm của $IC$. Chứng minh: Ba điểm $B, D, M$ thẳng hàng.']],
 ['a243','a145','Cho $\\triangle ABC$ vuông tại $A$ ($AB<AC$), $H$ là chân đường vuông góc hạ từ $A$ xuống $BC$. Trên cạnh $AC$, lấy điểm $E$ sao cho $AH=AE$. Qua $E$ kẻ đường vuông góc với $AC$, cắt cạnh $BC$ tại $D$.',['a) Chứng minh $\\triangle AHD=\\triangle AED$ và $AD$ là tia phân giác của $\\widehat{HAC}$.','b) Tia $ED$ cắt tia $AH$ tại $K$. Chứng minh $\\triangle KCD$ cân.','c) Gọi $I$ là trung điểm của $KC$. Chứng minh ba điểm $A, D, I$ thẳng hàng.']]]
const THO=JSON.parse(fs.readFileSync('C:/Users/Admin/bk-kho-lam-viec/giao/k7-hk2/a-tho.json'));const tho=new Map((Array.isArray(THO)?THO:Object.values(THO)).map(x=>[x.id,x]))
for(const[id,cha,gt,y]of TACH){const c=b(cha),d=tho.get(id).de,n=c.nguon.filter(x=>x.de===d);if(!n.length||n.length===c.nguon.length)throw id+' nguồn '+d;c.nguon=c.nguon.filter(x=>x.de!==d);c.gop=(c.gop||[]).filter(g=>g.id!==id);B.push({...c,id,gt,y,nguon:n,gop:[],sua:undefined})}
// 3. Trùng hẳn (cùng giả thiết, mọi ý hỏi cùng điều, kể cả đổi tên điểm) ⇒ giữ bài đầu, dồn nguồn.
const GOP=[['a007','a010'],['a018b','a027b'],['a024','a025'],['a067','a306'],['a091','a294'],['a053','a285'],['a118','dc20.1'],['a204','a205'],['a216','a248'],['a222','dg34.5'],['a267','a266'],['a002','a386']]
for(const[g,x]of GOP){const a=b(g),o=b(x);a.nguon.push(...o.nguon.filter(n=>!a.nguon.some(m=>m.de===n.de)));a.gop=[...(a.gop||[]),{id:x,s:'đọc'},...(o.gop||[])];a.hsg=a.hsg&&o.hsg;B.splice(B.indexOf(o),1)}
fs.writeFileSync(new URL('bai-chot.json',import.meta.url),JSON.stringify(B,null,1));console.log(B.length,'bài ·',new Set(B.flatMap(x=>x.nguon.map(n=>n.de))).size,'đề')
