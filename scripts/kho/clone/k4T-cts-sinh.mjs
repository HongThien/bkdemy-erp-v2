// ============================================================================
// k4T-cts-sinh.mjs — SINH câu cho chuyên đề «Cấu tạo số» khối 4T (NCH00514, 15 dạng bài bản đồ mới) — Thùy 05/12:
//   "Kiểm chuyên đề Cấu tạo số của 4T. Clone cho đủ 30 câu 1 dạng".
// Máy dựng ĐỀ + ĐÁP SỐ + LỜI GIẢI 2 phần từ tham số (khuôn k4T-sinh.mjs / k4T-5dang-sinh.mjs). Mỗi mẫu bám một câu gốc của dạng
// (parent) hoặc mô tả dạng (parent = null). Đề hỏi MỘT giá trị khi được (⇒ sau này sinh được trắc nghiệm).
// Bộ kiểm độc lập: k4T-cts-kiem.mjs (đọc lại số từ CHỮ CỦA ĐỀ, vét cạn mọi số — không dùng công thức của bộ sinh).
//   node scripts/kho/clone/k4T-cts-sinh.mjs --hien-co <hien-co.json> --out <lo.json> [--du 2] [--seed 20261205]
//   hien-co.json = { "<NDB>": { dung_duoc: n, de: ["đề đã có", …] } }  (đọc DB trước khi sinh ⇒ không sinh trùng đề, biết còn thiếu mấy câu)
// ============================================================================
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { taoRnd, lg, chuanDe } from './k4T-sinh.mjs'

const m$ = (x) => `$${x}$`
const X = '\\times '
const ov = (s) => `\\overline{${s}}`
const day = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)
const HANG = { 2: ['chục', 'đơn vị'], 3: ['trăm', 'chục', 'đơn vị'], 4: ['nghìn', 'trăm', 'chục', 'đơn vị'], 5: ['chục nghìn', 'nghìn', 'trăm', 'chục', 'đơn vị'] }
const CHU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu']
const noiSo = (a) => a.map((x) => m$(x)).join('; ')

