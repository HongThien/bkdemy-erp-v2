// k8-hk2-phan-dang.mjs — PHÂN DẠNG câu Đại K8 học kì II (đang `dang=—`) vào bản đồ mới (82 dạng NDB03832–03913). KHÔNG đụng DB:
// trường dang= của tệp soạn chưa vào DB (spec-giai-bai §C10 mục 11); gán thật trên DB đi luồng B3 (spec-ban-do-toan §3.4).
//   xuat <BATCH…> [--moi-lo 60]   — gom câu `kho=dai | dang=—` của các batch thành lô mù (đề + đáp án, KHÔNG có tên dạng cũ) cho trạm phân dạng
//   gop                           — đọc kết quả các trạm, kiểm khuôn + mã, ĐỐI CHIẾU với tên dạng cũ của trạm soạn (nhân chứng thứ hai), in câu cần phân xử
//   sua <bảng.json> [--sua]       — chép bảng vào dòng tiêu đề câu (mặc định chạy thử). Chỉ thay đuôi `| dang=— | chac=— | …` của đúng dòng đó.
// Thư mục lô: ${BK_LV:-C:/Users/WBPC/bk-kho-lam-viec}/de-thi/toanmath/_ban-do-k8/lo/ (ngoài git). Bảng chốt: batch/k8-hk2-phan-dang-<tên>.json (trong git).
// Câu định danh bằng id = "<MA>#<k>" (k = thứ tự dòng `### ` trong tệp soạn) + nhãn để dò lệch; bảng lô mẫu 30/11 dùng {ma, nhan}.
import fs from 'node:fs'; import path from 'node:path'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const LO = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/de-thi/toanmath/_ban-do-k8/lo`
const [CACH, ...TS] = process.argv.slice(2)
const ids = JSON.parse(fs.readFileSync(path.join(HERE, 'batch/k8-hk2-ban-do-ids.json'), 'utf8'))
const DANG = ids.nhom.flatMap((n) => n.dang); const HOP_LE = new Set(DANG); const CHU_DE = new Set(Object.values(ids.chu_de))
const cdeCua = Object.fromEntries(ids.nhom.flatMap((n) => n.dang.map((d) => [d, n.chu_de])))
const tepSoan = (ma) => path.join(HERE, 'batch', ma.split('-')[0], ma + '.soan.md')
const DUOI = / \| dang=— \| chac=—(?: \| (.*))?$/
// đọc các câu của một tệp soạn: [{k, dong, nhan, kho, loai, dap_an, ten_cu, de}] (mọi câu, kể cả đã gán)
function docCau(ma) {
  const s = fs.readFileSync(tepSoan(ma), 'utf8').replace(/\r/g, ''); const L = s.split('\n'); const out = []; let k = 0
  for (let i = 0; i < L.length; i++) {
    if (!L[i].startsWith('### ')) continue
    k++; const h = L[i]; const nhan = h.slice(4).split(' | ')[0].trim()
    let j = i + 1; const than = []; while (j < L.length && !/^(### |## )/.test(L[j])) than.push(L[j++])
    const t = than.join('\n'); const m = t.match(/\*\*Đề:\*\*([\s\S]*?)(?=\n\*\*(?:Phần 1|Sơ đồ tư duy)|\n\*\*Ghi chú:\*\*|\n\*\*Chưa chắc:\*\*|$)/)
    const md = h.match(DUOI)
    out.push({ k, dong: i, nhan, kho: (h.match(/ \| kho=(\w+)/) || [])[1], loai: (h.match(/ \| loai=(\w+)/) || [])[1], dap_an: (h.match(/ \| dap_an=(.*?) \| dang=/) || [])[1] || '', trong: !!md, ten_cu: md ? (md[1] || '').replace(/^THIẾU DẠNG:\s*/, '') : null, de: (m ? m[1] : '').trim() })
  }
  return { L, cau: out }
}
// tên dạng cũ (bản 1, trạm soạn gán) → các dạng mới hợp lệ (mục 10 của ban-do-moi-k8-hk2-de-xuat.md + luật "ý cuối" cho bài nhiều ý, Thùy 30/11)
const r = (a, b) => DANG.filter((d) => d >= 'NDB0' + a && d <= 'NDB0' + b)
const CU = [[/^Phân loại dữ liệu/, r(3832, 3834)], [/^(Đọc và phân tích biểu đồ|Tính tỉ số phần trăm, so sánh)/, r(3835, 3837)], [/^Nhận biết phân thức/, r(3838, 3840)], [/^Hai phân thức bằng nhau/, r(3841, 3844)],
  [/^Cộng, trừ, nhân, chia/, r(3845, 3848)], [/^Rút gọn biểu thức/, [...r(3848, 3851), 'NDB03840']], [/^Tìm x để biểu thức/, r(3849, 3851)], [/^Bài toán thực tế viết phân thức/, ['NDB03853']], [/^Tính giá trị biểu thức phân thức (có|khi)/, ['NDB03852']],
  [/^Nhận biết phương trình bậc nhất/, r(3854, 3855)], [/^Giải phương trình bậc nhất ax/, r(3856, 3857)], [/^Giải phương trình đưa được/, r(3857, 3858)], [/^Phương trình chứa tham số/, r(3859, 3860)],
  [/^Toán chuyển động/, r(3861, 3863)], [/^Toán năng suất/, r(3864, 3865)], [/Toán số học, phần trăm/i, r(3866, 3871)], [/^Khái niệm hàm số/, r(3872, 3875)], [/^Điểm thuộc đồ thị/, ['NDB03876']], [/^Vẽ đồ thị/, ['NDB03877']],
  [/^Hệ số góc/, ['NDB03878']], [/^Xác định hàm số bậc nhất/, ['NDB03876', 'NDB03879', 'NDB03880', 'NDB03883']], [/^Hai đường thẳng song song/, r(3881, 3883)], [/^Giao điểm/, r(3884, 3886)], [/^Bài toán thực tế quy về hàm số/, r(3887, 3889)],
  [/^Kết quả có thể/, r(3890, 3891)], [/^Tính xác suất bằng tỉ số/, r(3892, 3898)], [/^Xác suất thực nghiệm/, r(3899, 3901)], [/^Xác suất từ bảng/, r(3902, 3903)], [/Dirichlet|trường hợp xấu nhất/, ['NDB03898']],
  [/^Hình chóp tam giác đều/, [...r(3904, 3906), ...r(3911, 3913)]], [/^Hình chóp tứ giác đều › Nhận biết/, ['NDB03907']], [/^Hình chóp tứ giác đều › Tính thể tích/, ['NDB03908', 'NDB03911', 'NDB03913']], [/^Hình chóp tứ giác đều › Tính diện tích/, [...r(3909, 3910), 'NDB03911', 'NDB03912']], [/^Hình chóp › Bài toán thực tế/, r(3911, 3913)]]
const hopLeTheoCu = (ten) => (CU.find(([re]) => re.test((ten || '').replace(/\$/g, ''))) || [])[1] || null

if (CACH === 'xuat') {
  const moiLo = +(TS[TS.indexOf('--moi-lo') + 1] || 60) || 60; const B = TS.filter((t) => /^B\d{3}$/.test(t)); const bo = new Set((process.env.BO || '').split(',').filter(Boolean))
  fs.mkdirSync(LO, { recursive: true }); const tat = []
  for (const b of B) for (const e of JSON.parse(fs.readFileSync(path.join(HERE, 'batch', b, 'ds-de.json'), 'utf8'))) {
    if (!/II$/.test(e.ky || '') || bo.has(e.ma) || !fs.existsSync(tepSoan(e.ma))) continue
    for (const c of docCau(e.ma).cau) if (c.kho === 'dai' && c.trong) tat.push({ id: `${e.ma}#${c.k}`, ...c, ma: e.ma })
  }
  const daCo = fs.readdirSync(LO).filter((f) => /^lo-\d+-cau\.json$/.test(f)).length; const lo = []
  for (let i = 0; i < tat.length; i += moiLo) lo.push(tat.slice(i, i + moiLo))
  if (lo.length > 1 && lo[lo.length - 1].length < moiLo / 3) lo[lo.length - 2].push(...lo.pop())
  lo.forEach((ds, i) => {
    const so = String(daCo + i + 1).padStart(2, '0')
    fs.writeFileSync(`${LO}/lo-${so}-cau.json`, JSON.stringify(ds.map(({ id, nhan, loai, dap_an, ten_cu, de }) => ({ id, nhan, loai, dap_an, ten_cu, de })), null, 1))
    fs.writeFileSync(`${LO}/lo-${so}-cau.md`, `# Lô ${so} — ${ds.length} câu Toán 8 học kì II cần phân dạng (đề + đáp án, không có lời giải)\n` + ds.map((c) => `\n## [${c.id}] ${c.nhan} (${c.loai}) — đáp án: ${c.dap_an || '—'}\n${c.de}\n`).join(''))
    console.log(`lô ${so}: ${ds.length} câu · ${[...new Set(ds.map((c) => c.id.split('#')[0]))].join(' ')}`)
  })
  console.log(`✔ ${tat.length} câu → ${lo.length} lô ở ${LO}`)
} else if (CACH === 'gop') {
  const so = fs.readdirSync(LO).map((f) => (f.match(/^lo-(\d+)-cau\.json$/) || [])[1]).filter(Boolean).sort(); const chot = [], xu = [], thieu = []
  const BIEU_THUC = new Set(['NDB03840', 'NDB03848', 'NDB03849', 'NDB03850', 'NDB03851']); let yCuoi = 0
  const PX = fs.existsSync(`${LO}/_phan-xu.json`) ? JSON.parse(fs.readFileSync(`${LO}/_phan-xu.json`, 'utf8')) : {} // phân xử của điều phối: {id: {dang, chac, ly_do} | {ok: true}}
  for (const s of so) {
    const cau = JSON.parse(fs.readFileSync(`${LO}/lo-${s}-cau.json`, 'utf8')); const fk = `${LO}/lo-${s}-kq.json`
    if (!fs.existsSync(fk)) { thieu.push(`lô ${s}: chưa có kết quả`); continue }
    let kq; try { kq = JSON.parse(fs.readFileSync(fk, 'utf8').replace(/^\uFEFF/, '')) } catch (e) { thieu.push(`lô ${s}: JSON hỏng (${e.message.slice(0, 60)})`); continue }
    const theo = Object.fromEntries(kq.map((x) => [x.id, x]))
    for (const c of cau) {
      let x = theo[c.id]; if (!x) { thieu.push(`lô ${s}: thiếu ${c.id}`); continue }
      const px = PX[c.id]; if (px && px.dang) x = { ...x, ...px, cac_y: '' }
      let dang = String(x.dang || '—').trim(); let chac = String(x.chac || '').trim().replace(/^trong$|^trống$/, '—'); const ly = String(x.ly_do || '').replace(/\s*\|\s*/g, ' / ').replace(/\s+/g, ' ').trim()
      const ds = /^(?:[a-d1-4]\)\s*)?(?:Đúng|Sai|Đ|S)(?:\s*[·;,]?\s*(?:[a-d1-4]\)\s*)?(?:Đúng|Sai|Đ|S)){2,}\s*$/.test(c.dap_an.trim())
      const cy = String(x.cac_y || '').trim(); const lyDu = cy && !ly.includes('→') ? `Trộn dạng: ${cy.replace(/\s*\|\s*/g, ' / ')} — ${ly}` : ly
      // bài "Cho biểu thức A, B" nhiều ý: LUÔN dạng của ý CUỐI (Thùy 30/11), kể cả khi trạm lấy "dạng đứng sau"
      const yy = [...lyDu.matchAll(/→\s*(NDB\d{5})/g)].map((m) => m[1])
      if (!px && yy.length >= 2 && yy.every((m) => BIEU_THUC.has(m)) && new Set(yy).size > 1 && HOP_LE.has(dang) && yy[yy.length - 1] !== dang) { dang = yy[yy.length - 1]; chac = 'vua'; yCuoi++ }
      const dong = { id: c.id, nhan: c.nhan, dang, chac, ly_do: lyDu, ten_cu: c.ten_cu, lo: s }
      let co = ''
      if (dang === '—') { if (chac !== '—') dong.chac = chac = '—'; if (!/^(THIẾU DẠNG|KHÔNG THUỘC CHỦ ĐỀ|THIẾU HÌNH|ĐỀ LỖI): /.test(ly)) co = 'trống nhưng lý do sai khuôn'; else co = 'trống' }
      else if (CHU_DE.has(dang)) { if (!ds) co = 'gán chủ đề cho câu không phải Đúng/Sai' }
      else if (!HOP_LE.has(dang)) co = 'mã không có trong bản đồ'
      else if (!['cao', 'vua'].includes(chac)) co = 'mức chắc sai khuôn'
      else if (ds) co = 'câu Đúng/Sai phải gán chủ đề (NCD…)'
      else { const hl = hopLeTheoCu(c.ten_cu); const cdCu = hl ? cdeCua[hl[0]] : null
        if (!hl) { if (chac === 'cao') co = 'tên cũ lạ + mức cao' }
        else if (!hl.includes(dang)) co = cdeCua[dang] !== cdCu ? 'KHÁC CHỦ ĐỀ so với tên cũ' : chac === 'cao' ? 'khác nhóm dạng của tên cũ + mức cao' : '' }
      if (co && !px) xu.push({ ...dong, co, loai: c.loai, dap_an: c.dap_an, de: c.de.replace(/\s+/g, ' ').slice(0, 260) }); chot.push(dong)
    }
  }
  for (const d of chot) if (PX[d.id]) d.phan_xu = true
  fs.writeFileSync(`${LO}/_gop.json`, JSON.stringify(chot, null, 1)); fs.writeFileSync(`${LO}/_can-xu.json`, JSON.stringify(xu, null, 1))
  const dem = (f) => chot.filter(f).length
  console.log(`gộp ${so.length} lô: ${chot.length} câu · cao ${dem((x) => x.chac === 'cao')} · vừa ${dem((x) => x.chac === 'vua')} · trống ${dem((x) => x.dang === '—')} · cần phân xử ${xu.length}`)
  console.log(`đổi sang ý cuối (bài Cho biểu thức): ${yCuoi} câu`)
  const nhom = {}; for (const x of xu) nhom[x.co] = (nhom[x.co] || 0) + 1; console.log(nhom); for (const t of thieu) console.log('  ✘ ' + t)
} else if (CACH === 'sua') {
  const SUA = TS.includes('--sua'); const bang = JSON.parse(fs.readFileSync(TS.find((t) => t.endsWith('.json')), 'utf8')); const loi = []; const doi = new Map(); let n = 0
  const theoTep = {}; for (const b of bang) (theoTep[b.ma || b.id.split('#')[0]] ||= []).push(b)
  for (const [ma, ds] of Object.entries(theoTep)) {
    if (!fs.existsSync(tepSoan(ma))) { loi.push(`${ma}: không có tệp soạn`); continue }
    const raw = fs.readFileSync(tepSoan(ma), 'utf8'); const cr = raw.includes('\r\n'); const { L, cau } = docCau(ma)
    for (const b of ds) {
      const ten = `${ma} ${b.nhan}`
      const c = b.id ? cau.find((x) => x.k === +b.id.split('#')[1]) : (cau.filter((x) => x.nhan === b.nhan).length === 1 ? cau.find((x) => x.nhan === b.nhan) : null)
      if (!c || c.nhan !== b.nhan) { loi.push(`${ten}: không xác định được đúng một dòng tiêu đề`); continue }
      if (b.dang !== '—' && !HOP_LE.has(b.dang) && !CHU_DE.has(b.dang)) { loi.push(`${ten}: mã ${b.dang} không có trong bản đồ HK2`); continue }
      if (b.dang === '—' ? b.chac !== '—' || !/^(THIẾU DẠNG|KHÔNG THUỘC CHỦ ĐỀ|THIẾU HÌNH|ĐỀ LỖI): /.test(b.ly_do) : !['cao', 'vua'].includes(b.chac)) { loi.push(`${ten}: mức chắc / lý do sai khuôn`); continue }
      if (/\|/.test(b.ly_do)) { loi.push(`${ten}: lý do chứa dấu |`); continue }
      if (c.kho !== 'dai' || !c.trong) { loi.push(`${ten}: dòng không phải kho=dai | dang=— | chac=—`); continue }
      L[c.dong] = L[c.dong].replace(DUOI, () => ` | dang=${b.dang} | chac=${b.chac} | ${b.ly_do}`); n++
    }
    doi.set(tepSoan(ma), L.join(cr ? '\r\n' : '\n'))
  }
  if (loi.length) { console.log('✘ dừng, không sửa gì —', loi.length, 'lỗi:'); for (const x of loi.slice(0, 40)) console.log('  - ' + x); process.exit(1) }
  const dem = {}; for (const b of bang) dem[b.chac] = (dem[b.chac] || 0) + 1
  console.log(`${SUA ? 'ĐÃ SỬA' : 'THỬ'}: ${n} dòng tiêu đề trong ${doi.size} tệp · cao ${dem.cao || 0} · vừa ${dem.vua || 0} · trống ${dem['—'] || 0}`)
  if (SUA) for (const [f, s] of doi) fs.writeFileSync(f, s)
} else { console.error('Dùng: k8-hk2-phan-dang.mjs xuat <BATCH…> [--moi-lo 60] | gop | sua <bảng.json> [--sua]'); process.exit(2) }
