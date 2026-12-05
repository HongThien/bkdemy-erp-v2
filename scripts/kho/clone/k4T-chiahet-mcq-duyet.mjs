// ============================================================================
// k4T-chiahet-mcq-duyet.mjs — MÁY KÝ form MCQ chờ của lô k4T-chiahet-mcq (câu clone 4T Cấu tạo số · Dấu hiệu chia hết · Phép chia có dư).
// Thùy 21/11: form của câu clone được máy ký khi đủ (1) mcq-sinh --verify 0 FAIL · (2) cổng hình thức scripts/lib/mcq-hinh-thuc.mjs · (3) mẫu mù 10% sạch.
// Chỉ ký form CHỜ của đúng lô (ma_cau trong kq.json + ai_model của lô) — không bao giờ ký cả khối.
//   node scripts/kho/clone/k4T-chiahet-mcq-duyet.mjs <kq.json> [--ghi]      (không --ghi: chạy trong transaction rồi ROLLBACK)
// ============================================================================
import { readFileSync } from 'node:fs'
import pg from 'pg'
import { loiHinhThuc } from '../../lib/mcq-hinh-thuc.mjs'

const a = process.argv.slice(2), GHI = a.includes('--ghi')
const MODEL = 'claude-opus-5-5 (k4T-chiahet-mcq)'
const kq = JSON.parse(readFileSync(a[0], 'utf8')), maLo = kq.map((x) => x.ma_cau)
const env = Object.fromEntries(readFileSync(new URL('../../../.env', import.meta.url), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } }); await db.connect()
const q = async (s, p) => (await db.query(s, p)).rows
try {
  await q('begin')
  const forms = await q(`select f.id, f.ma_cau, f.lua_chon, h.noi_dung from dai_cau_form_tn f join dai_cau_hoi h on h.ma_cau = f.ma_cau
    where f.ma_cau = any($1) and f.xoa_at is null and not f.da_duyet and f.ai_model = $2`, [maLo, MODEL])
  const bad = forms.filter((f) => loiHinhThuc(f.noi_dung, f.lua_chon.map((o) => o.text)).length), dat = forms.filter((f) => !bad.includes(f))
  console.log(`form chờ của lô ${forms.length} · loại vì hình thức ${bad.length} · ký ${dat.length}`)
  const [ad] = await q("select tk.id, tk.nhan_su_id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where lower(ns.email) = 'admin@gmail.com' limit 1")
  await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: ad.id, role: 'authenticated' })])
  if (dat.length) console.log('duyệt', JSON.stringify((await q(`select fn_mcq_form_duyet_batch('dai', $1::uuid[], $2) r`, [dat.map((x) => x.id), ad.nhan_su_id]))[0].r))
  await q(GHI ? 'commit' : 'rollback'); console.log(GHI ? '■ ĐÃ DUYỆT' : '□ THỬ ⇒ ROLLBACK')
} catch (e) { await q('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message); process.exitCode = 1 } finally { await db.end() }
