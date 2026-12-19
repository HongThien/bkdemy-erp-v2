// Danh sách hệ thức trong khung (Thùy 19/12): KHÔNG dồn một dòng, KHÔNG mỗi hệ thức một dòng ⇒ lưới không viền, in đậm
// (4 hệ thức = 4 góc; 3 = một hàng 3 cột; 2 = một hàng 2 cột). Một điều duy nhất ⇒ in đậm tại chỗ.
// Dùng: luoi(nguồn .md đã ở dạng $…$) trước khi dựng → gắn dấu; ve(html) sau khi dựng → đổi dấu thành lưới.
const [MO, O, DONG, D1, D2] = ['\uE001', '\uE002', '\uE003', '\uE004', '\uE005']
// Cắt theo dấu nằm NGOÀI $…$
const cat = (s, re) => { const ra = []; let cu = ''; for (const x of s.split(/(\$[^$]*\$)/)) { if (x[0] === '$') { cu += x; continue } let d = 0; for (const m of x.matchAll(re)) { ra.push(cu + x.slice(d, m.index)); cu = ''; d = m.index + m[0].length } cu += x.slice(d) } ra.push(cu); return ra.map((x) => x.trim()).filter(Boolean) }
const QH = /\$[^$]*(=|\\backsim|\\parallel|\\perp)[^$]*\$/, MD = / (là|cân|vuông cân|thẳng hàng)( |$)/
const DAN = /^(.*?)(Chứng minh|chứng minh|Khi đó vẫn có|Khi đó|Do đó|Tính chất:|Nếu có một trong các tỉ lệ thức|\$[^$]*\\backsim[^$]*\$ khi) (.+)$/
export const dem = { luoi: 0, dam: 0 }
const cau_ = (c, laVay) => {
  const m = laVay ? c.match(/^()(Vậy) (.+)$/) : c.match(DAN); if (!m) { const t = !laVay && cat(c, / thì /g); if (t && t.length === 2 && QH.test(t[1])) { dem.dam++; return `${t[0]} thì ${D1}${t[1]}${D2}.` } return c + '.' }
  let [, truoc, dan, than] = m, duoi = ''; const th = cat(than, / thì /g); if (th.length === 2) { than = th[0]; duoi = ` thì ${D1}${th[1]}${D2}.` }
  const o = cat(than, /[,;] | và /g), tot = o.every((x) => QH.test(x) || MD.test(x)) && o.some((x) => QH.test(x))
  if (laVay && (!tot || o.length < 3 || / cm/.test(than))) return c + '.'
  if (tot && o.length > 1) { dem.luoi++; const dai = Math.max(...o.map((x) => x.replace(/\\(dfrac|widehat|cdot|triangle|backsim|parallel|perp)|[{}$ ]/g, '').length)); return `${truoc}${laVay ? 'Vậy ' : ''}${MO}${o.length === 3 ? 3 : 2}${dai > 11 ? 'd' : 'n'}${laVay ? '' : dan}${o.map((x) => O + x).join('')}${DONG}${duoi}` }
  if (!than.includes('$')) return c + '.'
  dem.dam++; return `${truoc}${dan} ${D1}${than}${D2}${duoi || '.'}`
}
export const luoi = (s) => {
  let vung = ''
  return s.split('\n').map((l) => {
    if (/^#/.test(l)) { vung = /^##(TC|VD)/.test(l) ? 'khung' : ''; return l } if (/^Bài giải:/.test(l)) { vung = 'giai'; return l } if (l[0] === '[' || !l.trim()) return l
    if (vung === 'giai' ? !/^Vậy /.test(l) : vung !== 'khung') return l
    if (!/\.$/.test(l) || / → /.test(l)) return l
    return cat(l, /\.(?= |$)/g).map((c) => cau_(c, vung === 'giai')).join(' ')
  }).join('\n')
}
export const ve = (h) => h.replace(new RegExp(`${MO}(\\d)([dn])([^${DONG}]*)${DONG}`, 'g'), (m, n, dai, t) => { const [dan, ...o] = t.split(O); return `<span class="ht${dan.trim().length > 25 && !dan.includes('katex') ? ' dan-dai' : ''}">${dan.trim() ? `<span>${dan.trim()}</span>` : ''}<span class="ht-o c${n}${dai === 'd' ? ' dai' : ''}">${o.map((x) => `<b>${x.trim()}</b>`).join('')}</span></span>` })
  .replaceAll(D1, '<b class="dam">').replaceAll(D2, '</b>')
export const CSS = `.ht.dan-dai{display:block}.ht.dan-dai .ht-o{margin:8px 0 6px 20px}p.ket .katex *{font-weight:bold}.ht{display:flex;align-items:baseline;gap:6px 20px;margin:2px 0}.ht-o{display:grid;grid-template-columns:repeat(2,max-content);gap:10px 44px;align-items:center;justify-items:start}.ht-o.c3{grid-template-columns:repeat(3,max-content);column-gap:34px}
.ht b,.dam,.ht .katex *,.dam .katex *{font-weight:bold}.ht .frac-line,.dam .frac-line{border-bottom-width:.07em!important}
.trai .ht-o{column-gap:30px}.trai .ht{column-gap:14px}p.ket .ht{display:inline-flex;vertical-align:top;margin-left:10px}
@media screen and (max-width:640px){.ht{display:block}.ht-o,.ht-o.c3{grid-template-columns:repeat(2,max-content);column-gap:12px;margin:4px 0 2px;font-size:.94em}p.ket .ht{display:block;margin-left:0}.ht-o.dai{grid-template-columns:max-content}}`
