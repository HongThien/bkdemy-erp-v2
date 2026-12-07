// K7 cuối kì 1 (Thùy 07/12 "Tách và đưa vào"): tách bài–ý rồi đưa CẢ BÀI vào 3 bài Thẳng hàng (HH00170 cùng đường · HH00171 cộng góc · HH00172 tiên đề Ơ-clit).
// Bộ cắt chép nguyên từ scripts/hinh-k7-cong-goc-them.mjs (23/11). Khác bản 23/11: nhiều bài đích trong một lượt; câu gốc đổi dang_chinh theo thẻ ý
// ngay trong cùng transaction (LUẬT DỜI BÀI, spec-ban-do-toan §9); thẻ ý thiếu hình đề ⇒ lấy anh_dap_an của câu gốc, gán luôn anh_de câu gốc;
// câu gốc đã có thẻ ý (tách từ trước) ⇒ chỉ dời thẻ (trigger lan sang ý) + câu gốc.
// Phân dạng: b3/h7-ck1 (Sonnet, đọc lời giải). Không đưa: trùng đề với bài đã có / trong lượt · máy nghi · Opus kiểm lệch (xem BO).
//   node kho-rules/dai/lo/b3/h7-ck1/tach-thang-hang.mjs [--ghi]     (mặc định chạy thử rồi ROLLBACK)
import pg from 'pg'
import fs from 'node:fs'
const GHI = process.argv.includes('--ghi')
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const TACH = {
  HHC021172: 'HH00170', HHC021146: 'HH00170', HHC021175: 'HH00170', HHC021177: 'HH00170',
  HHC015078: 'HH00171', HHC015158: 'HH00171', HHC021150: 'HH00171', HHC021166: 'HH00171',
  HHC015189: 'HH00172', HHC021147: 'HH00172',
}
const DOI_THE = { HHC002916: 'HH00170', HHC002967: 'HH00170' } // đã có thẻ ý ở HH07000000
const BO = {
  HHC021171: 'trùng HHC015155 (đã ở HH00170)', HHC015200: 'trùng HHC015140 (đã ở HH00170, ghi 23/11)',
  HHC015116: 'trùng HHC015168 (đã ở HH00171)', HHC021170: 'trùng HHC015154 (đã ở HH00171)', HHC021167: 'trùng HHC015151 (đã ở HH00170)',
  HHC021174: 'trùng HHC015158 (đưa bản cũ)', HHC015210: 'máy kiểm nghi', HHC015130: 'máy kiểm nghi', HHC015119: 'Opus kiểm lệch (HH00170 / HH00172)',
}
// ───────── bộ cắt (cùng logic kho-rules/hinh/lo/tach-y/tach.mjs) ─────────
const NHAN = /^[ \t]*(?:\*\*)?([a-h]|[1-9])(\*?)\)(?:\*\*)?[ \t]*/
function tach(text) {
  const lines = (text ?? '').replace(/\r\n/g, '\n').split('\n')
  const dau = [], ys = []
  for (const ln of lines) {
    const m = ln.match(NHAN)
    if (m) ys.push({ nhan: m[1] + (m[2] ? '*' : ''), dong: [ln.slice(m[0].length)] })
    else if (ys.length) ys[ys.length - 1].dong.push(ln)
    else dau.push(ln)
  }
  const gon = (a) => a.join('\n').replace(/\n{2,}/g, '\n').trim()
  return { dau: gon(dau), ys: ys.map((y) => ({ nhan: y.nhan, text: gon(y.dong) })) }
}
const P2 = /^\*\*Phần 2\.[^\n]*$/m
function loiGiaiTheoY(raw, nhans) {
  const t = (raw ?? '').replace(/\r\n/g, '\n')
  const m2 = t.match(P2)
  const nul = () => Object.fromEntries(nhans.map((n) => [n, null]))
  if (!(/^\*\*Phần 1\./m.test(t) && m2)) {      // lời giải không chia 2 phần: đoạn trước ý đầu là chung, ghép trước đoạn của mỗi ý
    const t1 = tach(t)
    return Object.fromEntries(nhans.map((n) => { const y = t1.ys.find((z) => z.nhan === n)?.text; return [n, y ? [t1.dau, y].filter(Boolean).join('\n') : null] }))
  }
  const p1 = t.slice(0, m2.index).split('\n'), p2 = t.slice(m2.index + m2[0].length)
  const chung = [], buoc = []
  let cur = null
  for (const ln of p1) {
    if (/^\*\*Phần 1\./.test(ln) || !ln.trim()) continue
    const mb = ln.match(/^\*\*Bước \d+\.\*\*\s*(.*)$/)
    if (!mb) { if (!cur && !buoc.length) chung.push(ln); else buoc.push({ y: cur, text: ln, noi: true }); continue }
    const my = mb[1].match(/^Ý ([a-h1-9])\*?(?:\s*[):,.]\s*|\s+)/)
    if (my) cur = my[1]
    buoc.push({ y: cur, text: my ? mb[1].slice(my[0].length) : mb[1] })
  }
  const t2 = tach(p2), out = {}
  if (!buoc.length) {                              // Phần 1 chia theo nhãn a) b) (không có dòng "Bước"): chỉ nhận khi nhãn khớp ĐÚNG danh sách ý của đề
    const t1 = tach(p1.filter((ln) => !/^\*\*Phần 1\./.test(ln)).join('\n'))
    if (t1.ys.map((y) => y.nhan).join(',') !== nhans.join(',')) return nul()
    for (const n of nhans) {
      const y1 = t1.ys.find((z) => z.nhan === n)?.text, y2 = t2.ys.find((z) => z.nhan === n)?.text
      out[n] = y1 && y2 ? ['**Phần 1. Hướng dẫn**', ...(t1.dau ? [t1.dau] : []), y1, '', m2[0], ...(t2.dau ? [t2.dau] : []), y2].join('\n') : null
    }
    return out
  }
  for (const n of nhans) {
    const goc = n.replace('*', '')
    const bs = buoc.filter((x) => x.y === null || x.y === goc)
    let k = 0
    const p1y = bs.map((x) => (x.noi ? x.text : `**Bước ${++k}.** ${x.text.charAt(0).toUpperCase()}${x.text.slice(1)}`))
    const y2 = t2.ys.find((z) => z.nhan === n)?.text
    out[n] = !y2 || !bs.length ? null : ['**Phần 1. Hướng dẫn**', ...chung, ...p1y, '', m2[0], ...(t2.dau ? [t2.dau] : []), y2].join('\n')
  }
  return out
}
// bước Phần 1 gắn nhiều ý ("Ý a và b: …" · "Ý b) c) …") ⇒ một bước cho mỗi ý (chữ giữ nguyên)
const nhieuY = (t) => (t ?? '').replace(/\r\n/g, '\n').split('\n').flatMap((ln) => {
  // "Ý a):" · "Ý a, b, c:" · "Ý b) và c):" · "Ý b) c)" ⇒ danh sách nhãn ⇒ mỗi ý một bước "Ý x: …"
  const m = ln.match(/^(\*\*Bước \d+\.\*\*)\s*Ý\s+((?:[a-h](?!\p{L})\)?(?:\s*(?:,|và)\s*(?:ý\s*)?|\s+(?=[a-h](?!\p{L})\)))?)+)\s*:?\s*(.*)$/u)
  if (!m) return [ln]
  const nhan = [...new Set(m[2].replace(/và/g, ' ').match(/[a-h]/g))]
  return nhan.map((x) => m[1] + ' Ý ' + x + ': ' + m[3])
}).join('\n')

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env })
await c.connect()
try {
  await c.query('begin')
  const ids = Object.keys(TACH)
  const rows = (await c.query(`select * from hinh_hoc_cau_hoi where ma_cau = any($1) order by ma_cau for update`, [ids])).rows
  if (rows.length !== ids.length) throw new Error('thiếu câu')
  const ghiLai = [], tatGoc = [...ids, ...Object.keys(DOI_THE)]
  let nY = 0
  for (const q of rows) {
    const DICH = TACH[q.ma_cau]
    if (q.xoa_at || q.rut_khoi_kho || q.bai_y || q.dang_chinh !== 'HH07000000' || q.loai_cau !== 'tu_luan' || q.kiem_may === 'nghi') throw new Error(`${q.ma_cau}: trạng thái khác lúc đọc`)
    if ((await c.query(`select 1 from hinh_hoc_bai_y where ma_cau_goc = $1`, [q.ma_cau])).rowCount) throw new Error(`${q.ma_cau}: đã có bài–ý`)
    const de = tach(q.noi_dung)
    if (!de.dau || de.ys.length < 2 || de.ys.some((y) => !y.text)) throw new Error(`${q.ma_cau}: đề cắt không sạch`)
    const lg = loiGiaiTheoY(nhieuY(q.loi_giai), de.ys.map((y) => y.nhan))
    if (de.ys.some((y) => !lg[y.nhan])) throw new Error(`${q.ma_cau}: lời giải không cắt được cho ý ${de.ys.filter((y) => !lg[y.nhan]).map((y) => y.nhan).join(',')}`)
    const anh = q.anh_de ?? q.anh_dap_an
    const b = (await c.query(`insert into hinh_hoc_bai_y (dang_chinh, loi_dan, anh_de, ma_cau_goc, thu_tu) values ($1,$2,$3,$4,$5) returning ma_bai_y`,
      [DICH, de.dau, anh, q.ma_cau, q.thu_tu])).rows[0].ma_bai_y
    for (const y of de.ys) {
      await c.query(`insert into hinh_hoc_cau_hoi (dang_chinh, noi_dung, bai_y, nhan_y, cau_hoi_y, loi_giai, anh_dap_an, loai_cau, ma_cum, mo_hinh_id, thu_tu,
                       da_duyet, duyet_boi, duyet_at, duyet_nguon, nguon, nguon_giai, giai_method, kiem_may, kiem_may_boi, kiem_may_ghi, kiem_may_at, created_at)
                     values ($1,'',$2,$3,$4,$5,$6,'tu_luan',$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)`,
        [DICH, b, y.nhan, y.text, lg[y.nhan], q.anh_dap_an, q.ma_cum, q.mo_hinh_id, q.thu_tu,
         q.da_duyet, q.duyet_boi, q.duyet_at, q.duyet_nguon, q.nguon, q.nguon_giai, q.giai_method, q.kiem_may, q.kiem_may_boi, q.kiem_may_ghi, q.kiem_may_at, q.created_at])
      nY++
    }
    await c.query(`update hinh_hoc_cau_hoi set rut_khoi_kho = true, dang_chinh = $2, anh_de = coalesce(anh_de, $3) where ma_cau = $1`, [q.ma_cau, DICH, anh])
    ghiLai.push(`${q.ma_cau} → ${b} ${DICH} ý ${de.ys.map((y) => y.nhan).join('')}${anh ? '' : ' (KHÔNG có hình)'}${q.anh_de ? '' : anh ? ' (hình lấy từ lời giải)' : ''}`)
  }
  // câu đã có thẻ ý: dời thẻ (trigger lan sang ý) rồi câu gốc
  for (const [ma, DICH] of Object.entries(DOI_THE)) {
    const t = await c.query(`update hinh_hoc_bai_y set dang_chinh = $2 where ma_cau_goc = $1 and dang_chinh = 'HH07000000' and xoa_at is null returning ma_bai_y, anh_de is not null h`, [ma, DICH])
    if (t.rowCount !== 1) throw new Error(`${ma}: thẻ ý ${t.rowCount}`)
    await c.query(`update hinh_hoc_cau_hoi set dang_chinh = $2 where ma_cau = $1 and dang_chinh = 'HH07000000'`, [ma, DICH])
    // LUẬT DỜI BÀI bước 3: ý duyệt theo câu gốc (gốc đã duyệt; ý tách 14/10 chưa duyệt)
    const d = await c.query(`update hinh_hoc_cau_hoi q set da_duyet = true, duyet_boi = g.duyet_boi, duyet_at = g.duyet_at, duyet_nguon = g.duyet_nguon
        from hinh_hoc_bai_y y, hinh_hoc_cau_hoi g
       where q.bai_y = y.ma_bai_y and y.ma_cau_goc = $1 and g.ma_cau = $1 and g.da_duyet and not q.da_duyet and q.xoa_at is null returning q.ma_cau`, [ma])
    if (d.rowCount) ghiLai.push(`   ${ma}: duyệt ${d.rowCount} ý theo câu gốc`)
    ghiLai.push(`${ma} → ${t.rows[0].ma_bai_y} ${DICH} (dời thẻ có sẵn${t.rows[0].h ? '' : ', thẻ KHÔNG có hình'})`)
  }
  const k = (await c.query(`
    select count(distinct y.ma_bai_y) bai, count(q.*) y,
           -- từ mig 202611281536 đề của ý = lời dẫn + giả thiết các ý trước + giả thiết của ý + câu hỏi ⇒ kiểm đầu + đuôi
           count(*) filter (where g.ma_cau = any($2) and not (starts_with(q.noi_dung, y.loi_dan) and right(q.noi_dung, length(q.cau_hoi_y)) = q.cau_hoi_y)) de_sai,
           count(*) filter (where q.dang_chinh <> y.dang_chinh or g.dang_chinh <> y.dang_chinh) dang_sai,
           count(*) filter (where _kho_cau_chuan(q.da_duyet, q.kiem_may, q.created_at, q.giai_method) <> _kho_cau_chuan(g.da_duyet, g.kiem_may, g.created_at, g.giai_method)) trang_thai_sai,
           count(*) filter (where not g.rut_khoi_kho) goc_chua_rut
      from hinh_hoc_bai_y y join hinh_hoc_cau_hoi q on q.bai_y = y.ma_bai_y join hinh_hoc_cau_hoi g on g.ma_cau = y.ma_cau_goc
     where y.ma_cau_goc = any($1) and q.xoa_at is null`, [tatGoc, ids])).rows[0]
  const sau = (await c.query(`select dang_chinh, count(distinct bai_y) bai, count(*) y from hinh_hoc_cau_hoi where dang_chinh in ('HH00170','HH00171','HH00172') and xoa_at is null and not coalesce(rut_khoi_kho,false) group by 1 order by 1`)).rows
  console.log(ghiLai.join('\n'))
  console.log('ý mới', nY, '| kiểm:', k, '\nsau ghi (bài–ý · ý ngoài câu rút):', sau.map((x) => `${x.dang_chinh} ${x.bai}·${x.y}`).join(' | '))
  console.log('không đưa:', BO)
  if (+k.bai !== tatGoc.length || +k.de_sai || +k.dang_sai || +k.trang_thai_sai || +k.goc_chua_rut) throw new Error('Kiểm sau ghi KHÔNG đạt — huỷ cả lô')
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ ĐÃ GHI (commit)' : '(chạy thử — đã ROLLBACK, thêm --ghi để ghi thật)')
} catch (e) { await c.query('rollback'); console.error('✘ HUỶ cả lô:', e.message); process.exitCode = 1 }
await c.end()
