// Nới mô tả 3 dạng K9 và phân lại đề xuất 4 câu (mục B, D của kho-rules/dai/ban-do-k9-hsbac2-dang-thieu.html) — Thùy 05/12: "Làm cả hai".
//   node scripts/kho/bdm-k9-hsbac2-noi-mo-ta.mjs          (thử: transaction rồi ROLLBACK)
//   node scripts/kho/bdm-k9-hsbac2-noi-mo-ta.mjs --ghi    (COMMIT)
// Chỉ UPDATE: dai_bdm_dang_bai.mo_ta (3 dòng, chỉ khi đúng nội dung cũ) và dai_bdm_de_xuat (4 dòng, chỉ khi còn ở đúng dạng cũ).
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const MO_TA = [
  // [dạng, đoạn cũ phải kết thúc bằng, hàm ra mô tả mới]
  ['NDB03684', 'Δ>0, =0, <0.', (cu) => `${cu} Gồm cả phương trình khuyết b hoặc khuyết c, giải bằng cách đưa về tích hoặc a² = b², và nhẩm nghiệm theo a + b + c = 0 hoặc a − b + c = 0.`],
  // mô tả đang cụt ở "theo" (ký hiệu |a| làm gãy bảng markdown lúc dựng 27/11) ⇒ khôi phục câu gốc trong đề xuất đã chốt rồi nới
  ['NDB03675', '"rộng/hẹp" theo', (cu) => `${cu} |a|; chọn đồ thị ứng với hàm cho trước. Gồm cả xét đồng biến, nghịch biến của y = ax² và nhận biết hàm số dạng y = ax².`],
  ['NDB00729', 'một lượng cho trước.', (cu) => `${cu} Gồm cả biến thể đổi vận tốc giữa chừng (có thể kèm thời gian nghỉ) và đường về khác đường đi.`],
]
const CHUYEN = [
  // [mã câu, dạng cũ (lập hệ), dạng mới, lí do]
  ['T1090000003178', 'NDB00716', 'NDB04115', 'số dãy và số ghế đổi, giải bằng một phương trình bậc hai'],
  ['T1090000003151', 'NDB00720', 'NDB04113', 'hình chữ nhật biết diện tích, phương trình bậc hai một ẩn'],
  ['T1090000003123', 'NDB00736', 'NDB04113', 'diện tích sau khi tăng cạnh, phương trình bậc hai một ẩn'],
  ['T1090000003152', 'NDB00736', 'NDB04113', 'diện tích và thay đổi cạnh, phương trình bậc hai một ẩn'],
]
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set local statement_timeout='60s'")
try {
  for (const [id, duoi, moi] of MO_TA) {
    const { rows: [d] } = await c.query('select mo_ta from dai_bdm_dang_bai where id = $1 for update', [id])
    const cu = String(d?.mo_ta ?? '').trim()
    if (!cu.endsWith(duoi)) throw new Error(`${id}: mô tả đã khác lúc đọc (đuôi «${cu.slice(-30)}») — dừng`)
    const sau = moi(cu)
    const r = await c.query('update dai_bdm_dang_bai set mo_ta = $2 where id = $1 and mo_ta = $3', [id, sau, d.mo_ta])
    if (r.rowCount !== 1) throw new Error(`${id}: không cập nhật được đúng 1 dòng`)
    console.log(`  ${id}\n     cũ : ${cu}\n     mới: ${sau}`)
  }
  for (const [ma, tu, sang, lyDo] of CHUYEN) {
    const r = await c.query(`update dai_bdm_de_xuat set dang_bai_id = $3, chac = 'vua', ly_do = $4, at = now() where ma_cau = $1 and dang_bai_id = $2 and nguon = 'ai'`, [ma, tu, sang, lyDo])
    if (r.rowCount !== 1) throw new Error(`${ma}: đề xuất không còn ở ${tu}`)
    console.log(`  ${ma}: ${tu} → ${sang}`)
  }
  console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: ${MO_TA.length} mô tả · ${CHUYEN.length} đề xuất chuyển`)
  if (GHI) { await c.query('commit'); console.log('đã COMMIT') } else { await c.query('rollback'); console.log('đã ROLLBACK — DB không đổi') }
} catch (e) { await c.query('rollback'); console.error('✘ LỖI — đã rollback:', e.message); process.exitCode = 1 }
await c.end()
