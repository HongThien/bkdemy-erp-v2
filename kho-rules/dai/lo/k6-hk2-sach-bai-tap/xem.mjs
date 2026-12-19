// Dựng SÁCH BÀI TẬP ĐẠI SỐ 6 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b.6), khuôn chép từ ../k7-hk2-sach-bai-tap/xem.mjs. Chỉ đọc file, không đụng DB.
// node kho-rules/dai/lo/k6-hk2-sach-bai-tap/xem.mjs → reports/sach-bai-tap-dai-6-hk2.html. Câu đã chọn: chon.mjs · bảng, biểu đồ, đề viết lại: sua.mjs · sửa chữ: chuan.mjs
import fs from 'node:fs'
import katex from 'katex'
import { CAU, CAY, PHAN, sachDe, tenTruong } from '../k6-hk2-so-tay/ghep.mjs'
import { CHON, TONG, IN_LAI } from './chon.mjs'
import { SUA, BD, CHEN } from './sua.mjs'
import { chuan } from './chuan.mjs'
import { MAU as CAU_MAU, BO, deSach, dangCuoi, thuDap } from './may.mjs'
const THU = 'kho-rules/dai/lo/', SACH = JSON.parse(fs.readFileSync(THU + 'k6-hk2-nguon/sach.json', 'utf8')), MAU = { 1: '#2f7d5b', 2: '#1f6fa8', 3: '#a03468' }, loi = [], SO = new Map(CAY.map((d) => [d.ma, d.so]))
const tach = (s) => s.split(' ').filter(Boolean), neo = (s) => s.replace(/\./g, '-')
// ── Xếp bài, đánh số liên tục
let so = 0; const BAI = [], them = (m, d, p) => { const x = CAU.get(m); if (!x) throw Error('không có câu ' + m); const b = { so: ++so, m, x, d, p }; BAI.push(b); return b }
const phan = [1, 2, 3].map((p) => {
  const cd = []
  for (const d of CAY.filter((d) => d.phan === p)) {
    if (cd.at(-1)?.ten !== d.cd) cd.push({ ten: d.cd, nhom: [] })
    const c = cd.at(-1); if (c.nhom.at(-1)?.so !== d.nso) c.nhom.push({ so: d.nso, ten: d.nhom, dang: [] })
    c.nhom.at(-1).dang.push({ so: d.so, ten: d.ten, bai: tach(CHON[d.so]).map((m) => them(m, d.so, p)) })
  }
  return { so: p, ten: PHAN[p], cd, tong: tach(TONG[p]).map((m) => them(m, null, p)) }
})
// đếm số lần đề Hà Nội hỏi từng dạng (mỗi nơi ra đề một lần)
const DEM = Object.fromEntries(CAY.map((d) => [d.so, { cau: 0, GK2: 0, CK2: 0, DC: 0 }]))
for (const q of CAU.values()) for (const m of q.dangs) { const d = DEM[SO.get(m)]; if (!d) continue; d.cau++; for (const n of q.nguon_ds?.length ? q.nguon_ds : [q]) d[n.loai === 'DC' ? 'DC' : n.ki]++ }
// ── Nguồn: ưu tiên đề thi, rồi trường không dùng Cánh Diều (như sổ tay)
const noiRa = (c) => { const h = (n) => (n.loai === 'DC' ? 2 : 0) + (SACH[n.id.split('.')[0]]?.sach === 'Cánh Diều' ? 1 : 0), n = [...(c.nguon_ds?.length ? c.nguon_ds : [c])].sort((a, b) => h(a) - h(b))[0]; return `${tenTruong(n.truong)}, ${n.nam.replace('-', ' – ')}` }
// ── Chữ và công thức
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const gian = (p) => p.replace(/\\cdot|\\times/g, '.').replace(/\{,\}/g, ',').replace(/(?<=\d),(?=\d)/g, '{,}').replace(/\\frac/g, '\\dfrac').replace(/\\ m\^2/g, '\\text{ m}^2').replace(/(?<=[\w)}\]%])\s*\.\s*(?=[\w(\\[{])/g, '{\\,.\\,}').replace(/(?<=[\w)}]) ?\\dots ?(?=\s*(\d|\\left|\\dfrac|\())/g, '\\,\\dots\\,')
const ct = (p) => { try { return `<span class="ct">${katex.renderToString(gian(p), { throwOnError: true, strict: false, output: 'html' })}</span>` } catch (x) { loi.push('công thức ' + p + ' ' + x.message); return p } }
const ngoac = (s) => { let k = 0; return s.replace(/"/g, () => (k++ % 2 ? '”' : '“')).replace(/\( (?=\S)/g, '(').replace(/[‹›]/g, '') }
const t = (s) => ngoac(s).split('$').map((p, i) => (i % 2 ? ct(p) : e(p).replace(/ ([;,.:?])/g, '$1'))).join('')
  .replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)”]+)/g, '<span class="nb">$1$2</span>').replace(/([(“])(<span class="(?:nb|ct)">)/g, '$2$1')
const bang = (d) => `<div class="kb"><table class="sl${/^\| \$?\d/.test(d[0]) ? ' so' : ''}">${d.map((r) => `<tr>${r.replace(/^\||\|$/g, '').split('|').map((x) => `<td>${t(x.trim())}</td>`).join('')}</tr>`).join('')}</table></div>`
const doDai = (s) => s.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b)).replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\[a-zA-Z]+|[${}\\^_]/g, '').replace(/[=+<>]|(?<=\S)-(?=\S)/g, ' = ').length // dấu phép tính có khe hai bên
const pa = (l) => { l = l.map((s) => s.replace(/\s*[.;,]\s*$/, '')); const k = Math.max(...l.map(doDai)); return `<div class="pa c${k <= 15 ? 4 : k <= 42 ? 2 : 1}">${l.map((s, i) => `<span><b>${'ABCD'[i]}.</b> <i>${t(s)}</i></span>`).join('')}</div>` }
// đề đem in: đề viết lại (số trong ô bảng để chữ thường) hoặc đề gốc đã sửa chữ, kèm chỗ đặt biểu đồ
export const deIn = (m) => {
  let s = SUA[m] ? sachDe(SUA[m].replace(/‹(\d+)›/g, '‹$1›'), '') : chuan(m, deSach(m))
  if (CHEN.has(m)) s = /\na[)/]/.test(s) ? s.replace(/\n(?=a[)/])/, '\n[[BD]]\n') : s + '\n[[BD]]'
  return s.replace(/‹\$?([\d\\,]+)\$?›/g, (k, a) => a.replace(/\\,/g, ''))
}
const than = (b) => {
  const s = deIn(b.m), d = s.split('\n').map((x) => x.trim()).filter(Boolean), ra = []
  if (/\[Hình|Hình \$?\d|hình (bên|vẽ|trên|dưới)/i.test(s)) loi.push(`Bài ${b.so} (${b.m}) còn nhắc hình: ${s.slice(0, 120)}`)
  for (let i = 0; i < d.length; i++) {
    if (d[i][0] === '|') { const k = []; while (d[i]?.[0] === '|') k.push(d[i++]); i--; ra.push(bang(k)) }
    else if (/^A\. /.test(d[i]) && /^B\. /.test(d[i + 1] ?? '')) { const k = []; while (k.length < 4 && d[i]?.startsWith('ABCD'[k.length] + '. ')) k.push(d[i++].slice(3)); i--; if (k.length !== 4) loi.push(`${b.m} chỉ có ${k.length} phương án`); ra.push(pa(k)) }
    else if (d[i] === '[[BD]]') { if (!BD[b.m]) loi.push('thiếu biểu đồ ' + b.m); ra.push(`<div class="bd">${BD[b.m]}</div>`) }
    else { const y = d[i].match(/^\(?([a-h]|\$?[1-9]\$?)([).:,/])\s+(.*)$/); ra.push(y ? `<p class="y"><b>${y[1].replace(/\$/g, '')})</b><span>${t(y[3])}</span></p>` : /^[-+] /.test(d[i]) ? `<p class="y"><b>–</b><span>${t(d[i].slice(2))}</span></p>` : `<p>${t(d[i])}</p>`) }
  }
  return ra.join('')
}
const raBai = (b) => `<article class="bai" id="b${b.so}"><p class="dau"><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(noiRa(b.x))})</span><em class="nhan">${b.x.dangs.map((m) => SO.get(m)).filter(Boolean).map((d) => `<a href="#d${neo(d)}">${d}</a>`).join('')}<u>${b.m}</u></em></p>${than(b)}</article>`
// ── Bảng phủ đầu nhóm
const khoang = (l) => (l.length ? (l.length > 1 ? `${l[0].so} – ${l.at(-1).so}` : l[0].so) : '')
const ghiChu = (d) => (d.bai.some((b) => IN_LAI.has(b.m)) ? 'Đề Hà Nội chỉ có chừng này câu, đã giải mẫu trong sổ tay, in lại ở đây' : d.bai.length ? '' : 'Đề Hà Nội chưa có câu riêng')
const dem = (k) => [DEM[k].GK2, DEM[k].CK2, DEM[k].DC].map((v) => `<td class="n">${v || '–'}</td>`).join('')
const phu = (ds) => `<table class="phu-dang"><tr><th>Dạng</th><th></th><th>Bài</th><th class="n">Giữa kì</th><th class="n">Cuối kì</th><th class="n">Đề cương</th></tr>${ds.map((d) => `<tr><td>${d.so}</td><td><a href="#d${neo(d.so)}">${t(d.ten)}</a>${ghiChu(d) ? `<small>${ghiChu(d)}</small>` : ''}</td><td>${khoang(d.bai)}</td>${dem(d.so)}</tr>`).join('')}</table>`
const raDang = (d) => `<h4 class="dang gy" id="d${neo(d.so)}"><span>${d.so}</span><b>${t(d.ten)}</b></h4>${d.bai.map(raBai).join('')}`
const raNhom = (n) => `<h3 class="muc gy" id="n${neo(n.so)}"><span>${n.so}</span><b>${t(n.ten)}</b></h3>${phu(n.dang)}${n.dang.map(raDang).join('')}`
const raPhan = (p) => `<section style="--m:${MAU[p.so]}"><h1 class="phan" id="p${p.so}"><span>PHẦN ${p.so}</span><b>${e(p.ten)}</b></h1>${p.cd.map((c) => `<h2 class="chuyen-de"><small>Chuyên đề</small><b>${t(c.ten)}</b></h2>${c.nhom.map(raNhom).join('')}`).join('')}<h3 class="muc th gy" id="th${p.so}"><span>Tổng hợp</span><b>Bài tổng hợp Phần ${p.so}</b></h3>${p.tong.map(raBai).join('')}</section>`
const than1 = phan.map(raPhan).join('\n'), q = (f) => BAI.filter(f).length
const bangTong = `<table class="tong"><tr><th>Nhóm</th><th></th><th class="n">Số dạng</th><th>Bài</th></tr>${phan.map((p) => `<tr class="mh" style="--m:${MAU[p.so]}"><td>${p.so}</td><td colspan="2"><a href="#p${p.so}">${e(p.ten)}</a></td><td>${khoang(BAI.filter((b) => b.p === p.so))}</td></tr>${p.cd.flatMap((c) => c.nhom).map((n) => `<tr><td>${n.so}</td><td><a href="#n${neo(n.so)}">${t(n.ten)}</a></td><td class="n">${n.dang.length}</td><td>${khoang(n.dang.flatMap((d) => d.bai))}</td></tr>`).join('')}<tr><td></td><td><a href="#th${p.so}">Bài tổng hợp</a></td><td></td><td>${khoang(p.tong)}</td></tr>`).join('')}</table>`
const KD = 'node_modules/katex/dist/', css = fs.readFileSync(KD + 'katex.min.css', 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(KD + f).toString('base64')}) format("woff2")`)
// ô góp ý ở tiêu đề nhóm, dạng, bài tổng hợp: lưu trên máy người đọc, nút góc phải chép hết ra để dán cho Claude
const Y_KIEN = `<style>.yk{flex:none;margin-left:auto;font:13.5px Arial,sans-serif;color:#1f3a5f;background:#fff;border:1px solid #9fb0c3;border-radius:999px;padding:6px 13px;cursor:pointer}.yk.co{background:#fff3c4;border-color:#d9a400}.yk-o{display:block;width:100%;min-height:72px;margin:0 0 12px;padding:10px 12px;font:16px/1.45 Arial,sans-serif;border:1.5px solid #d9a400;border-radius:10px;background:#fffdf3}#yk-chep{position:fixed;right:16px;bottom:16px;z-index:9;font:bold 14.5px Arial,sans-serif;color:#fff;background:#1f3a5f;border:0;border-radius:999px;padding:12px 18px;box-shadow:0 3px 12px #0004;cursor:pointer}#yk-chep[hidden],.hs .yk,.hs .yk-o,.hs #yk-chep{display:none}@media print{.yk,.yk-o,#yk-chep{display:none!important}}</style>
<button id="yk-chep" type="button" hidden></button><script>(()=>{const K='sach-bai-tap-dai-6-hk2:y-kien';let L={};try{L=JSON.parse(localStorage.getItem(K))||{}}catch{}
const chep=document.getElementById('yk-chep'),ds=[...document.querySelectorAll('.gy')].map(h=>({h,k:h.id,ten:h.children[0].textContent+' '+h.children[1].textContent})),co=d=>(L[d.k]||'').trim();
const dem=()=>{const n=ds.filter(co).length;chep.hidden=!n;chep.textContent='Chép '+n+' ý kiến'};
for(const d of ds){const b=document.createElement('button');b.type='button';b.className='yk';let o;const ve=()=>{b.textContent=co(d)?'Đã ghi':'Góp ý';b.classList.toggle('co',!!co(d))};
const mo=()=>{o=document.createElement('textarea');o.className='yk-o';o.placeholder='Ý kiến cho '+d.ten+' (ghi số bài nếu cần)';o.value=L[d.k]||'';o.oninput=()=>{L[d.k]=o.value;try{localStorage.setItem(K,JSON.stringify(L))}catch{}ve();dem()};d.h.after(o)};
b.onclick=()=>{if(o){o.remove();o=null}else{mo();o.focus()}};ve();d.h.append(b);if(co(d))mo()}
chep.onclick=async()=>{const t='Ý kiến sách bài tập Đại 6 học kì 2\\n'+ds.filter(co).map(d=>d.ten+': '+co(d)).join('\\n');let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}chep.textContent=ok?'Đã chép, dán vào khung chat':'Không chép được';setTimeout(dem,2500)};dem()})()</script>`
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập Đại số 6 học kì 2</title><style>${css}${fs.readFileSync(THU + 'k6-hk2-sach-bai-tap/trang.css', 'utf8')}</style></head><body><h1 class="bia">SÁCH BÀI TẬP ĐẠI SỐ 6 — HỌC KÌ 2</h1><p class="phu">${so} bài · ${CAY.length} dạng, xếp đúng thứ tự sổ tay · toàn bộ là bài trong đề của các trường Hà Nội</p>
<p class="nut"><button type="button" data-ban="" class="on">Bản duyệt</button><button type="button" data-ban="hs">Bản học sinh</button></p><script>{const ds=[...document.querySelectorAll('.nut button')],doi=b=>{document.body.className=b.dataset.ban;ds.forEach(x=>x.classList.toggle('on',x===b))};ds.forEach(b=>b.onclick=()=>doi(b));if(new URLSearchParams(location.search).get('ban'))addEventListener('DOMContentLoaded',()=>doi(ds[1]))}</script>
${bangTong}<p class="chu d">Góc phải mỗi bài là mã dạng và mã câu trong kho; bài hỏi nhiều dạng được đặt ở dạng học sau cùng. Bảng đầu mỗi nhóm đếm số lần đề giữa kì, cuối kì và đề cương của Hà Nội hỏi từng dạng. Ghi ý kiến ở nút “Góp ý” cạnh tên nhóm, tên dạng.</p>
${than1}${Y_KIEN}</body></html>`
// ── Kiểm
const th = new Set(), chu = new Map(); let soDap = 0
for (const b of BAI) {
  if (th.has(b.m)) loi.push('trùng mã ' + b.m); th.add(b.m); if (BO.has(b.m)) loi.push('câu đã loại ' + b.m); if (CAU_MAU.has(b.m) && !IN_LAI.has(b.m)) loi.push('đã là câu mẫu ' + b.m)
  const s = deIn(b.m), k = s.replace(/[\s$.:;,]/g, '').toLowerCase(); if (chu.has(k)) loi.push(`trùng đề ${b.m} với ${chu.get(k)}`); chu.set(k, b.m)
  if (b.x.hinh && !BD[b.m] && !/^\|/m.test(s)) loi.push('câu có hình ' + b.m); if (b.d && dangCuoi(b.x).so !== b.d) loi.push(`${b.m} đặt ở ${b.d}, dạng cuối ${dangCuoi(b.x).so}`)
  if (/biểu đồ|bảng (sau|dưới)/i.test(s) && !/^\|/m.test(s) && !BD[b.m]) loi.push('nhắc bảng, biểu đồ ' + b.m + ': ' + s.slice(0, 90)); if ((s.match(/\$/g) ?? []).length % 2) loi.push('lẻ dấu $ ' + b.m)
  const { chon } = thuDap(s), da = (b.x.dap_an ?? '').trim(); if (/^[A-D]$/.test(da) && /^[A-D]$/.test(chon)) { soDap++; if (chon !== da) loi.push(`đáp án ${b.m}: máy ${chon}, kho ${da}`) }
}
fs.writeFileSync('reports/sach-bai-tap-dai-6-hk2.html', html)
console.log(`${so} bài · ${CAY.length} dạng · trắc nghiệm ${q((b) => /\nB\. /.test(deIn(b.m)))} · biểu đồ ${q((b) => BD[b.m])} · mỗi Phần ${phan.map((p) => q((b) => b.p === p.so)).join(' / ')} · tổng hợp ${phan.map((p) => p.tong.length).join(' / ')} · khớp đáp án kho ${soDap}`)
console.log('Nhóm dưới 27 bài:', phan.flatMap((p) => p.cd.flatMap((c) => c.nhom)).map((n) => [n.so, n.dang.flatMap((d) => d.bai).length]).filter((x) => x[1] < 27).map((x) => x.join(': ')).join(' · '))
console.log(loi.length ? '⚠ ' + loi.join('\n⚠ ') : 'Không lỗi')
