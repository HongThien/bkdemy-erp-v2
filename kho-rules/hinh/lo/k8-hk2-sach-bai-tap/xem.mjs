// Dựng SÁCH BÀI TẬP HÌNH 8 HỌC KÌ 2 (bản cho Thùy duyệt). Chỉ đọc file, không đụng DB.
// node kho-rules/hinh/lo/k8-hk2-sach-bai-tap/xem.mjs → reports/sach-bai-tap-hinh-8-hk2.html.   Thử số trước: thu.mjs (sai một điều là không dựng).
// Luật: spec-hinh.md §A6b.4 — mỗi câu của sổ tay được hỏi lại 1–2 lần; đầu nhóm in bảng phủ; bài kéo nhiều nhóm đặt ở nhóm học sau cùng; bài nâng cao ở cuối nhóm.
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { PHAN_1, PHAN_2 } from '../k8-hk2-mo-hinh/de-xuat.data.mjs'
import { MAU } from '../k8-hk2-so-tay/hinh-mau.mjs'
import { HINH, chu, loi as loiHinh } from '../k8-hk2-so-tay/cong-cu.mjs'
import '../k8-hk2-so-tay/hinh.mjs'
import { loi } from './cong-cu.mjs'
import { NHOM } from './cong-cu.mjs'
import './thu.mjs'
import { nguon } from './nguon.mjs'
import { GHI } from './ghi.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), ST = join(DAY, '../k8-hk2-so-tay'), CU = ['C1', 'C4', 'E1']
if (loi.length) { console.log('Còn chỗ sai, không dựng'); process.exit(1) }
const MH = [...PHAN_1, ...PHAN_2], BT = Object.fromEntries(MH.flatMap((m) => m.bt.map((b) => [b.id, { ...b, m }])))
// ── Câu của sổ tay
const cau = new Map(), deGoc = {}
for (const n of NHOM) { const f = join(ST, n.id.toLowerCase() + '.md'); if (!fs.existsSync(f)) continue
  const c = CU.includes(n.id) ? (x) => x : chu, khoi = fs.readFileSync(f, 'utf8').replace(/\r/g, '').split(/\n\n+/); let i = 0
  for (const k of khoi) { const d = k.trim().split('\n'); if (d[0] === '##TC Đề bài') deGoc[n.id] = c(d[1]); if (d[0] === '##VD') cau.set(`${n.id}.${++i}`, { so: i, nc: /\(Nâng cao\)/.test(d[1]), chu: c(d[1].replace('(Nâng cao) ', '')) }) } }
