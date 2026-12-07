// So kết quả phân dạng K7 cuối kì 1 (chỉ đọc DB) ⇒ in thống kê + ghi ket_qua.json + trang duyệt HTML.
import pg from 'pg'
import fs from 'node:fs'
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const D = 'kho-rules/dai/lo/b3/k7-ck1', H = 'kho-rules/dai/lo/b3/h7-ck1'
const doc = (dir) => {
  const out = [], vao = []
  for (const f of fs.readdirSync(dir).filter((f) => /^lo-\d+\.json$/.test(f)).sort()) {
    const a = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'))
    const fo = `${dir}/${f.replace('.json', '.out.json')}`
    if (!fs.existsSync(fo)) throw new Error('thiếu ' + fo)
    const b = JSON.parse(fs.readFileSync(fo, 'utf8'))
    if (a.length !== b.length || a.some((x, i) => x.ma_cau !== b[i].ma_cau)) throw new Error('lệch thứ tự/số câu ' + fo)
    vao.push(...a); out.push(...b)
  }
  return { vao, out }
}
const mauD = JSON.parse(fs.readFileSync('kho-rules/dai/lo/b3/_mau/k7-ck1.json', 'utf8'))
const mauH = JSON.parse(fs.readFileSync('kho-rules/dai/lo/b3/_mau/h7-ck1.json', 'utf8'))
const d = doc(D), h = doc(H)
// Điều phối thống nhất (07/12): câu chỉ dùng ĐỊNH NGHĨA hai tam giác bằng nhau — HH00099 không nhận (mô tả chỉ c.c.c) ⇒ trống
for (const x of h.out) if (['HHC015098', 'HHC002931', 'HHC014403'].includes(x.ma_cau)) Object.assign(x, { dang_bai_id: null, chac: null, ly_do: 'THIẾU DẠNG: định nghĩa hai tam giác bằng nhau (đỉnh, cạnh, góc tương ứng) — ' + x.ly_do })
const KIEM = `${H}/kiem/lo-k1.out.json`
const kiem = fs.existsSync(KIEM) ? Object.fromEntries(JSON.parse(fs.readFileSync(KIEM, 'utf8')).map((x) => [x.ma_cau, x])) : {}

const c = new pg.Client({ connectionString: env }); await c.connect(); await c.query('begin read only')
const dx = Object.fromEntries((await c.query(`select ma_cau, dang_bai_id, chac from dai_bdm_de_xuat where ma_cau = any($1)`, [d.out.map((x) => x.ma_cau)])).rows.map((r) => [r.ma_cau, r]))
const tenD = Object.fromEntries((await c.query(`select id, ten from dai_bdm_dang_bai`)).rows.map((r) => [r.id, r.ten]))
const tenH = Object.fromEntries((await c.query(`select ma_bai, ten_bai from hinh_hoc_bai where khoi='7'`)).rows.map((r) => [r.ma_bai, r.ten_bai]))
const de = Object.fromEntries((await c.query(`select distinct on (tc.ma_cau) tc.ma_cau, t.ten, coalesce(t.cau_hinh->'deThi'->'nhanCau'->>tc.ma_cau, '') nhan
   from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id=t.id join tai_lieu_cau tc on tc.phan_id=p.id
  where t.loai='de_thi' and t.khoi::text='7' and t.ten ilike '%cuối học kì 1%' and tc.ma_cau = any($1) order by tc.ma_cau, t.created_at`, [[...d.out, ...h.out].map((x) => x.ma_cau)])).rows.map((r) => [r.ma_cau, r]))
const hq = Object.fromEntries((await c.query(`select ma_cau, da_duyet, kiem_may, rut_khoi_kho from hinh_hoc_cau_hoi where ma_cau = any($1)`, [h.out.map((x) => x.ma_cau)])).rows.map((r) => [r.ma_cau, r]))
await c.query('rollback'); await c.end()

