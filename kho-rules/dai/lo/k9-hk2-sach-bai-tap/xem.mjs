// Dựng SÁCH BÀI TẬP ĐẠI SỐ 9 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b.6). Chỉ đọc file, không đụng DB.
// node kho-rules/dai/lo/k9-hk2-sach-bai-tap/xem.mjs → reports/sach-bai-tap-dai-9-hk2.html
// Câu đã chọn: chon-p1|p2|p3|p4|p6.json (đề viết lại, đáp số, câu bỏ) và chon-p5.mjs, bài lấy thêm cho nhóm ít câu: them.mjs · hình: ve-p*.mjs · nối câu với dạng: dang-so.mjs
import fs from 'node:fs'
import katex from 'katex'
import { CAY, DEM, M, MAU as CAU_MAU, SACH, dai, ngan, thu } from './dang-so.mjs'
import { P5, TONG5 } from './chon-p5.mjs'
import { SUA, BO, GOP, DUNG_SAI } from './sua.mjs'
import { THEM } from './them.mjs'
const DAY = new URL('./', import.meta.url), co = (f) => fs.existsSync(new URL(f, DAY)), J = (f) => JSON.parse(fs.readFileSync(new URL(f, DAY), 'utf8')), loi = []
const MAU = { 1: '#2f7d5b', 2: '#1f6fa8', 3: '#a03468', 4: '#b8650f', 5: '#6a4aa3', 6: '#0f7f86' }
// ── Gom các tệp chọn câu
const CHON = {}, TONG = { 5: TONG5.map((c) => c[0]) }, DE = {}, LC = {}, VE = {}, DOI = {}, IN_LAI = new Set()
const ga = (o, n) => { for (const [k, v] of Object.entries(n ?? {})) o[dai(k)] = v }
for (const T of ['p1', 'p2', 'p3', 'p4', 'p6']) {
  if (!co(`chon-${T}.json`)) { loi.push('chưa có chon-' + T); continue }
  const c = J(`chon-${T}.json`); Object.assign(CHON, c.chon); TONG[T[1]] = Object.values(c.tong).flat(); ga(DE, c.de); ga(LC, c.lua_chon); ga(DOI, c.doi_dang); for (const m of c.in_lai ?? []) IN_LAI.add(dai(m))
  if (co(`de-${T}.json`)) { const d = J(`de-${T}.json`); ga(DE, d.de ?? d) }
}
for (const T of ['p1', 'p2', 'p3', 'p4', 'p6']) if (co(`ve-${T}.mjs`)) ga(VE, (await import(`./ve-${T}.mjs`)).VE)
for (const [d, l] of Object.entries(P5)) CHON[d] = l.map((c) => c[0])
for (const c of [...Object.values(P5).flat(), ...TONG5]) if (c[3]) DE[dai(c[0])] = c[3]
for (const [d, l] of Object.entries(THEM)) { CHON[d] = [...l.filter((c) => c[4]).map((c) => c[0]), ...(CHON[d] ?? []), ...l.filter((c) => !c[4]).map((c) => c[0])]; for (const c of l) { if (c[3]) DE[dai(c[0])] = c[3]; if (c[5]) LC[dai(c[0])] = c[5] } }
for (const o of [CHON, TONG]) for (const k in o) o[k] = o[k].filter((m) => !BO.includes(m))
const NGOAI = new Map([...J('them-kho.json'), ...J('p5-nguon.json')].map((x) => [x.id, x]))
const lay = (m) => { const id = dai(m), x = M.get(id) ?? NGOAI.get(id) ?? (/^S\d/.test(m) ? { id } : null); if (!x) throw Error('không có câu ' + m); return { ...x, so: DOI[id] ?? x.so ?? [], nguon: x.nguon ?? [], lua_chon: ((l) => (l && Object.keys(l).length !== 4 ? (/(^|\n)a\) /.test(DE[id] ?? '') || loi.push(`phương án lạ ${m}`), null) : l))(LC[id] ?? x.lua_chon) } }
// ── Xếp bài, đánh số liên tục
let so = 0; const BAI = []
const them = (m, d, p) => { const x = lay(m), b = { so: ++so, m, x, d, p }; BAI.push(b); return b }
const phan = CAY.map((p) => ({ ...p, ten: p.ten.replace('Y = AX²', 'y = ax²'), muc: p.muc.map((k) => (k.loai === 'dang' ? { ...k, bai: (CHON[k.so] ?? (loi.push('thiếu dạng ' + k.so), [])).map((m) => them(m, k.so, p.so)) } : { ...k })), tong: (TONG[p.so] ?? []).map((m) => them(m, null, p.so)) }))
// ── Nguồn "(trường, năm học)": ưu tiên đề thi, rồi trường không dùng Cánh Diều (như sổ tay); câu ngoài học kì 2 ghi rõ
const TRUONG = (s) => s.replace(/^.*?\bnăm( học)? 20\d\d\s*[-–]\s*20\d\d\s*/, '').replace(/^Đề minh hoạ thi vào lớp 10 Toán/, '').replace(/^\(.*?\)\s*/, '').replace(/^[—–\s]+/, '').replace(/\s*\(.*?\)/g, '').replace(/^Đề .*?—\s*/, '').replace(/^[Tt]rường (?=THCS|THPT|TH&|Archimedes|Nguyễn|M\.V|Phổ)/, '').split(/,| – Hà Nội/)[0].trim().replace(/^Đề .*?([Tt]rường |(?=phòng GD)|— (?=THCS|THPT))/, '').replace(/ · phần.*$/, '').replace(/\s*20\d\d\s*[-–]\s*20\d\d$/, '').replace(/^trường /, '').replace(/Phòng GD&ĐT/, 'phòng GD&ĐT').replace(/^\p{Ll}/u, (x) => x.toUpperCase())
const noiRa = (x) => {
  if (/^S\d/.test(x.id)) return 'câu BKdemy soạn thêm'; if (!x.nguon.length) return 'câu của BKdemy'
  const hang = (n) => (n.loai === 'dc' ? 2 : 0) + (/Cánh/.test(SACH.get(n.ten) ?? '') ? 1 : 0), n = [...x.nguon].sort((a, b) => hang(a) - hang(b))[0], nam = n.ten.match(/(20\d\d)\s*[-–]\s*(20\d\d)/)?.slice(1) ?? (n.nam ? [n.nam, n.nam + 1] : [])
  const truong = n.ten.match(/bộ đề minh hoạ (quận [^)]+)/) ? 'Đề minh hoạ ' + RegExp.$1 : TRUONG(n.ten); if (!truong || truong.length > 60 || /^Đề (?!minh hoạ quận)|Toán/.test(truong)) loi.push(`nguồn lạ ${x.id}: "${truong}" ← ${n.ten}`)
  // năm học chưa tới (kho ghi 2027-2028 cho đề Chương Mỹ 1) là ghi nhầm ⇒ chỉ in tên trường, không đoán năm
  return [truong, +nam[0] > 2026 ? '' : nam.join(' – '), M.has(x.id) ? '' : /Toán 8/.test(n.ten) ? 'Toán 8' : 'học kì 1'].filter(Boolean).join(', ')
}
// ── Chữ và công thức
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const gian = (p) => p.replace(/\\cdot|\\times/g, '.').replace(/\{,\}/g, ',').replace(/(?<=\d),(?=\d)/g, '{,}').replace(/\\frac/g, '\\dfrac').replace(/\\d?dfrac/g, '\\dfrac').replace(/(?<=[\w)}\]])\s*\.\s*(?=[\w(\\[{])/g, '{\\,.\\,}').replace(/\\ldots|\\dots/g, '...').replace(/(?<!arraystretch\{[\d.]+\})\\begin\{array\}/g, '\\def\\arraystretch{1.35}$&')
const ct = (p) => { try { return `<span class="ct">${katex.renderToString(gian(p), { throwOnError: true, strict: false, output: 'html' })}</span>` } catch (x) { loi.push('công thức ' + p + ' ' + x.message); return p } }
const ngoac = (s) => { let k = 0; return s.replace(/\$\$/g, '$').replace(/"/g, () => (k++ % 2 ? '”' : '“')).replace(/\( (?=\S)/g, '(').replace(/\$,\$/g, '$, $') }
const t = (s) => ngoac(s).split('$').map((p, i) => (i % 2 ? ct(p) : e(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/ ([;,.:?])/g, '$1'))).join('')
  .replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)”]+)/g, '<span class="nb">$1$2</span>').replace(/([(“])(<span class="(?:nb|ct)">)/g, '$2$1')
const bang = (d) => { const h = d.map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim())).filter((r) => !r.every((x) => /^:?-{2,}:?$/.test(x))), n = Math.max(...h.map((r) => r.length)); return `<div class="kb"><table class="sl${n > 12 ? ' hep' : ''}${h.some((r) => /\p{L}{2}|\$/u.test(r[0])) ? ' co' : ''}">${h.map((r) => `<tr>${r.map((x) => `<td${r.length < n && r.length === 1 ? ` colspan="${n}"` : ''}>${t(x)}</td>`).join('')}</tr>`).join('')}</table></div>` }
// Chuẩn chữ của đề: bỏ câu lệnh thừa, tên lớp chữ đứng, m là tham số thì nghiêng, đơn vị chữ đứng và không rời khỏi số khi xuống dòng
const DV = '(?:km/h|m/s|km|cm|dm|m|kg|g)', DV2 = /^((?:[A-Z]\s*=)?[\d\s.,{}\\]*?)(?:\\,|\\ |\s)*(?:\\text\{\s*)?(c|d|k)?m\s*\}?\^\{?([23])\}?([.;,]?)$/
const chuan = (s) => s.replace(/\$(\d{1,2}[A-H]\d?)\$/g, '$1').replace(/^Giải bài toán[^:.]*?phương trình[^:.]*[:.]\s*/, '').split('$').map((p, i, l) => {
  if (i % 2) return p.replace(DV2, (m, so, u, k, c) => (!/\d/.test(so) && !/\d\s*$/.test(l[i - 2] ?? '') ? m : so.trim() + (so.trim() ? '\\ ' : '') + '\\text{' + (u ?? '') + 'm}^' + k + c))
  if (i && /\d\s*$/.test(l[i - 1]) && RegExp('^ ' + DV + '(?![\\p{L}\\d])', 'u').test(p)) p = '\u00a0' + p.slice(1)
  return p.replace(/(Tìm|tìm|của|mọi|để|số|theo|trị|định|với|Với) m(?=[\s.,;:?)]|$)/g, (_, a) => a + ' $m$').replace(/ẩn x(?= )/g, 'ẩn $x$').replace(/([(,] ?)([mx]) là /g, '$1$$$2$$ là ').replace(/(?<!\p{L})(Oxy|Ox|Oy)(?!\p{L})/gu, '$$$1$$').replace(RegExp('(\\d)\\s?(' + DV + ')(?![\\p{L}\\d])', 'gu'), '$1\u00a0$2').replace(/ PT(?= )/g, ' phương trình').replace(/Iphone/g, 'iPhone')
}).join('$').replace(/(\\text\{(?:c|d|k)?m\}\^[23][.;,]?)\$/g, '$1$').replace(/(\d)\$ \$(\\text\{)/g, '$1\\ $2')
// số từ 10 000 trở lên: tách lớp nghìn bằng khoảng cách nhỏ (đề gốc viết liền hoặc viết dấu chấm)
const lop = (s, g) => s.replace(/\B(?=(\d{3})+$)/g, g)
const nghin = (s) => s.split('$').map((p, i) => { const g = i % 2 ? '\\,' : '\u202f'; return p.replace(/(?<![\d.,{}])\d{1,3}(?:\.\d{3})+(?![\d.,]*\d)/g, (m) => lop(m.replace(/\./g, ''), g)).replace(/(?<![\d.,{}])\d{5,}(?![\d{}])/g, (m) => lop(m, g)) }).join('$')
const deCua = (b) => { let s = DE[b.x.id] ?? b.x.de; if (!s) { loi.push('thiếu đề ' + b.m); return '' } for (const [cu, moi] of SUA[b.m] ?? []) { if (!s.includes(cu)) loi.push(`sửa ${b.m} không thấy: ${cu}`); s = s.replace(cu, () => moi) } if (DUNG_SAI.includes(b.m)) s = s.replace(/\n\s*a\)/, '\nXét tính đúng, sai của các khẳng định sau:\na)'); return nghin(chuan(GOP[b.m] ? GOP[b.m](s) : s)) }
const than = (b) => {
  const s = deCua(b).replace(/\r/g, '').replace(/\$\^\{?\\circ\}?\$\s*C/g, '°C'), ve = VE[b.x.id]; if (/\[Hình|\.\.\.\s*$/.test(s) || (!ve && /hình (bên|dưới|vẽ)|biểu đồ (bên|dưới|sau)/i.test(s))) loi.push(`Bài ${b.so} (${b.m}) còn nhắc hình: ${s.slice(0, 90)}`)
  if ((s.match(/\$/g) ?? []).length % 2) loi.push('lẻ dấu $ ' + b.m)
  const d = s.split('\n').map((x) => x.trim()).filter(Boolean), ra = []
  for (let i = 0; i < d.length; i++) {
    if (d[i][0] === '|') { const k = []; while (d[i]?.[0] === '|') k.push(d[i++]); i--; ra.push(bang(k)) }
    else if (/^\[\[B[DĐ]\]\]$/.test(d[i])) { if (!ve) loi.push('thiếu hình ' + b.m); ra.push(`<div class="bd">${ve ?? ''}</div>`) }
    else { const y = d[i].match(/^\(?([a-l]|[1-9])([).:])\s+(.*)$/); ra.push(!y && /^\$?[A-Z]\$?\s*:/.test(d[i]) ? `<p class="bc">${t(d[i])}</p>` : y ? `<p class="y"><b>${y[1]}${y[2] === ':' ? ':' : ')'}</b><span>${t(y[3])}</span></p>` : `<p>${t(d[i])}</p>`) }
  }
  if (ve && !/\[\[B[DĐ]\]\]/.test(s)) loi.push('hình chưa đặt chỗ ' + b.m)
  return ra.join('')
}
const doDai = (s) => s.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b)).replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\[a-zA-Z]+|[${}\\^_]/g, '').replace(/[=+<>]|(?<=\S)-(?=\S)/g, ' = ').length
const pa = (x) => { if (!x.lua_chon) return ''; const l = Object.values(x.lua_chon).map((s) => nghin(chuan(String(s))).trim().replace(/^[A-D][.)]\s*/, '').replace(/[.;,]$/, '').replace(/[.;,]\$$/, '$')), k = Math.max(...l.map(doDai)); return `<div class="pa c${k <= 15 ? 4 : k <= 42 ? 2 : 1}">${l.map((s, i) => `<span><b>${'ABCD'[i]}.</b> <i>${t(s)}</i></span>`).join('')}</div>` }
const raBai = (b) => `<article class="bai" id="b${b.so}"><p class="dau"><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(noiRa(b.x))})</span><em class="nhan">${(b.x.so.length ? b.x.so : b.d ? [b.d] : []).map((d) => `<a href="#d${d.replace(/\./g, '-')}">${d}</a>`).join('')}<u>${/^S\d/.test(b.m) ? '' : ngan(b.x.id)}</u></em></p>${than(b)}${pa(b.x)}</article>`
// ── Bảng phủ đầu nhóm
const khoang = (l) => (l.length ? (l.length > 1 ? `${l[0].so} – ${l.at(-1).so}` : l[0].so) : '')
const ghiChu = (d) => (!DEM[d.so].cau ? 'Đề học kì 2 không hỏi riêng' : d.bai.some((b) => IN_LAI.has(b.x.id)) ? 'Đề ít câu, có câu đã giải mẫu trong sổ tay' : '')
const cot5 = (d) => [d.GK, d.CK, d.V10 + d.KS, d.DC]
const phu = (ds) => `<table class="phu-dang"><tr><th>Dạng</th><th></th><th>Bài</th><th class="n">Giữa kì</th><th class="n">Cuối kì</th><th class="n">Vào 10, khảo sát</th><th class="n">Đề cương</th></tr>${ds.map((d) => `<tr><td>${d.so}</td><td><a href="#d${d.so.replace(/\./g, '-')}">${t(d.ten)}</a>${ghiChu(d) ? `<small>${ghiChu(d)}</small>` : ''}</td><td>${khoang(d.bai)}</td>${cot5(DEM[d.so]).map((v) => `<td class="n">${v || '–'}</td>`).join('')}</tr>`).join('')}</table>`
const raPhan = (p) => { const r = [`<section style="--m:${MAU[p.so]}"><h1 class="phan" id="p${p.so}"><span>PHẦN ${p.so}</span><b>${e(p.ten)}</b></h1>`]
  p.muc.forEach((k, i) => {
    if (k.loai === 'cd') r.push(`<h2 class="chuyen-de"><small>Chuyên đề</small><b>${t(k.ten.replace(/\.$/, ''))}</b></h2>`)
    else if (k.loai === 'nhom') { const ds = []; for (let j = i + 1; p.muc[j]?.loai === 'dang'; j++) ds.push(p.muc[j]); k.ds = ds; r.push(`<h3 class="muc" id="n${k.so.replace('.', '-')}"><span>${k.so}</span><b>${t(k.ten.replace(/\.$/, ''))}</b></h3>${phu(ds)}`) }
    else r.push(`<h4 class="dang" id="d${k.so.replace(/\./g, '-')}"><span>${k.so}</span><b>${t(k.ten)}</b></h4>${k.bai.map(raBai).join('')}`)
  })
  if (p.tong.length) r.push(`<h3 class="muc th" id="th${p.so}"><span>Tổng hợp</span><b>Bài tổng hợp Phần ${p.so}</b></h3>${p.tong.map(raBai).join('')}`)
  return r.join('\n') + '</section>' }
