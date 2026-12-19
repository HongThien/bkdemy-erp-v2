// Phát câu chưa xếp dạng thành gói cho trạm: node …/phat.mjs <thư mục giao> [cỡ gói] · bỏ câu đã có trong xep/*.md và đã phát trước
import fs from 'node:fs'
const [ra, co = '260'] = process.argv.slice(2), K = new URL('.', import.meta.url)
const cau = JSON.parse(fs.readFileSync(new URL('../k6-hk2-loc-trung/cau-loc.json', K), 'utf8'))
fs.mkdirSync(ra, { recursive: true }); const so = fs.existsSync(new URL('da-phat.json', K)) ? JSON.parse(fs.readFileSync(new URL('da-phat.json', K), 'utf8')) : {}
const con = cau.filter(q => !q.nguon_ds.some(n => so[n.id])); let n = Math.max(0, ...Object.values(so))
const chu = q => `### ${q.id}\n${q.de.trim()}${q.hinh ? '\n[Hình: ' + q.hinh.replace(/\s+/g, ' ').slice(0, 260) + ']' : ''}`
for (let i = 0; i < con.length; i += +co) { n++; const g = con.slice(i, i + +co); fs.writeFileSync(`${ra}/xep-${n}.txt`, g.map(chu).join('\n\n')); for (const q of g) for (const s of q.nguon_ds) so[s.id] = n; console.log(`xep-${n}`, g.length, g[0].id, g.at(-1).id) }
fs.writeFileSync(new URL('da-phat.json', K), JSON.stringify(so))
