// Dựng cay-v1.md (cây sạch) + de-xuat-ban-do-vl10-cd012.html từ cay-v1.nguon.md + so-lieu/cau-de.json
// Chạy từ gốc repo:  node kho-rules/vatly/k10/cong-cu/dung.cjs      (chỉ đọc / ghi file trong kho-rules/vatly/k10, không đụng DB)
const fs = require('fs'), path = require('path')
const G = path.join(__dirname, '..')
const Q = JSON.parse(fs.readFileSync(path.join(G, 'so-lieu/cau-de.json'), 'utf8'))
const KHONG_DEM = new Set(['097', '099', '101'])   // 3 đề cuối kì: phần lớn lặp câu của 051 + 095
const BO = new Set(['051:22'])                     // không đọc được đề bài
const DE = {
  '002': 'CĐ0 · Bài 1', '005': 'CĐ0 · Bài 2', '008': 'CĐ0 · Bài 3', '011': 'CĐ0 · Bài 4', '014': 'CĐ0 · Bài 5',
  '017': 'CĐ1 · Bài 1', '020': 'CĐ1 · Bài 2', '024': 'CĐ1 · Bài 4', '027': 'CĐ1 · Bài 5', '030': 'CĐ1 · Bài 6', '033': 'CĐ1 · Bài 7',
  '036': 'CĐ1 · Bài 8', '039': 'CĐ1 · Bài 9', '042': 'CĐ1 · Bài 10', '045': 'CĐ1 · Bài 11', '048': 'CĐ1 · Bài 12', '051': 'Ôn tập chủ đề 1',
  '053': 'CĐ2 · Bài 1', '055': 'CĐ2 · Bài 2', '057': 'CĐ2 · Bài 3', '059': 'CĐ2 · Bài 4', '061': 'CĐ2 · Bài 5', '063': 'CĐ2 · Bài 6',
  '065': 'CĐ2 · Bài 7', '067': 'CĐ2 · Bài 8', '069': 'CĐ2 · Bài 9', '071': 'CĐ2 · Bài 10', '078': 'CĐ2 · Bài 13', '081': 'CĐ2 · Bài 14',
  '084': 'CĐ2 · Bài 15', '087': 'CĐ2 · Bài 16 (phần 1)', '090': 'CĐ2 · Bài 16 (phần 2)', '093': 'CĐ2 · Bài 17', '095': 'Ôn tập chủ đề 2',
}
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// ── đọc nguồn
const cay = []; let cd, cdd, nh
const dung = {}, loi = []
for (const l of fs.readFileSync(path.join(G, 'cay-v1.nguon.md'), 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^## ([MDL]) — (.*)/))) { cd = { ma: m[1], ten: m[2].trim(), cdd: [] }; cay.push(cd) }
  else if ((m = l.match(/^### ([MDL]\d+) (.*)/))) { cdd = { ma: m[1], ten: m[2].trim(), nhom: [] }; cd.cdd.push(cdd) }
  else if ((m = l.match(/^#### ([MDL]\d+\.\d+) (.*?)(?: @ (.*))?$/))) {
    const nhan = [...m[2].matchAll(/\[([^\]]+)\]/g)].map(x => x[1])
    nh = { ma: m[1], ten: m[2].replace(/\s*\[[^\]]+\]/g, '').trim(), nhan, nguon: (m[3] || '').trim(), dang: [] }; cdd.nhom.push(nh)
  } else if ((m = l.match(/^- ([MDL]\d+\.\d+\.\d+) (.*?) — (.*?) @(.*)$/))) {
    const nhan = [...m[2].matchAll(/\[([^\]]+)\]/g)].map(x => x[1])
    const cau = []
    for (const khoi of m[4].split(';').map(s => s.trim()).filter(Boolean)) {
      const [de, ds] = khoi.split(':')
      for (const p of ds.split(',').map(s => s.trim()).filter(Boolean)) {
        const r = p.match(/^(\d+)(?:-(\d+))?$/); if (!r) { loi.push(`cú pháp ${m[1]}: ${khoi}`); continue }
        for (let i = +r[1]; i <= +(r[2] || r[1]); i++) {
          const k = `${de}:${i}`
          if (!Q[k]) { loi.push(`${m[1]}: không có câu ${k}`); continue }
          if (dung[k]) loi.push(`${k} gắn 2 lần: ${dung[k]} và ${m[1]}`)
          dung[k] = m[1]; cau.push(k)
        }
      }
    }
    nh.dang.push({ ma: m[1], ten: m[2].replace(/\s*\[[^\]]+\]/g, '').trim(), nhan, mo_ta: m[3].trim(), cau })
  } else if (/^- [MDL]\d/.test(l)) loi.push('dòng dạng sai cú pháp: ' + l.slice(0, 60))
}
const canDem = Object.keys(Q).filter(k => !KHONG_DEM.has(k.slice(0, 3)) && !BO.has(k))
const sot = canDem.filter(k => !dung[k])
if (sot.length) loi.push('câu CHƯA gắn: ' + sot.join(' '))
if (loi.length) { console.error('✖ LỖI:\n' + loi.join('\n')); process.exit(1) }

// ── đếm
const dem = { cd: cay.length, cdd: 0, nhom: 0, dang: 0, cau: 0 }
for (const c of cay) { c.n = 0; c.nd = 0; for (const x of c.cdd) { dem.cdd++; x.n = 0; for (const n of x.nhom) { dem.nhom++; n.n = 0; for (const d of n.dang) { dem.dang++; c.nd++; d.n = d.cau.length; n.n += d.n; x.n += d.n; c.n += d.n; dem.cau += d.n } } } }
const maxN = Math.max(...cay.flatMap(c => c.cdd.flatMap(x => x.nhom.flatMap(n => n.dang.map(d => d.n)))))
console.log('cây:', dem, '· câu cần gắn', canDem.length)

// ── cay-v1.md (khuôn giống k12/cay-v3.md để ghi-ban-do đọc được)
let md = `# Cây v1 — Bản đồ Vật lí 10, chủ đề 0 · 1 · 2 (bản gốc lúc ghi DB 09/12 — từ đây sửa trên màn Kho › Bản đồ mới)\n\nMã TẠM: chủ đề \`M/D/L\` · chuyên đề \`X1\` · nhóm bài \`X1.1\` · dạng bài \`X1.1.1\`. Mỗi dòng dạng: \`- mã tên [nhãn] — mô tả nhận biết\`.\nFile này do \`cong-cu/dung.cjs\` sinh từ \`cay-v1.nguon.md\` — sửa ở file nguồn.\n`
for (const c of cay) { md += `\n## ${c.ma} — ${c.ten}\n`; for (const x of c.cdd) { md += `### ${x.ma} ${x.ten}\n`; for (const n of x.nhom) { md += `#### ${n.ma} ${n.ten}${n.nhan.map(t => ` [${t}]`).join('')}\n`; for (const d of n.dang) md += `- ${d.ma} ${d.ten}${d.nhan.map(t => ` [${t}]`).join('')} — ${d.mo_ta}\n` } } }
fs.writeFileSync(path.join(G, 'cay-v1.md'), md)

// ── HTML
const TAG = { 'ngoài SGK': 'ng', 'nâng cao': 'nc', 'thí nghiệm': 'tn', 'chưa có câu': 'k0' }
const tag = t => `<span class="co ${TAG[t] || ''}">${e(t)}</span>`
function mau(d) {
  const ds = d.cau.filter(k => !/KHÔNG ĐỌC|không đọc/i.test(Q[k].de))
  const chon = []; const daDe = new Set(), daLoai = new Set()
  for (const k of ds) { const de = k.slice(0, 3), lo = Q[k].loai; if (!daLoai.has(lo) && !daDe.has(de)) { chon.push(k); daDe.add(de); daLoai.add(lo) } if (chon.length >= 3) break }
  for (const k of ds) { if (chon.length >= 3) break; if (!chon.includes(k) && !daLoai.has(Q[k].loai)) { chon.push(k); daLoai.add(Q[k].loai) } }
  for (const k of ds) { if (chon.length >= 3) break; if (!chon.includes(k)) chon.push(k) }
  return chon.map(k => `<div class="mau"><b>${e(DE[k.slice(0, 3)])} · câu ${k.split(':')[1]}</b> — ${e(Q[k].de)}</div>`).join('')
}
const neo = c => `cd-${c.ma}`
let than = ''
for (const c of cay) {
  than += `<section class="cd" id="${neo(c)}"><h2><span class="ma">${c.ma}</span>${e(c.ten)} <small>${c.cdd.length} chuyên đề · ${c.cdd.reduce((s, x) => s + x.nhom.length, 0)} nhóm bài · ${c.nd} dạng bài · ${c.n} câu đề</small></h2>`
  for (const x of c.cdd) {
    than += `<div class="cdd"><h3><span class="ma">${x.ma}</span>${e(x.ten)} <small>${x.n} câu</small></h3>`
    for (const n of x.nhom) {
      than += `<div class="nhom"><h4><span class="ma">${n.ma}</span>${e(n.ten)}${n.nhan.map(tag).join('')} <small>${n.n} câu</small></h4>${n.nguon ? `<p class="nguon">Nguồn: ${e(n.nguon)}</p>` : ''}<table><colgroup><col style="width:76px"><col><col style="width:130px"></colgroup><tr><th>Mã tạm</th><th>Dạng bài — dấu hiệu nhận ra trong đề và việc phải làm</th><th class="r">Câu đề</th></tr>`
      for (const d of n.dang) than += `<tr><td class="ma">${d.ma}</td><td><span class="dten">${e(d.ten)}</span>${d.nhan.map(tag).join('')}<div class="mota">${e(d.mo_ta)}</div>${d.n ? `<details><summary>Xem ${Math.min(3, d.n)} câu mẫu</summary>${mau(d)}</details>` : ''}</td><td class="r"><span class="bar"><i style="width:${Math.round(d.n / maxN * 100)}%"></i></span>${d.n}</td></tr>`
      than += `</table></div>`
    }
    than += `</div>`
  }
  than += `</section>`
}
const sl = t => cay.flatMap(c => c.cdd.flatMap(x => x.nhom.flatMap(n => n.dang))).filter(d => d.nhan.includes(t) || false).length
const khung = fs.readFileSync(path.join(__dirname, 'khung.html'), 'utf8')
const html = khung.replace('{{KPI}}', `<div><b>${dem.cd}</b><span>chủ đề</span></div><div><b>${dem.cdd}</b><span>chuyên đề</span></div><div><b>${dem.nhom}</b><span>nhóm bài</span></div><div><b>${dem.dang}</b><span>dạng bài</span></div><div><b>${dem.cau}</b><span>câu đề đã gắn vào dạng</span></div><div><b>${sl('ngoài SGK')}</b><span>dạng ngoài SGK lớp 10</span></div>`)
  .replace('{{MUCLUC}}', cay.map(c => `<a href="#${neo(c)}">${c.ma} · ${e(c.ten)} <small>${c.nd} dạng · ${c.n} câu</small></a>`).join(''))
  .replace('{{CAY}}', than)
fs.writeFileSync(path.join(G, 'de-xuat-ban-do-vl10-cd012.html'), html)
console.log('✔ đã ghi cay-v1.md + de-xuat-ban-do-vl10-cd012.html · dạng ngoài SGK:', sl('ngoài SGK'), '· nâng cao:', sl('nâng cao'), '· thí nghiệm:', sl('thí nghiệm'), '· chưa có câu:', sl('chưa có câu'))
for (const c of cay) console.log(' ', c.ma, c.ten, '—', c.cdd.length, 'chuyên đề,', c.cdd.reduce((s, x) => s + x.nhom.length, 0), 'nhóm,', c.nd, 'dạng,', c.n, 'câu')
