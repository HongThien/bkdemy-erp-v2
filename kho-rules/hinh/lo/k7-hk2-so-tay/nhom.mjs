// Thứ tự nhóm trong Sổ tay Hình 7 HK2, mã mới in trên trang, và danh sách câu (số câu liền mạch 1–178). Dùng chung: xem.mjs (sổ tay) và k7-hk2-sach-bai-tap/xem.mjs.
import {readFileSync} from 'node:fs'
export const PHAN=[
['A','TAM GIÁC CÂN TẠI A','a1 a2 a3 a4 a5 a6 a7'],
['B','TAM GIÁC VUÔNG TẠI A, PHÂN GIÁC BD, KẺ DE VUÔNG GÓC VỚI BC','b1 b2 b3 b4 b5 b6'],
['C','TAM GIÁC THƯỜNG CÓ ĐƯỜNG PHÂN GIÁC','c1'],
['D','TAM GIÁC VUÔNG TẠI A, KÉO DÀI BA MỘT ĐOẠN BẰNG CHÍNH NÓ','d1 d2'],
['E','TAM GIÁC VUÔNG TẠI A, ĐƯỜNG CAO AH, ĐIỂM ĐỐI XỨNG QUA H','e1 e2'],
['F','KÉO DÀI ĐƯỜNG TRUNG TUYẾN','f1 f4 f5 f6'],
['G','MÔ HÌNH KHÁC','c2 f2 f3 g1 g2 g3'],
['H','HỌC SINH GIỎI','a8 c3 i1 i2 i3']]
export const MOI={};for(const[p,,n]of PHAN)n.split(' ').forEach((g,i)=>MOI[g.toUpperCase()]=p+(i+1))
// Câu của sổ tay: mã gốc → {so, chu, hinh, g}; DE: nhóm → {ten, de}. Đếm đúng cách xem.mjs đếm (##VD đứng sau [HÌNH: a1-c1]).
export const CAU=new Map(),DE={}
{let dem=0;for(const g of PHAN.flatMap(p=>p[2].split(' '))){let id=null;const G=g.toUpperCase(),k=readFileSync(new URL(g+'.md',import.meta.url),'utf8').replace(/\r/g,'').split(/\n[ \t]*\n/).map(x=>x.trim())
  for(const x of k){const d=x.split('\n'),h=x.match(/^### Nhóm [A-I]\d — (.*)$/),a=x.match(/^\[HÌNH: ([a-i]\d)-c(\w+)\]$/)
    if(h)(DE[G]??={}).ten=h[1];if(d[0]==='##TC Đề bài')(DE[G]??={}).de=d.slice(1).join(' ');if(a)id=a[1].toUpperCase()+'.'+a[2]
    if(/^##VD\s*\n/.test(x)&&id){CAU.set(id,{so:++dem,chu:d[1].trim(),hinh:id.toLowerCase().replace('.','-c'),g:G});id=null}}}}
