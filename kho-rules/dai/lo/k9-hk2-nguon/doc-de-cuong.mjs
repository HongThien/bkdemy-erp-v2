// Đọc tệp trạm chép đề cương (ra/*.txt) → de-cuong-cau.json. Kiểm: nhãn lạ, công thức lẻ dấu $, khối trỏ không có gốc, trùng số bài.
import fs from 'node:fs'
import katex from 'katex'
const U = f => new URL(f, import.meta.url), D = 'C:/Users/Admin/bk-kho-lam-viec/giao/k9-hk2/ra/'
const BAN = new Map(JSON.parse(fs.readFileSync(U('de-cuong.json'), 'utf8')).map(b => [b.id, b])), NHAN = ['HS', 'LPT', 'TS', 'XS', 'TU', 'BDT', 'KHOI', 'HK2?']
const ra = [], tro = [], dem = {}, loi = []
for (const f of fs.readdirSync(D).filter(f => /^[A-Z]\.txt$/.test(f)).sort()) for (const k of fs.readFileSync(D + f, 'utf8').replace(/\r/g, '').split(/^(?=@[@#] )/m)) {
  if (k.startsWith('@# ')) { const [b, ...o] = k.slice(3).trim().split(/\s*\|\s*/); dem[b] = Object.fromEntries(o.map(x => x.split(/\s+/)).map(([a, n]) => [a, +n])); continue }
  if (!k.startsWith('@@ ')) { if (k.trim()) loi.push(f + ' chữ ngoài khối: ' + k.slice(0, 80)); continue }
  const [dau, ...than] = k.slice(3).split('\n'), [b, trang, bai, nhan, loai] = dau.split('|').map(x => x.trim()); let t = than.join('\n').trim()
  if (!BAN.has(b) || !NHAN.includes(nhan) || !['tn', 'tl', 'ds'].includes(loai)) loi.push('đầu khối lạ: ' + dau)
  const m = t.match(/^= (dc\d+) \| (.+)$/); if (m) { tro.push({ b, trang, bai, toi: m[1] + '|' + m[2].trim() }); continue }
  const nghi = (t.match(/^\[!\] ?(.*)$/m) ?? [])[1]; t = t.replace(/^\[!\].*$/gm, '').trim()
  if ((t.match(/(?<!\\)\$/g) ?? []).length % 2) loi.push(`lẻ dấu $: ${b} ${bai}`)
  for (const c of t.matchAll(/(?<!\\)\$([^$]+)\$/g)) try { katex.renderToString(c[1], { throwOnError: true, strict: false }) } catch (e) { loi.push(`công thức: ${b} ${bai} ${c[1].slice(0, 60)}`) }
  let lua_chon = null; if (loai === 'tn') { const i = t.search(/^A\. /m); if (i < 0) loi.push(`trắc nghiệm không có A.: ${b} ${bai}`); else { lua_chon = t.slice(i).split(/^(?=[A-D]\. )/m).map(s => s.slice(3).trim()); t = t.slice(0, i).trim() } }
  ra.push({ id: '', b, trang: +trang, bai, nhan, loai_cau: { tn: 'trac_nghiem', ds: 'dung_sai', tl: 'tu_luan' }[loai], de: t, lua_chon, nghi: nghi ?? null, cung: [] })
}
const stt = {}; for (const c of ra) { stt[c.b] = (stt[c.b] ?? 0) + 1; c.id = `${c.b}.${stt[c.b]}` }
for (const t of tro) { const g = ra.filter(c => c.b + '|' + c.bai === t.toi); if (g.length !== 1) loi.push(`trỏ ${t.b} ${t.bai} → ${t.toi}: ${g.length} gốc`); g[0]?.cung.push(t.b) }
fs.writeFileSync(U('de-cuong-cau.json'), JSON.stringify({ cau: ra, dem }, null, 1))
const bang = {}; for (const c of ra) (bang[c.b] ??= {})[c.nhan] = (bang[c.b][c.nhan] ?? 0) + 1
for (const t of tro) (bang[t.b] ??= {}).tro = (bang[t.b].tro ?? 0) + 1
console.table(bang); console.log('khối', ra.length, 'trỏ', tro.length, 'nghi', ra.filter(c => c.nghi).length, '\nLỖI', loi.length, '\n' + loi.slice(0, 40).join('\n'))
