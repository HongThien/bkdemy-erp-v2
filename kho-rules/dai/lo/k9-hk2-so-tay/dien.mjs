// Điền đề gốc vào bản soạn: dòng "@đề <mã>" ⇒ "@nguồn <mã>" + nguyên văn đề (ý a, b… xuống dòng, phương án A–D) lấy từ chinh.json hoặc kho-them.json.
// "@đề NDB…:n" = đề của ví dụ thứ n của dạng đó trên bản đồ ERP. Mã viết tắt 4 số = T109000000xxxx.
// Chạy một lần sau khi soạn: node …/dien.mjs p2-….md
import fs from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const C = new Map([...J('../k9-hk2-loc-trung/chinh.json'), ...J('kho-them.json')].map((c) => [c.id, c])), B = new Map(J('../k9-hk2-nguon/ban-do.json').map((x) => [x.ndb, x]))
export const deErp = (k) => { const [d, i] = k.split(':'), v = B.get(d)?.vd.replace(/\r/g, '').split(/^##VD.*\n/m).slice(1)[i - 1]; if (!v) throw new Error('không có ví dụ ' + k); const de = v.split(/\n\s*Bài giải:/)[0].trim().replace(/\n\s*\n/g, '\n'); return { id: k, de: /NDB0138[78]/.test(d) ? de.replace(/\$[SP]=/g, '$A=') : de } }
const ma = (s) => (/^\d{4}$/.test(s) ? 'T109000000' + s : s)
const bang = (k) => { const o = (x) => { x = x.trim().replace(/^\$|\$/g, '').replace(/%/g, '\\%'); return /[a-zà-ỹ]/i.test(x) ? `\\text{${x}}` : x.replace(/(\d),(\d)/g, '$1{,}$2') }, R = k.trim().split('\n').filter((l) => !/^\|[-|: ]+\|$/.test(l.trim())).map((l) => l.trim().slice(1, -1).split('|').map(o)); return `\n$\\def\\arraystretch{1.35}\\begin{array}{|${'c|'.repeat(R[0].length)}}\\hline ${R.map((r) => r.join(' & ')).join(' \\\\ \\hline ')} \\\\ \\hline\\end{array}$\n` }
export const trinhDe = (c) => { let d = c.de.replace(/\r/g, '').replace(/(^|\n)(\|.*(\n|$))+/g, bang).replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim()
  for (const ds of ['abcdef', '123456']) { const dau = [...ds].filter((k) => new RegExp(`(^|[\\s.:])${k}\\) `).test(d)); if (dau.length > 1) for (const k of dau) d = d.replace(new RegExp(`\\s+${k}\\) `), `\n${k}) `) }
  const pa = (c.lua_chon ?? []).map((l, i) => `${'ABCD'[i]}. ${l.trim().replace(/\.$/, '')}`)
  return [d.replace(/\n{2,}/g, '\n'), ...pa].join('\n') }
if (process.argv[2]) for (const f of process.argv.slice(2)) {
  const s = fs.readFileSync(U(f), 'utf8').replace(/\r\n/g, '\n').replace(/^@đề (\S+)$/gm, (m, k) => { const c = /^NDB/.test(k) ? deErp(k) : C.get(ma(k)); if (!c) throw new Error('không có câu ' + k); return `@nguồn ${c.id}\n${trinhDe(c)}` })
  fs.writeFileSync(U(f), s); console.log(f, (s.match(/^##VD$/gm) ?? []).length, 'câu')
}
