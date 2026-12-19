// Thử số: mọi dữ kiện trong lời dẫn và mọi kết luận của từng ý, trên toạ độ của chính hình vẽ.  node kho-rules/hinh/lo/k8-hk2-sach-bai-tap/thu.mjs
import { NHOM, DIEM, thuCau, loi, chua, dem } from './cong-cu.mjs'
import { loi as loiHinh } from '../k8-hk2-so-tay/cong-cu.mjs'
import './a-b.mjs'
import './c.mjs'
import './d-e.mjs'
import './f-i.mjs'
const khong = []
for (const n of NHOM) for (const b of n.bai) {
  thuCau(b.id + ' đề', b.gt, b.P)
  b.y.forEach((y) => { const P = b.rieng[y.ten] ?? b.P; if (b.rieng[y.ten]) thuCau(`${b.id} đề(${y.ten})`, b.gt, P); if (!thuCau(`${b.id} ${y.ten}`, y.chu, P)) khong.push(`${b.id} ${y.ten}) ${y.chu}`) })
}
console.log(NHOM.flatMap((n) => n.bai).length, 'bài ·', NHOM.flatMap((n) => n.bai.flatMap((b) => b.y)).length, 'ý · đã thử', dem.n, 'điều')
console.log('SAI', loi.length); loi.forEach((x) => console.log('  ' + x)); console.log('HÌNH', loiHinh.length); loiHinh.forEach((x) => console.log('  ' + x))
if (process.argv[2]) { console.log('CHƯA THỬ ĐƯỢC', chua.length); chua.forEach((x) => console.log('  ' + x)); console.log('Ý KHÔNG CÓ GÌ ĐỂ MÁY THỬ', khong.length); khong.forEach((x) => console.log('  ' + x)) }
