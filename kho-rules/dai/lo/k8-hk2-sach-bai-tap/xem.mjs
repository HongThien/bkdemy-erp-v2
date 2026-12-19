// Dựng SÁCH BÀI TẬP ĐẠI SỐ 8 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b.6). Chỉ đọc file, không đụng DB.
// node kho-rules/dai/lo/k8-hk2-sach-bai-tap/xem.mjs → reports/sach-bai-tap-dai-8-hk2.html. Câu đã chọn: chon.mjs · bảng, biểu đồ kẻ lại: sua.mjs · nối câu với dạng: dang-so.mjs
import fs from 'node:fs'
import katex from 'katex'
import { CAY, DEM, DE, M, MAU as CAU_MAU, dai, ngan } from './dang-so.mjs'
import { TONG, BO } from './chon.mjs'
import { SACH, IN_LAI } from './them.mjs'
import { SUA, BD, DU_CHU } from './sua.mjs'
import { chuan, trong } from './chuan.mjs'
const MAU = { 1: '#2f7d5b', 2: '#1f6fa8', 3: '#a03468', 4: '#b8650f', 5: '#5b4a8a' }, loi = []
const tach = (s) => s.split(' ').filter(Boolean)
// ── Xếp bài, đánh số liên tục
let so = 0; const BAI = []
const them = (m, d, p) => { const x = M.get(dai(m)); if (!x) throw Error('không có câu ' + m); const b = { so: ++so, m, x, d, p }; BAI.push(b); return b }
const phan = CAY.map((p) => ({ ...p, muc: p.muc.map((k) => (k.loai === 'dang' ? { ...k, bai: (SACH[k.so] ?? (loi.push('thiếu dạng ' + k.so), [])).map((m) => them(m, k.so, p.so)) } : k)), tong: tach(TONG[p.so]).map((m) => them(m, null, p.so)) }))
// ── Nguồn: ưu tiên đề thi, sau mới tới đề cương
const noiRa = (c) => { const d = c.de_thi.map((x) => DE.get(x)).filter(Boolean).sort((a, b) => a.loai.startsWith('dc') - b.loai.startsWith('dc'))[0]; if (!d) { loi.push('thiếu nguồn ' + c.ma_cau); return 'đề Hà Nội' }
  const n = d.ten.match(/(20\d\d)\s*[-–]\s*(20\d\d)/); if (!n) loi.push('thiếu năm ' + d.ten)
  return `${d.ten.split(' — ').pop().replace(/^Đề .*? trường /, '').replace(/^Đề .*? phòng (?=GD)/, 'Phòng ').replace('Phòng Giáo dục và Đào tạo', 'Phòng GD&ĐT').replace(', đề luyện của Nhóm Toán 8', '').replace('Ban Mai School', 'Trường Ban Mai').replace(' & THPT', ' và THPT').replace(/ – Hà Nội$/, '').replace('Bình Khiêm', 'Bỉnh Khiêm').replace(/\s*\(.*?\)/g, '').replace(/, (quận|huyện|phường|Tây Hồ|Long Biên|Hà Nội|Phòng).*$/, '').replace(/^Trường (?=THCS|THPT)/, '').trim()}, ${n?.slice(1).join(' – ')}` }
