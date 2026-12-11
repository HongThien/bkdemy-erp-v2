// Vá đợt 11/12 (66 đề nhập bằng ghi.mjs --chi-de): một comment `//` chèn GIỮA dòng trong ghi.mjs đã nuốt
// `ten_de_goc`, `anh_de`, `anh_dap_an` ⇒ câu lên kho KHÔNG có hình; và vì không có hình, bộ lọc trùng của _kho_insert gộp
// các câu cùng chữ đề nhưng khác hình ("Hình nào dưới đây là tam giác vuông?") về MỘT câu cho nhiều đề.
//
// Script này, cho mỗi đề của đợt (tìm tai_lieu theo sha256 của de.json trong thư mục làm việc):
//   1. nối câu của đề ↔ dòng tai_lieu_cau theo (phần, số thứ tự) — có nhân chứng thứ hai: chữ đề ở DB phải khớp chữ đề ở de.json;
//      lệch dù một câu ⇒ bỏ cả đề, báo.
//   2. câu có hình: tìm ảnh đã tải lên lúc ghi (bucket kho-anh, tên chứa `<sha8>_p<phần>c<số>.`), không thấy thì tải lại;
//      - câu chỉ đề này trỏ, do chính đề này tạo, chưa có hình ⇒ gắn hình (+ nhãn nguồn hình kho_hinh_nguon);
//      - câu nhiều đề cùng trỏ (hoặc câu cũ của kho) ⇒ MỘT đề giữ câu (đề có lời giải khớp lời giải đã ghi; chưa có lời giải
//        thì đề đã tạo câu), các đề khác được TÁCH ra câu mới (chép chữ đề + phương án, hình của chính đề, chưa lời giải) và
//        dòng tai_lieu_cau của đề trỏ sang câu mới; cau_hinh (nhanCau / canhBaoCau / nhanhByCau / nhomBai) dựng lại như ghi.mjs.
//   (ten_de_goc không phải cột của kho câu — mất nó vô hại; chỉ hình là mất thật.)
// Không xoá gì. Mặc định chạy thử (ROLLBACK, không tải ảnh); `--ghi` mới ghi.
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { createClient } from '@supabase/supabase-js'
import { insertCauBatch } from '../../../../scripts/_kho_insert.mjs'
import { ghiNhanHinh } from '../../../../scripts/kho/so-hinh.mjs'
import { tinhNhomBai } from '../../../../scripts/kho/de-thi/nhom-bai.mjs'
import { bien, docEnv, GOC_REPO } from '../../../../scripts/kho/cau-hinh.mjs'

const GHI = process.argv.includes('--ghi')
const LV = 'C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112'
const THANG = '2026-12'
const laAnh = (f) => /\.(png|jpe?g|svg)$/i.test(f)
const chuan = (s) => String(s ?? '').replace(/\s+/g, ' ').trim()

const envLocal = docEnv(join(GOC_REPO, '.env.local'))
const sb = createClient(envLocal.VITE_SUPABASE_URL, envLocal.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } })
let tatCa = null
async function anhDaTai(sha8) {
  if (!tatCa) {
    tatCa = []
    for (let off = 0; ; off += 1000) {
      const { data, error } = await sb.storage.from('kho-anh').list(`nhap_kho/${THANG}`, { limit: 1000, offset: off })
      if (error) throw new Error('list kho-anh: ' + error.message)
      tatCa.push(...data.map((o) => o.name))
      if (data.length < 1000) break
    }
    console.log(`kho-anh nhap_kho/${THANG}: ${tatCa.length} tệp`)
  }
  return tatCa.filter((n) => n.includes(sha8))
}
async function urlAnh(dir, de, q) {
  const f = q.anh.filter(laAnh)[0]
  const sha8 = de.sha256.slice(0, 8), nhan = `p${q.phan}c${q.so}`
  const co = (await anhDaTai(sha8)).filter((n) => n.includes(`_${sha8}_${nhan}.`))
  if (co.length) return { url: sb.storage.from('kho-anh').getPublicUrl(`nhap_kho/${THANG}/${co[0]}`).data.publicUrl, moi: false }
  const p = join(dir, 'img', f)
  if (!existsSync(p)) throw new Error('thiếu ảnh ' + p)
  const ext = f.split('.').pop().toLowerCase()
  const path = `nhap_kho/${THANG}/${randomUUID()}_${sha8}_${nhan}.${ext}`
  if (!GHI) return { url: `dry://kho-anh/${path}`, moi: true }
  const { error } = await sb.storage.from('kho-anh').upload(path, readFileSync(p), { contentType: ext === 'png' ? 'image/png' : ext === 'svg' ? 'image/svg+xml' : 'image/jpeg', upsert: false })
  if (error) throw new Error(`upload ${path}: ${error.message}`)
  return { url: sb.storage.from('kho-anh').getPublicUrl(path).data.publicUrl, moi: true }
}

