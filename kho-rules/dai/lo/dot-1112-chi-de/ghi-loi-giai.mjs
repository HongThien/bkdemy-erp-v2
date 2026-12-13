// ghi-loi-giai.mjs — BƯỚC 3 (spec-giai-bai §C0, Thùy 11/12): ghi LỜI GIẢI + ĐÁP ÁN vào câu chỉ-đề đã có trong Kho đề thi.
//
//   node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs <NHOM> [<MA> …] [--ghi] [--model <tên>]
//     NHOM = K5OL | K5CK | TM5 | K3L5 … (như ghi-dot.mjs) · không --ghi ⇒ chạy thử (ROLLBACK)
//
// Tệp giải: kho-rules/dai/lo/dot-1112-chi-de/giai/<NHOM>/<MA>.soan.md = tệp chỉ-đề GIỮ NGUYÊN ĐỀ + `dap_an=` ở dòng câu + `**Phần 2. Trình bày**`.
// Script: cổng dung-de-tu-soan.mjs (KHÔNG --chi-de) → de.json → tìm đề trên ERP theo sha256 (de.boc.json của bước 1) → nối câu bằng
// NỘI DUNG (khoá tự nhiên, không vị trí) → ghi `loi_giai`, `dap_an` (+ nhãn cách giải) cho câu Đại / HGT của chính đề đó mà
// `nguon='de_thi'`, `loi_giai is null` (câu đã bị duyệt khi chưa có lời giải cũng ĐIỀN — chỗ trống, không ghi đè). Câu trùng câu cũ / đã có lời giải / đề đổi chữ ⇒ bỏ qua, in ra.
// Câu có `**Chưa chắc:**` ⇒ kiem_may='nghi' (người duyệt xem trước). Không đổi đề, không đổi loại câu, không đụng dạng.
// ⭐ 11/12 tối (bước 3 K3 · K6 · K7 · K9): cổng chạy với `--buoc-3` (§A6c — chỉ ý dài mới chia Bước) · ghi được CẢ câu Hình (`hinh_hoc_cau_hoi`):
//   câu Hình của đề giữ MỘT câu đủ các ý (màn duyệt đề §18.6 không nhận ý của bài nhiều ý) ⇒ `loi_giai` = các ý nối nhau (nhãn `a)` đứng riêng một dòng),
//   `**Hình giải:**` (một tệp / câu, ở <thư mục làm việc>/img) tải lên kho-anh rồi ghi `anh_dap_an` — chỉ khi ô đó còn trống. KHÔNG tách bài–ý, KHÔNG đụng dạng / duyệt.
//   `--sua-lai "<nhãn>;<nhãn>"` (dùng kèm MỘT <MA>): ghi LẠI lời giải + đáp án cho đúng các câu có nhãn đó — chỉ câu do dây chuyền này ghi
//   (`giai_method='claude_code'`, `nguon='de_thi'`) và CHƯA duyệt; các câu khác của đề không đụng. Dùng khi sửa tệp giải sau lượt ghi (vd bỏ đáp án đoán của câu trắc nghiệm đề sai).
import { readFileSync, existsSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import pg from 'pg'
import { bien, docEnv, GOC_REPO } from '../../../../scripts/kho/cau-hinh.mjs'

const REPO = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2'
const LAM = 'C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112'
const args = process.argv.slice(2), GHI = args.includes('--ghi')
const iM = args.indexOf('--model'), MODEL = iM >= 0 ? args[iM + 1] : 'claude-sonnet-5-5'
const iS = args.indexOf('--sua-lai'), SUA = new Set(iS >= 0 ? args[iS + 1].split(';').map((x) => x.trim()).filter(Boolean) : [])
const [NHOM, ...chon] = args.filter((a, i) => !a.startsWith("--") && (iM < 0 || i !== iM + 1) && (iS < 0 || i !== iS + 1))
if (SUA.size && chon.length !== 1) { console.error('--sua-lai phải đi kèm đúng MỘT mã đề'); process.exit(2) }
const KHOI = { K5OL: 5, K5CK: 5, TM5: 5, K3L5: 5, K3: 3, LTV6: 6, NTL6: 6, LMN6: 6, A7: 7, TM7: 7, A9: 9 }[NHOM]
if (!KHOI) { console.error('NHOM không hợp lệ'); process.exit(2) }
const thuMuc = `${REPO}/kho-rules/dai/lo/dot-1112-chi-de/giai/${NHOM}`
const ds = execFileSync('node', ['-e', `console.log(require('fs').readdirSync(${JSON.stringify(thuMuc)}).filter(f=>f.endsWith('.soan.md')).join('\\n'))`], { encoding: 'utf8' })
  .trim().split('\n').filter(Boolean).map((f) => f.replace('.soan.md', '')).sort().filter((ma) => !chon.length || chon.includes(ma))

// tải hình giải (chỉ khi --ghi; chạy thử dùng đường dẫn giả) — cùng chỗ + cùng cách đặt tên với scripts/kho/de-thi/ghi.mjs
let sb = null
async function upHinhGiai(lv, f, sha8, nhan) {
  const p = join(lv, 'img', f)
  if (!existsSync(p)) throw new Error(`thiếu file hình giải ${p}`)
  const d = new Date(), thang = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  const duong = `nhap_kho/${thang}/${randomUUID()}_${sha8}_${nhan}g.png`
  if (!GHI) return `dry://kho-anh/${duong}`
  if (!sb) {
    const e = docEnv(join(GOC_REPO, '.env.local'))
    if (!e.VITE_SUPABASE_URL || !e.SUPABASE_SERVICE_ROLE) throw new Error('thiếu VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE trong .env.local')
    sb = createClient(e.VITE_SUPABASE_URL, e.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } })
  }
  const { error } = await sb.storage.from('kho-anh').upload(duong, readFileSync(p), { contentType: 'image/png', upsert: false })
  if (error) throw new Error(`upload ${duong}: ${error.message}`)
  return sb.storage.from('kho-anh').getPublicUrl(duong).data.publicUrl
}

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri })
await c.connect()
let loiTong = 0, ghiTong = 0, boTong = 0
for (const ma of ds) {
  const soan = `${thuMuc}/${ma}.soan.md`, lv = `${LAM}/${NHOM}/${ma}`
  try {
    if (!existsSync(join(lv, 'de.boc.json'))) throw new Error(`thiếu ${lv}/de.boc.json (đề chưa qua bước 1?)`)
    execFileSync('node', ['scripts/kho/de-thi/dung-de-tu-soan.mjs', soan, '--lam-viec', lv, '--khoi', String(KHOI), '--buoc-3'], { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    const de = JSON.parse(readFileSync(join(lv, 'de.json'), 'utf8'))
    const sha = JSON.parse(readFileSync(join(lv, 'de.boc.json'), 'utf8')).sha256
    // hình giải của câu Hình: tải TRƯỚC giao dịch (như ghi.mjs); câu không ghi được thì ảnh thừa nằm lại kho-anh, không ai trỏ tới
    const hinhGiai = new Map()
    // mọi kho: câu Hình (hình giải bắt buộc K7–9) + câu Đại / HGT có hình giải (đồ thị…)
    for (const q of de.cau) if (q.anh_giai?.[0]) hinhGiai.set(q, await upHinhGiai(lv, q.anh_giai[0], sha.slice(0, 8), `p${q.phan}c${q.so}`))
    await c.query('begin')
    const { rows: [tl] } = await c.query(`select id, ten from tai_lieu where loai = 'de_thi' and cau_hinh -> 'deThi' ->> 'sha256' = $1`, [sha])
    if (!tl) throw new Error('đề chưa có trên ERP (theo sha256)')
    const { rows: dsCau } = await c.query(`select ma_cau, kho from fn_de_thi_cau($1)`, [tl.id])
    let doi = 0, bo = 0
    const duyetDien = []
    const thieuDa = []
    const daDung = new Set()
    for (const n of SUA) if (de.cau.filter((q) => (q.nhan ?? q.so) === n).length !== 1) throw new Error(`--sua-lai: nhãn «${n}» không khớp đúng MỘT câu của đề`)
    for (const kho of ['dai', 'hgt', 'hinh_hoc']) {
      const mas = dsCau.filter((r) => r.kho === kho).map((r) => r.ma_cau)
      const nhom = de.cau.filter((q) => q.kho === kho)
      if (!nhom.length) continue
      const { rows } = mas.length ? await c.query(`select ma_cau, noi_dung, loi_giai, da_duyet, nguon, lua_chon, giai_method from ${kho}_cau_hoi where ma_cau = any($1)`, [mas]) : { rows: [] }
      for (const q of nhom) {
        const nhan = q.nhan ?? q.so
        if (!q.loi_giai) { thieuDa.push(nhan); continue }
        const gon = (s) => (s ?? '').replace(/\s+/g, ' ').trim()
        // hai câu trắc nghiệm CÙNG lời dẫn ("khẳng định nào đúng") khác phương án ⇒ nối thêm theo bộ phương án; chưa phân biệt được thì lấy dòng chưa dùng
        const lc = (v) => JSON.stringify((v ?? []).map((t) => gon(String(t))))
        const cung = rows.filter((x) => x.noi_dung === q.noi_dung)
        const r = (cung.length > 1 ? (cung.find((x) => !daDung.has(x.ma_cau) && lc(x.lua_chon) === lc(q.lua_chon)) ?? cung.find((x) => !daDung.has(x.ma_cau)) ?? cung[0]) : cung[0]) ?? rows.find((x) => x.nguon !== 'de_thi' && gon(x.noi_dung) === gon(q.noi_dung)) // câu cũ của kho (bước 1 trỏ về nó) có thể khác dấu xuống dòng
        if (!r) { console.log(`  ? ${ma} ${nhan}: không thấy câu cùng NỘI DUNG trong đề trên ERP (đề bị sửa chữ?) — bỏ qua`); bo++; continue }
        if (daDung.has(r.ma_cau)) { bo++; continue } // đề trỏ MỘT câu hai lần (hai bài in y hệt nhau) ⇒ lời giải ghi một lần
        daDung.add(r.ma_cau)
        if (SUA.size) { // ghi LẠI đúng các câu được nêu — chỉ câu của dây chuyền này, chưa duyệt
          if (!SUA.has(nhan)) { bo++; continue }
          if (r.nguon !== 'de_thi' || r.giai_method !== 'claude_code' || r.da_duyet) throw new Error(`--sua-lai ${nhan} (${r.ma_cau}): không phải câu chưa duyệt do dây chuyền ghi — không sửa`)
          const nghiS = (q.canh_bao ?? []).filter((x) => /^CHƯA CHẮC/.test(x)).join(' · ') || null
          const kq = await c.query(`update ${kho}_cau_hoi set loi_giai = $1, dap_an = $2${kho === 'hinh_hoc' ? '' : ', loi_giai_ai = $1, dap_an_ai = $2'},
              kiem_may = case when $3::text is null then null else 'nghi' end, kiem_may_boi = case when $3::text is null then null else 'claude_code' end,
              kiem_may_at = case when $3::text is null then null else now() end, kiem_may_ghi = $3
            where ma_cau = $4 and nguon = 'de_thi' and giai_method = 'claude_code' and da_duyet = false`, [q.loi_giai, q.dap_an ?? null, nghiS, r.ma_cau])
          if (kq.rowCount !== 1) throw new Error(`--sua-lai ${nhan} (${r.ma_cau}): sửa ${kq.rowCount} dòng`)
          console.log(`  ↻ ${ma} ${nhan} (${r.ma_cau}): ghi lại · đáp án ${q.dap_an ?? '(trống)'}`)
          doi++; continue
        }
        if (r.nguon !== 'de_thi' || r.loi_giai) { bo++; continue } // câu cũ của kho / đã có lời giải ⇒ không đụng
        // 11/12: câu đã bị DUYỆT khi còn chưa có lời giải (DB chưa chặn — spec-giai-bai §C10 #24) ⇒ vẫn ĐIỀN lời giải vào chỗ trống (không ghi đè gì), đếm riêng
        if (r.da_duyet) duyetDien.push(r.ma_cau)
        const nghi = (q.canh_bao ?? []).filter((x) => /^CHƯA CHẮC/.test(x)).join(' · ') || null
        if (kho === 'hinh_hoc') { // bảng câu Hình không có cột ai_model / loi_giai_ai; hình giải chỉ điền khi ô còn trống
          await c.query(`update hinh_hoc_cau_hoi set loi_giai = $1, dap_an = $2, giai_method = 'claude_code',
              anh_dap_an = coalesce(anh_dap_an, $3),
              kiem_may = case when $4::text is null then kiem_may else 'nghi' end,
              kiem_may_boi = case when $4::text is null then kiem_may_boi else 'claude_code' end,
              kiem_may_at = case when $4::text is null then kiem_may_at else now() end,
              kiem_may_ghi = coalesce($4, kiem_may_ghi)
            where ma_cau = $5 and loi_giai is null and nguon = 'de_thi'`, [q.loi_giai, q.dap_an ?? null, hinhGiai.get(q) ?? null, nghi, r.ma_cau])
          doi++; continue
        }
        await c.query(`update ${kho}_cau_hoi set loi_giai = $1, dap_an = $2, giai_method = 'claude_code', ai_model = $3,
            loi_giai_ai = $1, dap_an_ai = $2, ai_de_xuat_at = now(),
            anh_dap_an = coalesce(anh_dap_an, $6),
            kiem_may = case when $4::text is null then kiem_may else 'nghi' end,
            kiem_may_boi = case when $4::text is null then kiem_may_boi else 'claude_code' end,
            kiem_may_at = case when $4::text is null then kiem_may_at else now() end,
            kiem_may_ghi = coalesce($4, kiem_may_ghi)
          where ma_cau = $5 and loi_giai is null and nguon = 'de_thi'`, [q.loi_giai, q.dap_an ?? null, MODEL, nghi, r.ma_cau, hinhGiai.get(q) ?? null])
        doi++
      }
    }
    if (thieuDa.length) throw new Error(`câu thiếu lời giải: ${thieuDa.join(', ')}`)
    await c.query('update tai_lieu set updated_at = now() where id = $1', [tl.id]) // đổi nội dung con ⇒ bump cha (CLAUDE.md §2)
    await c.query(GHI ? 'commit' : 'rollback')
    console.log(`${ma}: ghi lời giải ${doi} câu${duyetDien.length ? ` (trong đó ${duyetDien.length} câu ĐÃ DUYỆT mà chưa có lời giải: ${duyetDien.join(", ")})` : ""} · bỏ qua ${bo} — "${tl.ten}"`)
    ghiTong += doi; boTong += bo
  } catch (e) {
    try { await c.query('rollback') } catch {}
    loiTong++; console.error(`✘ ${ma}: ${((e.stdout ?? '') + (e.stderr ?? '') || e.message).slice(0, 2500)}`)
  }
}
await c.end()
console.log(`\n${NHOM}: ${ds.length} đề · ${ghiTong} câu · bỏ qua ${boTong} · lỗi ${loiTong} · ${GHI ? 'ĐÃ GHI' : 'chạy thử (ROLLBACK)'}`)
process.exit(loiTong ? 1 : 0)
