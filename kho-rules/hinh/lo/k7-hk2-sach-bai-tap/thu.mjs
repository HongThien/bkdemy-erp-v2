// Thử số: mọi dữ kiện trong đề và mọi kết luận từng ý, trên toạ độ của chính hình bài đó.  node kho-rules/hinh/lo/k7-hk2-sach-bai-tap/thu.mjs [xem]
import {NHOM,loi} from './cong-cu.mjs'
import {LO} from '../k7-hk2-so-tay/may.mjs'
import {KQ,thu} from '../k7-hk2-so-tay/thu-cau.mjs'
for(const f of['a','b','c-e','f','g-i'])await import('./'+f+'.mjs')
const trong=[]
for(const b of NHOM.flatMap(n=>n.bai)){
  thu(b.id+' đề',b.gt,b.P,b.tam)
  for(const y of b.y){const P=b.rieng[y.ten]??b.P,c=KQ.dung+KQ.sai.length;if(b.rieng[y.ten])thu(`${b.id} đề(${y.ten})`,b.gt,P,b.tam);if(!/Tìm điều kiện/.test(y.chu))thu(`${b.id} ${y.ten}`,y.chu,P,b.tam);if(KQ.dung+KQ.sai.length===c)trong.push(`${b.id} ${y.ten}) ${y.chu}`)}}
const bai=NHOM.flatMap(n=>n.bai)
console.log(NHOM.map(n=>n.id+' '+n.bai.length).join(' · '));console.log(`${bai.length} bài · ${bai.flatMap(b=>b.y).length} ý · ${KQ.dung} điều đúng · ${KQ.sai.length} SAI · ${KQ.bo.length} chưa đọc được · ${trong.length} ý máy không thử được · ${loi.length} lỗi khai · ${Object.keys(LO).length} hình lỗi kí hiệu`)
const in_=(t,l)=>l.length&&console.log(t+'\n  '+l.join('\n  '))
in_('LỖI KHAI',loi);in_('SAI',KQ.sai);in_('HÌNH',Object.entries(LO).map(([i,l])=>i+': '+[...new Set(l)].join('; ')));if(process.argv[2]){in_('CHƯA ĐỌC ĐƯỢC',KQ.bo);in_('Ý MÁY KHÔNG THỬ ĐƯỢC',trong)}