const url = process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri
const c = new pg.Client({ connectionString: url })
await c.connect()

// ── 1. nạp mọi đề của đợt ──────────────────────────────────────────────────
const DE = []
for (const nhom of readdirSync(LV)) {
  const g = join(LV, nhom)
  for (const ma of readdirSync(g, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
    const dir = join(g, ma)
    if (!existsSync(join(dir, 'de.json'))) continue
    const de = JSON.parse(readFileSync(join(dir, 'de.json'), 'utf8'))
    const { rows: tl } = await c.query(`select id, ten, created_at, cau_hinh from tai_lieu where loai='de_thi' and cau_hinh->'deThi'->>'sha256'=$1 and created_at > '2026-12-11 00:00+07'`, [de.sha256])
    if (tl.length !== 1) continue
    const { rows: ph } = await c.query(`select id, thu_tu from tai_lieu_phan where tai_lieu_id=$1 order by thu_tu`, [tl[0].id])
    const { rows: tc } = await c.query(`select tc.phan_id, tc.thu_tu, tc.ma_cau from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id where p.tai_lieu_id=$1`, [tl[0].id])
    const o = { nhom, ma, dir, de, tl: tl[0], muc: [], loi: null }
    for (let pi = 0; pi < de.phan.length; pi++) {
      const qs = de.cau.filter((x) => x.phan === de.phan[pi].thu_tu).sort((a, b) => a.so - b.so)
      qs.forEach((q, tt) => {
        const r = tc.find((x) => x.phan_id === ph[pi]?.id && x.thu_tu === tt)
        if (!r) o.loi ??= `không thấy tai_lieu_cau phần ${pi} thứ ${tt}`
        else o.muc.push({ q, phan_id: r.phan_id, thu_tu: tt, ma_cau: r.ma_cau, kho: q.kho })
      })
    }
    if (o.muc.length !== tc.length) o.loi ??= `số câu de.json ${o.muc.length} ≠ đề ${tc.length}`
    DE.push(o)
  }
}
// dòng câu ở kho + nhân chứng chữ đề
const hang = new Map() // `${kho}:${ma}` → row
for (const o of DE) for (const m of o.muc) {
  const k = `${m.kho}:${m.ma_cau}`
  if (!hang.has(k)) {
    const { rows } = await c.query(`select ma_cau, noi_dung, lua_chon, loai_cau, dang_chinh, anh_de, loi_giai, dap_an, da_duyet, created_at from ${m.kho}_cau_hoi where ma_cau=$1`, [m.ma_cau])
    hang.set(k, rows[0] ?? null)
  }
  const r = hang.get(k)
  if (!r) o.loi ??= `${m.ma_cau} không có ở ${m.kho}_cau_hoi`
  else if (chuan(r.noi_dung).toLowerCase() !== chuan(m.q.noi_dung).toLowerCase()) o.loi ??= `chữ đề lệch ở ${m.ma_cau} (P${m.q.phan}.${m.q.so})`
}
const hong = DE.filter((o) => o.loi)
hong.forEach((o) => console.log(`⛔ ${o.ma}: ${o.loi} — BỎ cả đề`))
const TOT = DE.filter((o) => !o.loi)
console.log(`đề của đợt: ${DE.length} · nối được ${TOT.length}`)

// ── 2. ai giữ câu, ai tách ─────────────────────────────────────────────────
const tro = new Map() // k → [{o, m}]
for (const o of TOT) for (const m of o.muc) {
  const k = `${m.kho}:${m.ma_cau}`
  if (!tro.has(k)) tro.set(k, [])
  tro.get(k).push({ o, m })
}
const tk = { gan: 0, tach: 0, ten: 0, anhMoi: 0, giuDaDuyet: [], tachDaDuyet: [] }
await c.query('begin')
try {
  const sua = new Set() // đề cần dựng lại cau_hinh
  for (const [k, ds] of tro) {
    const r = hang.get(k)
    const coHinh = ds.filter(({ m }) => m.q.anh?.some(laAnh))
    const cuaDot = (o) => +new Date(r.created_at) === +new Date(o.tl.created_at)
    if (!coHinh.length) continue
    // người giữ: câu của đợt, chưa có hình; ưu tiên đề có lời giải khớp lời giải đã ghi, rồi đề đã tạo câu
    let giu = null
    if (!r.anh_de && ds.some(({ o }) => cuaDot(o))) {
      if (r.loi_giai) giu = coHinh.find(({ m }) => chuan(m.q.loi_giai) === chuan(r.loi_giai)) ?? null
      if (!giu && !r.loi_giai) giu = coHinh.find(({ o }) => cuaDot(o)) ?? coHinh[0]
      if (!giu && r.loi_giai) console.log(`  ⚠ ${r.ma_cau}: lời giải đã ghi không khớp đề nào trỏ tới — tách hết`)
    }
    for (const x of coHinh) {
      const { o, m } = x
      const a = await urlAnh(o.dir, o.de, m.q); if (a.moi) tk.anhMoi++
      if (x === giu) {
        await c.query(`update ${m.kho}_cau_hoi set anh_de=$1 where ma_cau=$2 and anh_de is null`, [a.url, r.ma_cau])
        await ghiNhanHinh(c, { kho: m.kho, ma_cau: r.ma_cau, url: a.url, nguon: m.q.anh_nguon?.nguon ?? 'goc', ma_loi: m.q.anh_nguon?.ma_loi ?? null })
        tk.gan++
        if (r.da_duyet) tk.giuDaDuyet.push(`${o.ma} P${m.q.phan}.${m.q.so} ${r.ma_cau}`)
        continue
      }
      // tách: câu mới chép chữ đề + phương án, hình của đề này, chưa lời giải
      if (r.loai_cau === 'dung_sai') throw new Error(`${r.ma_cau}: câu Đúng/Sai — chưa hỗ trợ tách`)
      const { maCauList } = await insertCauBatch({ client: c, subject: m.kho, choTrung: true, cauList: [{
        dang_chinh: r.dang_chinh, khoi: String(o.de.khoi), loai_cau: r.loai_cau, noi_dung: r.noi_dung, lua_chon: r.lua_chon ?? null,
        dap_an: null, loi_giai: null, nguon: 'de_thi', nguon_giai: 'ai', giai_method: null, ai_model: null,
        ten_de_goc: m.q.ten_de_goc ?? o.de.ten, anh_de: a.url, anh_dap_an: null, anh_nguon: m.q.anh_nguon ?? null }] })
      const moi = maCauList[0]
      await c.query(`update tai_lieu_cau set ma_cau=$1 where phan_id=$2 and thu_tu=$3 and ma_cau=$4`, [moi, m.phan_id, m.thu_tu, r.ma_cau])
      console.log(`  ✂ ${o.ma} P${m.q.phan}.${m.q.so}: ${r.ma_cau} → ${moi}${r.da_duyet ? ' (câu gốc ĐÃ DUYỆT)' : ''}`)
      if (r.da_duyet) tk.tachDaDuyet.push(`${o.ma} P${m.q.phan}.${m.q.so} ${r.ma_cau}→${moi}`)
      m.ma_cau = moi; sua.add(o); tk.tach++
    }
  }
  // dựng lại phần cau_hinh khoá theo ma_cau cho đề có câu bị tách — y như ghi.mjs
  for (const o of sua) {
    const nhanhByCau = {}, canhBaoCau = {}, nhanCau = {}
    for (const m of o.muc) {
      if (m.q.nhan && !nhanCau[m.ma_cau]) nhanCau[m.ma_cau] = m.q.nhan
      if (m.kho === 'hgt') nhanhByCau[m.ma_cau] = 'hinh_gt'
      else if (m.kho === 'hinh_hoc') nhanhByCau[m.ma_cau] = 'hinh_hoc'
      const a = (m.q.anh ?? []).filter(laAnh)
      const cb = [...(m.q.canh_bao ?? []), ...(a.length > 1 ? [`đề có ${a.length} hình, chỉ giữ hình đầu (${a[0]})`] : [])]
      if (cb.length) canhBaoCau[m.ma_cau] = cb
    }
    const muc = [...o.muc].sort((x, y) => x.q.phan - y.q.phan || x.q.so - y.q.so)
    const { nhomBai } = tinhNhomBai(muc.map((m) => ({ nhan: m.q.nhan, noi_dung: m.q.noi_dung, ma_cau: m.ma_cau })))
    const ch = o.tl.cau_hinh
    const deThi = { ...ch.deThi }
    delete deThi.canhBaoCau; delete deThi.nhanCau; delete deThi.nhomBai
    Object.assign(deThi, Object.keys(canhBaoCau).length ? { canhBaoCau } : {}, Object.keys(nhanCau).length ? { nhanCau } : {}, nhomBai.length ? { nhomBai } : {})
    const moi = { ...ch, deThi }
    delete moi.nhanhByCau
    if (Object.keys(nhanhByCau).length) moi.nhanhByCau = nhanhByCau
    await c.query(`update tai_lieu set cau_hinh=$1::jsonb, updated_at=now() where id=$2`, [JSON.stringify(moi), o.tl.id])
  }
  // nhân chứng sau cùng: mọi câu có hình ở de.json giờ trỏ câu có anh_de
  const { rows: [kt] } = await c.query(`select count(*) filter (where coalesce(d.anh_de,g.anh_de,h.anh_de) is null) thieu, count(*) n
     from jsonb_to_recordset($1::jsonb) x(kho text, ma text)
     left join dai_cau_hoi d on x.kho='dai' and d.ma_cau=x.ma left join hgt_cau_hoi g on x.kho='hgt' and g.ma_cau=x.ma left join hinh_hoc_cau_hoi h on x.kho='hinh_hoc' and h.ma_cau=x.ma`,
    [JSON.stringify(TOT.flatMap((o) => o.muc.filter((m) => m.q.anh?.some(laAnh)).map((m) => ({ kho: m.kho, ma: m.ma_cau }))))])
  console.log(`\ncâu có hình ở đề: ${kt.n} · còn thiếu hình sau vá: ${kt.thieu}`)
  console.log(`gắn hình tại chỗ ${tk.gan} · tách câu mới ${tk.tach} · ảnh phải tải lại ${tk.anhMoi}`)
  if (tk.giuDaDuyet.length) console.log(`câu ĐÃ DUYỆT được gắn hình (${tk.giuDaDuyet.length}): ${tk.giuDaDuyet.join(' · ')}`)
  if (tk.tachDaDuyet.length) console.log(`câu gốc ĐÃ DUYỆT bị tách (${tk.tachDaDuyet.length}): ${tk.tachDaDuyet.join(' · ')}`)
  if (Number(kt.thieu) > 0) throw new Error('còn câu thiếu hình — không ghi')
  if (GHI) { await c.query('commit'); console.log('✔ ĐÃ GHI') } else { await c.query('rollback'); console.log('Chạy thử — ROLLBACK') }
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 }
await c.end()
