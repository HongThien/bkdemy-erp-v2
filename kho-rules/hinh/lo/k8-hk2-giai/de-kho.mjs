// Chữ đề của 116 bài có sẵn trong đề thi (kho: một câu cả bài) đổi thành lời dẫn + từng ý để dựng bài nhiều ý. Chỉ đọc tệp.
import fs from 'node:fs'
import { BAI } from './bai.mjs'
import { dep } from './dep.mjs'
import { docGiai } from './kiem.mjs'
const J = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'))
export const MA9 = J('../k8-hk2-vao-kho/ma.json'), CO = J('../k8-hk2-vao-kho/co-san.json'), DE_SAI = J('../k8-hk2-vao-kho/de-sai-trong-kho.json')
export const TRAM = fs.readdirSync(new URL('giai/', import.meta.url)).filter((f) => /^(mau|t\d)\.md$/.test(f)).map((f) => f.slice(0, -3))
// Lời giải từng ý: nguyên văn cột loi_giai (bỏ ghi chú nội bộ và dấu %k)
export const GIAI = TRAM.flatMap((tr) => docGiai(tr).map((o) => ({ id: o.id, y: o.y, ghi: o.ghi ?? [], chu: o.dong.map((l) => l.replace(/\s*%k\s*$/, '')).join('\n').trim() })))
const don = (s) => s.replace(/\\,\\text\{(cm|dm|m)\}/g, '\\text{ $1}').replace(/\\widehat ([A-Z])/g, '\\widehat{$1}').replace(/\\frac(?![a-z])/g, '\\dfrac').replace(/\$([A-Z]'?(?:\s*,\s*[A-Z]'?)+)\$/g, (_, d) => d.split(',').map((p) => `$${p.trim()}$`).join(', ')).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').replace(/(\d),(\d)/g, '$1{,}$2').replace(/(\d)\$ (cm|dm|m)(?![a-zà-ỹ])/g, '$1\\text{ $2}$$').replace(/\$1\$ điểm/g, () => 'một điểm').replace(/(\\text\{ cm\})[;,]\s*(?=[A-Z])/g, '$1$$, $$').replace(/cm\}\$ đường cao/g, 'cm}$$, đường cao').replace(/, chứng minh: /g, '. Chứng minh ').replace(/;\.$/, '.').trim()
const SUA = fs.existsSync(new URL('de-sua.json', import.meta.url)) ? J('de-sua.json') : {} // chỗ phải viết tay: { "<mã>": { dan?, a?, b?, biet?: { c } } }
const NH = 'abcdefgh'
export const BAI_GOC = [...new Set(GIAI.map((g) => g.id))].filter((id) => !MA9.some((m) => m.id === id)).map((id) => {
  const x = dep(BAI[id]), s = SUA[id] ?? {}
  return { id, nhom: BAI[id].nhom, goc: CO[id].chinh, loi_dan: s.dan ?? don(x.dan), y: x.y.map((h, i) => ({ nhan: NH[i], hoi: s[NH[i]] ?? don(h), ...(s.biet?.[NH[i]] ? { da_biet: s.biet[NH[i]] } : {}) })) }
})
const ngoai = (t) => t.replace(/\$[^$]*\$/g, ' ')
export function soi(x) {
  const l = []
  if (/(Chứng minh|Tính|Tìm|So sánh) /.test(x.loi_dan)) l.push('lời dẫn lẫn câu hỏi: ' + x.loi_dan)
  for (const t of [x.loi_dan, ...x.y.flatMap((v) => [v.hoi, v.da_biet ?? '.'])]) {
    const n = ngoai(t), c = (t.match(/\$[^$]*\$/g) ?? []).join(' ')
    if ((t.match(/\$/g) || []).length % 2) l.push('lẻ dấu $')
    if (/[{}\\^=<>]/.test(n) || /(^|[\s(,])[A-Z][A-Z0-9']*(?=[\s,.;)])/.test(n)) l.push('chữ ngoài công thức: ' + t.slice(0, 200))
    if (/[À-ỹ]/.test(c.replace(/\\text\{[^}]*\}/g, ''))) l.push('chữ Việt trong công thức: ' + t.slice(0, 160))
    if (/[∠△⊥∽°√²≠∥]|\/\//.test(t)) l.push('kí hiệu chưa gõ công thức: ' + t.slice(0, 160))
    if (!/[.?]$/.test(t)) l.push('thiếu chấm cuối: ' + t.slice(-60))
  }
  for (const v of x.y) if (!/[Cc]hứng (minh|tỏ)|[Tt]ính|[Tt]ìm|[Ss]o sánh|\?/.test(v.hoi)) l.push(`ý ${v.nhan} không có câu hỏi: ${v.hoi}`)
  return l
}
