// 229 bài Hình 9 HK2 đã vào kho (lô 1 + lô 2): đề, mã HHB/HHC, hình gốc. Chỉ đọc file.
import fs from 'node:fs'
import { tam } from '../k9-hk2-vao-kho-2/may.mjs'
import { BAI as B1 } from '../k9-hk2-vao-kho/hinh.mjs'
const J = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'))
export const HINH = {}
for (const [id, [ts, f, net, , dat = '']] of Object.entries(B1)) HINH[id] = [() => f(tam(...ts)), net, dat]
const bai = J('../k9-hk2-vao-kho/bai.json')
for (const p of [1, 2, 3, 4, 5, 6, 7]) {
  bai.push(...J(`../k9-hk2-vao-kho-2/bai/p${p}.json`))
  const { BAI } = await import(`../k9-hk2-vao-kho-2/hinh/p${p}.mjs`)
  for (const [id, [f, net, , dat = '']] of Object.entries(BAI)) HINH[id] = [f, net, dat]
}
const ma = new Map([...J('../k9-hk2-vao-kho/ma.json'), ...J('../k9-hk2-vao-kho-2/ma.json')].map((x) => [x.id, x]))
export const DE = new Map(bai.filter((b) => ma.has(b.id)).map((b) => [b.id, { ...b, nhom: ma.get(b.id).nhom, hhb: ma.get(b.id).bai, hhc: ma.get(b.id).y }]))
for (const id of ma.keys()) { if (!DE.has(id)) throw new Error('mã không có đề ' + id); if (!HINH[id]) throw new Error('mã không có hình ' + id) }