// ── Chữ và công thức
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const gian = (p) => p.replace(/\\cdot|\\times/g, '.').replace(/\{,\}/g, ',').replace(/(?<=\d),(?=\d)/g, '{,}').replace(/\\frac/g, '\\dfrac').replace(/(?<=[\w)}\]])\s*\.\s*(?=[\w(\\[{])/g, '{\\,.\\,}').replace(/\\ldots|\\dots/g, '...')
// Ngoặc tròn bọc phân số ⇒ ngoặc cao bằng phân số
const ngoacCao = (p) => { if (!p.includes('\\dfrac')) return p; const c = [], r = [...p]; r.forEach((x, i) => { if (x === '(') c.push(i); else if (x === ')' && c.length) { const j = c.pop(); if (p.slice(j, i).includes('\\dfrac') && !/\\(left|right|big+[lr]?)\s*$/i.test(p.slice(0, j)) && !/\\(left|right|big+[lr]?)\s*$/i.test(p.slice(0, i))) { r[j] = '\\left('; r[i] = '\\right)' } } }); return r.join('') }
const ct = (p) => { try { return `<span class="ct">${katex.renderToString(ngoacCao(gian(p)), { throwOnError: true, strict: false, output: 'html' })}</span>` } catch (x) { loi.push('công thức ' + p + ' ' + x.message); return p } }
const ngoac = (s) => { let k = 0; return s.replace(/"/g, () => (k++ % 2 ? '”' : '“')).replace(/\( (?=\S)/g, '(').replace(/\$,\$/g, '$, $') }
const t = (s) => ngoac(s).split('$').map((p, i) => (i % 2 ? ct(p) : e(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/ ([;,.:?])/g, '$1').replace(/(\d),(\d)/g, '$1,$2'))).join('')
  .replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)”]+)/g, '<span class="nb">$1$2</span>').replace(/([(“])(<span class="(?:nb|ct)">)/g, '$2$1')
const bang = (d) => { const h = d.map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim())).filter((r) => !r.every((x) => /^:?-{2,}:?$/.test(x))), n = Math.max(...h.map((r) => r.length)); return `<div class="kb"><table class="sl">${h.map((r) => `<tr>${r.map((x, i) => `<td${r.length < n && i === r.length - 1 && r.length === 1 ? ` colspan="${n}"` : ''}>${t(x)}</td>`).join('')}</tr>`).join('')}</table></div>` }
const than = (b) => {
  const s = chuan(b.m, SUA[b.m] ?? b.x.de, !!BD[b.m]).replace(/\r/g, '').replace(/\*\*Ghi chú:\*\*[^\n]*(\n|$)/g, ''); if (/\[Hình|\.\.\.\s*$|Hình \d/.test(s)) loi.push(`Bài ${b.so} (${b.m}) còn nhắc hình: ${s.slice(0, 80)}`)
  const d = s.split('\n').map((x) => x.trim()).filter(Boolean), ra = []
  for (let i = 0; i < d.length; i++) {
    if (d[i][0] === '|') { const k = []; while (d[i]?.[0] === '|') k.push(d[i++]); i--; ra.push(bang(k)) }
    else if (d[i] === '[[0]]') { if (!BD[b.m]) loi.push('thiếu biểu đồ ' + b.m); ra.push(`<div class="bd">${BD[b.m]}</div>`) }
    else { const y = d[i].match(/^\(?([a-i]|[1-9]|(?:1\d|iii?)(?=\))|[A-H])([).:])\s*(.*)$/); ra.push(y ? `<p class="y"><b>${y[1]}${y[2] === ':' ? ':' : ')'}</b><span>${t(y[3])}</span></p>` : `<p>${t(d[i])}</p>`) }
  }
  // Từ 4 ý ngắn liền nhau trở lên: xếp hai cột cho đỡ dài
  const ngan2 = (x) => /^<p class="y">/.test(x ?? '') && x.replace(/<annotation[\s\S]*?<\/annotation>|<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, '').replace(/<[^>]+>/g, '').length <= 34, r = []
  for (let i = 0; i < ra.length; ) { let j = i; while (ngan2(ra[j])) j++; if (j - i >= 4) { r.push(`<div class="yy">${ra.slice(i, j).join('')}</div>`); i = j } else r.push(ra[i++]) }
  return r.join('')
}
const doDai = (s) => s.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b)).replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\[a-zA-Z]+|[${}\\^_]/g, '').replace(/[=+<>]|(?<=\S)-(?=\S)/g, ' = ').length // dấu phép tính có khe hai bên
const pa = (x) => { if (!x.lua_chon) return ''; const l = Object.values(x.lua_chon).map((s) => (/\\text\{ chấm\}/.test(s) ? s.replace(/\$/g, '').replace(/\\text\{ chấm\}/g, ' chấm').replace(/\\([{}])/g, '$1').replace('=', ' = ') : s).trim().replace(/[.;,]$/, '')), k = Math.max(...l.map(doDai)); return `<div class="pa c${k <= 14 && !l.some((s) => /[A-Z]{2} ?= ?[A-Z]{2} ?=/.test(s)) ? 4 : k <= 42 ? 2 : 1}">${l.map((s, i) => `<span><b>${'ABCD'[i]}.</b> <i>${t(s.split('$').map((p, j) => (j % 2 ? trong(p, /chữ nhật/.test(x.de)).replace(/\(m\)/, '(\\text{m})') : p)).join('$').replace(/\$(\d[A-Z])\$/g, '$1'))}</i></span>`).join('')}</div>` }
const raBai = (b) => `<article class="bai" id="b${b.so}"><p class="dau"><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(noiRa(b.x))})</span><em class="nhan">${b.x.so.map((d) => `<a href="#d${d.replace(/\./g, '-')}">${d}</a>`).join('')}<u>${ngan(b.x.ma_cau)}</u></em></p>${than(b)}${pa(b.x)}</article>`
// ── Bảng phủ đầu nhóm
const TRONG = {}; for (const d of Object.keys(DEM)) TRONG[d] = BAI.filter((b) => b.x.so.includes(d)).map((b) => b.so)
const khoang = (l) => (l.length ? (l.length > 1 ? `${l[0].so} – ${l.at(-1).so}` : l[0].so) : '')
const ghiChu = (d) => (d.bai.length ? (d.bai.some((b) => IN_LAI.has(b.m)) ? 'Đề Hà Nội chỉ có một câu, câu này đã giải mẫu trong sổ tay' : '') : TRONG[d.so].length ? 'Đề Hà Nội không hỏi riêng; dạng này nằm trong ' + TRONG[d.so].slice(0, 12).map((n) => 'Bài ' + n).join(', ') : 'Đề Hà Nội chưa có câu nào cho dạng này')
const dem = (k) => { const d = DEM[k]; return [d.gk, d.ck, d.dc].map((v) => `<td class="n">${v || '–'}</td>`).join('') }
const phu = (ds, p) => `<table class="phu-dang"><tr><th>Dạng</th><th></th><th>Bài</th><th class="n">Giữa kì</th><th class="n">Cuối kì</th><th class="n">Đề cương</th></tr>${ds.map((d) => `<tr><td>${d.so}</td><td><a href="#d${d.so.replace(/\./g, '-')}">${t(d.ten)}</a>${ghiChu(d) ? `<small>${ghiChu(d)}</small>` : ''}</td><td>${khoang(d.bai)}</td>${dem(d.so)}</tr>`).join('')}</table>`
const raPhan = (p) => { const r = [`<section style="--m:${MAU[p.so]}"><h1 class="phan" id="p${p.so}"><span>PHẦN ${p.so}</span><b>${e(p.ten)}</b></h1>`]
  p.muc.forEach((k, i) => {
    if (k.loai === 'cd') r.push(`<h2 class="chuyen-de"><small>Chuyên đề</small><b>${t(k.ten)}</b></h2>`)
    else if (k.loai === 'nhom') { const ds = []; for (let j = i + 1; p.muc[j]?.loai === 'dang'; j++) ds.push(p.muc[j]); k.ds = ds; r.push(`<h3 class="muc" id="n${k.so.replace('.', '-')}"><span>${k.so}</span><b>${t(k.ten)}</b></h3>${phu(ds)}`) }
    else r.push(`<h4 class="dang" id="d${k.so.replace(/\./g, '-')}"><span>${k.so}</span><b>${t(k.ten)}</b></h4>${k.bai.map(raBai).join('')}${k.bai.length ? '' : `<p class="ghi">${ghiChu(k)}.</p>`}`)
  })
  if (p.tong.length) r.push(`<h3 class="muc th" id="th${p.so}"><span>Tổng hợp</span><b>Bài tổng hợp Phần ${p.so}</b></h3>${p.tong.map(raBai).join('')}`)
  return r.join('\n') + '</section>' }
