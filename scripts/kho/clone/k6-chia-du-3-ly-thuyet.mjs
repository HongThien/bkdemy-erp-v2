// ============================================================================
// k6-chia-du-3-ly-thuyet.mjs — chuyển lý thuyết + ví dụ sẵn của nhóm NNB00933 sang dạng NDB04106 (04/12).
// Chữ giữ NGUYÊN VĂN: lý thuyết (không ví dụ) ở nhóm và dạng · hai khối ##VD chuyển sang ô ví dụ của dạng. Bản cũ lưu vào _luu-tru/du-lieu/.
//
//   node scripts/kho/clone/k6-chia-du-3-ly-thuyet.mjs         → chạy thử (ROLLBACK)
//   node scripts/kho/clone/k6-chia-du-3-ly-thuyet.mjs --ghi   → ghi thật
// ============================================================================
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import pg from 'pg'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const GHI = process.argv.includes('--ghi')
const NHOM = 'NNB00933', DANG = 'NDB04106'

const env = Object.fromEntries(readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
let ma = 0
try {
  await db.query('begin')
  const { rows: [nhom] } = await db.query(`select ly_thuyet from dai_bdm_nhom where id = $1 for update`, [NHOM])
  const { rows: [dang] } = await db.query(`select ly_thuyet, vi_du from dai_bdm_dang_bai where id = $1 and nhom_id = $2 for update`, [DANG, NHOM])
  if (!nhom || !dang) throw new Error('không thấy nhóm / dạng')
  if (dang.ly_thuyet || dang.vi_du) throw new Error('dạng đã có nội dung — không ghi đè')

  const khoi = nhom.ly_thuyet.replace(/\r\n/g, '\n').trim().split(/\n{2,}/)
  if (khoi.some((k) => !/^##(ĐN|ĐL|TC|CY|PP|VD)\n/.test(k))) throw new Error('có đoạn không mở bằng thẻ — dừng, không tách đoán')
  const vd = khoi.filter((k) => k.startsWith('##VD\n'))
  const lt = khoi.filter((k) => !k.startsWith('##VD\n'))
  if (vd.length !== 2 || !lt.length) throw new Error(`tách được ${lt.length} đoạn lý thuyết, ${vd.length} ví dụ — khác dự kiến`)
  const LY_THUYET = lt.join('\n\n'), VI_DU = vd.join('\n\n')
  console.log(`Lý thuyết: ${lt.map((k) => k.split('\n')[0]).join(' ')} · ví dụ: ${vd.map((k) => k.split('\n')[1]).join(' | ')}`)

  if (GHI) writeFileSync(join(root, '_luu-tru/du-lieu/k6-nnb00933-ly-thuyet-cu-04-12.md'),
    `# Bản cũ trước khi chuyển ví dụ sang dạng 04/12\n\n## ${NHOM}.ly_thuyet\n\n${nhom.ly_thuyet}\n`, { flag: 'wx' })
  const a = await db.query(`update dai_bdm_nhom set ly_thuyet = $2 where id = $1`, [NHOM, LY_THUYET])
  const b = await db.query(`update dai_bdm_dang_bai set ly_thuyet = $2, vi_du = $3 where id = $1`, [DANG, LY_THUYET, VI_DU])
  if (a.rowCount !== 1 || b.rowCount !== 1) throw new Error(`ghi ${a.rowCount}/${b.rowCount} dòng`)
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (ROLLBACK)', '· nhóm 1 · dạng 1')
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end() }
process.exit(ma)
