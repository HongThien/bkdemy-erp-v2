// In câu kèm dạng trạm xếp để Claude đọc lại: node xem.mjs A|B|C
import fs from 'node:fs'
const k0 = process.argv[2], U = f => new URL(f, import.meta.url)
const r = new Map(fs.readFileSync(U(`ra-${k0}.txt`), 'utf8').split(/\r?\n/).filter(l => l.trim()).map(l => { const [a, b, c] = l.split('|').map(s => s.trim()); return [a, [b, c]] }))
for (const k of fs.readFileSync(U(`vao-${k0}.md`), 'utf8').split(/^### /m).slice(1)) { const n = k.indexOf('\n'), id = k.slice(0, n).trim(), [b = '?', c = ''] = r.get(id) ?? []; const s = k.slice(n + 1).replace(/\s+/g, ' '); console.log(id, `[${b.replace(/NDB0/g, '')}]`, c, '::', s.length > 420 ? s.slice(0, 170) + ' … ' + s.slice(-240) : s) }
