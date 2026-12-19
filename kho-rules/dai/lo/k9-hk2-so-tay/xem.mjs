// Dựng SỔ TAY ĐẠI SỐ 9 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b) — hiện mới có chuyên đề Viète, bản thử chờ Thùy xem. Chỉ đọc file, không đụng DB.
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-hk2-so-tay/xem.mjs → reports/so-tay-dai-9-hk2.html. Thử đáp số trước: node …/thu.mjs
// Ký hiệu của nguồn .md: "## Tên" = chuyên đề · "### Tên" = nhóm · "#### <mã dạng>" = dạng, TÊN LẤY TỪ BẢN ĐỒ (cay.json) · "> …" = dấu hiệu nhận ra · "@nguồn <mã câu> [ý c]" = trường, năm.
// Số thứ tự 1.1, 1.1.1 tự đánh lúc dựng: thêm chuyên đề đứng trước thì số tự lùi.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { hauKyDai } from '../../../../scripts/so-tay/khuon-dai.mjs'
import { HINH } from './hinh.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), doc = (f) => JSON.parse(readFileSync(join(DAY, f), 'utf8'))
const CAU = new Map(doc('../k9-hk2-loc-trung/chinh.json').map((c) => [c.id, c])), SACH = new Map(doc('../k9-hk2-nguon/sach.json').tai_lieu.map((t) => [t.ten, t.sach]))
const NHOM = doc('../k9-hk2-ban-do/cay.json').phan.flatMap((p) => p.chuyen_de).flatMap((c) => c.nhom), TEN = new Map(NHOM.flatMap((n) => n.dang.map((d) => [d.ndb, { ten: d.ten, nhom: n.ten }])))
// Thùy 19/12: trong sổ viết thẳng x₁ + x₂ và x₁x₂, KHÔNG đặt chữ S, P. Tên dạng này trên ERP còn chữ S, P, sổ in tên khác tới khi ERP đổi.
const TEN_SO = { NDB03695: 'Tính biểu thức đối xứng của hai nghiệm' }
const noiRa = (ma, y) => {
  const c = CAU.get(ma); if (!c) throw new Error('không có câu ' + ma)
  const hang = (n) => (n.loai === 'dc' ? 2 : 0) + (/Cánh/.test(SACH.get(n.ten) ?? '') ? 1 : 0), n = [...c.nguon].sort((a, b) => hang(a) - hang(b))[0] // ưu tiên đề thi, rồi trường không dùng Cánh Diều
  const truong = n.ten.replace(/^.*?\bnăm( học)? 20\d\d\s*[-–]\s*20\d\d\s*/, '').replace(/^Đề minh hoạ thi vào lớp 10 Toán/, '').replace(/^\(.*?\)\s*/, '').replace(/^[—–\s]+/, '').replace(/\s*\(.*?\)/g, '').replace(/^[Tt]rường (?=THCS|THPT|Archimedes|Nguyễn)/, '').split(/,| – Hà Nội/)[0].trim()
  const nam = n.ten.match(/(20\d\d)\s*[-–]\s*(20\d\d)/)?.slice(1) ?? [n.nam, n.nam + 1]
  const loai = { gk2: 'đề giữa kì 2', ck2: 'đề cuối kì 2', v10: 'đề tuyển sinh vào lớp 10', thu10: 'đề thi thử vào lớp 10', ks: 'đề khảo sát' }[n.loai] ?? 'đề cương ' + (/giữa/.test(n.ten) ? 'giữa kì 2' : /cuối/.test(n.ten) ? 'cuối kì 2' : 'học kì 2')
  return `${truong} — ${loai}, ${nam.join(' – ')}${y ? ` (${y})` : ''}`
}
const nguon = (tho) => {
  const sp = tho.match(/^.*(?<![A-Za-z(\\])[SP](?![A-Za-z_)]).*$/gm)?.filter((l) => !l.startsWith('# ')); if (sp?.length) throw new Error('còn chữ S, P: ' + sp.join(' | '))
  let P = 0, n = 0, d = 0, nhom = ''; const co = new Set()
  return tho.replace(/\r\n/g, '\n').replace(/^(#{1,4}) ([^\n]+)$/gm, (m, c, t) => {
    if (c === '#') { P++; n = 0; return m } if (c === '##') return '### [CĐ] ' + t
    if (c === '###') { if (!NHOM.some((x) => x.ten === t)) throw new Error('không có nhóm ' + t); n++; d = 0; nhom = t; return `### ${P}.${n}. ${t}` }
    const x = TEN.get(t); if (!x || x.nhom !== nhom || co.has(t)) throw new Error('dạng sai chỗ ' + t); co.add(t); d++; return `### ${P}.${n}.${d}. ${TEN_SO[t] ?? x.ten}`
  }).replace(/^> (.*)$/gm, '##NX Dấu hiệu nhận ra\n$1').replace(/^##VD\n@nguồn (\S+)(?: (ý \S+))?\n/gm, (m, k, y) => `##VD\n[[${noiRa(k, y)}]]\n`)
}
const RA = 'so-tay-dai-9-hk2.html'
dungSoTay({ thuMuc: DAY, nguon: ['p1-viete.md'], suaNguon: (...p) => nguon(p.join('\n\n')), ra: RA, canh: RA, hinh: HINH, title: 'Sổ tay Đại số 9 học kì 2', biaTieuDe: 'SỔ TAY ĐẠI SỐ 9 — HỌC KÌ 2', biaPhu: 'Toán 9 · Định lí Viète và ứng dụng (bản thử)', mucLuc: true })
const SO_CAU = (readFileSync(join(DAY, 'p1-viete.md'), 'utf8').match(/^##VD$/gm) ?? []).length
for (const f of [join(DAY, RA), join(DAY, '../../../../reports', RA)]) { const h = hauKyDai(readFileSync(f, 'utf8')), n = h.split('<p class="noi-ra">').length - 1; if (n !== SO_CAU) throw new Error(`thiếu câu: nguồn ${SO_CAU}, trang ${n}`); writeFileSync(f, h) }
