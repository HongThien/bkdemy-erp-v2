// Gom lời giải mọi trạm → [{ id, y, hhc, hhb, chu }] (chu = nguyên văn cột loi_giai: bỏ ghi chú nội bộ `> ` và dấu %k).
import fs from 'node:fs'
import { DE, HINH } from './goc.mjs'
import { docGiai } from './kiem.mjs'
export { DE, HINH }
export const TRAM = fs.readdirSync(new URL('giai/', import.meta.url)).filter((f) => /^(mau|h\d\d)\.md$/.test(f)).map((f) => f.slice(0, -3)).sort()
export async function gom() {
  const ra = []
  for (const t of TRAM) { const { LG } = await import(new URL(`hinh/${t}.mjs`, import.meta.url)); for (const o of docGiai(t)) ra.push({ tram: t, id: o.id, y: o.y, ghi: o.ghi, hhb: DE.get(o.id).hhb, hhc: DE.get(o.id).hhc[o.y], chu: o.dong.map((l) => l.replace(/\s*%k$/, '')).join('\n'), lg: LG[o.id + '.' + o.y] }) }
  return ra
}