const than1 = phan.map(raPhan).join('\n')
const q = (f) => BAI.filter(f).length
const bangTong = `<table class="tong"><tr><th>Nhóm</th><th></th><th class="n">Số dạng</th><th>Bài</th></tr>${phan.map((p) => `<tr class="mh" style="--m:${MAU[p.so]}"><td>${p.so}</td><td colspan="2"><a href="#p${p.so}">${e(p.ten)}</a></td><td>${khoang(BAI.filter((b) => b.p === p.so))}</td></tr>${p.muc.filter((k) => k.loai === 'nhom').map((k) => `<tr><td>${k.so}</td><td><a href="#n${k.so.replace('.', '-')}">${t(k.ten)}</a></td><td class="n">${k.ds.length}</td><td>${khoang(k.ds.flatMap((d) => d.bai))}</td></tr>`).join('')}${p.tong.length ? `<tr><td></td><td><a href="#th${p.so}">Bài tổng hợp</a></td><td></td><td>${khoang(p.tong)}</td></tr>` : ''}`).join('')}</table>`
const KD = 'node_modules/katex/dist/', css = fs.readFileSync(KD + 'katex.min.css', 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(KD + f).toString('base64')}) format("woff2")`)
const nDang = Object.keys(DEM).length
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập Đại số 9 học kì 2</title><style>${css}${fs.readFileSync(new URL('trang.css', DAY), 'utf8')}</style></head><body><h1 class="bia">SÁCH BÀI TẬP ĐẠI SỐ 9 — HỌC KÌ 2</h1><p class="phu">${so} bài · ${nDang} dạng, xếp đúng thứ tự sổ tay · đề Hà Nội từ năm học 2023 – 2024</p>
<p class="nut"><button type="button" data-ban="" class="on">Bản duyệt</button><button type="button" data-ban="hs">Bản học sinh</button></p><script>{const ds=[...document.querySelectorAll('.nut button')],doi=b=>{document.body.className=b.dataset.ban;ds.forEach(x=>x.classList.toggle('on',x===b))};ds.forEach(b=>b.onclick=()=>doi(b));if(new URLSearchParams(location.search).get('ban'))addEventListener('DOMContentLoaded',()=>doi(ds[1]))}</script>
${bangTong}<p class="chu d">Góc phải mỗi bài là mã dạng và mã câu trong kho; bài hỏi nhiều dạng được đặt ở dạng học sau cùng. Bảng đầu mỗi nhóm đếm số lần đề học kì 2 của Hà Nội hỏi từng dạng.</p>
${than1}</body></html>`
// ── Kiểm
const th = new Set(), chu = new Map(), gon = (s) => s.toLowerCase().replace(/\$|\\,|\\dfrac|\\frac|[\s{}().,;:]/g, '')
for (const b of BAI) {
  const id = b.x.id; if (th.has(id)) loi.push('trùng câu ' + b.m); th.add(id)
  const g = gon(DE[id] ?? b.x.de ?? '') + JSON.stringify(/^(Trong các|Khẳng định|Phát biểu|Phương trình nào|Chọn)/.test(DE[id] ?? b.x.de ?? '') ? b.x.lua_chon : ''); if (chu.has(g)) loi.push(`trùng đề ${b.m} = ${chu.get(g)}`); chu.set(g, b.m)
  if (CAU_MAU.has(id) && !IN_LAI.has(id)) loi.push('đã là câu mẫu ' + b.m)
  if ((b.x.co_hinh || b.x.anh) && !VE[id] && !DE[id]) loi.push('câu có hình ' + b.m)
  if (b.d && b.d[0] !== '5' && b.x.so.length && !['3526', '2483', '2539'].includes(b.m) && [...b.x.so].sort(thu).at(-1) !== b.d) loi.push(`${b.m} đặt ở ${b.d}, dạng cuối ${b.x.so.at(-1)}`)
}
for (const d of Object.keys(CHON)) if (!DEM[d]) loi.push('dạng lạ ' + d)
fs.writeFileSync('reports/sach-bai-tap-dai-9-hk2.html', html)
const dangs = phan.flatMap((p) => p.muc.filter((k) => k.loai === 'dang'))
console.log(`${so} bài · ${nDang} dạng · trắc nghiệm ${q((b) => b.x.lua_chon)} · có hình ${q((b) => VE[b.x.id])} · đề HK2 Hà Nội ${q((b) => M.has(b.x.id))} · đề học kì 1, lớp 8 ${q((b) => !M.has(b.x.id) && b.x.nguon.length)} · câu BKdemy ${q((b) => !b.x.nguon.length && !/^S\d/.test(b.m))} · soạn thêm ${q((b) => /^S\d/.test(b.m))}`)
console.log('Mỗi nhóm:', phan.flatMap((p) => p.muc.filter((k) => k.loai === 'nhom').map((k) => `${k.so}:${k.ds.reduce((a, d) => a + d.bai.length, 0)}`)).join(' '), '· tổng hợp', phan.map((p) => p.tong.length).join(' / '))
console.log('Dạng dưới 4 bài:', dangs.filter((k) => k.bai.length < 4).map((k) => `${k.so}:${k.bai.length}/${DEM[k.so].cau}`).join(' ')); console.log(loi.length ? `⚠ ${loi.length}\n⚠ ` + loi.join('\n⚠ ') : 'Không lỗi')
