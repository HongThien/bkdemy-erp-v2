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
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import pg from 'pg'
import { bien } from '../../../../scripts/kho/cau-hinh.mjs'

const REPO = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2'
const LAM = 'C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112'
const args = process.argv.slice(2), GHI = args.includes('--ghi')
const iM = args.indexOf('--model'), MODEL = iM >= 0 ? args[iM + 1] : 'claude-sonnet-5-5'
const [NHOM, ...chon] = args.filter((a, i) => !a.startsWith("--") && (iM < 0 || i !== iM + 1))
const KHOI = { K5OL: 5, K5CK: 5, TM5: 5, K3L5: 5, K3: 3, LTV6: 6, NTL6: 6, LMN6: 6, A7: 7, A9: 9 }[NHOM]
if (!KHOI) { console.error('NHOM không hợp lệ'); process.exit(2) }
const thuMuc = `${REPO}/kho-rules/dai/lo/dot-1112-chi-de/giai/${NHOM}`
const ds = execFileSync('node', ['-e', `console.log(require('fs').readdirSync(${JSON.stringify(thuMuc)}).filter(f=>f.endsWith('.soan.md')).join('\\n'))`], { encoding: 'utf8' })
  .trim().split('\n').filter(Boolean).map((f) => f.replace('.soan.md', '')).sort().filter((ma) => !chon.length || chon.includes(ma))

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri })
await c.connect()
let loiTong = 0, ghiTong = 0, boTong = 0
for (const ma of ds) {
  const soan = `${thuMuc}/${ma}.soan.md`, lv = `${LAM}/${NHOM}/${ma}`
  try {
    if (!existsSync(join(lv, 'de.boc.json'))) throw new Error(`thiếu ${lv}/de.boc.json (đề chưa qua bước 1?)`)
    execFileSync('node', ['scripts/kho/de-thi/dung-de-tu-soan.mjs', soan, '--lam-viec', lv, '--khoi', String(KHOI)], { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    const de = JSON.parse(readFileSync(join(lv, 'de.json'), 'utf8'))
    const sha = JSON.parse(readFileSync(join(lv, 'de.boc.json'), 'utf8')).sha256
    await c.query('begin')
    const { rows: [tl] } = await c.query(`select id, ten from tai_lieu where loai = 'de_thi' and cau_hinh -> 'deThi' ->> 'sha256' = $1`, [sha])
    if (!tl) throw new Error('đề chưa có trên ERP (theo sha256)')
    const { rows: dsCau } = await c.query(`select ma_cau, kho from fn_de_thi_cau($1)`, [tl.id])
    let doi = 0, bo = 0
    const duyetDien = []
    const thieuDa = []
    for (const kho of ['dai', 'hgt']) {
      const mas = dsCau.filter((r) => r.kho === kho).map((r) => r.ma_cau)
      const nhom = de.cau.filter((q) => q.kho === kho)
      if (!nhom.length) continue
      const { rows } = mas.length ? await c.query(`select ma_cau, noi_dung, loi_giai, da_duyet, nguon from ${kho}_cau_hoi where ma_cau = any($1)`, [mas]) : { rows: [] }
      for (const q of nhom) {
        const nhan = q.nhan ?? q.so
        if (!q.loi_giai) { thieuDa.push(nhan); continue }
        const gon = (s) => (s ?? '').replace(/\s+/g, ' ').trim()
        const r = rows.find((x) => x.noi_dung === q.noi_dung) ?? rows.find((x) => x.nguon !== 'de_thi' && gon(x.noi_dung) === gon(q.noi_dung)) // câu cũ của kho (bước 1 trỏ về nó) có thể khác dấu xuống dòng
        if (!r) { console.log(`  ? ${ma} ${nhan}: không thấy câu cùng NỘI DUNG trong đề trên ERP (đề bị sửa chữ?) — bỏ qua`); bo++; continue }
        if (r.nguon !== 'de_thi' || r.loi_giai) { bo++; continue } // câu cũ của kho / đã có lời giải ⇒ không đụng
        // 11/12: câu đã bị DUYỆT khi còn chưa có lời giải (DB chưa chặn — spec-giai-bai §C10 #24) ⇒ vẫn ĐIỀN lời giải vào chỗ trống (không ghi đè gì), đếm riêng
        if (r.da_duyet) duyetDien.push(r.ma_cau)
        const nghi = (q.canh_bao ?? []).filter((x) => /^CHƯA CHẮC/.test(x)).join(' · ') || null
        await c.query(`update ${kho}_cau_hoi set loi_giai = $1, dap_an = $2, giai_method = 'claude_code', ai_model = $3,
            loi_giai_ai = $1, dap_an_ai = $2, ai_de_xuat_at = now(),
            kiem_may = case when $4::text is null then kiem_may else 'nghi' end,
            kiem_may_boi = case when $4::text is null then kiem_may_boi else 'claude_code' end,
            kiem_may_at = case when $4::text is null then kiem_may_at else now() end,
            kiem_may_ghi = coalesce($4, kiem_may_ghi)
          where ma_cau = $5 and loi_giai is null and nguon = 'de_thi'`, [q.loi_giai, q.dap_an ?? null, MODEL, nghi, r.ma_cau])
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
