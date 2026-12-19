// Tính lại mọi câu tự soạn từ số liệu của đề. node kho-rules/dai/lo/k7-hk2-sach-bai-tap/kiem-tu-soan.mjs
import { TU } from './tu-soan.mjs'
const sai = [], d = {}
for (const x of TU) {
  let k; try { k = x.kt() } catch (e) { k = e.message }
  if (k !== true) sai.push(`${x.id} ${k} :: ${x.de.slice(0, 120)}`)
  if (x.lua_chon && new Set(Object.values(x.lua_chon)).size < 4) sai.push(x.id + ' phương án trùng nhau')
  d[x.d] = (d[x.d] ?? 0) + 1
}
if (new Set(TU.map((x) => x.de)).size < TU.length) sai.push('có hai đề giống hệt')
console.log(TU.length + ' câu tự soạn · ' + Object.entries(d).map((x) => x.join(': ')).join(' · '))
console.log('Phương án đúng: ' + 'ABCD'.split('').map((c) => c + ' ' + TU.filter((x) => x.dung === c).length).join(', '))
console.log(sai.length ? '⚠ ' + sai.join('\n⚠ ') : 'Mọi câu tính lại đều khớp')