const pct = (a, b) => (b ? `${a}/${b} (${Math.round((100 * a) / b)}%)` : '—')
const dem = (arr) => arr.reduce((m, x) => ((m[x.chac ?? 'trong'] = (m[x.chac ?? 'trong'] ?? 0) + 1), m), {})
// mẫu
const kiemMau = (out, mau) => {
  const m = out.filter((x) => mau[x.ma_cau])
  const cao = m.filter((x) => x.chac === 'cao')
  return { tong: m.length, cao: cao.length, caoDung: cao.filter((x) => x.dang_bai_id === mau[x.ma_cau]).length, dung: m.filter((x) => x.dang_bai_id === mau[x.ma_cau]).length,
    sai: m.filter((x) => x.dang_bai_id !== mau[x.ma_cau]).map((x) => ({ ...x, mau: mau[x.ma_cau] })) }
}
const kd = kiemMau(d.out, mauD), kh = kiemMau(h.out, mauH)
const dOut = d.out.filter((x) => !mauD[x.ma_cau]), hOut = h.out.filter((x) => !mauH[x.ma_cau])
console.log('ĐẠI', dOut.length, dem(dOut), '· mẫu cao đúng', pct(kd.caoDung, kd.cao), '· mẫu đúng', pct(kd.dung, kd.tong))
console.log('HÌNH', hOut.length, dem(hOut), '· mẫu cao đúng', pct(kh.caoDung, kh.cao), '· mẫu đúng', pct(kh.dung, kh.tong))
for (const s of [...kd.sai, ...kh.sai]) console.log('  mẫu lệch', s.ma_cau, s.chac, s.dang_bai_id, '≠', s.mau, '|', s.ly_do)