export const MAU = []
const them = (m) => MAU.push(m)

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01540 · Viết thêm chữ số vào bên trái (bên phải) số cho trước
// ═════════════════════════════════════════════════════════════════════════════════════════════
for (const n of [2, 3]) {
  const tron = 10 ** n, bien = n === 2 ? ov('ab') : ov('abc'), dk = n === 2 ? '($a$ khác $0$; $a,b<10$)' : '($a$ khác $0$; $a,b,c<10$)'
  them({ dang: 'NDB01540', parent: n === 2 ? 'T14T000000012' : 'T14T0000002215', ten: `trai-gap-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let k = 3; k <= 101; k++) { const v = c * tron; if (v % (k - 1)) continue; const x = v / (k - 1); if (x >= tron / 10 && x < tron) r.push({ c, k, x }) } return r },
    dung({ c, k, x }) {
      const them0 = c * tron, moi = `${c}${x}`
      return { noi_dung: `Tìm số tự nhiên có ${CHU[n]} chữ số, biết nếu viết thêm chữ số ${c} vào bên trái số đó thì được số mới gấp ${k} lần số đã cho.`, dap_an: m$(x), loi_giai: lg({
        mau_chot: `Viết thêm chữ số ${m$(c)} vào bên trái số có ${CHU[n]} chữ số thì chữ số ${m$(c)} đứng ở hàng ${n === 2 ? 'trăm' : 'nghìn'}, số mới bằng ${m$(them0)} cộng số cũ. Số mới gấp ${m$(k)} lần số cũ nên lập được một đẳng thức chỉ có số cũ.`,
        buoc: [`Gọi số cần tìm là ${m$(bien)} rồi viết số mới theo số cũ: số mới bằng ${m$(them0)} cộng số cũ.`, `Lập đẳng thức "số cũ nhân ${m$(k)} bằng số mới" theo đề bài.`, `Bớt cả hai vế đi một lần số cũ để còn ${m$(k - 1)} lần số cũ bằng ${m$(them0)}.`, 'Chia để tìm số cũ, rồi thử lại vào đề bài.'],
        chu_y: `Số cũ có ${CHU[n]} chữ số nên chữ số viết thêm ở bên trái có giá trị ${m$(them0)}, không phải ${m$(them0 / 10)}.`,
        p2: [`Gọi số cần tìm là ${m$(bien)} ${dk}. Số mới là ${m$(ov(c + (n === 2 ? 'ab' : 'abc')))}.`, `Ta có: ${m$(`${bien}${X}${k}=${ov(c + (n === 2 ? 'ab' : 'abc'))}`)}`, m$(`${bien}${X}${k}=${them0}+${bien}`), `${m$(`${bien}${X}${k - 1}=${them0}`)} (Bớt cả hai vế đi ${m$(bien)})`, m$(`${bien}=${them0}:${k - 1}`), m$(`${bien}=${x}`), `Thử lại: ${m$(`${x}${X}${k}=${moi}`)} (đúng).`, `Đáp số: ${m$(x)}`] }) }
    } })
  them({ dang: 'NDB01540', parent: n === 2 ? 'T14T0000001009' : null, ten: `trai-tong-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let x = tron / 10 + 2; x < tron; x += n === 2 ? 1 : 7) if (x % 10) r.push({ c, x }); return r },
    dung({ c, x }) {
      const them0 = c * tron, S = 2 * x + them0
      return { noi_dung: `Tìm một số có ${CHU[n]} chữ số, biết rằng nếu viết thêm vào bên trái số đó một chữ số ${c} thì được số mới mà tổng của số đã cho và số mới là ${S}.`, dap_an: m$(x), loi_giai: lg({
        mau_chot: `Gọi số cần tìm là $A$. Viết thêm chữ số ${m$(c)} vào bên trái số có ${CHU[n]} chữ số thì số mới là ${m$(`${them0}+A`)}. Tổng của số đã cho và số mới gồm hai lần $A$ và ${m$(them0)}.`,
        buoc: [`Gọi số cần tìm là $A$ rồi viết số mới theo $A$: chữ số ${m$(c)} đứng ở hàng ${n === 2 ? 'trăm' : 'nghìn'}.`, `Lập đẳng thức "số đã cho cộng số mới bằng ${m$(S)}".`, `Bớt cả hai vế đi ${m$(them0)} để còn hai lần $A$.`, 'Chia cho $2$ để tìm $A$, rồi thử lại.'],
        chu_y: `Số mới là ${m$(`${them0}+A`)}, không phải ${m$(`A${X}10+${c}`)} (đó là viết thêm vào bên phải).`,
        p2: [`Gọi số cần tìm là $A$ (có ${CHU[n]} chữ số).`, `Viết thêm chữ số ${m$(c)} vào bên trái thì số mới là: ${m$(`${them0}+A`)}`, `Tổng của số đã cho và số mới là ${m$(S)} nên: ${m$(`A+${them0}+A=${S}`)}`, m$(`A${X}2+${them0}=${S}`), m$(`A${X}2=${S}-${them0}`), m$(`A${X}2=${S - them0}`), m$(`A=${S - them0}:2`), m$(`A=${x}`), `Thử lại: ${m$(`${x}+${c}${x}=${S}`)} (đúng).`, `Đáp số: ${m$(x)}`] }) }
    } })
  them({ dang: 'NDB01540', parent: null, ten: `phai-tang-${n}cs`,
    ung_vien() { const r = []; for (let c = 0; c <= 9; c++) for (let x = tron / 10 + 1; x < tron; x += n === 2 ? 1 : 9) r.push({ c, x }); return r },
    dung({ c, x }) {
      const tang = 9 * x + c
      return { noi_dung: `Tìm một số tự nhiên có ${CHU[n]} chữ số, biết nếu viết thêm chữ số ${c} vào bên phải số đó thì số đó tăng thêm ${tang} đơn vị.`, dap_an: m$(x), loi_giai: lg({
        mau_chot: `Gọi số cần tìm là $A$. Viết thêm chữ số ${m$(c)} vào bên phải thì mọi chữ số của $A$ lùi sang trái một hàng, số mới là ${m$(`A${X}10+${c}`)}. Số mới hơn số cũ ${m$(tang)} đơn vị.`,
        buoc: [`Gọi số cần tìm là $A$ rồi viết số mới theo $A$: số mới bằng $A$ nhân $10$ rồi cộng ${m$(c)}.`, `Lập đẳng thức "số mới bằng số cũ cộng ${m$(tang)}".`, `Bớt cả hai vế đi $A$ để còn $9$ lần $A$${c ? ` cộng ${m$(c)}` : ''} bằng ${m$(tang)}.`, 'Tìm $9$ lần $A$ rồi chia cho $9$, sau đó thử lại.'],
        chu_y: 'Viết thêm chữ số vào bên phải thì số cũ gấp lên $10$ lần rồi mới cộng chữ số viết thêm.',
        p2: ['Gọi số cần tìm là $A$.', `Viết thêm chữ số ${m$(c)} vào bên phải thì số mới là: ${m$(`A${X}10+${c}`)}`, `Số mới hơn số cũ ${m$(tang)} đơn vị nên: ${m$(`A${X}10+${c}=A+${tang}`)}`, `${m$(`A${X}9+${c}=${tang}`)} (Bớt cả hai vế đi $A$)`, ...(c ? [m$(`A${X}9=${tang}-${c}`), m$(`A${X}9=${tang - c}`)] : [m$(`A${X}9=${tang}`)]), m$(`A=${tang - c}:9`), m$(`A=${x}`), `Thử lại: ${m$(`${x}${c}-${x}=${tang}`)} (đúng).`, `Đáp số: ${m$(x)}`] }) }
    } })
  them({ dang: 'NDB01540', parent: null, ten: `phai-tong-${n}cs`,
    ung_vien() { const r = []; for (let c = 0; c <= 9; c++) for (let x = tron / 10 + 3; x < tron; x += n === 2 ? 2 : 13) r.push({ c, x }); return r },
    dung({ c, x }) {
      const S = 11 * x + c
      return { noi_dung: `Tìm một số tự nhiên có ${CHU[n]} chữ số, biết nếu viết thêm chữ số ${c} vào bên phải số đó thì được số mới mà tổng của số mới và số đã cho là ${S}.`, dap_an: m$(x), loi_giai: lg({
        mau_chot: `Gọi số cần tìm là $A$. Viết thêm chữ số ${m$(c)} vào bên phải thì số mới là ${m$(`A${X}10+${c}`)}. Tổng của số mới và số cũ gồm $11$ lần $A$${c ? ` và ${m$(c)}` : ''}.`,
        buoc: [`Gọi số cần tìm là $A$ rồi viết số mới theo $A$: số mới bằng $A$ nhân $10$ rồi cộng ${m$(c)}.`, `Lập đẳng thức "số mới cộng số cũ bằng ${m$(S)}".`, `Gộp $10$ lần $A$ với $1$ lần $A$ thành $11$ lần $A$${c ? `, rồi bớt cả hai vế đi ${m$(c)}` : ''}.`, 'Chia cho $11$ để tìm $A$, rồi thử lại.'],
        chu_y: 'Viết thêm chữ số vào bên phải thì số cũ gấp lên $10$ lần rồi mới cộng chữ số viết thêm.',
        p2: ['Gọi số cần tìm là $A$.', `Viết thêm chữ số ${m$(c)} vào bên phải thì số mới là: ${m$(`A${X}10+${c}`)}`, `Tổng của số mới và số đã cho là ${m$(S)} nên: ${m$(`A${X}10+${c}+A=${S}`)}`, m$(`A${X}11+${c}=${S}`), ...(c ? [m$(`A${X}11=${S}-${c}`), m$(`A${X}11=${S - c}`)] : []), m$(`A=${S - c}:11`), m$(`A=${x}`), `Thử lại: ${m$(`${x}${c}+${x}=${S}`)} (đúng).`, `Đáp số: ${m$(x)}`] }) }
    } })
  them({ dang: 'NDB01540', parent: n === 3 ? 'T14T0000002216' : null, ten: `trai-phai-hieu-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let x = tron / 10 + 4; x < tron; x += n === 2 ? 3 : 17) { const D = c * tron + x - (10 * x + c); if (D !== 0 && x % 10) r.push({ c, x, D }) } return r },
    dung({ c, x, D }) {
      const them0 = c * tron, truoc = D > 0, d = Math.abs(D)
      const p2 = truoc
        ? [`Ta có: ${m$(`${them0}+${bien}=${bien}${X}10+${c}+${d}`)}`, m$(`${them0}+${bien}=${bien}${X}10+${c + d}`), `${m$(`${them0 - c - d}+${bien}=${bien}${X}10`)} (Bớt cả hai vế đi ${m$(c + d)})`, `${m$(`${them0 - c - d}=${bien}${X}9`)} (Bớt cả hai vế đi ${m$(bien)})`, m$(`${bien}=${them0 - c - d}:9`), m$(`${bien}=${x}`), `Thử lại: ${m$(`${c}${x}-${x}${c}=${d}`)} (đúng).`]
        : [`Ta có: ${m$(`${bien}${X}10+${c}=${them0}+${bien}+${d}`)}`, m$(`${bien}${X}10+${c}=${them0 + d}+${bien}`), `${m$(`${bien}${X}9+${c}=${them0 + d}`)} (Bớt cả hai vế đi ${m$(bien)})`, m$(`${bien}${X}9=${them0 + d}-${c}`), m$(`${bien}${X}9=${them0 + d - c}`), m$(`${bien}=${them0 + d - c}:9`), m$(`${bien}=${x}`), `Thử lại: ${m$(`${x}${c}-${c}${x}=${d}`)} (đúng).`]
      return { noi_dung: `Tìm một số tự nhiên có ${CHU[n]} chữ số, biết nếu viết thêm chữ số ${c} vào bên trái số đó ta được số thứ nhất, viết thêm chữ số ${c} vào bên phải số đó ta được số thứ hai, và ${truoc ? 'số thứ nhất hơn số thứ hai' : 'số thứ hai hơn số thứ nhất'} ${d} đơn vị.`, dap_an: m$(x), loi_giai: lg({
        mau_chot: `Chữ số ${m$(c)} viết bên trái đứng ở hàng ${n === 2 ? 'trăm' : 'nghìn'} (có giá trị ${m$(them0)}), chữ số ${m$(c)} viết bên phải đứng ở hàng đơn vị (số cũ gấp lên $10$ lần). Viết cả hai số mới theo số cũ rồi dùng hiệu ${m$(d)} để lập đẳng thức.`,
        buoc: [`Gọi số cần tìm là ${m$(bien)} rồi viết hai số mới: số thứ nhất là ${m$(`${them0}+${bien}`)}, số thứ hai là ${m$(`${bien}${X}10+${c}`)}.`, `Lập đẳng thức "số lớn bằng số bé cộng ${m$(d)}".`, `Bớt cả hai vế đi cùng một số để còn $9$ lần ${m$(bien)} bằng một số cụ thể.`, 'Chia cho $9$ để tìm số cũ, rồi thử lại.'],
        chu_y: 'Phải nhân số cũ với $10$ mới được số có chữ số viết thêm ở hàng đơn vị.',
        p2: [`Gọi số cần tìm là ${m$(bien)} ${dk}.`, `Số thứ nhất là: ${m$(`${them0}+${bien}`)}`, `Số thứ hai là: ${m$(`${bien}${X}10+${c}`)}`, ...p2, `Đáp số: ${m$(x)}`] }) }
    } })
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Trợ giúp: giải  a×P + C = X×Q  với a là chữ số khác 0, X nằm trong [xmin, xmax] — xét lần lượt các giá trị của a
// ═════════════════════════════════════════════════════════════════════════════════════════════
/** trả { nghiem: [{a, x}], dong: [dòng trình bày] } — tenX: cách viết ẩn X trong công thức (b, \overline{bc}…) */
function xetA({ P, C, Q, xmin, xmax, tenX, moTaX }) {
  const lon = xmax * Q, be = xmin * Q
  const aMax = Math.min(9, Math.floor((lon - C) / P)), aMin = Math.max(1, Math.ceil((be - C) / P))
  const ve = (a) => (C ? `${a}${X}${P}+${C}` : `${a}${X}${P}`)
  const dong = [`Vì ${moTaX} nên ${m$(`${tenX}${X}${Q}`)} ${xmin ? `ít nhất là ${m$(`${xmin}${X}${Q}=${be}`)} và ` : ''}nhiều nhất là ${m$(`${xmax}${X}${Q}=${lon}`)}. Do đó $a$ chỉ có thể là: ${noiSo(day(aMin, aMax))}.`]
  const nghiem = []
  for (let a = aMin; a <= aMax; a++) {
    const v = a * P + C
    if (v % Q) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${tenX}${X}${Q}=${v}`)} (loại, vì ${m$(v)} không chia hết cho ${m$(Q)}).`)
    else { const x = v / Q; if (x < xmin || x > xmax) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${tenX}=${v}:${Q}=${x}`)} (loại).`); else { dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${tenX}${X}${Q}=${v}`)} nên ${m$(`${tenX}=${v}:${Q}`)}, tức là ${m$(`${tenX}=${x}`)}.`); nghiem.push({ a, x }) } }
  }
  return { nghiem, dong, soCa: aMax - aMin + 1 }
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03478 · Viết thêm chữ số vào giữa số cho trước
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03478', parent: 'T14T0000002217', ten: 'giua-gap-2cs',
  ung_vien() {
    const r = []
    for (let m = 0; m <= 9; m++) for (let k = 2; k <= 9; k++) {
      const ng = []; for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (100 * a + 10 * m + b === k * (10 * a + b)) ng.push([a, b])
      if (ng.length === 1) r.push({ m, k })
    }
    return r
  },
  dung({ m, k }) {
    const P = 100 - 10 * k, C = 10 * m, Q = k - 1
    const kq = xetA({ P, C, Q, xmin: 0, xmax: 9, tenX: 'b', moTaX: '$b$ là chữ số' })
    if (kq.nghiem.length !== 1 || kq.soCa > 5 || P <= 0) return null
    const { a, x: b } = kq.nghiem[0], so = 10 * a + b, moi = 100 * a + 10 * m + b
    return { noi_dung: `Tìm một số tự nhiên có hai chữ số, biết nếu viết thêm chữ số ${m} vào giữa hai chữ số của số đó ta được số mới bằng ${k} lần số phải tìm.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Viết chữ số ${m$(m)} vào giữa thì chữ số hàng chục cũ trở thành chữ số hàng trăm. Viết số mới và số cũ theo từng hàng, đặt số mới bằng ${m$(k)} lần số cũ rồi bớt hai vế để tìm quan hệ giữa hai chữ số.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('ab'))} và viết số mới ${m$(ov(`a${m}b`))} theo $a$ và $b$.`, `Lập đẳng thức "số mới bằng ${m$(k)} lần số cũ" rồi viết cả hai số theo hàng.`, 'Bớt cả hai vế đi các số hạng giống nhau để còn một đẳng thức gọn giữa $a$ và $b$.', 'Dùng điều kiện $b$ là chữ số để xét các giá trị có thể của $a$, rồi thử lại.'],
      chu_y: '$b$ chỉ là một chữ số nên không thể lớn hơn $9$.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov(`a${m}b`)}=${ov('ab')}${X}${k}`)}`, m$(`a${X}100+${C ? `${C}+` : ''}b=(a${X}10+b)${X}${k}`), m$(`a${X}100+${C ? `${C}+` : ''}b=a${X}${10 * k}+b${X}${k}`), `${m$(`a${X}${P}+${C ? `${C}+` : ''}b=b${X}${k}`)} (bớt cả hai vế đi ${m$(`a${X}${10 * k}`)})`, `${m$(`a${X}${P}${C ? `+${C}` : ''}=b${X}${Q}`)} (bớt cả hai vế đi $b$)`, ...kq.dong, `Thử lại: ${m$(`${so}${X}${k}=${moi}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03478', parent: null, ten: 'giua-tong-2cs',
  ung_vien() { const r = []; for (let m = 0; m <= 9; m++) for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (a !== b) r.push({ m, a, b }); return r },
  dung({ m, a, b }) {
    const so = 10 * a + b, moi = 100 * a + 10 * m + b, S = so + moi, R = S - 10 * m
    const duoi = a > 1 ? [`Nếu $a$ bé hơn ${m$(a)} thì ${m$(`a${X}110+b${X}2`)} lớn nhất là ${m$(`${a - 1}${X}110+18=${(a - 1) * 110 + 18}`)}, bé hơn ${m$(R)} (loại).`] : []
    const tren = a < 9 ? [`Nếu $a$ lớn hơn ${m$(a)} thì ${m$(`a${X}110`)} ít nhất là ${m$(`${a + 1}${X}110=${(a + 1) * 110}`)}, lớn hơn ${m$(R)} (loại).`] : []
    return { noi_dung: `Tìm một số tự nhiên có hai chữ số, biết nếu viết thêm chữ số ${m} vào giữa hai chữ số của số đó thì được số mới mà tổng của số mới và số phải tìm là ${S}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Viết chữ số ${m$(m)} vào giữa thì chữ số hàng chục cũ trở thành chữ số hàng trăm. Viết số mới và số cũ theo từng hàng rồi cộng lại: tổng gồm $110$ lần $a$, $2$ lần $b$${m ? ` và ${m$(10 * m)}` : ''}.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('ab'))} và viết số mới ${m$(ov(`a${m}b`))} theo $a$ và $b$.`, `Lập đẳng thức "số mới cộng số cũ bằng ${m$(S)}" rồi gộp các số hạng cùng chữ.`, 'Vì $2$ lần $b$ không vượt quá $18$ nên so sánh để tìm được ngay chữ số $a$.', 'Thay $a$ vào để tìm $b$, rồi thử lại.'],
      chu_y: '$b$ là chữ số nên $2$ lần $b$ lớn nhất là $18$.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov(`a${m}b`)}+${ov('ab')}=${S}`)}`, m$(`a${X}100+${m ? `${10 * m}+` : ''}b+a${X}10+b=${S}`), m$(`a${X}110+b${X}2${m ? `+${10 * m}` : ''}=${S}`), ...(m ? [`${m$(`a${X}110+b${X}2=${R}`)} (bớt cả hai vế đi ${m$(10 * m)})`] : []), `Vì $b$ là chữ số nên ${m$(`b${X}2`)} lớn nhất là $18$.`, ...duoi, ...tren, `Vậy ${m$(`a=${a}`)}. Khi đó: ${m$(`b${X}2=${R}-${a * 110}`)}`, m$(`b${X}2=${R - a * 110}`), m$(`b=${b}`), `Thử lại: ${m$(`${moi}+${so}=${S}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03478', parent: null, ten: 'giua-hieu-tong-cs',
  ung_vien() { const r = []; for (let m = 0; m <= 9; m++) for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (a !== b && a + b >= 5) r.push({ m, a, b }); return r },
  dung({ m, a, b }) {
    const so = 10 * a + b, moi = 100 * a + 10 * m + b, D = moi - so, s = a + b
    return { noi_dung: `Tìm một số tự nhiên có hai chữ số, biết tổng hai chữ số của số đó là ${s} và nếu viết thêm chữ số ${m} vào giữa hai chữ số của số đó thì được số mới hơn số phải tìm ${D} đơn vị.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Viết chữ số ${m$(m)} vào giữa thì chữ số hàng đơn vị giữ nguyên, chữ số hàng chục cũ lên hàng trăm. Lấy số mới trừ số cũ thì chữ số $b$ mất đi, chỉ còn $90$ lần $a$${m ? ` và ${m$(10 * m)}` : ''}, nên tìm được $a$ trước.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('ab'))} và viết số mới ${m$(ov(`a${m}b`))} theo $a$ và $b$.`, `Lập đẳng thức "số mới trừ số cũ bằng ${m$(D)}" rồi viết cả hai số theo hàng.`, 'Rút gọn để chỉ còn chữ số $a$ rồi tìm $a$.', `Dùng tổng hai chữ số là ${m$(s)} để tìm $b$, rồi thử lại.`],
      chu_y: 'Khi trừ, chữ số hàng đơn vị $b$ ở hai số giống nhau nên triệt tiêu.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov(`a${m}b`)}-${ov('ab')}=${D}`)}`, m$(`a${X}100+${m ? `${10 * m}+` : ''}b-a${X}10-b=${D}`), m$(`a${X}90${m ? `+${10 * m}` : ''}=${D}`), ...(m ? [m$(`a${X}90=${D}-${10 * m}`), m$(`a${X}90=${D - 10 * m}`)] : []), m$(`a=${D - 10 * m}:90`), m$(`a=${a}`), `Tổng hai chữ số là ${m$(s)} nên: ${m$(`b=${s}-${a}`)}, tức là ${m$(`b=${b}`)}.`, `Thử lại: ${m$(`${moi}-${so}=${D}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03478', parent: null, ten: 'giua-gap-3cs',
  ung_vien() {
    const r = []
    for (let m = 0; m <= 9; m++) for (let k = 2; k <= 9; k++) {
      const ng = []; for (let a = 1; a <= 9; a++) for (let x = 0; x <= 99; x++) if (1000 * a + 100 * m + x === k * (100 * a + x)) ng.push([a, x])
      if (ng.length === 1 && ng[0][1] >= 10) r.push({ m, k })
    }
    return r
  },
  dung({ m, k }) {
    const P = 1000 - 100 * k, C = 100 * m, Q = k - 1
    const kq = xetA({ P, C, Q, xmin: 0, xmax: 99, tenX: ov('bc'), moTaX: `${m$(ov('bc'))} không vượt quá $99$` })
    if (kq.nghiem.length !== 1 || kq.soCa > 5 || P <= 0) return null
    const { a, x } = kq.nghiem[0], so = 100 * a + x, moi = 1000 * a + 100 * m + x
    return { noi_dung: `Tìm một số tự nhiên có ba chữ số, biết nếu viết thêm chữ số ${m} vào giữa chữ số hàng trăm và chữ số hàng chục của số đó ta được số mới bằng ${k} lần số phải tìm.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Viết chữ số ${m$(m)} vào giữa chữ số hàng trăm và chữ số hàng chục thì chữ số hàng trăm cũ trở thành chữ số hàng nghìn, hai chữ số cuối giữ nguyên. Viết hai số theo $a$ và ${m$(ov('bc'))} rồi đặt số mới bằng ${m$(k)} lần số cũ.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('abc'))} và viết số mới ${m$(ov(`a${m}bc`))} theo $a$ và ${m$(ov('bc'))}.`, `Lập đẳng thức "số mới bằng ${m$(k)} lần số cũ" rồi viết cả hai số theo hàng.`, `Bớt cả hai vế đi các số hạng giống nhau để còn một đẳng thức gọn giữa $a$ và ${m$(ov('bc'))}.`, `Dùng điều kiện ${m$(ov('bc'))} không vượt quá $99$ để xét các giá trị có thể của $a$, rồi thử lại.`],
      chu_y: `Hai chữ số cuối đi liền nhau nên coi ${m$(ov('bc'))} là một số, không cần tách riêng $b$ và $c$.`,
      p2: [`Gọi số cần tìm là ${m$(ov('abc'))} ($a$, $b$, $c$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov(`a${m}bc`)}=${ov('abc')}${X}${k}`)}`, m$(`a${X}1000+${C ? `${C}+` : ''}${ov('bc')}=(a${X}100+${ov('bc')})${X}${k}`), m$(`a${X}1000+${C ? `${C}+` : ''}${ov('bc')}=a${X}${100 * k}+${ov('bc')}${X}${k}`), `${m$(`a${X}${P}+${C ? `${C}+` : ''}${ov('bc')}=${ov('bc')}${X}${k}`)} (bớt cả hai vế đi ${m$(`a${X}${100 * k}`)})`, `${m$(`a${X}${P}${C ? `+${C}` : ''}=${ov('bc')}${X}${Q}`)} (bớt cả hai vế đi ${m$(ov('bc'))})`, ...kq.dong, `Thử lại: ${m$(`${so}${X}${k}=${moi}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03479 · Xoá một chữ số của số (hàng đơn vị, hàng trăm…) rồi so với số ban đầu
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03479', parent: 'T14T0000002214', ten: 'xoa-dv-giam',
  ung_vien() { const r = []; for (let c = 0; c <= 9; c++) for (let A = 12; A <= 999; A += 7) r.push({ c, A }); return r },
  dung({ c, A }) {
    const n = 9 * A + c, so = 10 * A + c
    return { noi_dung: `Tìm một số tự nhiên, biết nếu xoá đi chữ số ${c} ở hàng đơn vị của số đó thì được số mới giảm ${n} đơn vị so với số ban đầu.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gọi số còn lại sau khi xoá chữ số ${m$(c)} là $A$ thì số ban đầu bằng $A$ nhân $10$ rồi cộng ${m$(c)}; hiệu của hai số cho biết ngay $A$.`,
      buoc: [`Gọi $A$ là số mới sau khi xoá chữ số ${m$(c)} và viết số ban đầu theo $A$.`, `Lập phép tính "số ban đầu trừ số mới bằng ${m$(n)}" theo đề bài.`, 'Gộp các lần xuất hiện của $A$ để còn $9$ lần $A$ bằng một số cụ thể, rồi tìm $A$.', `Viết thêm chữ số ${m$(c)} vào bên phải $A$ để được số ban đầu và thử lại.`],
      chu_y: '$A$ có thể có nhiều chữ số nên không được coi $A$ là một chữ số.',
      p2: [`Gọi số còn lại sau khi xoá chữ số ${m$(c)} ở hàng đơn vị là $A$. Số ban đầu là: ${m$(`A${X}10+${c}`)}`, `Theo đề bài ta có: ${m$(`A${X}10+${c}-A=${n}`)}`, m$(`A${X}9+${c}=${n}`), ...(c ? [m$(`A${X}9=${n}-${c}`), m$(`A${X}9=${n - c}`)] : []), m$(`A=${n - c}:9`), m$(`A=${A}`), `Số ban đầu là ${m$(so)}.`, `Thử lại: ${m$(`${so}-${A}=${n}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03479', parent: null, ten: 'xoa-dv-an',
  ung_vien() { const r = []; for (let c = 1; c <= 8; c++) for (let A = 15; A <= 999; A += 11) r.push({ c, A }); return r },
  dung({ c, A }) {
    const n = 9 * A + c, so = 10 * A + c
    return { noi_dung: `Tìm một số tự nhiên, biết nếu xoá chữ số hàng đơn vị của số đó thì số đó giảm đi ${n} đơn vị.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gọi số còn lại sau khi xoá là $A$, chữ số bị xoá là $c$ thì số ban đầu bằng $A$ nhân $10$ rồi cộng $c$. Hiệu ${m$(n)} gồm $9$ lần $A$ và chữ số $c$, nên chia ${m$(n)} cho $9$ sẽ tìm được cả $A$ và $c$.`,
      buoc: ['Gọi $A$ là số còn lại, $c$ là chữ số hàng đơn vị bị xoá và viết số ban đầu theo $A$ và $c$.', `Lập phép tính "số ban đầu trừ số mới bằng ${m$(n)}" rồi gộp các lần xuất hiện của $A$.`, `Chia ${m$(n)} cho $9$: thương là $A$, số dư là chữ số $c$.`, 'Ghép $A$ với chữ số $c$ để được số ban đầu và thử lại.'],
      chu_y: `$c$ là chữ số nên $c$ bé hơn $10$; ${m$(n)} không chia hết cho $9$ nên $c$ khác $0$ và khác $9$, do đó $c$ đúng bằng số dư.`,
      p2: ['Gọi số còn lại sau khi xoá chữ số hàng đơn vị là $A$, chữ số bị xoá là $c$ ($c<10$).', `Số ban đầu là: ${m$(`A${X}10+c`)}`, `Theo đề bài ta có: ${m$(`A${X}10+c-A=${n}`)}`, m$(`A${X}9+c=${n}`), `Ta có: ${m$(`${n}=9${X}${A}+${c}`)}, tức là ${m$(n)} chia cho $9$ được thương là ${m$(A)} và dư ${m$(c)}.`, `Vì $c$ là chữ số và ${m$(n)} không chia hết cho $9$ nên ${m$(`A=${A}`)} và ${m$(`c=${c}`)}.`, `Số ban đầu là ${m$(so)}.`, `Thử lại: ${m$(`${so}-${A}=${n}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
for (const n of [3, 4]) {
  const tron = 10 ** (n - 1), con = n === 3 ? 'ab' : 'abc'
  them({ dang: 'NDB03479', parent: null, ten: `xoa-dau-giam-lan-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let k = 3; k <= 101; k++) { const v = c * tron; if (v % (k - 1)) continue; const x = v / (k - 1); if (x >= tron / 10 && x < tron && !(n === 3 && c === 3 && k === 7) && !(n === 4 && c === 9 && k === 11)) r.push({ c, k, x }) } return r },
    dung({ c, k, x }) {
      const so = c * tron + x
      return { noi_dung: `Tìm số tự nhiên có ${CHU[n]} chữ số, biết rằng nếu xoá đi chữ số ${c} ở hàng ${HANG[n][0]} của số đó thì số đó giảm đi ${k} lần.`, dap_an: m$(so), loi_giai: lg({
        mau_chot: `Chữ số hàng ${HANG[n][0]} là ${m$(c)} nên số cần tìm là ${m$(`${ov(c + con)}=${c * tron}+${ov(con)}`)}. Xoá chữ số ${m$(c)} thì còn ${m$(ov(con))}. "Giảm đi ${m$(k)} lần" nghĩa là số ban đầu gấp ${m$(k)} lần số mới.`,
        buoc: [`Gọi số cần tìm là ${m$(ov(c + con))}, số còn lại sau khi xoá là ${m$(ov(con))}.`, `Lập đẳng thức "số ban đầu bằng ${m$(k)} lần số mới".`, `Bớt cả hai vế đi ${m$(ov(con))} để còn ${m$(k - 1)} lần ${m$(ov(con))} bằng ${m$(c * tron)}.`, `Chia để tìm ${m$(ov(con))}, ghép với chữ số ${m$(c)} ở hàng ${HANG[n][0]} và thử lại.`],
        chu_y: `"Giảm đi ${m$(k)} lần" khác "giảm đi ${m$(k)} đơn vị".`,
        p2: [`Gọi số cần tìm là ${m$(ov(c + con))} (${n === 3 ? '$a,b<10$' : '$a,b,c<10$'}).`, `Xoá chữ số ${m$(c)} ở hàng ${HANG[n][0]} thì được số ${m$(ov(con))}.`, `Số đó giảm đi ${m$(k)} lần nên: ${m$(`${ov(c + con)}=${ov(con)}${X}${k}`)}`, m$(`${c * tron}+${ov(con)}=${ov(con)}${X}${k}`), `${m$(`${c * tron}=${ov(con)}${X}${k - 1}`)} (Bớt cả hai vế đi ${m$(ov(con))})`, m$(`${ov(con)}=${c * tron}:${k - 1}`), m$(`${ov(con)}=${x}`), `Số cần tìm là ${m$(so)}.`, `Thử lại: ${m$(`${so}:${x}=${k}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
    } })
}
them({ dang: 'NDB03479', parent: null, ten: 'xoa-dv-tong',
  ung_vien() { const r = []; for (let c = 0; c <= 9; c++) for (let A = 13; A <= 999; A += 13) r.push({ c, A }); return r },
  dung({ c, A }) {
    const S = 11 * A + c, so = 10 * A + c
    return { noi_dung: `Tìm một số tự nhiên, biết nếu xoá đi chữ số ${c} ở hàng đơn vị của số đó thì được số mới mà tổng của số mới và số ban đầu là ${S}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gọi số còn lại sau khi xoá chữ số ${m$(c)} là $A$ thì số ban đầu bằng $A$ nhân $10$ rồi cộng ${m$(c)}. Tổng của hai số gồm $11$ lần $A$${c ? ` và ${m$(c)}` : ''}.`,
      buoc: [`Gọi $A$ là số mới sau khi xoá chữ số ${m$(c)} và viết số ban đầu theo $A$.`, `Lập phép tính "số ban đầu cộng số mới bằng ${m$(S)}" theo đề bài.`, `Gộp các lần xuất hiện của $A$ thành $11$ lần $A$${c ? `, rồi bớt cả hai vế đi ${m$(c)}` : ''}.`, 'Chia cho $11$ để tìm $A$, viết lại số ban đầu và thử lại.'],
      chu_y: '$A$ có thể có nhiều chữ số nên không được coi $A$ là một chữ số.',
      p2: [`Gọi số còn lại sau khi xoá chữ số ${m$(c)} ở hàng đơn vị là $A$. Số ban đầu là: ${m$(`A${X}10+${c}`)}`, `Theo đề bài ta có: ${m$(`A${X}10+${c}+A=${S}`)}`, m$(`A${X}11+${c}=${S}`), ...(c ? [m$(`A${X}11=${S}-${c}`), m$(`A${X}11=${S - c}`)] : []), m$(`A=${S - c}:11`), m$(`A=${A}`), `Số ban đầu là ${m$(so)}.`, `Thử lại: ${m$(`${so}+${A}=${S}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03480 · Gạch bỏ chữ số, số còn lại có hai chữ số
// ═════════════════════════════════════════════════════════════════════════════════════════════
const gachTram = (k) => { const r = []; for (let a = 1; a <= 9; a++) { if ((100 * a) % (k - 1)) continue; const x = (100 * a) / (k - 1); if (x >= 10 && x <= 99) r.push(100 * a + x) } return r }
them({ dang: 'NDB03480', parent: 'T14T0000002221', ten: 'gach-tram-nhan',
  ung_vien() {
    const r = []
    for (let k = 3; k <= 99; k++) { const ng = gachTram(k); if (k === 7) continue
      if (ng.length === 1) r.push({ k, chon: 'duy-nhat' })
      else if (ng.length >= 2 && ng.length <= 4) { r.push({ k, chon: 'lon-nhat' }); r.push({ k, chon: 'be-nhat' }) } }
    return r
  },
  dung({ k, chon }) {
    const kq = xetA({ P: 100, C: 0, Q: k - 1, xmin: 10, xmax: 99, tenX: ov('bc'), moTaX: `${m$(ov('bc'))} là số có hai chữ số` })
    if (!kq.nghiem.length || kq.soCa > 9) return null
    const ds = kq.nghiem.map(({ a, x }) => 100 * a + x), so = chon === 'be-nhat' ? Math.min(...ds) : Math.max(...ds), x = so % 100
    const dau = chon === 'duy-nhat' ? 'Tìm số có ba chữ số' : `Tìm số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} có ba chữ số`
    const ket = chon === 'duy-nhat' ? [] : [`Các số thoả mãn là: ${noiSo(ds)}. Số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} trong các số đó là ${m$(so)}.`]
    return { noi_dung: `${dau}, biết nếu gạch chữ số hàng trăm ta được số có hai chữ số mà nhân số này với ${k} được số ban đầu.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gạch chữ số hàng trăm thì số ban đầu bằng $a$ nhân $100$ cộng số còn lại; số ban đầu lại bằng ${m$(k)} lần số còn lại nên $a$ nhân $100$ bằng ${m$(k - 1)} lần số còn lại.`,
      buoc: [`Gọi số ban đầu là ${m$(ov('abc'))} và viết nó theo $a$ và số có hai chữ số ${m$(ov('bc'))}.`, `Lập đẳng thức "số ban đầu bằng ${m$(k)} lần số còn lại" rồi bớt cả hai vế đi ${m$(ov('bc'))}.`, `Dùng điều kiện ${m$(ov('bc'))} có hai chữ số để biết $a$ có thể nhận những giá trị nào, rồi xét từng giá trị.`, chon === 'duy-nhat' ? 'Tính số cần tìm và thử lại.' : `Liệt kê các số thoả mãn rồi chọn số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'}, sau đó thử lại.`],
      chu_y: 'Sau khi gạch, số còn lại phải có đúng hai chữ số (từ $10$ đến $99$).',
      p2: [`Gọi số cần tìm là ${m$(ov('abc'))} ($a$, $b$, $c$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('abc')}=${ov('bc')}${X}${k}`)}`, m$(`a${X}100+${ov('bc')}=${ov('bc')}${X}${k}`), `${m$(`a${X}100=${ov('bc')}${X}${k - 1}`)} (bớt cả hai vế đi ${m$(ov('bc'))})`, ...kq.dong, ...ket, `Thử lại: ${m$(`${x}${X}${k}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03480', parent: null, ten: 'gach-tram-chia-du',
  ung_vien() {
    const r = []
    for (let q = 3; q <= 30; q++) for (let d = 1; d <= 60; d++) {
      const ng = []; for (let n = 100; n <= 999; n++) { const x = n % 100; if (x >= 10 && d < x && n === q * x + d) ng.push(n) }
      if (ng.length === 1) r.push({ q, d })
    }
    return r
  },
  dung({ q, d }) {
    // a×100 − d = bc×(q−1)  ⇔  a×100 = bc×(q−1) + d ; xét a
    const Q = q - 1, dong = [], ng = []
    const aMin = Math.max(1, Math.ceil((10 * Q + d) / 100)), aMax = Math.min(9, Math.floor((99 * Q + d) / 100))
    if (aMax - aMin + 1 > 6 || aMax < aMin) return null
    dong.push(`Vì ${m$(ov('bc'))} là số có hai chữ số nên ${m$(`${ov('bc')}${X}${Q}+${d}`)} ít nhất là ${m$(`10${X}${Q}+${d}=${10 * Q + d}`)} và nhiều nhất là ${m$(`99${X}${Q}+${d}=${99 * Q + d}`)}. Do đó $a$ chỉ có thể là: ${noiSo(day(aMin, aMax))}.`)
    for (let a = aMin; a <= aMax; a++) {
      const v = 100 * a - d
      if (v % Q) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${ov('bc')}${X}${Q}=${100 * a}-${d}=${v}`)} (loại, vì ${m$(v)} không chia hết cho ${m$(Q)}).`)
      else { const x = v / Q
        if (x < 10 || x > 99) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${ov('bc')}=${v}:${Q}=${x}`)} (loại, vì không phải số có hai chữ số).`)
        else if (d >= x) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${ov('bc')}=${v}:${Q}=${x}`)} (loại, vì số dư ${m$(d)} phải bé hơn số chia).`)
        else { dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${ov('bc')}${X}${Q}=${100 * a}-${d}=${v}`)} nên ${m$(`${ov('bc')}=${v}:${Q}=${x}`)} (nhận, vì số dư ${m$(d)} bé hơn ${m$(x)}).`); ng.push(100 * a + x) } }
    }
    if (ng.length !== 1) return null
    const so = ng[0], x = so % 100
    return { noi_dung: `Tìm số có ba chữ số, biết nếu gạch chữ số hàng trăm ta được số có hai chữ số; lấy số ban đầu chia cho số có hai chữ số đó thì được thương là ${q} và dư ${d}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gạch chữ số hàng trăm thì số ban đầu bằng $a$ nhân $100$ cộng số còn lại. Phép chia có dư cho biết số ban đầu bằng ${m$(q)} lần số còn lại cộng ${m$(d)}, nên $a$ nhân $100$ bằng ${m$(q - 1)} lần số còn lại cộng ${m$(d)}.`,
      buoc: [`Gọi số ban đầu là ${m$(ov('abc'))} và viết phép chia có dư thành đẳng thức "số bị chia bằng thương nhân số chia cộng số dư".`, `Viết số ban đầu theo $a$ và ${m$(ov('bc'))} rồi bớt cả hai vế đi ${m$(ov('bc'))}.`, `Dùng điều kiện ${m$(ov('bc'))} có hai chữ số để biết $a$ có thể nhận những giá trị nào, rồi xét từng giá trị.`, 'Kiểm tra số dư bé hơn số chia, tính số cần tìm và thử lại.'],
      chu_y: 'Số dư luôn bé hơn số chia, và số còn lại sau khi gạch phải có đúng hai chữ số.',
      p2: [`Gọi số cần tìm là ${m$(ov('abc'))} ($a$, $b$, $c$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('abc')}=${ov('bc')}${X}${q}+${d}`)}`, m$(`a${X}100+${ov('bc')}=${ov('bc')}${X}${q}+${d}`), `${m$(`a${X}100=${ov('bc')}${X}${Q}+${d}`)} (bớt cả hai vế đi ${m$(ov('bc'))})`, ...dong, `Thử lại: ${m$(`${x}${X}${q}+${d}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03480', parent: null, ten: 'gach-chuc-nhan',
  ung_vien() {
    const r = []
    for (let k = 3; k <= 9; k++) { const ng = []; for (let n = 100; n <= 999; n++) { const a = Math.floor(n / 100), c = n % 10; if (n === k * (10 * a + c)) ng.push(n) }
      if (ng.length === 1) r.push({ k, chon: 'duy-nhat' }); else if (ng.length >= 2 && ng.length <= 4) { r.push({ k, chon: 'lon-nhat' }); r.push({ k, chon: 'be-nhat' }) } }
    return r
  },
  dung({ k, chon }) {
    // a×100 + b×10 + c = k×(a×10 + c)  ⇔  a×(100−10k) + b×10 = c×(k−1) ; xét c
    const P = 100 - 10 * k, Q = k - 1, dong = [], ng = []
    if (P <= 0) return null
    dong.push(`Vế trái ${m$(`a${X}${P}+b${X}10`)} là số tròn chục và ít nhất là ${m$(P)} (vì $a$ khác $0$), nên ${m$(`c${X}${Q}`)} phải là số tròn chục, ít nhất là ${m$(P)}.`)
    dong.push(`Các tích ${m$(`c${X}${Q}`)} với $c$ từ $0$ đến $9$ là: ${noiSo(day(0, 9).map((c) => c * Q))}.`)
    const hop = day(0, 9).filter((c) => (c * Q) % 10 === 0 && c * Q >= P)
    if (!hop.length) return null
    dong.push(`Trong đó các số tròn chục không nhỏ hơn ${m$(P)} là: ${noiSo(hop.map((c) => c * Q))}, ứng với ${hop.map((c) => m$(`c=${c}`)).join('; ')}.`)
    for (const c of hop) {
      const v = c * Q, con = []
      for (let a = 1; a <= 9; a++) { const t = v - a * P; if (t >= 0 && t % 10 === 0 && t / 10 <= 9) { con.push([a, t / 10]); ng.push(100 * a + t + c) } }
      dong.push(`Nếu ${m$(`c=${c}`)} thì ${m$(`a${X}${P}+b${X}10=${v}`)}; ` + (con.length ? `ta được ${con.map(([a, b]) => `${m$(`a=${a}`)}, ${m$(`b=${b}`)} (vì ${m$(`${a}${X}${P}+${b}${X}10=${v}`)})`).join(' hoặc ')}.` : 'không có chữ số $a$, $b$ nào thoả mãn (loại).'))
    }
    if (!ng.length) return null
    ng.sort((x, y) => x - y)
    const so = chon === 'be-nhat' ? ng[0] : ng.at(-1), a = Math.floor(so / 100), c = so % 10
    const dau = chon === 'duy-nhat' ? 'Tìm số có ba chữ số' : `Tìm số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} có ba chữ số`
    const ket = chon === 'duy-nhat' ? [] : [`Các số thoả mãn là: ${noiSo(ng)}. Số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} trong các số đó là ${m$(so)}.`]
    return { noi_dung: `${dau}, biết nếu gạch chữ số hàng chục ta được số có hai chữ số mà nhân số này với ${k} được số ban đầu.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gạch chữ số hàng chục của ${m$(ov('abc'))} thì còn số ${m$(ov('ac'))}. Viết cả hai số theo từng hàng, đặt số ban đầu bằng ${m$(k)} lần số còn lại rồi bớt hai vế để còn một đẳng thức gọn giữa các chữ số.`,
      buoc: [`Gọi số ban đầu là ${m$(ov('abc'))}, số còn lại sau khi gạch chữ số hàng chục là ${m$(ov('ac'))}.`, `Lập đẳng thức "số ban đầu bằng ${m$(k)} lần số còn lại" rồi viết cả hai số theo hàng.`, 'Bớt cả hai vế đi các số hạng giống nhau; nhận xét vế trái là số tròn chục để tìm chữ số $c$.', chon === 'duy-nhat' ? 'Tìm các chữ số $a$, $b$ còn lại rồi thử lại vào đề bài.' : `Tìm $a$, $b$, liệt kê các số thoả mãn rồi chọn số ${chon === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'}.`],
      chu_y: '$a$ khác $0$ vì là chữ số hàng trăm; $b$ và $c$ có thể bằng $0$.',
      p2: [`Gọi số cần tìm là ${m$(ov('abc'))} ($a$, $b$, $c$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('abc')}=${ov('ac')}${X}${k}`)}`, m$(`a${X}100+b${X}10+c=(a${X}10+c)${X}${k}`), m$(`a${X}100+b${X}10+c=a${X}${10 * k}+c${X}${k}`), `${m$(`a${X}${P}+b${X}10=c${X}${Q}`)} (bớt cả hai vế đi ${m$(`a${X}${10 * k}`)} và $c$)`, ...dong, ...ket, `Thử lại: ${m$(`${10 * a + c}${X}${k}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03476 · Chuyển chữ số cuối lên đầu số
// ═════════════════════════════════════════════════════════════════════════════════════════════
for (const n of [3, 4, 5]) {
  const tron = 10 ** (n - 1)                                             // giá trị của chữ số khi đứng đầu
  them({ dang: 'NDB03476', parent: null, ten: `chuyen-hieu-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let A = tron / 10 + 3; A < tron; A += n === 3 ? 1 : n === 4 ? 13 : 137) { const D = c * tron + A - (10 * A + c); if (D !== 0 && A % 10 !== c) r.push({ c, A, D }) } return r },
    dung({ c, A, D }) {
      const hon = D > 0, d = Math.abs(D), so = 10 * A + c, moi = c * tron + A
      const p2 = hon
        ? [`Số mới hơn số ban đầu ${m$(d)} đơn vị nên: ${m$(`${c * tron}+A=A${X}10+${c}+${d}`)}`, m$(`${c * tron}+A=A${X}10+${c + d}`), `${m$(`${c * tron - c - d}+A=A${X}10`)} (Bớt cả hai vế đi ${m$(c + d)})`, `${m$(`${c * tron - c - d}=A${X}9`)} (Bớt cả hai vế đi $A$)`, m$(`A=${c * tron - c - d}:9`), m$(`A=${A}`)]
        : [`Số mới kém số ban đầu ${m$(d)} đơn vị nên: ${m$(`A${X}10+${c}=${c * tron}+A+${d}`)}`, m$(`A${X}10+${c}=${c * tron + d}+A`), `${m$(`A${X}9+${c}=${c * tron + d}`)} (Bớt cả hai vế đi $A$)`, m$(`A${X}9=${c * tron + d}-${c}`), m$(`A${X}9=${c * tron + d - c}`), m$(`A=${c * tron + d - c}:9`), m$(`A=${A}`)]
      return { noi_dung: `Cho một số tự nhiên có ${CHU[n]} chữ số, chữ số hàng đơn vị là ${c}. Nếu chuyển chữ số ${c} đó lên đầu (các chữ số còn lại giữ nguyên thứ tự) thì được số mới ${hon ? 'hơn' : 'kém'} số ban đầu ${d} đơn vị. Tìm số ban đầu.`, dap_an: m$(so), loi_giai: lg({
        mau_chot: `Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đứng trước chữ số ${m$(c)}. Số ban đầu là ${m$(`A${X}10+${c}`)}; khi chuyển chữ số ${m$(c)} lên đầu thì nó đứng ở hàng ${HANG[n][0]}, số mới là ${m$(`${c * tron}+A`)}.`,
        buoc: [`Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đầu, viết số ban đầu và số mới theo $A$.`, `Lập đẳng thức từ điều kiện "số mới ${hon ? 'hơn' : 'kém'} số ban đầu ${m$(d)} đơn vị".`, 'Bớt cả hai vế đi cùng một số để còn $9$ lần $A$ bằng một số cụ thể.', `Chia cho $9$ để tìm $A$, viết chữ số ${m$(c)} vào bên phải $A$ để được số ban đầu và thử lại.`],
        chu_y: `Chữ số ${m$(c)} ở hàng đơn vị chỉ có giá trị ${m$(c)}, nhưng khi lên đầu số thì có giá trị ${m$(c * tron)}.`,
        p2: [`Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đầu của số ban đầu. Số ban đầu là: ${m$(`A${X}10+${c}`)}`, `Chuyển chữ số ${m$(c)} lên đầu thì được số mới là: ${m$(`${c * tron}+A`)}`, ...p2, `Số ban đầu là ${m$(so)}.`, `Thử lại: ${m$(hon ? `${moi}-${so}=${d}` : `${so}-${moi}=${d}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
    } })
}
for (const n of [3, 4]) {
  const tron = 10 ** (n - 1)
  them({ dang: 'NDB03476', parent: null, ten: `chuyen-tong-${n}cs`,
    ung_vien() { const r = []; for (let c = 1; c <= 9; c++) for (let A = tron / 10 + 5; A < tron; A += n === 3 ? 2 : 29) if (A % 10 !== c) r.push({ c, A }); return r },
    dung({ c, A }) {
      const so = 10 * A + c, moi = c * tron + A, S = so + moi, hs = c * tron + c
      return { noi_dung: `Cho một số tự nhiên có ${CHU[n]} chữ số, chữ số hàng đơn vị là ${c}. Nếu chuyển chữ số ${c} đó lên đầu (các chữ số còn lại giữ nguyên thứ tự) thì được số mới. Biết tổng của số mới và số ban đầu là ${S}, tìm số ban đầu.`, dap_an: m$(so), loi_giai: lg({
        mau_chot: `Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đứng trước chữ số ${m$(c)}. Số ban đầu là ${m$(`A${X}10+${c}`)}, số mới là ${m$(`${c * tron}+A`)}. Tổng hai số gồm $11$ lần $A$ và ${m$(hs)}.`,
        buoc: [`Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đầu, viết số ban đầu và số mới theo $A$.`, `Lập đẳng thức "số ban đầu cộng số mới bằng ${m$(S)}" rồi gộp các lần xuất hiện của $A$.`, `Bớt cả hai vế đi ${m$(hs)} để còn $11$ lần $A$.`, `Chia cho $11$ để tìm $A$, viết chữ số ${m$(c)} vào bên phải $A$ để được số ban đầu và thử lại.`],
        chu_y: `Chữ số ${m$(c)} ở hàng đơn vị chỉ có giá trị ${m$(c)}, nhưng khi lên đầu số thì có giá trị ${m$(c * tron)}.`,
        p2: [`Gọi $A$ là số tạo bởi ${CHU[n - 1]} chữ số đầu của số ban đầu. Số ban đầu là: ${m$(`A${X}10+${c}`)}`, `Chuyển chữ số ${m$(c)} lên đầu thì được số mới là: ${m$(`${c * tron}+A`)}`, `Tổng của hai số là ${m$(S)} nên: ${m$(`A${X}10+${c}+${c * tron}+A=${S}`)}`, m$(`A${X}11+${hs}=${S}`), m$(`A${X}11=${S}-${hs}`), m$(`A${X}11=${S - hs}`), m$(`A=${S - hs}:11`), m$(`A=${A}`), `Số ban đầu là ${m$(so)}.`, `Thử lại: ${m$(`${so}+${moi}=${S}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
    } })
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03477 · Đổi chỗ hai chữ số của một số   (kiểu tổng–hiệu hai chữ số đã có dạng riêng NDB03471 — không làm ở đây)
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03477', parent: null, ten: 'doi-gap',
  ung_vien() { const r = []; for (let be = 1; be <= 4; be++) for (let k = 2; k <= 9; k++) if (k * be <= 9) for (const chieu of ['chuc-lon', 'dv-lon']) r.push({ be, k, chieu }); return r },
  dung({ be, k, chieu }) {
    const lon = k * be, chucLon = chieu === 'chuc-lon', a = chucLon ? lon : be, b = chucLon ? be : lon, so = 10 * a + b, moi = 10 * b + a, D = Math.abs(so - moi)
    const tenLon = chucLon ? 'a' : 'b', tenBe = chucLon ? 'b' : 'a'
    const hieu = chucLon ? [`Số đó giảm đi ${m$(D)} đơn vị nên: ${m$(`${ov('ab')}-${ov('ba')}=${D}`)}`, m$(`a${X}10+b-b${X}10-a=${D}`), m$(`a${X}9-b${X}9=${D}`)] : [`Số đó tăng thêm ${m$(D)} đơn vị nên: ${m$(`${ov('ba')}-${ov('ab')}=${D}`)}`, m$(`b${X}10+a-a${X}10-b=${D}`), m$(`b${X}9-a${X}9=${D}`)]
    return { noi_dung: `Tìm số có hai chữ số, biết chữ số hàng ${chucLon ? 'chục' : 'đơn vị'} gấp ${k} lần chữ số hàng ${chucLon ? 'đơn vị' : 'chục'} và nếu đổi chỗ hai chữ số cho nhau thì số đó ${chucLon ? 'giảm đi' : 'tăng thêm'} ${D} đơn vị.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Khi đổi chỗ hai chữ số, số có hai chữ số thay đổi đúng $9$ lần hiệu hai chữ số. Vì vậy từ ${m$(D)} tìm được hiệu hai chữ số; kết hợp với "gấp ${m$(k)} lần" là bài toán hiệu – tỉ.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('ab'))}, số mới là ${m$(ov('ba'))}; viết cả hai số theo hàng chục, hàng đơn vị.`, `Lấy số lớn trừ số bé để thấy hiệu bằng $9$ lần hiệu hai chữ số, rồi tìm hiệu hai chữ số.`, `Chữ số lớn gấp ${m$(k)} lần chữ số bé nên hiệu hai chữ số bằng ${m$(k - 1)} lần chữ số bé; từ đó tìm chữ số bé.`, 'Tìm chữ số lớn, viết số cần tìm và thử lại.'],
      chu_y: 'Hai chữ số đều khác $0$ vì sau khi đổi chỗ vẫn được số có hai chữ số.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số khác $0$). Số mới là ${m$(ov('ba'))}.`, ...hieu, m$(`(${tenLon}-${tenBe})${X}9=${D}`), m$(`${tenLon}-${tenBe}=${D}:9`), m$(`${tenLon}-${tenBe}=${D / 9}`), `Vì ${m$(`${tenLon}=${tenBe}${X}${k}`)} nên: ${m$(`${tenBe}${X}${k}-${tenBe}=${D / 9}`)}`, m$(`${tenBe}${X}${k - 1}=${D / 9}`), `${m$(`${tenBe}=${D / 9}:${k - 1}`)}, tức là ${m$(`${tenBe}=${be}`)}.`, `Khi đó: ${m$(`${tenLon}=${be}${X}${k}`)}, tức là ${m$(`${tenLon}=${lon}`)}.`, `Thử lại: ${m$(chucLon ? `${so}-${moi}=${D}` : `${moi}-${so}=${D}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
  } })
them({ dang: 'NDB03477', parent: null, ten: 'doi-chia-du',
  ung_vien() {
    const r = []
    for (let q = 2; q <= 8; q++) for (let d = 0; d <= 40; d++) {
      const ng = []; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) { const so = 10 * a + b, moi = 10 * b + a; if (moi === q * so + d && d < so) ng.push(so) }
      if (ng.length === 1) r.push({ q, d })
    }
    return r
  },
  dung({ q, d }) {
    // b×10 + a = q×(a×10 + b) + d  ⇔  b×(10−q) = a×(10q−1) + d ; xét a
    const P = 10 * q - 1, Q = 10 - q, dong = [], ng = []
    const aMax = Math.min(9, Math.floor((9 * Q - d) / P))
    if (aMax < 1 || aMax > 5) return null
    dong.push(`Vì $b$ là chữ số nên ${m$(`b${X}${Q}`)} nhiều nhất là ${m$(`9${X}${Q}=${9 * Q}`)}. Do đó $a$ chỉ có thể là: ${noiSo(day(1, aMax))}.`)
    for (let a = 1; a <= aMax; a++) {
      const v = a * P + d
      if (v % Q) dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`b${X}${Q}=${a}${X}${P}${d ? `+${d}` : ''}=${v}`)} (loại, vì ${m$(v)} không chia hết cho ${m$(Q)}).`)
      else { const b = v / Q; dong.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`b${X}${Q}=${a}${X}${P}${d ? `+${d}` : ''}=${v}`)} nên ${m$(`b=${v}:${Q}=${b}`)}${d < 10 * a + b ? '' : ` (loại, vì số dư ${m$(d)} phải bé hơn số chia)`}.`); if (d < 10 * a + b && b >= 1 && b <= 9) ng.push([a, b]) }
    }
    if (ng.length !== 1) return null
    const [a, b] = ng[0], so = 10 * a + b, moi = 10 * b + a
    return { noi_dung: `Tìm số có hai chữ số, biết nếu đổi chỗ hai chữ số của số đó cho nhau thì được số mới; lấy số mới chia cho số ban đầu được thương là ${q}${d ? ` và dư ${d}` : ' (không dư)'}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Gọi số cần tìm là ${m$(ov('ab'))} thì số mới là ${m$(ov('ba'))}. Phép chia cho biết số mới bằng ${m$(q)} lần số ban đầu${d ? ` cộng ${m$(d)}` : ''}; viết hai số theo hàng rồi bớt hai vế để còn một đẳng thức gọn giữa $a$ và $b$.`,
      buoc: [`Gọi số cần tìm là ${m$(ov('ab'))}, số mới là ${m$(ov('ba'))} và viết phép chia thành đẳng thức "số bị chia bằng thương nhân số chia${d ? ' cộng số dư' : ''}".`, 'Viết cả hai số theo hàng chục, hàng đơn vị rồi bớt cả hai vế đi các số hạng giống nhau.', 'Dùng điều kiện $b$ là chữ số để biết $a$ có thể nhận những giá trị nào, rồi xét từng giá trị.', 'Viết số cần tìm và thử lại bằng phép chia.'],
      chu_y: d ? 'Số dư phải bé hơn số chia; hai chữ số đều khác $0$ vì sau khi đổi chỗ vẫn được số có hai chữ số.' : 'Hai chữ số đều khác $0$ vì sau khi đổi chỗ vẫn được số có hai chữ số.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số khác $0$). Số mới là ${m$(ov('ba'))}.`, `Theo đề bài ta có: ${m$(`${ov('ba')}=${ov('ab')}${X}${q}${d ? `+${d}` : ''}`)}`, m$(`b${X}10+a=a${X}${10 * q}+b${X}${q}${d ? `+${d}` : ''}`), `${m$(`b${X}${Q}=a${X}${P}${d ? `+${d}` : ''}`)} (bớt cả hai vế đi ${m$(`b${X}${q}`)} và $a$)`, ...dong, `Thử lại: ${m$(`${so}${X}${q}${d ? `+${d}` : ''}=${moi}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
  } })
them({ dang: 'NDB03477', parent: null, ten: 'doi-chuc-dv-3cs',
  ung_vien() { const r = []; for (let h = 1; h <= 9; h++) for (let be = 1; be <= 4; be++) for (let k = 2; k <= 9; k++) if (k * be <= 9) for (const chieu of ['chuc-lon', 'dv-lon']) if ((h + be + k) % 3 === 0) r.push({ h, be, k, chieu }); return r },
  dung({ h, be, k, chieu }) {
    const lon = k * be, chucLon = chieu === 'chuc-lon', b = chucLon ? lon : be, c = chucLon ? be : lon, so = 100 * h + 10 * b + c, moi = 100 * h + 10 * c + b, D = Math.abs(so - moi)
    const tenLon = chucLon ? 'b' : 'c', tenBe = chucLon ? 'c' : 'b'
    const hieu = chucLon ? [`Số đó giảm đi ${m$(D)} đơn vị nên: ${m$(`${ov(`${h}bc`)}-${ov(`${h}cb`)}=${D}`)}`, m$(`${100 * h}+b${X}10+c-${100 * h}-c${X}10-b=${D}`), m$(`b${X}9-c${X}9=${D}`)] : [`Số đó tăng thêm ${m$(D)} đơn vị nên: ${m$(`${ov(`${h}cb`)}-${ov(`${h}bc`)}=${D}`)}`, m$(`${100 * h}+c${X}10+b-${100 * h}-b${X}10-c=${D}`), m$(`c${X}9-b${X}9=${D}`)]
    return { noi_dung: `Tìm số có ba chữ số có chữ số hàng trăm là ${h}, biết chữ số hàng ${chucLon ? 'chục' : 'đơn vị'} gấp ${k} lần chữ số hàng ${chucLon ? 'đơn vị' : 'chục'} và nếu đổi chỗ chữ số hàng chục với chữ số hàng đơn vị thì số đó ${chucLon ? 'giảm đi' : 'tăng thêm'} ${D} đơn vị.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Chữ số hàng trăm không đổi nên khi đổi chỗ chữ số hàng chục với chữ số hàng đơn vị, số đó thay đổi đúng $9$ lần hiệu hai chữ số ấy. Từ ${m$(D)} tìm được hiệu hai chữ số; kết hợp với "gấp ${m$(k)} lần" là bài toán hiệu – tỉ.`,
      buoc: [`Gọi số cần tìm là ${m$(ov(`${h}bc`))}, số mới là ${m$(ov(`${h}cb`))}; viết cả hai số theo từng hàng.`, 'Lấy số lớn trừ số bé để thấy hiệu bằng $9$ lần hiệu hai chữ số, rồi tìm hiệu hai chữ số.', `Chữ số lớn gấp ${m$(k)} lần chữ số bé nên hiệu hai chữ số bằng ${m$(k - 1)} lần chữ số bé; từ đó tìm chữ số bé.`, 'Tìm chữ số lớn, viết số cần tìm và thử lại.'],
      chu_y: `Chữ số hàng trăm ${m$(h)} có mặt ở cả hai số nên triệt tiêu khi trừ.`,
      p2: [`Gọi số cần tìm là ${m$(ov(`${h}bc`))} ($b$, $c$ là các chữ số). Số mới là ${m$(ov(`${h}cb`))}.`, ...hieu, m$(`(${tenLon}-${tenBe})${X}9=${D}`), m$(`${tenLon}-${tenBe}=${D}:9`), m$(`${tenLon}-${tenBe}=${D / 9}`), `Vì ${m$(`${tenLon}=${tenBe}${X}${k}`)} nên: ${m$(`${tenBe}${X}${k}-${tenBe}=${D / 9}`)}`, m$(`${tenBe}${X}${k - 1}=${D / 9}`), `${m$(`${tenBe}=${D / 9}:${k - 1}`)}, tức là ${m$(`${tenBe}=${be}`)}.`, `Khi đó: ${m$(`${tenLon}=${be}${X}${k}`)}, tức là ${m$(`${tenLon}=${lon}`)}.`, `Thử lại: ${m$(chucLon ? `${so}-${moi}=${D}` : `${moi}-${so}=${D}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
  } })
them({ dang: 'NDB03477', parent: null, ten: 'doi-tram-dv-3cs',
  ung_vien() { const r = []; for (let g = 0; g <= 9; g++) for (let be = 1; be <= 4; be++) for (let k = 2; k <= 9; k++) if (k * be <= 9) for (const chieu of ['tram-lon', 'dv-lon']) if ((g + be + k) % 4 === 0) r.push({ g, be, k, chieu }); return r },
  dung({ g, be, k, chieu }) {
    const lon = k * be, tramLon = chieu === 'tram-lon', a = tramLon ? lon : be, c = tramLon ? be : lon, so = 100 * a + 10 * g + c, moi = 100 * c + 10 * g + a, D = Math.abs(so - moi)
    const tenLon = tramLon ? 'a' : 'c', tenBe = tramLon ? 'c' : 'a'
    const hieu = tramLon ? [`Số đó giảm đi ${m$(D)} đơn vị nên: ${m$(`${ov(`a${g}c`)}-${ov(`c${g}a`)}=${D}`)}`, m$(`a${X}100+${10 * g}+c-c${X}100-${10 * g}-a=${D}`), m$(`a${X}99-c${X}99=${D}`)] : [`Số đó tăng thêm ${m$(D)} đơn vị nên: ${m$(`${ov(`c${g}a`)}-${ov(`a${g}c`)}=${D}`)}`, m$(`c${X}100+${10 * g}+a-a${X}100-${10 * g}-c=${D}`), m$(`c${X}99-a${X}99=${D}`)]
    return { noi_dung: `Tìm số có ba chữ số có chữ số hàng chục là ${g}, biết chữ số hàng ${tramLon ? 'trăm' : 'đơn vị'} gấp ${k} lần chữ số hàng ${tramLon ? 'đơn vị' : 'trăm'} và nếu đổi chỗ chữ số hàng trăm với chữ số hàng đơn vị thì số đó ${tramLon ? 'giảm đi' : 'tăng thêm'} ${D} đơn vị.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Chữ số hàng chục không đổi nên khi đổi chỗ chữ số hàng trăm với chữ số hàng đơn vị, số đó thay đổi đúng $99$ lần hiệu hai chữ số ấy. Từ ${m$(D)} tìm được hiệu hai chữ số; kết hợp với "gấp ${m$(k)} lần" là bài toán hiệu – tỉ.`,
      buoc: [`Gọi số cần tìm là ${m$(ov(`a${g}c`))}, số mới là ${m$(ov(`c${g}a`))}; viết cả hai số theo từng hàng.`, 'Lấy số lớn trừ số bé để thấy hiệu bằng $99$ lần hiệu hai chữ số, rồi tìm hiệu hai chữ số.', `Chữ số lớn gấp ${m$(k)} lần chữ số bé nên hiệu hai chữ số bằng ${m$(k - 1)} lần chữ số bé; từ đó tìm chữ số bé.`, 'Tìm chữ số lớn, viết số cần tìm và thử lại.'],
      chu_y: 'Chữ số hàng trăm và chữ số hàng đơn vị đều khác $0$ vì sau khi đổi chỗ vẫn được số có ba chữ số.',
      p2: [`Gọi số cần tìm là ${m$(ov(`a${g}c`))} ($a$, $c$ là các chữ số khác $0$). Số mới là ${m$(ov(`c${g}a`))}.`, ...hieu, m$(`(${tenLon}-${tenBe})${X}99=${D}`), m$(`${tenLon}-${tenBe}=${D}:99`), m$(`${tenLon}-${tenBe}=${D / 99}`), `Vì ${m$(`${tenLon}=${tenBe}${X}${k}`)} nên: ${m$(`${tenBe}${X}${k}-${tenBe}=${D / 99}`)}`, m$(`${tenBe}${X}${k - 1}=${D / 99}`), `${m$(`${tenBe}=${D / 99}:${k - 1}`)}, tức là ${m$(`${tenBe}=${be}`)}.`, `Khi đó: ${m$(`${tenLon}=${be}${X}${k}`)}, tức là ${m$(`${tenLon}=${lon}`)}.`, `Thử lại: ${m$(tramLon ? `${so}-${moi}=${D}` : `${moi}-${so}=${D}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03481 · Số bằng k lần chữ số hàng đơn vị của nó
// ═════════════════════════════════════════════════════════════════════════════════════════════
const kLanDv = (k) => { const r = []; for (let n = 1; n <= 9 * k; n++) if (n === k * (n % 10)) r.push(n); return r }
them({ dang: 'NDB03481', parent: 'T14T0000002218', ten: 'k-lan-dv',
  ung_vien() { const r = []; for (let k = 2; k <= 99; k++) { if (k === 9) continue; const ng = kLanDv(k); if (ng.length === 1) r.push({ k, nhieu: false }); else if (ng.length >= 2 && ng.length <= 4) r.push({ k, nhieu: true }) } return r },
  dung({ k, nhieu }) {
    const ng = kLanDv(k), Q = k - 1, tich = day(1, 9).map((b) => b * Q), hop = day(1, 9).filter((b) => (b * Q) % 10 === 0)
    if (hop.length !== ng.length) return null
    const tim = hop.map((b) => `Nếu ${m$(`b=${b}`)} thì ${m$(`A${X}10=${b * Q}`)} nên ${m$(`A=${(b * Q) / 10}`)}, ta được số ${m$((b * Q) + b)}.`)
    const thu = ng.map((n) => m$(`${n % 10}${X}${k}=${n}`)).join('; ')
    return { loai_cau: nhieu ? 'tu_luan' : 'tra_loi_ngan', noi_dung: nhieu ? `Tìm tất cả các số tự nhiên khác 0, biết mỗi số đó bằng ${k} lần chữ số hàng đơn vị của nó.` : `Tìm một số tự nhiên khác 0, biết số đó bằng ${k} lần chữ số hàng đơn vị của nó.`, dap_an: noiSo(ng), loi_giai: lg({
      mau_chot: `Gọi $b$ là chữ số hàng đơn vị, $A$ là số tạo bởi các chữ số đứng trước $b$ thì số cần tìm bằng $A$ nhân $10$ cộng $b$. Số đó bằng ${m$(k)} lần $b$ nên $A$ nhân $10$ bằng ${m$(Q)} lần $b$, là một số tròn chục.`,
      buoc: ['Gọi $b$ là chữ số hàng đơn vị, $A$ là số tạo bởi các chữ số còn lại và viết số cần tìm theo $A$ và $b$.', `Lập đẳng thức "số cần tìm bằng ${m$(k)} lần $b$" rồi bớt cả hai vế đi $b$.`, `Vế trái là số tròn chục nên xét các tích của ${m$(Q)} với $b$ từ $1$ đến $9$ để chọn tích tròn chục.`, 'Từ $b$ tìm $A$, viết số cần tìm và thử lại.'],
      chu_y: 'Nếu $b=0$ thì số cần tìm bằng $0$, mà đề yêu cầu số khác $0$ nên chỉ xét $b$ từ $1$ đến $9$.',
      p2: ['Gọi chữ số hàng đơn vị của số cần tìm là $b$, số tạo bởi các chữ số còn lại là $A$. Số cần tìm là: ' + m$(`A${X}10+b`), `Theo đề bài ta có: ${m$(`A${X}10+b=b${X}${k}`)}`, `${m$(`A${X}10=b${X}${Q}`)} (bớt cả hai vế đi $b$)`, 'Nếu $b=0$ thì $A=0$, số cần tìm bằng $0$ (loại vì số cần tìm khác $0$).', `Vì ${m$(`A${X}10`)} là số tròn chục nên ${m$(`b${X}${Q}`)} phải là số tròn chục.`, `Các tích ${m$(`b${X}${Q}`)} với $b$ từ $1$ đến $9$ là: ${noiSo(tich)}.`, `Trong đó ${hop.length === 1 ? 'chỉ có' : 'có'} ${noiSo(hop.map((b) => b * Q))} là số tròn chục, ứng với ${hop.map((b) => m$(`b=${b}`)).join('; ')}.`, ...tim, `Thử lại: ${thu} (đúng).`, nhieu ? `Vậy các số cần tìm là: ${noiSo(ng)}.` : `Vậy số cần tìm là ${m$(ng[0])}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03482 · Số chia cho tổng các chữ số được thương và số dư cho trước
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03482', parent: 'T14T0000002219', ten: 'chia-tong-2cs',
  ung_vien() {
    const r = []
    for (let q = 2; q <= 9; q++) for (let d = 0; d <= 17; d++) {
      if (q === 9 && d === 1) continue
      const ng = []; for (let n = 10; n <= 99; n++) { const s = Math.floor(n / 10) + (n % 10); if (d < s && n === q * s + d) ng.push(n) }
      if (ng.length === 1) r.push({ q, d, kieu: 'chia' })
    }
    for (let q = 2; q <= 9; q++) for (let d = 1; d <= 40; d++) {
      const ng = []; for (let n = 10; n <= 99; n++) { const s = Math.floor(n / 10) + (n % 10); if (n === q * s + d) ng.push(n) }
      if (ng.length === 1 && d >= Math.floor(ng[0] / 10) + (ng[0] % 10)) r.push({ q, d, kieu: 'cong' })
    }
    return r
  },
  dung({ q, d, kieu }) {
    const cong = kieu === 'cong'
    // a×10 + b = (a+b)×q + d  ⇔  a×(10−q) = b×(q−1) + d ; xét b
    const P = 10 - q, Q = q - 1, dong = [], ng = []
    const bMax = Math.min(9, Math.floor((9 * P - d) / Q))
    if (bMax < 0 || bMax > 6) return null
    dong.push(`Vì $a$ lớn nhất là $9$ nên ${m$(`a${X}${P}`)} lớn nhất là ${m$(`9${X}${P}=${9 * P}`)}. Do đó $b$ chỉ có thể là: ${noiSo(day(0, bMax))}.`)
    for (let b = 0; b <= bMax; b++) {
      const v = b * Q + d, ve = `${b}${X}${Q}${d ? `+${d}` : ''}`
      if (v === 0) { dong.push(`Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}${P}=0`)} nên $a=0$ (loại, vì $a$ khác $0$).`); continue }
      if (v % P) { dong.push(`Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}${P}=${ve}=${v}`)} (loại, vì ${m$(v)} không chia hết cho ${m$(P)}).`); continue }
      const a = v / P, s = a + b
      if (cong) { dong.push(`Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}${P}=${ve}=${v}`)} nên ${m$(`a=${a}`)} (nhận).`); ng.push([a, b]) }
      else if (d >= s) dong.push(`Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}${P}=${ve}=${v}`)} nên ${m$(`a=${a}`)}; khi đó tổng các chữ số là ${m$(`${a}+${b}=${s}`)} (loại, vì số dư ${m$(d)} phải bé hơn số chia).`)
      else { dong.push(`Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}${P}=${ve}=${v}`)} nên ${m$(`a=${a}`)}; khi đó tổng các chữ số là ${m$(`${a}+${b}=${s}`)}${d ? `, số dư ${m$(d)} bé hơn ${m$(s)}` : ''} (nhận).`); ng.push([a, b]) }
    }
    if (ng.length !== 1) return null
    const [a, b] = ng[0], so = 10 * a + b, s = a + b
    if (cong) return { noi_dung: `Tìm một số tự nhiên có hai chữ số, biết số đó bằng ${q} lần tổng các chữ số của nó cộng thêm ${d}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Viết số theo hàng chục, hàng đơn vị và viết ${m$(q)} lần tổng các chữ số thành ${m$(`a${X}${q}+b${X}${q}`)}; bớt cả hai vế đi các số hạng giống nhau để còn một đẳng thức gọn giữa $a$ và $b$, rồi xét từng giá trị của $b$.`,
      buoc: [`Gọi số là ${m$(ov('ab'))} và viết đẳng thức "số bằng ${m$(q)} lần tổng các chữ số cộng ${m$(d)}".`, 'Viết số theo hàng chục, hàng đơn vị rồi bớt cả hai vế đi các số hạng giống nhau.', 'Dùng điều kiện $a$ là chữ số không lớn hơn $9$ để biết $b$ chỉ nhận một vài giá trị.', 'Xét từng giá trị của $b$ để tìm $a$, rồi thử lại.'],
      chu_y: `Đây không phải phép chia có dư: số ${m$(d)} được cộng thêm nên không cần bé hơn tổng các chữ số.`,
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('ab')}=(a+b)${X}${q}+${d}`)}`, m$(`a${X}10+b=a${X}${q}+b${X}${q}+${d}`), `${m$(`a${X}${P}+b=b${X}${q}+${d}`)} (bớt cả hai vế đi ${m$(`a${X}${q}`)})`, `${m$(`a${X}${P}=b${X}${Q}+${d}`)} (bớt cả hai vế đi $b$)`, ...dong, `Thử lại: ${m$(`(${a}+${b})${X}${q}+${d}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
    return { noi_dung: `Tìm một số tự nhiên có hai chữ số, biết số đó chia cho tổng các chữ số của nó được thương là ${q}${d ? ` và dư ${d}` : ' (không dư)'}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Số chia cho tổng các chữ số được thương ${m$(q)}${d ? ` dư ${m$(d)}` : ''} thì số đó bằng ${m$(q)} lần tổng các chữ số${d ? ` cộng ${m$(d)}` : ''}; viết theo hàng chục, hàng đơn vị rồi bớt hai vế để còn một đẳng thức gọn giữa $a$ và $b$.`,
      buoc: [`Gọi số là ${m$(ov('ab'))} và viết phép chia thành đẳng thức "số bị chia bằng thương nhân số chia${d ? ' cộng số dư' : ''}".`, 'Viết số theo hàng chục, hàng đơn vị rồi bớt cả hai vế đi các số hạng giống nhau.', 'Dùng điều kiện $a$ là chữ số không lớn hơn $9$ để xét các giá trị có thể của $b$.', d ? 'Loại trường hợp số dư không bé hơn số chia, rồi thử lại.' : 'Viết số cần tìm rồi thử lại.'],
      chu_y: d ? 'Số dư phải bé hơn số chia, tức là bé hơn tổng các chữ số.' : '$a$ là chữ số hàng chục nên $a$ khác $0$.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('ab')}=(a+b)${X}${q}${d ? `+${d}` : ''}`)}`, m$(`a${X}10+b=a${X}${q}+b${X}${q}${d ? `+${d}` : ''}`), `${m$(`a${X}${P}+b=b${X}${q}${d ? `+${d}` : ''}`)} (bớt cả hai vế đi ${m$(`a${X}${q}`)})`, `${m$(`a${X}${P}=b${X}${Q}${d ? `+${d}` : ''}`)} (bớt cả hai vế đi $b$)`, ...dong, `Thử lại: ${m$(`${s}${X}${q}${d ? `+${d}` : ''}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })
them({ dang: 'NDB03482', parent: 'T14T0000002220', ten: 'chia-tong-3cs-11',
  ung_vien() {
    const r = []
    for (let d = 1; d <= 17; d++) { const ng = []; for (let n = 100; n <= 999; n++) { const s = Math.floor(n / 100) + (Math.floor(n / 10) % 10) + (n % 10); if (d < s && n === 11 * s + d) ng.push(n) } if (ng.length === 1) r.push({ d }) }
    return r
  },
  dung({ d }) {
    // a×100 + b×10 + c = (a+b+c)×11 + d  ⇔  a×89 = b + c×10 + d
    const v = 89 - d, c = Math.floor(v / 10), b = v % 10, so = 100 + 10 * b + c, s = 1 + b + c
    if (c < 1 || d >= s || so !== 11 * s + d) return null
    return { noi_dung: `Tìm một số tự nhiên có ba chữ số, biết số đó chia cho tổng các chữ số của nó được thương là 11 và dư ${d}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Số chia cho tổng các chữ số được thương $11$ dư ${m$(d)} thì số đó bằng $11$ lần tổng các chữ số cộng ${m$(d)}; viết theo hàng trăm, chục, đơn vị rồi bớt hai vế để tìm quan hệ giữa các chữ số.`,
      buoc: [`Gọi số là ${m$(ov('abc'))} và viết đẳng thức "số bằng $11$ lần tổng các chữ số cộng ${m$(d)}".`, 'Viết số theo hàng trăm, chục, đơn vị rồi bớt cả hai vế đi các số hạng giống nhau.', `So sánh với giá trị lớn nhất của vế phải để tìm chữ số $a$.`, `Nhận ra ${m$(`c${X}10+b`)} chính là số ${m$(ov('cb'))} để tìm $b$, $c$, rồi kiểm tra số dư và thử lại.`],
      chu_y: 'Số dư phải bé hơn số chia, tức là bé hơn tổng các chữ số.',
      p2: [`Gọi số cần tìm là ${m$(ov('abc'))} ($a$, $b$, $c$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('abc')}=(a+b+c)${X}11+${d}`)}`, m$(`a${X}100+b${X}10+c=a${X}11+b${X}11+c${X}11+${d}`), `${m$(`a${X}89=b+c${X}10+${d}`)} (bớt cả hai vế đi ${m$(`a${X}11`)}; ${m$(`b${X}10`)}; $c$)`, `Vì $b$, $c$ là chữ số nên ${m$(`b+c${X}10+${d}`)} lớn nhất là ${m$(`9+90+${d}=${99 + d}`)}.`, `Nếu $a$ từ $2$ trở lên thì ${m$(`a${X}89`)} ít nhất là ${m$(`2${X}89=178`)}, lớn hơn ${m$(99 + d)} (loại). Vậy $a=1$.`, `Khi đó: ${m$(`b+c${X}10=89-${d}`)}`, m$(`c${X}10+b=${v}`), `Do đó ${m$(`${ov('cb')}=${v}`)} nên ${m$(`c=${c}`)}, ${m$(`b=${b}`)}.`, `Tổng các chữ số là ${m$(`1+${b}+${c}=${s}`)}, số dư ${m$(d)} bé hơn ${m$(s)} (nhận).`, `Thử lại: ${m$(`${s}${X}11+${d}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03483 · Số gấp k lần tích các chữ số của nó
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03483', parent: null, ten: 'k-lan-tich-2cs',
  ung_vien: () => [2, 3, 6, 11].map((k) => ({ k })),
  dung({ k }) {
    const ng = []; for (let n = 11; n <= 99; n++) { const a = Math.floor(n / 10), b = n % 10; if (b && n === k * a * b) ng.push(n) }
    const xet = [[1, 11], [2, 6], [5, 3]].map(([m, v]) => {
      const dau = m === 1 ? `Nếu $m=1$ thì ${m$(`${k}${X}a=11`)}` : `Nếu ${m$(`m=${m}`)} thì ${m$(`${k}${X}a${X}${m}=${10 + m}`)} nên ${m$(`${k}${X}a=${v}`)}`
      if (v % k) return `${dau} (loại, vì ${m$(v)} không chia hết cho ${m$(k)}).`
      const a = v / k, b = a * m
      return b > 9 ? `${dau}, suy ra ${m$(`a=${a}`)} và ${m$(`b=${a}${X}${m}=${b}`)} (loại, vì $b$ là chữ số).` : `${dau}, suy ra ${m$(`a=${a}`)} và ${m$(`b=${a}${X}${m}=${b}`)}; ta được số ${m$(10 * a + b)}.`
    })
    const nhieu = ng.length > 1
    return { loai_cau: nhieu ? 'tu_luan' : 'tra_loi_ngan', noi_dung: nhieu ? `Tìm tất cả các số tự nhiên có hai chữ số, biết mỗi số đó gấp ${k} lần tích các chữ số của nó.` : `Tìm số tự nhiên có hai chữ số, biết rằng số đó gấp ${k} lần tích các chữ số của nó.`, dap_an: noiSo(ng), loi_giai: lg({
      mau_chot: `Số ${m$(ov('ab'))} gấp ${m$(k)} lần tích ${m$(`a${X}b`)} nên ${m$(`a${X}10+b`)} chia hết cho $a$, do đó $b$ chia hết cho $a$. Đặt ${m$(`b=a${X}m`)} thì đẳng thức rút gọn được và chỉ còn rất ít trường hợp của $m$.`,
      buoc: [`Gọi số là ${m$(ov('ab'))} và viết đẳng thức "số bằng ${m$(k)} lần tích các chữ số".`, `Nhận xét $b$ chia hết cho $a$ rồi đặt ${m$(`b=a${X}m`)}, thay vào và chia cả hai vế cho $a$.`, 'Nhận xét $10$ chia hết cho $m$ để biết $m$ chỉ có thể là $1$; $2$; $5$ hoặc $10$.', 'Xét từng giá trị của $m$ để tìm $a$, $b$, rồi thử lại.'],
      chu_y: 'Cả hai chữ số đều khác $0$, vì nếu có chữ số $0$ thì tích các chữ số bằng $0$.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số khác $0$, vì nếu $b=0$ thì tích các chữ số bằng $0$).`, `Theo đề bài ta có: ${m$(`${ov('ab')}=${k}${X}a${X}b`)}`, m$(`a${X}10+b=${k}${X}a${X}b`), `Vì ${m$(`a${X}10`)} và ${m$(`${k}${X}a${X}b`)} đều chia hết cho $a$ nên $b$ chia hết cho $a$. Đặt ${m$(`b=a${X}m`)} ($m$ là số tự nhiên khác $0$).`, `Thay vào ta có: ${m$(`a${X}10+a${X}m=${k}${X}a${X}a${X}m`)}`, `${m$(`10+m=${k}${X}a${X}m`)} (chia cả hai vế cho $a$)`, `Vì $m$ và ${m$(`${k}${X}a${X}m`)} đều chia hết cho $m$ nên $10$ chia hết cho $m$. Do đó $m$ chỉ có thể là $1$; $2$; $5$ hoặc $10$.`, 'Nếu $m=10$ thì $b$ ít nhất là $10$ (loại, vì $b$ là chữ số).', ...xet, `Thử lại: ${ng.map((n) => m$(`${k}${X}${Math.floor(n / 10)}${X}${n % 10}=${n}`)).join('; ')} (đúng).`, nhieu ? `Vậy các số cần tìm là: ${noiSo(ng)}.` : `Vậy số cần tìm là ${m$(ng[0])}.`] }) }
  } })
them({ dang: 'NDB03483', parent: null, ten: 'chia-tich-2cs',
  ung_vien() {
    const r = []
    for (let q = 4; q <= 12; q++) for (let d = 1; d <= 30; d++) {
      const ng = []; for (let n = 11; n <= 99; n++) { const a = Math.floor(n / 10), b = n % 10; if (b && d < a * b && n === q * a * b + d) ng.push(n) }
      if (ng.length === 1) r.push({ q, d })
    }
    return r
  },
  dung({ q, d }) {
    // a×10 + b = q×a×b + d ; b×q < 20 ⇒ b ≤ ⌊19/q⌋ ; với mỗi b: a×(10 − q×b) = d − b  hoặc  a×(q×b − 10) = b − d
    const bMax = Math.floor(19 / q), dong = [], ng = []
    for (let b = 1; b <= bMax; b++) {
      const he = 10 - q * b, dau = `Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}10+${b}=a${X}${q * b}+${d}`)}`
      if (he === 0) { dong.push(`${dau}, bớt cả hai vế đi ${m$(`a${X}10`)} thì còn ${m$(b)} và ${m$(d)}, mà ${m$(b)} khác ${m$(d)} (loại).`); if (b === d) return null; continue }
      const tu = he > 0 ? d - b : b - d, mau = Math.abs(he)
      const rut = he > 0 ? `${m$(`a${X}${mau}=${d}-${b}`)}` : `${m$(`a${X}${mau}=${b}-${d}`)}`
      if (tu <= 0) { dong.push(`${dau}, suy ra ${rut} (loại, vì ${he > 0 ? (d === b ? 'khi đó $a=0$' : `${m$(d)} bé hơn ${m$(b)}`) : (d === b ? 'khi đó $a=0$' : `${m$(b)} bé hơn ${m$(d)}`)}).`); continue }
      if (tu % mau) { dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a${X}${mau}=${tu}`)} (loại, vì ${m$(tu)} không chia hết cho ${m$(mau)}).`); continue }
      const a = tu / mau
      if (a > 9) { dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a=${a}`)} (loại, vì $a$ là chữ số).`); continue }
      if (d >= a * b) { dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a=${a}`)}; khi đó tích các chữ số là ${m$(`${a}${X}${b}=${a * b}`)} (loại, vì số dư ${m$(d)} phải bé hơn số chia).`); continue }
      dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a=${a}`)}; khi đó tích các chữ số là ${m$(`${a}${X}${b}=${a * b}`)}, số dư ${m$(d)} bé hơn ${m$(a * b)} (nhận).`); ng.push([a, b])
    }
    if (ng.length !== 1) return null
    const [a, b] = ng[0], so = 10 * a + b
    return { noi_dung: `Tìm số tự nhiên có hai chữ số, biết số đó chia cho tích các chữ số của nó được thương là ${q} và dư ${d}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Số đó bằng ${m$(q)} lần tích các chữ số cộng ${m$(d)}. Vì số có hai chữ số ${m$(ov('ab'))} luôn bé hơn ${m$(`a${X}20`)} nên ${m$(`b${X}${q}`)} phải bé hơn $20$; do đó $b$ chỉ nhận rất ít giá trị, xét từng giá trị để tìm $a$.`,
      buoc: [`Gọi số là ${m$(ov('ab'))} và viết phép chia thành đẳng thức "số bằng ${m$(q)} lần tích các chữ số cộng ${m$(d)}".`, `So sánh ${m$(`${q}${X}a${X}b`)} với ${m$(`a${X}20`)} để thấy ${m$(`b${X}${q}`)} bé hơn $20$, từ đó biết $b$ có thể nhận những giá trị nào.`, 'Với mỗi giá trị của $b$, thay vào đẳng thức rồi bớt hai vế để tìm $a$.', 'Kiểm tra số dư bé hơn số chia, rồi thử lại.'],
      chu_y: 'Cả hai chữ số đều khác $0$ (số chia là tích các chữ số nên phải khác $0$), và số dư phải bé hơn số chia.',
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('ab')}=${q}${X}a${X}b+${d}`)}`, `Vì ${m$(ov('ab'))} bé hơn ${m$(`(a+1)${X}10`)}, mà ${m$(`(a+1)${X}10`)} không vượt quá ${m$(`a${X}20`)} nên ${m$(`${q}${X}a${X}b`)} bé hơn ${m$(`a${X}20`)}, suy ra ${m$(`b${X}${q}`)} bé hơn $20$.`, `Do đó $b$ chỉ có thể là: ${noiSo(day(1, bMax))}.`, ...dong, `Thử lại: ${m$(`${q}${X}${a}${X}${b}+${d}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

them({ dang: 'NDB03483', parent: null, ten: 'cong-tich-2cs',
  ung_vien() {
    const r = []
    for (let q = 1; q <= 9; q++) for (let d = 1; d <= 60; d++) {
      const ng = []; for (let n = 10; n <= 99; n++) { const a = Math.floor(n / 10), b = n % 10; if (n === q * a * b + d) ng.push(n) }
      if (ng.length === 1 && ng[0] % 10 && d % 10) r.push({ q, d })
    }
    return r
  },
  dung({ q, d }) {
    // a×10 + b = q×a×b + d ; q×a×b ≤ số < a×20 ⇒ q×b < 20 ; với mỗi b: a×(10 − q×b) = d − b  hoặc  a×(q×b − 10) = b − d
    const bMax = Math.min(9, Math.floor(19 / q)), dong = [], ng = [], qa = q === 1 ? '' : `${q}${X}`
    dong.push(`Nếu $b=0$ thì tích các chữ số bằng $0$ nên ${m$(`a${X}10=${d}`)} (loại, vì ${m$(d)} không chia hết cho $10$).`)
    for (let b = 1; b <= bMax; b++) {
      const he = 10 - q * b, dau = `Nếu ${m$(`b=${b}`)} thì ${m$(`a${X}10+${b}=a${X}${q * b}+${d}`)}`
      if (he === 0) { if (b === d) return null; dong.push(`${dau}, bớt cả hai vế đi ${m$(`a${X}10`)} thì còn ${m$(b)} và ${m$(d)}, mà ${m$(b)} khác ${m$(d)} (loại).`); continue }
      const tu = he > 0 ? d - b : b - d, mau = Math.abs(he)
      const rut = he > 0 ? m$(`a${X}${mau}=${d}-${b}`) : m$(`a${X}${mau}=${b}-${d}`)
      if (tu <= 0) { dong.push(`${dau}, suy ra ${rut} (loại, vì ${tu === 0 ? 'khi đó $a=0$' : he > 0 ? `${m$(d)} bé hơn ${m$(b)}` : `${m$(b)} bé hơn ${m$(d)}`}).`); continue }
      if (tu % mau) { dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a${X}${mau}=${tu}`)} (loại, vì ${m$(tu)} không chia hết cho ${m$(mau)}).`); continue }
      const a = tu / mau
      if (a > 9) { dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a=${a}`)} (loại, vì $a$ là chữ số).`); continue }
      dong.push(`${dau}, suy ra ${rut}, tức là ${m$(`a=${a}`)} (nhận).`); ng.push([a, b])
    }
    if (ng.length !== 1) return null
    const [a, b] = ng[0], so = 10 * a + b
    const de = q === 1 ? `Tìm số tự nhiên có hai chữ số, biết số đó hơn tích các chữ số của nó ${d} đơn vị.` : `Tìm số tự nhiên có hai chữ số, biết số đó bằng ${q} lần tích các chữ số của nó cộng thêm ${d}.`
    const tichChu = q === 1 ? 'tích các chữ số' : `${m$(q)} lần tích các chữ số`
    return { noi_dung: de, dap_an: m$(so), loi_giai: lg({
      mau_chot: `Số đó bằng ${tichChu} cộng ${m$(d)}.${q === 1 ? '' : ` Vì số có hai chữ số ${m$(ov('ab'))} luôn bé hơn ${m$(`a${X}20`)} nên ${m$(`b${X}${q}`)} phải bé hơn $20$, do đó $b$ chỉ nhận ít giá trị.`} Xét từng giá trị của $b$, mỗi lần chỉ còn một đẳng thức để tìm $a$.`,
      buoc: [`Gọi số là ${m$(ov('ab'))} và viết đẳng thức "số bằng ${tichChu} cộng ${m$(d)}".`, q === 1 ? 'Xét riêng trường hợp chữ số hàng đơn vị bằng $0$, khi đó tích các chữ số bằng $0$.' : `So sánh ${m$(`${q}${X}a${X}b`)} với ${m$(`a${X}20`)} để biết $b$ có thể nhận những giá trị nào.`, 'Với mỗi giá trị của $b$, thay vào đẳng thức rồi bớt hai vế để tìm $a$.', 'Chọn trường hợp $a$ là chữ số khác $0$, rồi thử lại.'],
      chu_y: `Đây không phải phép chia có dư: số ${m$(d)} được cộng thêm nên không cần bé hơn tích các chữ số.`,
      p2: [`Gọi số cần tìm là ${m$(ov('ab'))} ($a$, $b$ là các chữ số và $a$ khác $0$).`, `Theo đề bài ta có: ${m$(`${ov('ab')}=${qa}a${X}b+${d}`)}`, ...(q === 1 ? ['Chữ số $b$ có thể là: $0$; $1$; $2$; $3$; $4$; $5$; $6$; $7$; $8$; $9$.'] : [`Vì ${m$(ov('ab'))} bé hơn ${m$(`(a+1)${X}10`)}, mà ${m$(`(a+1)${X}10`)} không vượt quá ${m$(`a${X}20`)} nên ${m$(`${q}${X}a${X}b`)} bé hơn ${m$(`a${X}20`)}, suy ra ${m$(`b${X}${q}`)} bé hơn $20$.`, `Do đó $b$ chỉ có thể là: ${noiSo(day(0, bMax))}.`]), ...dong, `Thử lại: ${m$(`${qa}${a}${X}${b}+${d}=${so}`)} (đúng).`, `Vậy số cần tìm là ${m$(so)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03484 · Cộng theo hàng với số viết bằng chữ
// ═════════════════════════════════════════════════════════════════════════════════════════════
for (const n of [3, 4, 5]) {
  const chu = 'abcde'.slice(0, n).split(''), he = day(1, n).map((i) => Number('1'.repeat(n - i + 1)))   // hệ số: 1111, 111, 11, 1
  const veTrai = day(1, n).map((i) => (i === n ? chu[0] : ov(chu.slice(0, n - i + 1).join('')))).join('+')
  const tongHe = (tu) => chu.slice(tu).map((c, j) => `${c}${X}${he[tu + j]}`).join('+').replace(`${X}1+`, '+').replace(new RegExp(`\\${X.trim()} 1$`), '')
  const bieuThuc = (tu) => chu.slice(tu).map((c, j) => (he[tu + j] === 1 ? c : `${c}${X}${he[tu + j]}`)).join('+')
  const maxSau = (tu) => chu.slice(tu).reduce((s, _, j) => s + 9 * he[tu + j], 0)
  them({ dang: 'NDB03484', parent: n === 4 ? 'T14T0000002223' : null, ten: `cong-hang-${n}cs`,
    ung_vien() { const r = [], lo = 10 ** (n - 1), buoc = n === 3 ? 7 : n === 4 ? 53 : 911; for (let so = lo + 5; so < 10 * lo; so += buoc) { const S = day(1, n).reduce((s, i) => s + Math.floor(so / 10 ** (i - 1)), 0); if (![11106, 1111].includes(S) && new Set(String(so)).size >= 2) r.push({ so, S }) } return r },
    dung({ so, S }) {
      const cs = String(so).split('').map(Number), dong = []
      let con = S
      for (let i = 0; i < n - 1; i++) {
        const v = cs[i], h = he[i], mx = maxSau(i + 1), sau = bieuThuc(i + 1), ten = chu[i]
        dong.push(`Vì ${chu.slice(i + 1).map((c) => `$${c}$`).join(', ')} là ${n - i - 1 > 1 ? 'các ' : ''}chữ số nên ${m$(sau)} lớn nhất là ${m$(`${chu.slice(i + 1).map((_, j) => 9 * he[i + 1 + j]).join('+')}${n - i - 1 > 1 ? `=${mx}` : ''}`)}.`)
        if (v > (i === 0 ? 1 : 0)) dong.push(`Nếu $${ten}$ bé hơn ${m$(v)} thì ${m$(bieuThuc(i))} lớn nhất là ${m$(`${v - 1}${X}${h}+${mx}=${(v - 1) * h + mx}`)}, bé hơn ${m$(con)} (loại).`)
        if (v < 9) dong.push(`Nếu $${ten}$ lớn hơn ${m$(v)} thì ${m$(`${ten}${X}${h}`)} ít nhất là ${m$(`${v + 1}${X}${h}=${(v + 1) * h}`)}, lớn hơn ${m$(con)} (loại).`)
        dong.push(`Vậy ${m$(`${ten}=${v}`)}. Khi đó: ${m$(`${sau}=${con}-${v * h}`)}, tức là ${m$(`${sau}=${con - v * h}`)}.`)
        con -= v * h
      }
      const thu = day(1, n).map((i) => Math.floor(so / 10 ** (i - 1))).join('+')
      return { noi_dung: `Tìm số ${m$(ov(chu.join('')))}, biết: ${m$(`${veTrai}=${S}`)}.`, dap_an: m$(so), loi_giai: lg({
        mau_chot: `Viết mỗi số hạng theo từng hàng rồi gộp lại: chữ số $a$ có mặt ở cả ${CHU[n]} số hạng nên được nhân với ${m$(he[0])}, chữ số $b$ được nhân với ${m$(he[1])}… Phần đứng sau mỗi chữ số có giá trị lớn nhất bé hơn hệ số của chữ số đó, nên so sánh là tìm được lần lượt từng chữ số.`,
        buoc: ['Viết từng số hạng theo cấu tạo số rồi gộp các số hạng cùng chữ.', `Tính giá trị lớn nhất của phần đứng sau $a$ rồi so sánh với ${m$(S)} để tìm $a$.`, 'Thay $a$ vào, bớt đi phần đã biết và lặp lại cách so sánh để tìm chữ số tiếp theo.', 'Tìm chữ số cuối cùng, viết số cần tìm và thử lại.'],
        chu_y: 'Mỗi lần tìm được một chữ số thì tổng cần xét giảm đi đúng phần đã biết.',
        p2: [`Ta có: ${m$(`${veTrai}=${S}`)}`, m$(`${bieuThuc(0)}=${S}`), ...dong, `Vậy ${m$(`${ov(chu.join(''))}=${so}`)}.`, `Thử lại: ${m$(`${thu}=${S}`)} (đúng).`, `Đáp số: ${m$(so)}`] }) }
    } })
  void tongHe
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03485 · Tích hai số viết bằng chữ
// ═════════════════════════════════════════════════════════════════════════════════════════════
const tachTich = (M) => { const r = []; for (let a = 1; a <= 9; a++) if (M % a === 0 && M / a >= 10 && M / a <= 99) r.push([a, M / a]); return r }
for (const lap of [2, 3]) {
  const he = lap === 2 ? 11 : 111, aa = ov('a'.repeat(lap))
  them({ dang: 'NDB03485', parent: lap === 2 ? 'T14T0000002224' : null, ten: `${'a'.repeat(lap)}-bc`,
    ung_vien() {
      const r = []
      for (let M = 20; M <= 891; M++) { const t = tachTich(M), ok = t.filter(([a, x]) => new Set([a, Math.floor(x / 10), x % 10]).size === 3); if (ok.length === 1 && t.length >= 2 && t.length <= 4 && M !== 91) r.push({ M }) }
      return r
    },
    dung({ M }) {
      const t = tachTich(M), N = M * he, xet = [], dung = []
      for (const [a, x] of t) { const ok = new Set([a, Math.floor(x / 10), x % 10]).size === 3; xet.push(`Nếu ${m$(`a=${a}`)} thì ${m$(`${ov('bc')}=${x}`)}${ok ? ' (nhận, vì ba chữ số khác nhau)' : ' (loại, vì các chữ số $a$, $b$, $c$ phải khác nhau)'}.`); if (ok) dung.push([a, x]) }
      const [a, x] = dung[0], so = 100 * a + x
      return { noi_dung: `Cho $a$, $b$, $c$ là các chữ số khác nhau thoả mãn: ${m$(`${aa}${X}${ov('bc')}=${N}`)}. Tìm số ${m$(ov('abc'))}.`, dap_an: m$(so), loi_giai: lg({
        mau_chot: `${m$(aa)} bằng ${m$(he)} nhân $a$ nên chia hai vế cho ${m$(he)} để còn tích ${m$(`a${X}${ov('bc')}`)}; viết số nhận được thành tích của một chữ số với một số có hai chữ số rồi dùng điều kiện các chữ số khác nhau.`,
        buoc: [`Viết ${m$(aa)} thành ${m$(he)} nhân $a$ rồi chuyển đẳng thức về dạng đơn giản hơn.`, `Chia hai vế cho ${m$(he)} để tìm giá trị của tích ${m$(`a${X}${ov('bc')}`)}.`, 'Viết giá trị đó thành tích của một chữ số với một số có hai chữ số, xét hết các cách viết.', 'Chọn cách viết có ba chữ số khác nhau, rồi thử lại.'],
        chu_y: 'Phải kiểm tra điều kiện $a$, $b$, $c$ khác nhau để loại trường hợp trùng chữ số.',
        p2: [`Ta có: ${m$(`${aa}${X}${ov('bc')}=${N}`)}`, m$(`${he}${X}a${X}${ov('bc')}=${N}`), m$(`a${X}${ov('bc')}=${N}:${he}`), m$(`a${X}${ov('bc')}=${M}`), `Vì $a$ là chữ số và ${m$(ov('bc'))} là số có hai chữ số nên ta xét các cách viết ${m$(M)} thành tích của một chữ số với một số có hai chữ số: ${m$(`${M}=${t.map(([p, q]) => `${p}${X}${q}`).join('=')}`)}.`, ...xet, `Thử lại: ${m$(`${String(a).repeat(lap)}${X}${x}=${N}`)} (đúng).`, `Vậy ${m$(`${ov('abc')}=${so}`)}.`] }) }
    } })
}
them({ dang: 'NDB03485', parent: null, ten: 'aa-bb',
  ung_vien() { const r = []; for (let M = 2; M <= 72; M++) { const t = []; for (let a = 1; a <= 9; a++) for (let b = a + 1; b <= 9; b++) if (a * b === M) t.push([a, b]); if (t.length === 1 && t[0][0] >= 2) r.push({ M }) } return r },
  dung({ M }) {
    let cap = null; const tat = []
    for (let a = 1; a <= 9; a++) for (let b = a; b <= 9; b++) if (a * b === M) { tat.push([a, b]); if (a < b) cap = [a, b] }
    const [a, b] = cap, N = 121 * M, so = 10 * a + b
    return { noi_dung: `Cho $a$, $b$ là các chữ số, $a$ bé hơn $b$, thoả mãn: ${m$(`${ov('aa')}${X}${ov('bb')}=${N}`)}. Tìm số ${m$(ov('ab'))}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `${m$(ov('aa'))} bằng $11$ nhân $a$, ${m$(ov('bb'))} bằng $11$ nhân $b$ nên tích của chúng bằng $121$ nhân với ${m$(`a${X}b`)}. Chia ${m$(N)} cho $121$ để tìm tích hai chữ số rồi viết tích đó thành tích của hai chữ số.`,
      buoc: [`Viết ${m$(ov('aa'))} thành $11$ nhân $a$ và ${m$(ov('bb'))} thành $11$ nhân $b$.`, `Chia hai vế cho $121$ để tìm giá trị của tích ${m$(`a${X}b`)}.`, 'Viết giá trị đó thành tích của hai chữ số, xét hết các cách viết.', 'Dùng điều kiện $a$ bé hơn $b$ để chọn $a$, $b$, rồi thử lại.'],
      chu_y: '$a$ và $b$ đều là chữ số nên mỗi thừa số không vượt quá $9$.',
      p2: [`Ta có: ${m$(`${ov('aa')}${X}${ov('bb')}=${N}`)}`, m$(`11${X}a${X}11${X}b=${N}`), m$(`121${X}a${X}b=${N}`), m$(`a${X}b=${N}:121`), m$(`a${X}b=${M}`), `Vì $a$, $b$ là các chữ số nên ta viết ${m$(M)} thành tích của hai chữ số: ${m$(`${M}=${tat.map(([p, q]) => `${p}${X}${q}`).join('=')}`)}.`, `Mà $a$ bé hơn $b$ nên ${m$(`a=${a}`)}, ${m$(`b=${b}`)}.`, `Thử lại: ${m$(`${a}${a}${X}${b}${b}=${N}`)} (đúng).`, `Vậy ${m$(`${ov('ab')}=${so}`)}.`] }) }
  } })
them({ dang: 'NDB03485', parent: 'T14T0000002225', ten: 'a-ab',
  ung_vien() { const r = []; for (let a = 2; a <= 9; a++) for (let b = 0; b <= 9; b++) { const M = a * (10 * a + b); if (M !== 111 && tachTich(M).length >= 2) r.push({ a, b }) } return r },
  dung({ a, b }) {
    const so = 10 * a + b, M = a * so, t = tachTich(M)
    if (t.filter(([p, q]) => Math.floor(q / 10) === p).length !== 1) return null
    const xet = t.map(([p, q]) => `Nếu ${m$(`a=${p}`)} thì ${m$(`${ov('ab')}=${q}`)}${Math.floor(q / 10) === p ? ` (nhận, vì chữ số hàng chục của ${m$(q)} đúng là ${m$(p)})` : ` (loại, vì chữ số hàng chục của ${m$(q)} không phải là ${m$(p)})`}.`)
    return { noi_dung: `Tìm số ${m$(ov('ab'))}, biết: ${m$(`a${X}${ov('ab')}=${M}`)}.`, dap_an: m$(so), loi_giai: lg({
      mau_chot: `${m$(M)} là tích của chữ số $a$ với số có hai chữ số ${m$(ov('ab'))}, mà chữ số hàng chục của ${m$(ov('ab'))} lại chính là $a$. Viết ${m$(M)} thành tích của một chữ số với một số có hai chữ số rồi chọn cách viết thoả mãn điều đó.`,
      buoc: [`Nhận xét $a$ là chữ số khác $0$ và ${m$(ov('ab'))} là số có hai chữ số.`, `Viết ${m$(M)} thành tích của một chữ số với một số có hai chữ số, xét hết các cách viết.`, 'Với mỗi cách viết, kiểm tra chữ số hàng chục của thừa số thứ hai có bằng thừa số thứ nhất không.', 'Chọn cách viết thoả mãn, rồi thử lại.'],
      chu_y: 'Chữ số $a$ xuất hiện hai lần: là thừa số thứ nhất và là chữ số hàng chục của thừa số thứ hai.',
      p2: [`Ta có: ${m$(`a${X}${ov('ab')}=${M}`)}`, `Vì $a$ là chữ số và ${m$(ov('ab'))} là số có hai chữ số nên ta xét các cách viết ${m$(M)} thành tích của một chữ số với một số có hai chữ số: ${m$(`${M}=${t.map(([p, q]) => `${p}${X}${q}`).join('=')}`)}.`, ...xet, `Thử lại: ${m$(`${a}${X}${so}=${M}`)} (đúng).`, `Vậy ${m$(`${ov('ab')}=${so}`)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03486 · Cộng, trừ viết chồng bằng chữ
// ═════════════════════════════════════════════════════════════════════════════════════════════
const chong = (hang, dau, kq) => `\\begin{array}{r} ${hang.map((h, i) => (i ? `${dau}\\ ${ov(h)}` : ov(h))).join(' \\\\ ')} \\\\ \\hline ${kq} \\end{array}`
them({ dang: 'NDB03486', parent: 'T14T0000002137', ten: 'ABC+BAC',
  ung_vien() { const r = []; for (let s = 2; s <= 18; s++) for (let C = 0; C <= 9; C++) if (!(s === 15 && C === 5)) r.push({ s, C }); return r },
  dung({ s, C }) {
    const N = 110 * s + 2 * C, V = 110 * s
    return { noi_dung: `Cho phép toán:\n${m$(chong(['ABC', 'BAC'], '+', N))}\nHãy tính tổng các chữ số $A+B+C$.`, dap_an: m$(s + C), loi_giai: lg({
      mau_chot: `Viết hai số hạng theo cấu tạo số rồi cộng lại: tổng gồm $110$ lần ${m$('A+B')} và $2$ lần $C$. Vì $2$ lần $C$ không vượt quá $18$ nên tìm được ngay ${m$('A+B')}, sau đó tìm $C$.`,
      buoc: ['Viết từng số hạng theo hàng trăm, hàng chục, hàng đơn vị rồi gộp các số hạng cùng chữ.', `Dùng điều kiện $C$ là chữ số để biết ${m$(`(A+B)${X}110`)} nằm trong khoảng nào.`, `Tìm số chia hết cho $110$ trong khoảng đó để được ${m$('A+B')}, rồi tìm $C$.`, `Cộng ${m$('A+B')} với $C$ để được kết quả.`],
      chu_y: 'Đề chỉ hỏi tổng $A+B+C$ nên không cần tìm riêng $A$ và $B$.',
      p2: [`Ta có: ${m$(`${ov('ABC')}+${ov('BAC')}=${N}`)}`, m$(`A${X}100+B${X}10+C+B${X}100+A${X}10+C=${N}`), m$(`(A+B)${X}110+C${X}2=${N}`), `Vì $C$ là chữ số nên ${m$(`C${X}2`)} không vượt quá $18$. Do đó ${m$(`(A+B)${X}110`)} không nhỏ hơn ${m$(`${N}-18=${N - 18}`)} và không vượt quá ${m$(N)}.`, `Từ ${m$(N - 18)} đến ${m$(N)} chỉ có ${m$(V)} chia hết cho $110$ (${m$(`${V}=${s}${X}110`)}), nên ${m$(`A+B=${s}`)}.`, `Khi đó: ${m$(`C${X}2=${N}-${V}`)}`, m$(`C${X}2=${2 * C}`), m$(`C=${C}`), `Vậy ${m$(`A+B+C=${s}+${C}`)}, tức là ${m$(`A+B+C=${s + C}`)}.`, `Đáp số: ${m$(s + C)}`] }) }
  } })
them({ dang: 'NDB03486', parent: null, ten: 'ABC+ACB',
  ung_vien() { const r = []; for (let A = 1; A <= 9; A++) for (let s = 1; s <= 18; s++) if ((A + s) % 3 === 0) r.push({ A, s }); return r },
  dung({ A, s }) {
    const N = 200 * A + 11 * s, V = 200 * A
    return { noi_dung: `Cho phép toán:\n${m$(chong(['ABC', 'ACB'], '+', N))}\nHãy tính tổng các chữ số $A+B+C$.`, dap_an: m$(A + s), loi_giai: lg({
      mau_chot: `Viết hai số hạng theo cấu tạo số rồi cộng lại: tổng gồm $200$ lần $A$ và $11$ lần ${m$('B+C')}. Vì $11$ lần ${m$('B+C')} không vượt quá $198$ nên tìm được ngay $A$, sau đó tìm ${m$('B+C')}.`,
      buoc: ['Viết từng số hạng theo hàng trăm, hàng chục, hàng đơn vị rồi gộp các số hạng cùng chữ.', `Dùng điều kiện $B$, $C$ là chữ số để biết ${m$(`A${X}200`)} nằm trong khoảng nào.`, `Tìm số chia hết cho $200$ trong khoảng đó để được $A$, rồi tìm ${m$('B+C')}.`, `Cộng $A$ với ${m$('B+C')} để được kết quả.`],
      chu_y: 'Đề chỉ hỏi tổng $A+B+C$ nên không cần tìm riêng $B$ và $C$.',
      p2: [`Ta có: ${m$(`${ov('ABC')}+${ov('ACB')}=${N}`)}`, m$(`A${X}100+B${X}10+C+A${X}100+C${X}10+B=${N}`), m$(`A${X}200+(B+C)${X}11=${N}`), `Vì $B$, $C$ là chữ số nên $B+C$ không vượt quá $18$, do đó ${m$(`(B+C)${X}11`)} không vượt quá ${m$(`18${X}11=198`)}. Vậy ${m$(`A${X}200`)} không nhỏ hơn ${m$(`${N}-198=${N - 198}`)} và không vượt quá ${m$(N)}.`, `Từ ${m$(N - 198)} đến ${m$(N)} chỉ có ${m$(V)} chia hết cho $200$ (${m$(`${V}=${A}${X}200`)}), nên ${m$(`A=${A}`)}.`, `Khi đó: ${m$(`(B+C)${X}11=${N}-${V}`)}`, m$(`(B+C)${X}11=${11 * s}`), m$(`B+C=${11 * s}:11`), m$(`B+C=${s}`), `Vậy ${m$(`A+B+C=${A}+${s}`)}, tức là ${m$(`A+B+C=${A + s}`)}.`, `Đáp số: ${m$(A + s)}`] }) }
  } })
them({ dang: 'NDB03486', parent: null, ten: 'AB+BC+CA',
  ung_vien: () => day(6, 26).map((s) => ({ s })),
  dung({ s }) {
    const N = 11 * s
    return { noi_dung: `Cho phép toán:\n${m$(chong(['AB', 'BC', 'CA'], '+', N))}\nHãy tính tổng các chữ số $A+B+C$.`, dap_an: m$(s), loi_giai: lg({
      mau_chot: 'Mỗi chữ $A$, $B$, $C$ có mặt đúng một lần ở hàng chục và đúng một lần ở hàng đơn vị. Viết ba số hạng theo cấu tạo số rồi cộng lại thì tổng bằng $11$ lần $A+B+C$.',
      buoc: ['Viết từng số hạng theo hàng chục, hàng đơn vị.', 'Gộp các số hạng cùng chữ: mỗi chữ được nhân với $10$ một lần và nhân với $1$ một lần.', `Viết tổng thành $11$ nhân với ${m$('A+B+C')}.`, `Chia ${m$(N)} cho $11$ để được kết quả.`],
      chu_y: 'Đề chỉ hỏi tổng $A+B+C$ nên không cần tìm riêng từng chữ số.',
      p2: [`Ta có: ${m$(`${ov('AB')}+${ov('BC')}+${ov('CA')}=${N}`)}`, m$(`A${X}10+B+B${X}10+C+C${X}10+A=${N}`), m$(`A${X}11+B${X}11+C${X}11=${N}`), m$(`(A+B+C)${X}11=${N}`), m$(`A+B+C=${N}:11`), m$(`A+B+C=${s}`), `Đáp số: ${m$(s)}`] }) }
  } })
them({ dang: 'NDB03486', parent: null, ten: 'ABC+BCA+CAB',
  ung_vien: () => day(6, 26).map((s) => ({ s })),
  dung({ s }) {
    const N = 111 * s
    return { noi_dung: `Cho phép toán:\n${m$(chong(['ABC', 'BCA', 'CAB'], '+', N))}\nHãy tính tổng các chữ số $A+B+C$.`, dap_an: m$(s), loi_giai: lg({
      mau_chot: 'Mỗi chữ $A$, $B$, $C$ có mặt đúng một lần ở hàng trăm, một lần ở hàng chục và một lần ở hàng đơn vị. Viết ba số hạng theo cấu tạo số rồi cộng lại thì tổng bằng $111$ lần $A+B+C$.',
      buoc: ['Viết từng số hạng theo hàng trăm, hàng chục, hàng đơn vị.', 'Gộp các số hạng cùng chữ: mỗi chữ được nhân với $100$, với $10$ và với $1$, mỗi loại một lần.', `Viết tổng thành $111$ nhân với ${m$('A+B+C')}.`, `Chia ${m$(N)} cho $111$ để được kết quả.`],
      chu_y: 'Đề chỉ hỏi tổng $A+B+C$ nên không cần tìm riêng từng chữ số.',
      p2: [`Ta có: ${m$(`${ov('ABC')}+${ov('BCA')}+${ov('CAB')}=${N}`)}`, m$(`A${X}100+B${X}10+C+B${X}100+C${X}10+A+C${X}100+A${X}10+B=${N}`), m$(`A${X}111+B${X}111+C${X}111=${N}`), m$(`(A+B+C)${X}111=${N}`), m$(`A+B+C=${N}:111`), m$(`A+B+C=${s}`), `Đáp số: ${m$(s)}`] }) }
  } })
them({ dang: 'NDB03486', parent: null, ten: 'ABC-CBA',
  ung_vien: () => day(2, 8).map((d) => ({ d })),
  dung({ d }) {
    const N = 99 * d
    return { noi_dung: `Cho phép toán:\n${m$(chong(['ABC', 'CBA'], '-', N))}\nHãy tính hiệu $A-C$.`, dap_an: m$(d), loi_giai: lg({
      mau_chot: 'Viết số bị trừ và số trừ theo cấu tạo số rồi trừ: chữ số hàng chục $B$ ở hai số giống nhau nên triệt tiêu, hiệu bằng $99$ lần $A-C$.',
      buoc: ['Viết số bị trừ và số trừ theo hàng trăm, hàng chục, hàng đơn vị.', 'Thực hiện phép trừ, gộp các số hạng cùng chữ; phần chứa $B$ triệt tiêu.', `Viết hiệu thành $99$ nhân với ${m$('A-C')}.`, `Chia ${m$(N)} cho $99$ để được kết quả.`],
      chu_y: 'Hiệu của một số có ba chữ số với số viết ngược lại của nó luôn bằng $99$ lần hiệu của chữ số hàng trăm và chữ số hàng đơn vị.',
      p2: [`Ta có: ${m$(`${ov('ABC')}-${ov('CBA')}=${N}`)}`, m$(`A${X}100+B${X}10+C-C${X}100-B${X}10-A=${N}`), m$(`A${X}99-C${X}99=${N}`), m$(`(A-C)${X}99=${N}`), m$(`A-C=${N}:99`), m$(`A-C=${d}`), `Đáp số: ${m$(d)}`] }) }
  } })
them({ dang: 'NDB03486', parent: null, ten: 'AB+BA',
  ung_vien: () => [5, 8, 11, 13, 16].map((s) => ({ s })),
  dung({ s }) {
    const N = 11 * s
    return { noi_dung: `Cho phép toán:\n${m$(chong(['AB', 'BA'], '+', N))}\nHãy tính tổng các chữ số $A+B$.`, dap_an: m$(s), loi_giai: lg({
      mau_chot: 'Mỗi chữ $A$, $B$ có mặt đúng một lần ở hàng chục và đúng một lần ở hàng đơn vị. Viết hai số hạng theo cấu tạo số rồi cộng lại thì tổng bằng $11$ lần $A+B$.',
      buoc: ['Viết từng số hạng theo hàng chục, hàng đơn vị.', 'Gộp các số hạng cùng chữ: mỗi chữ được nhân với $10$ một lần và nhân với $1$ một lần.', `Viết tổng thành $11$ nhân với ${m$('A+B')}.`, `Chia ${m$(N)} cho $11$ để được kết quả.`],
      chu_y: 'Đề chỉ hỏi tổng $A+B$ nên không cần tìm riêng từng chữ số.',
      p2: [`Ta có: ${m$(`${ov('AB')}+${ov('BA')}=${N}`)}`, m$(`A${X}10+B+B${X}10+A=${N}`), m$(`A${X}11+B${X}11=${N}`), m$(`(A+B)${X}11=${N}`), m$(`A+B=${N}:11`), m$(`A+B=${s}`), `Đáp số: ${m$(s)}`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03487 · Tìm x là chữ số trong biểu thức có số viết bằng chữ
// ═════════════════════════════════════════════════════════════════════════════════════════════
const xx = (n) => (n === 1 ? 'x' : ov('x'.repeat(n))), heSo = (n) => Number('1'.repeat(n))
/** hạng: [[số chữ x, dấu ±1], …] (hạng đầu luôn +) ; hang: hằng số có dấu (0 = không có) */
const KHUON_X = [
  { ten: 'xx+x+c', hang: [[2, 1], [1, 1]], c: 1, parent: 'T14T0000002127' },
  { ten: 'xxx-xx-x-c', hang: [[3, 1], [2, -1], [1, -1]], c: -1, parent: 'T14T0000002128' },
  { ten: 'xxx+xx+x+x+x+c', hang: [[3, 1], [2, 1], [1, 1], [1, 1], [1, 1]], c: 1, parent: 'T14T0000002129' },
  { ten: 'xxx+xx+x', hang: [[3, 1], [2, 1], [1, 1]], c: 0, parent: null },
  { ten: 'xxx+xx+c', hang: [[3, 1], [2, 1]], c: 1, parent: null },
  { ten: 'xxx-xx+c', hang: [[3, 1], [2, -1]], c: 1, parent: null },
  { ten: 'xxxx+xxx+xx+x', hang: [[4, 1], [3, 1], [2, 1], [1, 1]], c: 0, parent: null },
  { ten: 'xx+xx+x-c', hang: [[2, 1], [2, 1], [1, 1]], c: -1, parent: null },
  { ten: 'xxx-x-c', hang: [[3, 1], [1, -1]], c: -1, parent: null },
  { ten: 'xxxx-xxx+xx+c', hang: [[4, 1], [3, -1], [2, 1]], c: 1, parent: null },
]
for (const K of KHUON_X) {
  const heTong = K.hang.reduce((s, [n, d]) => s + d * heSo(n), 0)
  const ve = K.hang.map(([n, d], i) => (i ? (d > 0 ? '+' : '-') : '') + xx(n)).join('')
  const veHe = K.hang.map(([n, d], i) => (i ? (d > 0 ? '+' : '-') : '') + (n === 1 ? 'x' : `x${X}${heSo(n)}`)).join('')
  const ngoac = K.hang.map(([n, d], i) => (i ? (d > 0 ? '+' : '-') : '') + heSo(n)).join('')
  them({ dang: 'NDB03487', parent: K.parent, ten: `x:${K.ten}`,
    ung_vien() { const r = []; for (let x = 2; x <= 9; x++) for (const c of K.c ? [3, 7, 12, 18, 25, 36, 49] : [0]) r.push({ x, c }); return r },
    dung({ x, c }) {
      const T = heTong * x, N = K.c > 0 ? T + c : K.c < 0 ? T - c : T
      if (N <= 0 || [[12, 8, 5], [99, 3, 25], [125, 8, 1]].some(([h, xv, cv]) => h === heTong && xv === x && cv === c)) return null
      const duoi = K.c > 0 ? `+${c}` : K.c < 0 ? `-${c}` : ''
      const chuyen = K.c > 0 ? [m$(`x${X}(${ngoac})=${N}-${c}`)] : K.c < 0 ? [m$(`x${X}(${ngoac})=${N}+${c}`)] : [m$(`x${X}(${ngoac})=${N}`)]
      const lon = Math.max(...K.hang.map(([n]) => n))
      return { noi_dung: `Tìm $x$ biết:\n${m$(`${ve}${duoi}=${N}`)}`, dap_an: m$(`x=${x}`), loi_giai: lg({
        mau_chot: `Viết các số ${K.hang.filter(([n]) => n > 1).map(([n]) => n).filter((n, i, a) => a.indexOf(n) === i).map((n) => m$(xx(n))).join(', ')} theo cấu tạo số thành ${K.hang.filter(([n]) => n > 1).map(([n]) => n).filter((n, i, a) => a.indexOf(n) === i).map((n) => m$(heSo(n))).join(', ')} lần $x$, rồi gộp các tích có thừa số $x$.`,
        buoc: [`Viết ${m$(`${xx(lon)}=x${X}${heSo(lon)}`)}${K.hang.some(([n]) => n > 1 && n !== lon) ? ' và làm tương tự với các số còn lại' : ''} theo cấu tạo số.`, 'Gộp mọi số hạng có $x$ vào một ngoặc, tính giá trị trong ngoặc.', K.c > 0 ? `Chuyển số ${m$(c)} sang vế phải bằng cách lấy tổng trừ số hạng đã biết.` : K.c < 0 ? `Chuyển số ${m$(c)} sang vế phải bằng cách lấy hiệu cộng với số trừ.` : 'Sau khi gộp, $x$ là thừa số chưa biết trong một tích.', 'Tìm $x$ là thừa số bằng cách lấy tích chia cho thừa số đã biết.'],
        chu_y: 'Đếm đúng số lần xuất hiện của $x$ đứng riêng lẻ khi gộp vào ngoặc.',
        p2: [m$(`${ve}${duoi}=${N}`), m$(`${veHe}${duoi}=${N}`), ...chuyen, m$(`x${X}${heTong}=${T}`), m$(`x=${T}:${heTong}`), m$(`x=${x}`), `Vậy ${m$(`x=${x}`)}.`] }) }
    } })
}
them({ dang: 'NDB03487', parent: 'T14T0000002130', ten: 'x:N-xxx-xx-x',
  ung_vien() { const r = []; for (let x = 2; x <= 8; x++) for (const N0 of [2024, 5000, 12345, 20250, 9876]) r.push({ x, N0 }); return r },
  dung({ x, N0 }) {
    const T = 123 * x, N = N0 - T
    return { noi_dung: `Tìm $x$ biết:\n${m$(`${N0}-${xx(3)}-${xx(2)}-x=${N}`)}`, dap_an: m$(`x=${x}`), loi_giai: lg({
      mau_chot: 'Trừ liên tiếp ba số thì bằng trừ đi tổng của chúng; tìm tổng đó trước, rồi viết các số theo cấu tạo số.',
      buoc: ['Đưa ba số bị trừ đi vào một ngoặc đặt sau dấu trừ.', 'Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.', `Viết ${m$(xx(3))}, ${m$(xx(2))} theo cấu tạo số rồi gộp các tích có thừa số $x$.`, 'Tìm $x$ là thừa số bằng cách lấy tích chia cho thừa số đã biết.'],
      chu_y: 'Khi đưa các số vào ngoặc đặt sau dấu trừ, các dấu trừ bên trong đổi thành dấu cộng.',
      p2: [m$(`${N0}-${xx(3)}-${xx(2)}-x=${N}`), m$(`${N0}-(${xx(3)}+${xx(2)}+x)=${N}`), m$(`${xx(3)}+${xx(2)}+x=${N0}-${N}`), m$(`x${X}111+x${X}11+x=${T}`), m$(`x${X}(111+11+1)=${T}`), m$(`x${X}123=${T}`), m$(`x=${T}:123`), m$(`x=${x}`), `Vậy ${m$(`x=${x}`)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03488 · So sánh hai biểu thức có số viết bằng chữ
// ═════════════════════════════════════════════════════════════════════════════════════════════
// Mỗi số hạng "khuôn": mảng vị trí từ trái sang, phần tử là chữ số hoặc chữ a/b/c. Chữ a ↔ hàng trăm, b ↔ hàng chục, c ↔ hàng đơn vị.
const viTri = { a: 100, b: 10, c: 1 }
const giaTriKhuon = (k) => { let hang = 0, chu = []; const n = k.length; k.forEach((p, i) => { const gt = 10 ** (n - 1 - i); if (typeof p === 'number') hang += p * gt; else chu.push([p, gt]) }); return { hang, chu } }
const vietKhuon = (k) => (k.every((p) => typeof p === 'number') ? k.join('') : k.length === 1 ? k[0] : ov(k.join('')))
const tachKhuon = (k) => { const { hang, chu } = giaTriKhuon(k); return [...(hang ? [String(hang)] : []), ...chu.map(([c, gt]) => (gt === 1 ? c : `${c}${X}${gt}`))].join('+') }
them({ dang: 'NDB03488', parent: null, ten: 'ss-tach-hang',
  ung_vien() {
    const R = taoRnd(4488), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), r = []
    // vế "tách": ba số, mỗi số giữ một chữ ; vế "gộp": abc + hằng  hoặc  ab? + ??c
    for (let i = 0; i < 400; i++) {
      const s1 = [ri(1, 9), 'a', ri(0, 9), ri(0, 9)], s2 = [ri(1, 9), 'b', ri(0, 9)], s3 = [ri(1, 9), ri(0, 9), 'c']
      const kieu = i % 3, lech = [0, 1, -1, 5, -10, 100, -100, 9, -99][i % 9]
      const tongHang = giaTriKhuon(s1).hang + giaTriKhuon(s2).hang + giaTriKhuon(s3).hang
      let phai
      if (kieu === 0) phai = [['a', 'b', 'c'], [tongHang + lech]]
      else if (kieu === 1) { const d = ri(1, 9), h2 = tongHang + lech - d; if (h2 < 100) continue; const e = Math.floor(h2 / 100), f = Math.floor(h2 / 10) % 10, g = h2 % 10; if (e > 9 || g !== 0) { const x2 = h2 - (h2 % 10); phai = [['a', 'b', d], ['c'], [x2 + (h2 % 10)]]; if (x2 + (h2 % 10) <= 0) continue } else phai = [['a', 'b', d], [e, f, 'c']] }
      else { const d = ri(0, 9), e = ri(1, 9), e2 = ri(1, 9), con = tongHang + lech - 10 * d - 1000 * e - 100 * e2; if (con <= 0) continue; phai = [[e, 'a', d, 'c'], [e2, 'b', 0], [con]] }
      r.push({ trai: [s1, s2, s3], phai, dao: i % 2 === 1 })
    }
    return r
  },
  dung({ trai, phai, dao }) {
    const tinh = (ve) => ve.reduce((s, k) => s + giaTriKhuon(k).hang, 0)
    const du = (ve) => { const d = { a: 0, b: 0, c: 0 }; for (const k of ve) for (const [c, gt] of giaTriKhuon(k).chu) { if (gt !== viTri[c]) return false; d[c]++ } return d.a === 1 && d.b === 1 && d.c === 1 }
    if (!du(trai) || !du(phai)) return null
    for (const k of [...trai, ...phai]) if (k.length > 1 && k[0] === 0) return null
    const [A, B] = dao ? [phai, trai] : [trai, phai], hA = tinh(A), hB = tinh(B), dau = hA > hB ? '>' : hA < hB ? '<' : '='
    const viet = (ve) => ve.map(vietKhuon).join('+')
    const khai = (ten, ve, h) => {
      const hangs = ve.map((k) => giaTriKhuon(k).hang).filter((x) => x)
      return [m$(`${ten}=${viet(ve)}`), m$(`${ten}=${ve.map(tachKhuon).join('+')}`), ...(hangs.length > 1 ? [m$(`${ten}=(${hangs.join('+')})+(a${X}100+b${X}10+c)`), `${m$(`${ten}=${h}+${ov('abc')}`)} (vì ${m$(`${hangs.join('+')}=${h}`)})`] : [m$(`${ten}=${h}+(a${X}100+b${X}10+c)`), m$(`${ten}=${h}+${ov('abc')}`)])]
    }
    const ket = dau === '=' ? `Vì cùng bằng ${m$(`${hA}+${ov('abc')}`)} nên ${m$('A=B')}.` : `Vì ${m$(`${hA}${dau}${hB}`)} nên ${m$(`${hA}+${ov('abc')}${dau}${hB}+${ov('abc')}`)}.`
    return { noi_dung: `So sánh $A$ và $B$, biết:\n${m$(`A=${viet(A)}`)} và ${m$(`B=${viet(B)}`)}.`, dap_an: m$(`A${dau}B`), loi_giai: lg({
      mau_chot: `Ở cả hai biểu thức, chữ $a$ luôn đứng ở hàng trăm, chữ $b$ ở hàng chục, chữ $c$ ở hàng đơn vị. Tách mỗi số thành phần đã biết và phần chứa chữ thì cả $A$ và $B$ đều bằng một số cụ thể cộng với ${m$(ov('abc'))}; chỉ cần so sánh hai số cụ thể đó.`,
      buoc: ['Viết từng số hạng của $A$ theo cấu tạo số: tách phần là số đã biết và phần chứa chữ.', `Gộp các số đã biết lại, phần chứa chữ gộp thành ${m$(ov('abc'))}.`, 'Làm tương tự với biểu thức $B$: tách rồi gộp như trên.', 'So sánh hai số đã biết để kết luận.'],
      chu_y: 'Chữ số đứng ở hàng nào thì nhân với giá trị của hàng đó, chú ý cả chữ số $0$ ở giữa.',
      p2: ['Ta có:', ...khai('A', A, hA), ...khai('B', B, hB), ket, `Vậy ${m$(`A${dau}B`)}.`] }) }
  } })
const SS_CO_DINH = [
  { de: [`${ov('abab')}`, `${ov('ab')}${X}101`], dau: '=', mc: `Số ${m$(ov('abab'))} gồm ${m$(ov('ab'))} ở hai hàng cao (nghìn, trăm) và ${m$(ov('ab'))} ở hai hàng thấp, nên bằng $100$ lần ${m$(ov('ab'))} cộng ${m$(ov('ab'))}.`, p2: [`Ta có: ${m$(`A=${ov('abab')}`)}`, m$(`A=${ov('ab')}${X}100+${ov('ab')}`), m$(`A=${ov('ab')}${X}(100+1)`), m$(`A=${ov('ab')}${X}101`), `Mà ${m$(`B=${ov('ab')}${X}101`)}.`] },
  { de: [`${ov('abcabc')}`, `${ov('abc')}${X}1001`], dau: '=', mc: `Số ${m$(ov('abcabc'))} gồm ${m$(ov('abc'))} ở ba hàng cao và ${m$(ov('abc'))} ở ba hàng thấp, nên bằng $1000$ lần ${m$(ov('abc'))} cộng ${m$(ov('abc'))}.`, p2: [`Ta có: ${m$(`A=${ov('abcabc')}`)}`, m$(`A=${ov('abc')}${X}1000+${ov('abc')}`), m$(`A=${ov('abc')}${X}(1000+1)`), m$(`A=${ov('abc')}${X}1001`), `Mà ${m$(`B=${ov('abc')}${X}1001`)}.`] },
  { de: [`${ov('aa')}${X}${ov('bbb')}`, `${ov('aaa')}${X}${ov('bb')}`], dau: '=', mc: `Viết số có các chữ số giống nhau theo cấu tạo số: ${m$(`${ov('aa')}=11${X}a`)}, ${m$(`${ov('bbb')}=111${X}b`)}; hai tích có cùng các thừa số thì bằng nhau.`, p2: [`Ta có: ${m$(`A=${ov('aa')}${X}${ov('bbb')}=11${X}a${X}111${X}b`)}`, m$(`B=${ov('aaa')}${X}${ov('bb')}=111${X}a${X}11${X}b`), `Hai tích đều gồm các thừa số $11$; $111$; $a$; $b$.`] },
  { de: [`${ov('aaaa')}${X}b`, `${ov('bbbb')}${X}a`], dau: '=', mc: `Viết số có bốn chữ số giống nhau thành $1111$ lần chữ số đó, rồi so sánh hai tích có cùng các thừa số.`, p2: [`Ta có: ${m$(`A=${ov('aaaa')}${X}b=1111${X}a${X}b`)}`, m$(`B=${ov('bbbb')}${X}a=1111${X}b${X}a`), `Hai tích đều gồm các thừa số $1111$; $a$; $b$.`] },
  { de: [`${ov('abab')}`, `${ov('ab')}${X}99`], dau: '>', mc: `Số ${m$(ov('abab'))} bằng $101$ lần ${m$(ov('ab'))}; so sánh $101$ lần với $99$ lần của cùng một số khác $0$.`, p2: [`Ta có: ${m$(`A=${ov('abab')}`)}`, m$(`A=${ov('ab')}${X}100+${ov('ab')}`), m$(`A=${ov('ab')}${X}101`), `Mà ${m$(`B=${ov('ab')}${X}99`)} và ${m$(ov('ab'))} khác $0$.`, `Vì ${m$('101>99')} nên ${m$(`${ov('ab')}${X}101>${ov('ab')}${X}99`)}.`] },
  { de: [`${ov('ab')}${X}1010`, `${ov('abab')}`], dau: '>', mc: `Số ${m$(ov('abab'))} bằng $101$ lần ${m$(ov('ab'))}; so sánh $1010$ lần với $101$ lần của cùng một số khác $0$.`, p2: [`Ta có: ${m$(`B=${ov('abab')}`)}`, m$(`B=${ov('ab')}${X}100+${ov('ab')}`), m$(`B=${ov('ab')}${X}101`), `Mà ${m$(`A=${ov('ab')}${X}1010`)} và ${m$(ov('ab'))} khác $0$.`, `Vì ${m$('1010>101')} nên ${m$(`${ov('ab')}${X}1010>${ov('ab')}${X}101`)}.`] },
  { de: [`${ov('aaa')}${X}b`, `${ov('bb')}${X}a${X}10`], dau: '>', dk: ' ($a$, $b$ khác $0$)', mc: `Viết ${m$(`${ov('aaa')}=111${X}a`)} và ${m$(`${ov('bb')}=11${X}b`)}; khi đó $A$ bằng $111$ lần ${m$(`a${X}b`)} còn $B$ bằng $110$ lần ${m$(`a${X}b`)}.`, p2: [`Ta có: ${m$(`A=${ov('aaa')}${X}b=111${X}a${X}b`)}`, m$(`B=${ov('bb')}${X}a${X}10=11${X}b${X}a${X}10`), m$(`B=110${X}a${X}b`), `Vì ${m$('111>110')} và ${m$(`a${X}b`)} khác $0$ nên ${m$(`111${X}a${X}b>110${X}a${X}b`)}.`] },
  { de: [`${ov('abcabc')}`, `${ov('abc')}${X}999`], dau: '>', mc: `Số ${m$(ov('abcabc'))} bằng $1001$ lần ${m$(ov('abc'))}; so sánh $1001$ lần với $999$ lần của cùng một số khác $0$.`, p2: [`Ta có: ${m$(`A=${ov('abcabc')}`)}`, m$(`A=${ov('abc')}${X}1000+${ov('abc')}`), m$(`A=${ov('abc')}${X}1001`), `Mà ${m$(`B=${ov('abc')}${X}999`)} và ${m$(ov('abc'))} khác $0$.`, `Vì ${m$('1001>999')} nên ${m$(`${ov('abc')}${X}1001>${ov('abc')}${X}999`)}.`] },
]
them({ dang: 'NDB03488', parent: 'T14T0000002131', ten: 'ss-lap-so',
  ung_vien: () => SS_CO_DINH.flatMap((_, i) => [{ i, dao: false }, { i, dao: true }]),
  dung({ i, dao }) {
    const K = SS_CO_DINH[i]
    if (dao && K.dau === '=') return null
    const [A, B] = dao ? [K.de[1], K.de[0]] : K.de, dau = dao ? '<' : K.dau
    const doi = (s) => (dao ? s.replace(/A=/g, '§=').replace(/B=/g, 'A=').replace(/§=/g, 'B=') : s)
    const p2 = K.p2.map(doi)
    return { noi_dung: `So sánh $A$ và $B$${K.dk ?? ''}, biết:\n${m$(`A=${A}`)} và ${m$(`B=${B}`)}.`, dap_an: m$(`A${dau}B`), loi_giai: lg({
      mau_chot: K.mc,
      buoc: ['Viết các số viết bằng chữ theo cấu tạo số (tách theo hàng hoặc theo nhóm chữ số lặp lại).', 'Đưa $A$ và $B$ về dạng tích có các thừa số dễ so sánh.', 'So sánh các thừa số tương ứng của hai tích.', 'Kết luận $A$ lớn hơn, bé hơn hay bằng $B$.'],
      chu_y: 'Chữ số đứng đầu một số luôn khác $0$, nên các số viết bằng chữ ở đây đều khác $0$.',
      p2: [...p2, `Vậy ${m$(`A${dau}B`)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03489 · Số đảo ngược: abcd − dcba, số liên tiếp tăng dần viết ngược
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03489', parent: 'T14T0000002134', ten: 'abcd-dcba',
  ung_vien() { const r = []; for (let p = 1; p <= 8; p++) for (let q = 1; q <= 8; q++) for (const chieu of ['b-c', 'c-b']) if (!(p === 5 && q === 3 && chieu === 'b-c') && !(p === 5 && q === 4 && chieu === 'c-b')) r.push({ p, q, chieu }); return r },
  dung({ p, q, chieu }) {
    const bc = chieu === 'b-c', kq = 999 * p + (bc ? 90 * q : -90 * q), hieu2 = bc ? 'b-c' : 'c-b'
    return { noi_dung: `Tính: ${m$(`${ov('abcd')}-${ov('dcba')}`)}, biết:\n${m$(`a-d=${p}`)}; ${m$(`${hieu2}=${q}`)}`, dap_an: m$(kq), loi_giai: lg({
      mau_chot: `Viết cả hai số theo cấu tạo số, trừ nhau rồi gộp các số cùng hàng để chỉ còn các hiệu $a-d$ và ${m$(hieu2)}.`,
      buoc: [`Viết ${m$(ov('abcd'))} và ${m$(ov('dcba'))} theo cấu tạo số, mỗi chữ số nhân với giá trị hàng của nó.`, 'Lấy số thứ nhất trừ số thứ hai rồi gộp các số cùng chữ số.', bc ? `Đưa kết quả về dạng tích của $999$ với $(a-d)$ cộng tích của $90$ với $(b-c)$.` : `Đưa kết quả về dạng tích của $999$ với $(a-d)$ trừ tích của $90$ với $(c-b)$, vì đề cho hiệu lớn trừ bé.`, 'Thay hai hiệu đã cho vào rồi tính.'],
      chu_y: bc ? 'Khi bỏ ngoặc đứng sau dấu trừ, các dấu cộng trong ngoặc đổi thành dấu trừ.' : 'Đề cho $c-b$ (không phải $b-c$) nên phần chứa $90$ mang dấu trừ.',
      p2: [`Tính ${m$(`${ov('abcd')}-${ov('dcba')}`)}, biết ${m$(`a-d=${p}`)}; ${m$(`${hieu2}=${q}`)}.`, `Ta có: ${m$(`${ov('abcd')}-${ov('dcba')}`)}`, m$(`=1000${X}a+100${X}b+10${X}c+d-(1000${X}d+100${X}c+10${X}b+a)`), m$(`=1000${X}a+100${X}b+10${X}c+d-1000${X}d-100${X}c-10${X}b-a`), m$(`=(1000${X}a-a)+(100${X}b-10${X}b)-(100${X}c-10${X}c)-(1000${X}d-d)`), m$(`=999${X}a+90${X}b-90${X}c-999${X}d`), m$(bc ? `=999${X}(a-d)+90${X}(b-c)` : `=999${X}(a-d)-90${X}(c-b)`), `Thay ${m$(`a-d=${p}`)}; ${m$(`${hieu2}=${q}`)} vào ta được: ${m$(`999${X}${p}${bc ? '+' : '-'}90${X}${q}=${999 * p}${bc ? '+' : '-'}${90 * q}=${kq}`)}`, `Vậy ${m$(`${ov('abcd')}-${ov('dcba')}=${kq}`)}.`] }) }
  } })
them({ dang: 'NDB03489', parent: null, ten: 'abc-cba',
  ung_vien: () => day(1, 8).map((p) => ({ p })),
  dung({ p }) {
    const kq = 99 * p
    return { noi_dung: `Tính: ${m$(`${ov('abc')}-${ov('cba')}`)}, biết:\n${m$(`a-c=${p}`)}`, dap_an: m$(kq), loi_giai: lg({
      mau_chot: 'Viết cả hai số theo cấu tạo số rồi trừ nhau: chữ số hàng chục $b$ ở hai số giống nhau nên triệt tiêu, chỉ còn hiệu $a-c$ nhân với $99$.',
      buoc: [`Viết ${m$(ov('abc'))} và ${m$(ov('cba'))} theo cấu tạo số, mỗi chữ số nhân với giá trị hàng của nó.`, 'Lấy số thứ nhất trừ số thứ hai rồi gộp các số cùng chữ số.', 'Đưa kết quả về dạng tích của $99$ với $(a-c)$.', 'Thay hiệu đã cho vào rồi tính.'],
      chu_y: 'Khi bỏ ngoặc đứng sau dấu trừ, các dấu cộng trong ngoặc đổi thành dấu trừ.',
      p2: [`Tính ${m$(`${ov('abc')}-${ov('cba')}`)}, biết ${m$(`a-c=${p}`)}.`, `Ta có: ${m$(`${ov('abc')}-${ov('cba')}`)}`, m$(`=100${X}a+10${X}b+c-(100${X}c+10${X}b+a)`), m$(`=100${X}a+10${X}b+c-100${X}c-10${X}b-a`), m$(`=(100${X}a-a)+(10${X}b-10${X}b)-(100${X}c-c)`), m$(`=99${X}a-99${X}c`), m$(`=99${X}(a-c)`), `Thay ${m$(`a-c=${p}`)} vào ta được: ${m$(`99${X}${p}=${kq}`)}`, `Vậy ${m$(`${ov('abc')}-${ov('cba')}=${kq}`)}.`] }) }
  } })
them({ dang: 'NDB03489', parent: null, ten: 'abcde-edcba',
  ung_vien() { const r = []; for (let p = 1; p <= 8; p++) for (let q = 1; q <= 8; q++) if ((p + q) % 5 === 0) r.push({ p, q }); return r },
  dung({ p, q }) {
    const kq = 9999 * p + 990 * q
    return { noi_dung: `Tính: ${m$(`${ov('abcde')}-${ov('edcba')}`)}, biết:\n${m$(`a-e=${p}`)}; ${m$(`b-d=${q}`)}`, dap_an: m$(kq), loi_giai: lg({
      mau_chot: 'Viết cả hai số theo cấu tạo số, trừ nhau rồi gộp các số cùng hàng: chữ số $c$ ở chính giữa triệt tiêu, chỉ còn các hiệu $a-e$ và $b-d$.',
      buoc: [`Viết ${m$(ov('abcde'))} và ${m$(ov('edcba'))} theo cấu tạo số, mỗi chữ số nhân với giá trị hàng của nó.`, 'Lấy số thứ nhất trừ số thứ hai rồi gộp các số cùng chữ số.', 'Đưa kết quả về dạng tích của $9999$ với $(a-e)$ cộng tích của $990$ với $(b-d)$.', 'Thay hai hiệu đã cho vào rồi tính.'],
      chu_y: 'Khi bỏ ngoặc đứng sau dấu trừ, các dấu cộng trong ngoặc đổi thành dấu trừ.',
      p2: [`Tính ${m$(`${ov('abcde')}-${ov('edcba')}`)}, biết ${m$(`a-e=${p}`)}; ${m$(`b-d=${q}`)}.`, `Ta có: ${m$(`${ov('abcde')}-${ov('edcba')}`)}`, m$(`=10000${X}a+1000${X}b+100${X}c+10${X}d+e-(10000${X}e+1000${X}d+100${X}c+10${X}b+a)`), m$(`=10000${X}a+1000${X}b+100${X}c+10${X}d+e-10000${X}e-1000${X}d-100${X}c-10${X}b-a`), m$(`=(10000${X}a-a)+(1000${X}b-10${X}b)-(1000${X}d-10${X}d)-(10000${X}e-e)`), m$(`=9999${X}a+990${X}b-990${X}d-9999${X}e`), m$(`=9999${X}(a-e)+990${X}(b-d)`), `Thay ${m$(`a-e=${p}`)}; ${m$(`b-d=${q}`)} vào ta được: ${m$(`9999${X}${p}+990${X}${q}=${9999 * p}+${990 * q}=${kq}`)}`, `Vậy ${m$(`${ov('abcde')}-${ov('edcba')}=${kq}`)}.`] }) }
  } })
const LOAI_LT = { 1: 'số tự nhiên liên tiếp', 2: 'số tự nhiên cách đều nhau 2 đơn vị', 3: 'số tự nhiên cách đều nhau 3 đơn vị' }
them({ dang: 'NDB03489', parent: 'T14T0000002126', ten: 'lien-tiep-viet-nguoc',
  ung_vien() { const r = []; for (const n of [2, 3, 4, 5]) for (const buoc of [1, 2, 3]) for (const tang of [true, false]) { if ((n - 1) * buoc > 8 || (n === 3 && buoc === 1 && tang) || (n === 4 && buoc === 1 && tang)) continue; r.push({ n, buoc, tang }) } return r },
  dung({ n, buoc, tang }) {
    const chu = 'abcde'.slice(0, n).split(''), nguoc = [...chu].reverse()
    const he = { 2: [[9, 1]], 3: [[99, 2]], 4: [[999, 3], [90, 1]], 5: [[9999, 4], [990, 2]] }[n]   // [hệ số, khoảng cách vị trí]
    const kq = he.reduce((s, [h, kc]) => s + h * kc * buoc, 0)
    const lon = tang ? ov(nguoc.join('')) : ov(chu.join('')), be = tang ? ov(chu.join('')) : ov(nguoc.join(''))
    // hiệu theo cặp chữ: tăng dần ⇒ chữ sau lớn hơn
    const cap = n === 2 ? [['b', 'a']] : n === 3 ? [['c', 'a']] : n === 4 ? [['d', 'a'], ['c', 'b']] : [['e', 'a'], ['d', 'b']]
    const capHieu = cap.map(([x, y], i) => [tang ? `${x}-${y}` : `${y}-${x}`, he[i][1] * buoc])
    const khai = (ten) => ten.map((c, i) => { const gt = 10 ** (n - 1 - i); return gt === 1 ? c : `${gt}${X}${c}` }).join('+')
    const gop = he.map(([h], i) => `${h}${X}(${capHieu[i][0]})`).join('+')
    const thay = he.map(([h], i) => `${h}${X}${capHieu[i][1]}`).join('+')
    const tungTich = he.map(([h], i) => h * capHieu[i][1]).join('+')
    const hangTen = HANG[n].map((h) => `hàng ${h}`).join(', ')
    return { noi_dung: `Cho một số có ${n} chữ số (các chữ số đều khác 0), biết các chữ số ở ${hangTen} của nó là ${n} ${LOAI_LT[buoc]} ${tang ? 'tăng dần' : 'giảm dần'}. Hỏi số đó thay đổi như thế nào nếu ta viết số đó theo thứ tự ngược lại?`, dap_an: `${tang ? 'Tăng' : 'Giảm'} ${m$(kq)} đơn vị`, loi_giai: lg({
      mau_chot: `Viết hai số theo cấu tạo số rồi lấy số lớn trừ số bé; các chữ số ${tang ? 'tăng dần' : 'giảm dần'} và cách đều nhau ${m$(buoc)} đơn vị nên hiệu của từng cặp chữ số đã biết, từ đó tính được số đơn vị thay đổi.`,
      buoc: [`Gọi số đó là ${m$(ov(chu.join('')))}, dùng điều kiện các chữ số ${tang ? 'tăng dần' : 'giảm dần'} cách đều nhau ${m$(buoc)} đơn vị để tìm hiệu của các cặp chữ số.`, `Viết số viết ngược lại là ${m$(ov(nguoc.join('')))} rồi viết cả hai số theo cấu tạo số.`, 'Lấy số lớn trừ số bé, gộp các số cùng chữ để ra các tích với hiệu của từng cặp chữ số.', `Thay các hiệu tìm được vào để biết số mới ${tang ? 'tăng' : 'giảm'} bao nhiêu đơn vị.`],
      chu_y: tang ? 'Các chữ số tăng dần nên số viết ngược lại lớn hơn số ban đầu: số đó tăng.' : 'Các chữ số giảm dần nên số viết ngược lại bé hơn số ban đầu: số đó giảm.',
      p2: [`Gọi số có ${m$(n)} chữ số đó là ${m$(ov(chu.join('')))} (các chữ số đều khác $0$).`, `Vì các chữ số ${tang ? 'tăng dần' : 'giảm dần'} và cách đều nhau ${m$(buoc)} đơn vị nên ${capHieu.map(([h, v]) => m$(`${h}=${v}`)).join('; ')}.`, `Số đó viết theo thứ tự ngược lại là ${m$(ov(nguoc.join('')))}.`, `Ta có: ${m$(`${lon}-${be}`)}`, m$(`=${khai(tang ? nguoc : chu)}-(${khai(tang ? chu : nguoc)})`), m$(`=${gop}`), `${m$(`=${thay}`)}`, ...(he.length > 1 ? [`Mà ${m$(`${thay}=${tungTich}=${kq}`)}.`] : [`Mà ${m$(`${thay}=${kq}`)}.`]), `Vậy số đó ${tang ? 'tăng' : 'giảm'} ${m$(kq)} đơn vị.`] }) }
  } })

// ── SINH LÔ ──────────────────────────────────────────────────────────────────────────────────
/** hienCo: { NDB: { dung_duoc, de: [] } } ; du: số câu dư ra ngoài mốc 30 */
export function sinh(hienCo, { muc = 30, du = 2, seed = 20261205 } = {}) {
  const R = taoRnd(seed), xao = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1));[b[i], b[j]] = [b[j], b[i]] } return b }
  const lo = [], bao = []
  const dangs = [...new Set(MAU.map((m) => m.dang))]
  for (const dang of dangs) {
    const hc = hienCo[dang] ?? { dung_duoc: 0, de: [] }, can = Math.max(0, muc - hc.dung_duoc) + (hc.dung_duoc >= muc ? 0 : du)
    const da = new Set([...hc.de, ...(hienCo._tat_ca?.de ?? [])].map(chuanDe)), mau = MAU.filter((m) => m.dang === dang)
    const hang = mau.map((m) => ({ m, uv: xao(m.ung_vien()), i: 0, n: 0 }))
    const dapSo = new Map(); let n = 0, vong = 0
    while (n < can && hang.some((h) => h.i < h.uv.length) && vong < 5000) {
      vong++
      for (const h of hang) {
        if (n >= can) break
        while (h.i < h.uv.length) {
          const c = h.m.dung(h.uv[h.i++]); if (!c) continue
          const k = chuanDe(c.noi_dung); if (da.has(k)) continue
          const lap = dapSo.get(c.dap_an) || 0; if (lap >= 2 && h.uv.length - h.i > 3 && !/^\$A[<>=]B\$$/.test(c.dap_an)) continue
          da.add(k); dapSo.set(c.dap_an, lap + 1); n++; h.n++
          lo.push({ id: lo.length + 1, dang, parent: h.m.parent ?? null, mau: h.m.ten, loai_cau: 'tra_loi_ngan', so_do: null, ...c })
          break
        }
      }
    }
    bao.push(`${dang}: có ${hc.dung_duoc} · cần ${can} · sinh ${n}${n < can ? ` ⚠ THIẾU ${can - n} (hết đề khác nhau)` : ''}  [${hang.map((h) => `${h.m.ten} ${h.n}/${h.uv.length}`).join(' · ')}]`)
  }
  return { lo, bao }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d }
  const hienCo = JSON.parse(readFileSync(opt('--hien-co'), 'utf8'))
  const { lo, bao } = sinh(hienCo, { du: +opt('--du', 2), seed: +opt('--seed', 20261205) })
  writeFileSync(opt('--out', 'k4T-cts.json'), JSON.stringify(lo, null, 1))
  console.log(bao.join('\n')); console.log('→', opt('--out', 'k4T-cts.json'), lo.length, 'câu')
}