// ── Đánh số bài, kiểm nhãn
let so = 0; const moiY = []
for (const n of NHOM) for (const b of n.bai) { b.so = ++so; b.n = n; for (const y of b.y) { y.b = b; moiY.push(y); y.cau = y.nhan.filter((k) => /^[A-I]\d/.test(k)); y.mo = y.nhan.filter((k) => k[0] === '~').map((k) => k.slice(1)); for (const k of [...y.cau, ...y.mo]) if (!cau.has(k)) throw new Error(`${b.id} ${y.ten}: không có câu ${k}`); y.sao ||= y.cau.some((k) => cau.get(k).nc) } }
const hoi = (k) => moiY.filter((y) => y.cau.includes(k)), moRong = (k) => moiY.filter((y) => !y.cau.includes(k) && y.mo.includes(k))
const chuoi = (id) => [...cau].filter(([k]) => k.startsWith(id + '.')).map(([k, v]) => ({ k, ...v, h: hoi(k), m: moRong(k) }))
// ── Chữ và công thức
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const donVi = (p) => p.replace(/\\text\{\s*(cm|m|dm)\s*\}/g, '$1').replace(/(\d)\s*(?:\\[,;])?\s*(cm|dm|m)(?![a-z])/g, '$1\\text{ $2}').replace(/(\d),(\d)/g, '$1{,}$2').replace(/\\frac/g, '\\dfrac').replace(/\\d\\dfrac/g, '\\dfrac').replace(/(?<=[A-Z]{2})\.(?=[A-Z]{2})/g, '\\cdot ').replace(/S_\{\\triangle ?/g, 'S_{')
const t = (s) => s.split('$').map((p, i) => (i % 2 ? `<span class="ct">${katex.renderToString(donVi(p), { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p))).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)]+)/g, '<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g, '$1(')
// Lời dẫn kết bằng "Chứng minh:" ⇒ chuyển chữ đó vào từng ý, để mỗi ý đọc được một mình
for (const b of NHOM.flatMap((n) => n.bai)) if (/\s*Chứng minh(?: rằng)?\s*:?\s*$/.test(b.gt)) { b.gt = b.gt.replace(/\s*Chứng minh(?: rằng)?\s*:?\s*$/, ''); b.y.forEach((y) => { if (!/Chứng (minh|tỏ)|^Tính/.test(y.chu)) y.chu = 'Chứng minh ' + y.chu.replace(/^[A-ZĐ](?=[a-zà-ỹđ])/, (c) => c.toLowerCase()) }) }
const sach = (s) => { let x = s.replace(/\s+/g, ' ').replace(/\$[^$]+\$/g, (m) => m.replace(/(\d)(?:\\,|\s)*(?:\\text\{\s*(cm|dm|m)\s*\}|(cm|dm|m)(?![a-z]))/g, (_, a, b, c) => `${a}\\,\\text{${b ?? c}}`).replace(/([A-Z]{2})\.(?=[A-Z]{2})/g, '$1\\cdot ')).replace(/(?<=[A-Z]\$\)?) (?=(Lấy|Chứng minh) )/g, (_, w, i, all) => (w === 'Lấy' || /\)$/.test(all.slice(0, i)) ? '. ' : ' ')).replace(/;\s*$/, '.').replace(/(\d)\$ ?(cm|dm|m)(?![a-zà-ỹ])/g, '$1$$\u00a0$2').replace(/ ([;,.:?])/g, '$1').replace(/Chứng minh( rằng)?\s*:/g, 'Chứng minh$1').replace(/([a-zà-ỹ$)]):? *$/u, (m, a) => (/:\s*$/.test(m) ? m.trim() : a + '.')).trim(); return x.replace(/([.?])\.$/, "$1").replace(/minh Đường/g, "minh đường") }
const KD = join(GOC, 'node_modules/katex/dist')
const css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const tro = (k, id) => `<a href="#c-${k}">${k.startsWith(id + '.') ? '' : k.split('.')[0] + ' '}câu ${k.split('.')[1]}</a>`
const nhan = (y) => { const id = y.b.n.id, r = [...y.cau.map((k) => tro(k, id)), ...y.mo.map((k) => tro(k, id).replace('<a ', '<a class="mo" ').replace('">', '">từ ')), ...y.nhan.filter((k) => k[0] === '=').map((k) => `<u>${k.slice(1)}</u>`), ...(y.nhan.includes('-') ? ['<u>chỉ ở sách</u>'] : [])]; return `<em class="nhan">${r.join('')}</em>` }
const noi = (ds, n) => ds.map((y) => `<a class="${y.b.n === n ? 'day' : 'khac'}" href="#b${y.b.so}">${y.b.so}${y.ten}</a>`)
const rut = (ds, n) => { const a = noi([...ds.filter((y) => y.b.n === n), ...ds.filter((y) => y.b.n !== n)], n); return a.slice(0, 6).join(' ') + (a.length > 6 ? ` <span class="khac">và ${a.length - 6} ý nữa</span>` : '') }
const raChuoi = (n) => `<table class="chuoi"><tr><th>Câu</th><th>Câu trong sổ tay, bài toán ${n.id}</th><th>Ý hỏi lại</th><th>Số lần</th></tr>${chuoi(n.id).map((v) => `<tr id="c-${v.k}" class="${v.h.length > 1 ? '' : v.h.length ? 'mot' : 'ko'}"><td>${v.so}</td><td>${t(v.chu)}${v.nc ? '<i class="sao">★</i>' : ''}</td><td>${rut(v.h, n)}${v.m.length ? `<span class="khac"> · mở rộng ${rut(v.m, n)}</span>` : ''}</td><td>${v.h.length}</td></tr>`).join('')}</table>`
const hinh = (id) => `<figure class="hb">${HINH[id]}</figure>`
const raBai = (b) => `<article class="bai" id="b${b.so}">${hinh(b.hinh[0])}<div class="de"><p><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(nguon(b.k))})</span></p><p>${t(sach(b.gt))}</p>${GHI[b.id] ? `<p class="ghi">${t(GHI[b.id])}</p>` : ''}</div>${b.y.map((y) => `${b.dat.map((d, i) => (d === y.ten ? hinh(b.hinh[i + 1]) : '')).join('')}<p class="y"><b>${y.ten})</b><span>${t(sach(y.chu))}${y.sao ? '<i class="sao" title="ý nâng cao">★</i>' : ''}</span>${nhan(y)}</p>`).join('')}</article>`
// Bản học sinh (Thùy chốt 19/12) không in hình cạnh đề; ?ban=hinh vẫn mở được kiểu đề trái hình phải: hình của từng bài dồn về cuối sách để đối chiếu sau khi tự vẽ
const raDoiChieu = () => `<section class="dc"><h1 class="phan"><span>CUỐI SÁCH</span><b>Hình để đối chiếu</b></h1><p>Tự vẽ hình vào vở trước, vẽ xong mới so với hình ở đây.</p><div>${NHOM.flatMap((n) => n.bai).flatMap((b) => b.hinh.map((h, i) => `<figure><figcaption>Bài ${b.so}${i ? ', ý ' + [...b.dat[i - 1]].join(', ') : ''}</figcaption>${HINH[h]}</figure>`)).join('')}</div></section>`
const NEN = (id) => (CU.includes(id) ? MAU[id.toLowerCase() + '-c1'] : HINH[id.toLowerCase() + '-1'])
const raNhom = (n, i) => { const b = BT[n.id], co = deGoc[n.id], de = co ? t(co) : t(chu([b.m.gt, b.them].filter((x) => x && !/^\(/.test(x)).join(' ').replace(/^(.*?)\s*Đổi giả thiết: /, 'Cho '))), nc = n.bai.filter((x) => x.nc)
  return `<section id="${n.id}"><header class="nh"><div><h2><small>Nhóm ${n.id}</small>${t(chu(b.ten))}</h2><p>${de}</p><p class="st">${co ? `Học trước: <b>${chuoi(n.id).length} câu của bài toán ${n.id}</b> trong sổ tay.` : 'Nhóm này chỉ có ở sách bài tập, không có trong sổ tay.'}</p></div>${co ? `<figure>${NEN(n.id)}</figure>` : ''}</header>${co ? raChuoi(n) : ''}${n.bai.filter((x) => !x.nc).map(raBai).join('')}${nc.length ? `<h3 class="ch">Bài nâng cao</h3>${nc.map(raBai).join('')}` : ''}</section>` }
const ten = (m) => m.ten.replace(/ \(mô hình mở đầu\)/, '')
const phan = MH.map((m) => ({ m, ds: NHOM.filter((n) => n.id[0] === m.id) })), hang = (n) => { const v = chuoi(n.id), q = (f) => v.filter(f).length; return `<tr><td>${n.id}</td><td><a href="#${n.id}">${t(chu(BT[n.id].ten))}</a></td><td>${n.bai[0].so}${n.bai.length > 1 ? '–' + n.bai.at(-1).so : ''}</td><td class="d">${v.length || '—'}</td><td class="d">${v.length ? q((x) => x.h.length > 1) : ''}</td><td class="d">${v.length ? q((x) => x.h.length === 1) : ''}</td></tr>` }
const V = [...cau.keys()].map((k) => hoi(k).length), tong = { bai: so, y: moiY.length, hai: V.filter((x) => x > 1).length, mot: V.filter((x) => x === 1).length, ko: V.filter((x) => !x).length }
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập Hình 8 học kì 2</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.65 "Times New Roman",serif;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
h1.bia{font-size:28px;color:#1f3a5f;text-align:center;margin:6px 0 4px}.phu{text-align:center;color:#5b6b7b;margin:0 0 18px}.katex{font-size:1.04em}.ct,.nb{white-space:nowrap}
h1.phan{display:flex;align-items:center;gap:18px;background:#1f3a5f;color:#fff;border-radius:10px;padding:14px 22px;margin:64px 0 22px;font-size:24px;line-height:1.3}h1.phan span{flex:none;font-size:15px;letter-spacing:1px;background:#fff;color:#1f3a5f;border-radius:6px;padding:5px 12px}
.nh{display:flex;gap:20px;align-items:center;border:1px solid #cfdde9;border-left:6px solid #1f5f8b;border-radius:10px;background:#f6fafd;padding:12px 18px;margin:40px 0 18px}.nh>div{flex:1;min-width:0}.nh p{margin:4px 0}.nh figure{margin:0;width:200px;flex:none}.nh svg{display:block;width:100%;height:auto}
h2{font-size:21px;line-height:1.3;color:#1f3a5f;margin:0 0 6px}h2 small{display:block;font-size:15px;color:#b23a72}.st{color:#1f5f8b}
.hb{margin:4px auto 8px;width:290px;max-width:100%}.hb svg{display:block;width:100%;height:auto}.bai{margin:0 0 26px}.bai p{margin:2px 0}.so{color:#1f5f8b;font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}.y{display:flex;gap:8px;padding-left:14px}.y+.y,.y+.hb+.y{margin-top:8px!important}.y>b{flex:none;width:1.3em}.y>span{flex:1;min-width:0}.sao{font-style:normal;color:#c9761a;margin-left:5px}
.ghi{font-size:15px;color:#8a6410;background:#fff8e6;border-radius:6px;padding:4px 10px;margin:6px 0!important}
.ch{font-size:18px;color:#b23a72;border-top:2px solid #f0d3e0;padding-top:10px;margin:26px 0 12px}
.nut{text-align:center}.nut button{margin:3px 4px;font:bold 15px Arial,sans-serif;color:#fff;background:#1f5f8b;border:0;border-radius:8px;padding:9px 18px;cursor:pointer}.nut button:not(.on){color:#1f5f8b;background:#e6eff6}.chu{color:#4b5a69;font-size:15.5px;line-height:1.5}
.tong,.chuoi{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.45}.tong{margin:0 0 10px}.tong td,.tong th,.chuoi td,.chuoi th{border:1px solid #cfdde9;padding:5px 8px;text-align:left;vertical-align:top}.tong th,.chuoi th{background:#eef4f9;color:#1f3a5f}.tong .mh td{background:#1f3a5f;color:#fff;font-weight:bold}.tong a,.chuoi a,.nhan a{color:#1f5f8b;text-decoration:none}
.chuoi{margin:0 0 26px}.chuoi td:first-child{font-weight:bold;color:#b23a72;text-align:center}.chuoi td:nth-child(3){width:25%}.chuoi td:last-child{text-align:center;font-weight:bold;width:52px}.chuoi .day{font-weight:bold}.chuoi .khac,.chuoi .khac a{color:#6c7a88}.chuoi .mot td{background:#fff8e6}.chuoi .ko td{background:#fde8e8}tr:target td{outline:2px solid #b23a72}
.nhan{margin-left:auto;flex:none;font:bold 12.5px/1.5 Arial,sans-serif;text-align:right;width:104px;padding-top:4px}.nhan a,.nhan u{display:block}.nhan a{color:#b23a72}.nhan a.mo{color:#8a6410}.nhan u{text-decoration:none;color:#6c7a88}
.bai{display:flex;flex-direction:column}.bai>.hb{align-self:center}.bai>.de{order:-2}.bai>.hb:first-child{order:-1}
.hs .chuoi,.hs .nhan,.hs .d,.hs .ghi,.kh .bai .hb,.dc{display:none}.kh .dc{display:block}
.hs .bai{display:flow-root}.hs .bai>.hb{float:right;clear:right;width:270px;margin:2px 0 8px 22px}
.dc figure{display:inline-block;vertical-align:top;width:23%;margin:0 2% 18px 0;break-inside:avoid}.dc figure:nth-child(4n){margin-right:0}.dc>div{font-size:0}.dc figcaption{font:bold 15px "Times New Roman",serif;color:#1f5f8b}.dc svg{display:block;width:100%;height:auto;max-height:170px}
@media screen and (max-width:640px){h1.phan{display:block;font-size:20px;padding:14px 16px}h1.phan span{display:inline-block;font-size:13px;margin-bottom:8px}.nh{flex-direction:column}.ct,.nb{white-space:normal}.tong,.chuoi{font-size:14px}.chuoi td,.tong td,.chuoi th,.tong th{padding:4px 5px}.hs .bai{display:flex}.hs .bai>.hb{margin:4px 0 8px}.dc figure,.dc figure:nth-child(4n){width:48%;margin-right:2%}.y{flex-wrap:wrap}.nhan{width:100%;text-align:left;padding:0 0 0 1.8em}.nhan a,.nhan u{display:inline;margin-right:10px}}
@page{size:A4;margin:18mm 16mm 18mm;@bottom-center{content:counter(page);font:11pt "Times New Roman"}}
@media print{body{max-width:none;padding:0;font-size:12pt;line-height:1.5}.nut{display:none}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}h1.phan{break-before:page;margin-top:0}.nh,h1.phan,.ch{break-after:avoid}.nh,.de,.y,.hb,tr{break-inside:avoid}.de{break-after:avoid}.nh figure{width:46mm}.hs .bai{break-inside:avoid}.hs .bai>.hb{width:62mm;margin-left:6mm}}
</style></head><body><h1 class="bia">SÁCH BÀI TẬP HÌNH 8 — HỌC KÌ 2</h1><p class="phu">Tam giác đồng dạng và định lí Pythagore · ${tong.bai} bài, ${tong.y} ý, ${NHOM.length} nhóm · đề từ năm học 2024–2025 trở đi · <i class="sao">★</i> ý nâng cao</p>
<p class="nut"><button type="button" data-ban="" class="on">Bản duyệt</button><button type="button" data-ban="hs kh">Bản học sinh</button></p><script>{const ds=[...document.querySelectorAll('.nut button')],doi=(b)=>{document.body.className=b.dataset.ban;ds.forEach((x)=>x.classList.toggle('on',x===b))};ds.forEach((b)=>b.onclick=()=>doi(b));const k=new URLSearchParams(location.search).get('ban');if(k)addEventListener('DOMContentLoaded',()=>{doi(ds[1]);if(k==='hinh')document.body.className='hs'})}</script>
<table class="tong"><tr><th>Nhóm</th><th></th><th>Bài</th><th class="d">Câu trong sổ tay</th><th class="d">Hỏi từ 2 lần</th><th class="d">Hỏi 1 lần</th></tr>${phan.map(({ m, ds }) => `<tr class="mh"><td>${m.id}</td><td colspan="2">${t(chu(ten(m)))}</td><td class="d" colspan="3"></td></tr>${ds.map(hang).join('')}`).join('')}<tr class="d"><td></td><td><b>Cả sách</b></td><td><b>${tong.bai} bài</b></td><td><b>${cau.size}</b></td><td><b>${tong.hai}</b></td><td><b>${tong.mot}</b></td></tr></table>
<p class="chu d">Bên phải mỗi ý là câu tương ứng trong sổ tay. <b>Từ câu …</b>: ý không có sẵn trong sổ tay nhưng làm được từ câu đó. Dòng nền vàng trong bảng: mới có một ý hỏi lại. Số bài màu xám nằm ở nhóm khác.</p>
${phan.map(({ m, ds }) => `<h1 class="phan"><span>MÔ HÌNH ${m.id}</span><b>${t(chu(ten(m)))}</b></h1>${ds.map(raNhom).join('\n')}`).join('\n')}${raDoiChieu()}</body></html>`
for (const id of NHOM.flatMap((n) => n.bai.flatMap((b) => b.hinh))) { const l = kiemSvg(HINH[id]); if (l.length) loiHinh.push(`${id}: ${JSON.stringify(l).slice(0, 170)}`) }
if (process.argv[2]) for (const b of NHOM.flatMap((n) => n.bai)) console.log(`${b.so} [${b.id}] ${sach(b.gt)}\n${b.y.map((y) => `  ${y.ten}) ${sach(y.chu)}  {${y.nhan}${y.sao ? ' ★' : ''}}`).join('\n')}`)
fs.writeFileSync(join(GOC, 'reports/sach-bai-tap-hinh-8-hk2.html'), html)
console.log(JSON.stringify(tong), '· ý ghép', moiY.filter((y) => y.cau.length).length, '· mở rộng', moiY.filter((y) => !y.cau.length && y.mo.length).length, '· khác', moiY.filter((y) => !y.cau.length && !y.mo.length).length, '·', NHOM.map((n) => n.id + ' ' + n.bai.length).join(' '))
console.log(loiHinh.length ? 'HÌNH:\n' + loiHinh.join('\n') : 'hình: 0 lỗi')
