// ghi-lt-dd-vuong.mjs — GHI lý thuyết + ví dụ + mô tả bài HH00163 "Đồng dạng tam giác vuông, hệ thức lượng" khối 8T (05/12; chép khuôn ghi-lt-thales.mjs).
//   node kho-rules/hinh/lo/k8T-thales/lt/ghi-lt-dd-vuong.mjs [--ghi]       (mặc định chạy thử: kiểm thẻ + ảnh, ROLLBACK, KHÔNG upload)
// Nguồn: lt/lt-dd-vuong.md (lý thuyết) · lt/vd-dd-vuong.md (ví dụ) · lt/ra-dd/<ten>.png (hình, vẽ bằng ve-dd-vuong.mjs). {{HINH:<ten>|<chú thích>}} → ![chú thích](url).
// CHỈ GHI VÀO Ô TRỐNG: hinh_hoc_bai_ly_thuyet chưa có dòng · hinh_hoc_bai.vi_du còn rỗng (mo_ta đã có thì giữ). Chặn: đoạn lý thuyết không mở bằng thẻ · lý thuyết chứa ##VD · ##VD thiếu "Bài giải" · \frac trần · \text chữ Việt.
import pg from 'pg'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createClient } from '@supabase/supabase-js'
const DIR = dirname(fileURLToPath(import.meta.url))
const GHI = process.argv.includes('--ghi')
const THAY = process.argv.includes('--thay')   // 22/11 Thùy: luật trình bày mới (hết câu xuống dòng) ⇒ THAY bản do chính phiên này ghi trước đó; hình không đổi nên dùng lại tên cũ (upsert)
const MA = 'HH00163'
const envL = Object.fromEntries(readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
process.loadEnvFile('.env')
const MO_TA = `Câu có cặp tam giác vuông đồng dạng (một góc nhọn bằng nhau; hai cạnh góc vuông tỉ lệ; cạnh huyền và một cạnh góc vuông tỉ lệ) hoặc tam giác vuông có đường cao ứng với cạnh huyền: chứng minh hai tam giác vuông đồng dạng, chứng minh đẳng thức tích các đoạn thẳng (hình đường cao ứng với cạnh huyền, hình hai đường cao, trực tâm), tính độ dài bằng hệ thức lượng trong tam giác vuông kết hợp định lí Pythagore. Đường cao tương ứng, chu vi, diện tích của hai tam giác đồng dạng là bài sau (HH00164).`
const lt0 = readFileSync(join(DIR, 'lt-dd-vuong.md'), 'utf8').replace(/\r\n/g, '\n').trim()
const vd0 = readFileSync(join(DIR, 'vd-dd-vuong.md'), 'utf8').replace(/\r\n/g, '\n').trim()

// ── kiểm ──
const loi = []
const TH = /^##(ĐN|ĐL|TC|CY|PP|NX)(\s|$)/
for (const kh of lt0.split(/\n\s*\n/)) { const k = kh.trim(); if (!k.startsWith('{{HINH:') && !TH.test(k)) loi.push(`lý thuyết: đoạn không mở bằng thẻ: «${k.slice(0, 50)}»`) }
if (/##VD/.test(lt0)) loi.push('lý thuyết chứa ##VD')
const ds = vd0.split(/\n(?=##VD)/).filter((x) => x.trim())
for (const v of ds) { if (!/^##VD/.test(v)) loi.push('ví dụ không mở bằng ##VD'); if (!/\n\s*Bài giải\s*[:.]/i.test(v)) loi.push('một ##VD thiếu «Bài giải:»') }
for (const [ten, s] of [['lý thuyết', lt0], ['ví dụ', vd0]]) {
  if (/\\frac(?!\w)|\\frac\{/.test(s.replace(/\\dfrac/g, ''))) loi.push(ten + ': dùng \\frac')
  if (/\\text\{[^}]*[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(s)) loi.push(ten + ': \\text chữ Việt')
  if (((s.replace(/\{\{HINH[^}]*\}\}/g, '').match(/(?<!\\)\$/g) || []).length) % 2) loi.push(ten + ': số dấu $ lẻ')
}
const hinhDung = [...new Set([...(lt0 + vd0).matchAll(/\{\{HINH:([a-z_]+)\|/g)].map((m) => m[1]))]
for (const h of hinhDung) if (!existsSync(join(DIR, 'ra-dd', h + '.png'))) loi.push(`thiếu ảnh ra-dd/${h}.png (chạy ve-dd-vuong.mjs)`)
console.log(`lý thuyết ${lt0.split(/\n\s*\n/).length} khối · ví dụ ${ds.length} · hình dùng: ${hinhDung.join(', ')} · lỗi: ${loi.length}`)
if (loi.length) { console.log(loi.join('\n')); process.exit(1) }

// ── ghi ──
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()
try {
  await c.query('begin')
  const b = (await c.query(`select ma_bai, khoi, mo_ta, vi_du from hinh_hoc_bai where ma_bai = $1`, [MA])).rows[0]
  if (!b || b.khoi !== '8T') throw new Error(`${MA} không phải bài khối 8T`)
  const daCoLt = (await c.query(`select 1 from hinh_hoc_bai_ly_thuyet where ma_bai = $1`, [MA])).rowCount
  if (!THAY && (daCoLt || (b.vi_du ?? '') !== '')) throw new Error(`${MA} đã có lý thuyết / ví dụ — chỉ ghi vào ô trống`)
  // upload hình (chỉ khi --ghi)
  const url = {}
  const sb = GHI ? createClient(envL.VITE_SUPABASE_URL, envL.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } }) : null
  const thang = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` })()
  for (const h of hinhDung) {
    const p = `hinh_hoc/${thang}/lt-${MA}-${h}.png`
    if (!GHI) { url[h] = `dry://kho-anh/${p}`; continue }
    const { error } = await sb.storage.from('kho-anh').upload(p, readFileSync(join(DIR, 'ra-dd', h + '.png')), { contentType: 'image/png', upsert: THAY })
    if (error) throw new Error(`upload ${h}: ${error.message}`)
    url[h] = sb.storage.from('kho-anh').getPublicUrl(p).data.publicUrl
  }
  const them = (s) => s.replace(/\{\{HINH:([a-z_]+)\|([^}]*)\}\}/g, (_, h, alt) => `![${alt}](${url[h]})`)
  if (THAY && daCoLt) await c.query(`update hinh_hoc_bai_ly_thuyet set noi_dung = $2, cap_nhat_at = now() where ma_bai = $1`, [MA, them(lt0)])
  else await c.query(`insert into hinh_hoc_bai_ly_thuyet (ma_bai, noi_dung, cap_nhat_at) values ($1, $2, now())`, [MA, them(lt0)])
  // mô tả đã có (bản đồ 14/11) thì GIỮ; chỉ điền khi trống
  await c.query(`update hinh_hoc_bai set mo_ta = case when coalesce(mo_ta,'') = '' then $2 else mo_ta end, vi_du = $3 where ma_bai = $1`, [MA, MO_TA, them(vd0)])
  console.log(`ghi: lý thuyết ${them(lt0).length} ký tự · ví dụ ${them(vd0).length} ký tự · ${hinhDung.length} hình`)
  await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? '✔ ĐÃ GHI' : '↩ ROLLBACK (chạy thử)')
} catch (e) { await c.query('rollback'); console.error('LỖI → rollback:', e.message); process.exitCode = 1 }
await c.end()