const than1 = phan.map(raPhan).join('\n')
const q = (f) => BAI.filter(f).length
const bangTong = `<table class="tong"><tr><th>Nhóm</th><th></th><th class="n">Số dạng</th><th>Bài</th></tr>${phan.map((p) => `<tr class="mh" style="--m:${MAU[p.so]}"><td>${p.so}</td><td colspan="2"><a href="#p${p.so}">${e(p.ten)}</a></td><td>${khoang(BAI.filter((b) => b.p === p.so))}</td></tr>${p.muc.filter((k) => k.loai === 'nhom').map((k) => `<tr><td>${k.so}</td><td><a href="#n${k.so.replace('.', '-')}">${t(k.ten)}</a></td><td class="n">${k.ds.length}</td><td>${khoang(k.ds.flatMap((d) => d.bai))}</td></tr>`).join('')}${p.tong.length ? `<tr><td></td><td><a href="#th${p.so}">Bài tổng hợp</a></td><td></td><td>${khoang(p.tong)}</td></tr>` : ''}`).join('')}</table>`
const KD = 'node_modules/katex/dist/', css = fs.readFileSync(KD + 'katex.min.css', 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(KD + f).toString('base64')}) format("woff2")`)
const nDang = Object.keys(DEM).length
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập Đại số 8 học kì 2</title><style>${css}${fs.readFileSync('kho-rules/dai/lo/k8-hk2-sach-bai-tap/trang.css', 'utf8')}</style></head><body><h1 class="bia">SÁCH BÀI TẬP ĐẠI SỐ 8 — HỌC KÌ 2</h1><p class="phu">${so} bài · ${nDang} dạng, xếp đúng thứ tự sổ tay · đề Hà Nội từ năm học 2023 – 2024</p>
<p class="nut"><button type="button" data-ban="" class="on">Bản duyệt</button><button type="button" data-ban="hs">Bản học sinh</button></p><script>{const ds=[...document.querySelectorAll('.nut button')],doi=b=>{document.body.className=b.dataset.ban;ds.forEach(x=>x.classList.toggle('on',x===b))};ds.forEach(b=>b.onclick=()=>doi(b));if(new URLSearchParams(location.search).get('ban'))addEventListener('DOMContentLoaded',()=>doi(ds[1]))}</script>
${bangTong}<p class="chu d">Góc phải mỗi bài là mã dạng và mã câu trong kho; bài hỏi nhiều dạng được đặt ở dạng học sau cùng. Bảng đầu mỗi nhóm đếm số lần đề giữa kì, cuối kì và đề cương của Hà Nội hỏi từng dạng.</p>
${than1}</body></html>`
// ── Kiểm
const th = new Map(); for (const b of BAI) { if (th.has(b.x.ma_cau)) loi.push('trùng câu ' + b.m); th.set(b.x.ma_cau, 1); if (BO.has?.(b.m) || BO.includes?.(b.m)) loi.push('câu đã bỏ ' + b.m); if (CAU_MAU.has(b.x.ma_cau) && !IN_LAI.has(b.m)) loi.push('đã là câu mẫu ' + b.m); if ((b.x.co_hinh || b.x.anh_de) && !BD[b.m] && !DU_CHU.has(b.m)) loi.push('câu có hình ' + b.m); if (b.d && b.x.so.at(-1) !== b.d) loi.push(`${b.m} đặt ở ${b.d}, dạng cuối ${b.x.so.at(-1)}`) }
fs.writeFileSync('reports/sach-bai-tap-dai-8-hk2.html', html)
const it = phan.flatMap((p) => p.muc.filter((k) => k.loai === 'dang' && k.bai.length < 3).map((k) => `${k.so}:${k.bai.length}/${DEM[k.so].cau}`))
console.log(`${so} bài · ${nDang} dạng · trắc nghiệm ${q((b) => b.x.lua_chon)} · biểu đồ ${q((b) => BD[b.m])} · mỗi Phần ${phan.map((p) => q((b) => b.p === p.so)).join(' / ')} · tổng hợp ${phan.map((p) => p.tong.length).join(' / ')}`)
console.log('Dạng dưới 3 bài (đã chọn/có trong đề):', it.join(' ')); console.log(loi.length ? '⚠ ' + loi.join('\n⚠ ') : 'Không lỗi')