// Đại: so với đề xuất cũ (trạm soạn)
const loaiD = (x) => {
  const o = dx[x.ma_cau]
  if (!x.dang_bai_id) return 'trong'
  if (!o) return x.chac === 'cao' ? 'moi_cao' : 'moi_vua'
  if (o.dang_bai_id === x.dang_bai_id) return x.chac === 'cao' && o.chac === 'cao' ? 'khop_cao2' : 'khop_co_vua'
  return 'lech'
}
const nhomD = {}; for (const x of dOut) (nhomD[loaiD(x)] ??= []).push(x)
console.log('ĐẠI so đề xuất cũ:', Object.fromEntries(Object.entries(nhomD).map(([k, v]) => [k, v.length])))
const nhomH = {}; for (const x of hOut) (nhomH[x.chac ?? 'trong'] ??= []).push(x)
const theoBai = {}; for (const x of hOut.filter((x) => x.dang_bai_id)) theoBai[x.dang_bai_id + '·' + x.chac] = (theoBai[x.dang_bai_id + '·' + x.chac] ?? 0) + 1
console.log('HÌNH theo bài:', theoBai)
const lyTrong = {}; for (const x of hOut.filter((x) => !x.dang_bai_id)) { const k = (x.ly_do || '').split(/[:.(]/).slice(0, 2).join(':').trim(); lyTrong[k] = (lyTrong[k] ?? 0) + 1 }
console.log('HÌNH trống:', lyTrong)

fs.writeFileSync(`${D}/ket_qua.json`, JSON.stringify({ mau: { tong: kd.tong, cao: kd.cao, caoDung: kd.caoDung, sai: kd.sai }, cau: dOut.map((x) => ({ ...x, cu: dx[x.ma_cau] ?? null, nhom: loaiD(x) })) }, null, 1))
fs.writeFileSync(`${H}/ket_qua.json`, JSON.stringify({ mau: { tong: kh.tong, cao: kh.cao, caoDung: kh.caoDung, sai: kh.sai }, cau: hOut }, null, 1))

// Trang duyệt
const esc = (s) => String(s ?? '').replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch])
const vaoD = Object.fromEntries(d.vao.map((x) => [x.ma_cau, x])), vaoH = Object.fromEntries(h.vao.map((x) => [x.ma_cau, x]))
const the = (x, vao, ten, extra = '') => {
  const v = vao[x.ma_cau], dd = de[x.ma_cau]
  return `<div class="the"><div class="dau"><b>${x.ma_cau}</b> <span class="nguon">${esc(dd?.ten?.replace(/^Đề (cương ôn tập|kiểm tra( đánh giá)?) cuối học kì 1 Toán 7 (năm (học )?)?/, '') ?? '')}${dd?.nhan ? ' · ' + esc(dd.nhan) : ''}</span>${extra}</div>
<div class="dang">${x.dang_bai_id ? `<b>${x.dang_bai_id}</b> ${esc(ten[x.dang_bai_id] ?? '')} · <i>${x.chac}</i>` : '<i>trống</i>'} — ${esc(x.ly_do)}</div>
<div class="de">${esc(v?.de)}</div>${v?.lua_chon ? `<div class="lc">${v.lua_chon.map((s, i) => `<span>${'ABCD'[i]}. ${esc(s)}</span>`).join(' ')}</div>` : ''}${v?.co_hinh ? '<div class="nho">(đề có hình)</div>' : ''}</div>`
}
const khoi = (tieu, mo, ds, vao, ten, extraFn = () => '') => `<details${mo ? ' open' : ''}><summary>${tieu} — ${ds.length} câu</summary>${ds.map((x) => the(x, vao, ten, extraFn(x))).join('')}</details>`
const cuD = (x) => (dx[x.ma_cau] ? ` <span class="cu">cũ: ${dx[x.ma_cau].dang_bai_id} ${esc(tenD[dx[x.ma_cau].dang_bai_id] ?? '')} · ${dx[x.ma_cau].chac}</span>` : '')
const coH = (x) => { const q = hq[x.ma_cau], k = kiem[x.ma_cau]; return (q ? `${q.kiem_may === 'nghi' ? ' <span class="co">máy nghi</span>' : ''}${q.rut_khoi_kho ? ' <span class="co">rút khỏi kho</span>' : ''}` : '') + (k ? (k.dang_bai_id === x.dang_bai_id ? ' <span class="cu">Opus kiểm: khớp</span>' : ` <span class="co">Opus kiểm: ${k.dang_bai_id ?? 'trống'} ${k.chac ?? ''} — ${esc(k.ly_do)}</span>`) : '') }
const kiemDs = Object.values(kiem), kiemKhop = kiemDs.filter((k) => hOut.find((x) => x.ma_cau === k.ma_cau)?.dang_bai_id === k.dang_bai_id).length
console.log('Opus kiểm Hình:', kiemKhop, '/', kiemDs.length)
const sapH = (a) => [...a].sort((p, q) => (p.dang_bai_id ?? '').localeCompare(q.dang_bai_id ?? '') || p.ma_cau.localeCompare(q.ma_cau))
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>K7 cuối kì 1 — phân dạng (đề xuất, CHƯA ghi)</title>
<style>body{font:15px/1.5 system-ui,sans-serif;margin:0 24px 60px}h1{font-size:22px}h2{margin-top:32px;border-bottom:2px solid #335}summary{cursor:pointer;font-weight:600;padding:6px 0;font-size:16px}
.the{border:1px solid #dde;border-radius:8px;padding:8px 12px;margin:8px 0;background:#fff}.dau{color:#335}.nguon{color:#777;font-size:13px}.dang{margin:4px 0;color:#063}.cu{color:#a50;font-size:13px}
.de{white-space:pre-wrap;background:#f6f7fb;padding:6px 8px;border-radius:6px}.lc span{display:inline-block;margin-right:14px}.nho{color:#888;font-size:12px}.co{background:#fde;color:#a00;border-radius:4px;padding:0 6px;font-size:12px}
table{border-collapse:collapse}td,th{border:1px solid #ccd;padding:4px 10px;text-align:left}</style>
<h1>K7 — đề thi + đề cương CUỐI KÌ 1: phân dạng (đề xuất, CHƯA ghi DB)</h1>
<p>Lượt 07/12. Trạm Sonnet phân dạng mù (không thấy đề xuất cũ), trộn câu mẫu giấu nhãn. Mẫu Đại: mức cao đúng ${pct(kd.caoDung, kd.cao)} · Mẫu Hình: mức cao đúng ${pct(kh.caoDung, kh.cao)}. Opus kiểm mù 30 câu Hình mức cao: cùng bài ${pct(kiemKhop, kiemDs.length)}.</p>
<h2>Đại số — ${dOut.length} câu (2 đề cương 2026–2027 + câu chưa có gì)</h2>
<table><tr><th>Nhóm</th><th>Số câu</th><th>Đề nghị</th></tr>
<tr><td>Hai trạm cùng dạng, cùng mức cao</td><td>${nhomD.khop_cao2?.length ?? 0}</td><td>gán chắc</td></tr>
<tr><td>Cùng dạng, có một bên mức vừa</td><td>${nhomD.khop_co_vua?.length ?? 0}</td><td>gán chắc (hai nhân chứng cùng dạng)</td></tr>
<tr><td>Lệch dạng giữa hai trạm</td><td>${nhomD.lech?.length ?? 0}</td><td>người xem</td></tr>
<tr><td>Chưa có đề xuất cũ — trạm mới cao / vừa</td><td>${nhomD.moi_cao?.length ?? 0} / ${nhomD.moi_vua?.length ?? 0}</td><td>cao: gán · vừa: hàng duyệt</td></tr>
<tr><td>Trống (thiếu dạng / đề lỗi)</td><td>${nhomD.trong?.length ?? 0}</td><td>hàng thiếu dạng</td></tr></table>
${khoi('Lệch dạng — cần người xem', true, nhomD.lech ?? [], vaoD, tenD, cuD)}
${khoi('Trống', true, nhomD.trong ?? [], vaoD, tenD, cuD)}
${khoi('Mới — mức vừa', false, nhomD.moi_vua ?? [], vaoD, tenD, cuD)}
${khoi('Mới — mức cao', false, nhomD.moi_cao ?? [], vaoD, tenD, cuD)}
${khoi('Cùng dạng, có một bên mức vừa', false, nhomD.khop_co_vua ?? [], vaoD, tenD, cuD)}
${khoi('Hai trạm cùng dạng, cùng mức cao', false, nhomD.khop_cao2 ?? [], vaoD, tenD, cuD)}
<h2>Hình học — ${hOut.length} câu đang ở "Chưa phân dạng — Hình học 7" (HH07000000)</h2>
<p>Bản đồ Hình–Học K7 hiện chỉ có 8 bài của chủ đề Tam giác bằng nhau; chủ đề Đường thẳng song song (NCD00177) có 0 bài ⇒ câu góc / song song / tổng ba góc để trống.</p>
<table><tr><th>Bài</th><th>cao</th><th>vừa</th></tr>${Object.keys(tenH).filter((k) => k !== 'HH07000000' && hOut.some((x) => x.dang_bai_id === k)).map((k) => `<tr><td>${k} ${esc(tenH[k])}</td><td>${theoBai[k + '·cao'] ?? 0}</td><td>${theoBai[k + '·vua'] ?? 0}</td></tr>`).join('')}
<tr><td>Trống</td><td colspan="2">${nhomH.trong?.length ?? 0}</td></tr></table>
${khoi('Mức vừa — cần người xem', true, sapH(nhomH.vua ?? []), vaoH, tenH, coH)}
${khoi('Mức cao', false, sapH(nhomH.cao ?? []), vaoH, tenH, coH)}
${khoi('Trống', false, sapH(nhomH.trong ?? []), vaoH, tenH, coH)}
</html>`
fs.writeFileSync('kho-rules/dai/k7-ck1-phan-dang-duyet.html', html)
console.log('⇒ kho-rules/dai/k7-ck1-phan-dang-duyet.html')
