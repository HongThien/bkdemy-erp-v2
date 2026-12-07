// SỔ PHÂN DẠNG — gom câu ĐỀ THẬT theo chủ đề từ một lượt phân dạng cũ (không đụng DB), cho người viết sổ thấy đề thật + chỗ hay lẫn.
//   node scripts/kho/so-phan-dang/cau-mau.mjs <khoi> <thư mục lượt b3 cũ>
// Ghi kho-rules/dai/so-phan-dang/k<khoi>/_cau-mau/<NCD>.md: mỗi dạng ≤3 câu mức cao + mọi câu mức vừa (kèm lý do của trạm) + câu trống.
import fs from 'node:fs'
import path from 'node:path'
const [khoi, luot] = process.argv.slice(2)
const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const cdCua = {}
for (const f of fs.readdirSync(path.join(goc, '_nguon'))) for (const m of fs.readFileSync(path.join(goc, '_nguon', f), 'utf8').matchAll(/^### (NDB\d+)/gm)) cdCua[m[1]] = f.replace('.md', '')
const vao = {}
for (const f of fs.readdirSync(luot).filter((x) => /^lo-\d+\.json$/.test(x))) for (const c of JSON.parse(fs.readFileSync(path.join(luot, f), 'utf8'))) vao[c.ma_cau] = c
const mauF = path.join(luot, '..', '_mau', path.basename(luot) + '.json')
const mau = fs.existsSync(mauF) ? JSON.parse(fs.readFileSync(mauF, 'utf8')) : {}
const kq = JSON.parse(fs.readFileSync(path.join(luot, 'ket_qua.json'), 'utf8'))
const cat = (s, n) => { s = (s ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + ' …' : s }
const ra = {}, dem = {}
const them = (cd, dong) => { (ra[cd] ??= []).push(dong) }
for (const r of kq) {
  const v = vao[r.ma_cau]; if (!v) continue
  const de = cat(v.de, 280) + (v.lua_chon ? ' | PA: ' + cat(JSON.stringify(v.lua_chon), 160) : '')
  if (r.ma_cau in mau) { them(cdCua[mau[r.ma_cau]], `- [NGƯỜI GÁN ${mau[r.ma_cau]}] ${r.ma_cau}: ${de}`); continue }
  if (!r.dang_bai_id) { them('_trong', `- [trống] ${r.ma_cau}: ${de} — trạm: ${r.ly_do}`); continue }
  const cd = cdCua[r.dang_bai_id]
  if (r.chac === 'cao') { dem[r.dang_bai_id] = (dem[r.dang_bai_id] ?? 0) + 1; if (dem[r.dang_bai_id] > 3) continue; them(cd, `- [máy cao ${r.dang_bai_id}] ${r.ma_cau}: ${de}`) }
  else them(cd, `- [máy vừa ${r.dang_bai_id}] ${r.ma_cau}: ${de} — trạm: ${r.ly_do}`)
}
fs.mkdirSync(path.join(goc, '_cau-mau'), { recursive: true })
for (const [cd, ds] of Object.entries(ra)) {
  const tong = Object.entries(dem).filter(([d]) => cdCua[d] === cd).reduce((a, [, n]) => a + n, 0)
  fs.writeFileSync(path.join(goc, '_cau-mau', `${cd}.md`), `# Câu đề thật (lượt ${path.basename(luot)}) — ${cd}\n\n> Nhãn [máy …] là của trạm cũ, CÓ THỂ SAI (mẫu mức cao chỉ đúng 82%). [NGƯỜI GÁN …] là nhãn người. Máy xếp mức cao ${tong} câu vào chủ đề này; ở đây chỉ giữ ≤3 câu / dạng.\n\n${ds.sort().join('\n')}\n`)
  console.log(cd, ds.length, 'dòng')
}
