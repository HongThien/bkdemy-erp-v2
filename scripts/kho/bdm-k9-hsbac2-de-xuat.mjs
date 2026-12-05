// ĐỀ XUẤT dạng cho 67 câu sách chương 6 chưa có dạng (mục A + B của kho-rules/dai/ban-do-k9-hsbac2-dang-thieu.html) — Thùy 05/12: "Đề xuất cả 67 câu".
//   node scripts/kho/bdm-k9-hsbac2-de-xuat.mjs          (thử: transaction rồi ROLLBACK)
//   node scripts/kho/bdm-k9-hsbac2-de-xuat.mjs --ghi    (COMMIT)
// Chỉ INSERT vào dai_bdm_de_xuat (nguon 'ai', chac 'vua' cho TẤT CẢ: phân đích theo lô bằng tay, chưa kiểm mù ⇒ người duyệt từng câu).
// Không gán, không duyệt, không đụng câu đã có đề xuất / gán, không sửa mô tả dạng.
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const ds = (s) => s.split(' ').map((x) => 'T109000000' + x) // 4 số cuối mã câu
const LO = [
  ['NDB04113', 'sách chương 6: lập phương trình bậc hai, hình biết diện tích', ds('2831 3011 3010 3012 3020 3021 3022 3023 3027 3030 3179 3038 3039 3049 3175')],
  ['NDB04114', 'sách chương 6: hình biết đường chéo, Pythagore', ds('3055 3105 3110')],
  ['NDB04115', 'sách chương 6: chia đều, số phần thay đổi', ds('3051 3052 3056 3107')],
  ['NDB04116', 'sách chương 6: tìm số, lập phương trình bậc hai', ds('3001 3002 3003 3019 3031 3032 3033 3035 3044 3170 3176')],
  ['NDB04117', 'sách chương 6: tham số theo số giao điểm (P)-(d)', ds('2742 3132 3139 3182 3183')],
  ['NDB03684', 'sách chương 6: giải phương trình bậc hai (khuyết, đưa về tích, nhẩm nghiệm)', ds('2820 2822 2837 2838 2839 2840 2841 2845 2846 2847 2848 2849 2850 2851 2852 2904 2905 2970 2971 3117')],
  ['NDB03675', 'sách chương 6: tính chất đồ thị (đồng biến, nghịch biến, nhận biết dạng ax²)', ds('2735 2736 2737 3154')],
  ['NDB00729', 'sách chương 6: chuyển động, biến thể đổi vận tốc / đường về khác', ds('3004 3018 3040 3103 3173')],
]
const tat = LO.flatMap(([, , m]) => m)
if (tat.length !== 67 || new Set(tat).size !== 67) { console.error('❌ danh sách phải đúng 67 mã khác nhau, đang', tat.length, new Set(tat).size); process.exit(1) }

const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set local statement_timeout='90s'")
const q = async (s, p = []) => (await c.query(s, p)).rows
try {
  const [{ n: hop }] = await q(`select count(*)::int n from dai_cau_hoi k where k.ma_cau = any($1) and k.xoa_at is null and k.ten_de_goc like 'Sách Toán 9 KNTT Chương 6 — %'
    and not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = k.ma_cau) and not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = k.ma_cau)`, [tat])
  if (hop !== 67) throw new Error(`chỉ ${hop}/67 câu còn đúng điều kiện (sách chương 6, chưa xoá, chưa đề xuất / gán) — dừng`)
  const dang = await q('select id, ten from dai_bdm_dang_bai where id = any($1)', [LO.map((l) => l[0])])
  if (dang.length !== LO.length) throw new Error('thiếu dạng đích')
  const [{ n: thieu }] = await q('select count(*)::int n from dai_bdm_cau_thieu_dang where ma_cau = any($1)', [tat])
  let them = 0
  for (const [id, lyDo, ma] of LO) {
    const r = await c.query(`insert into dai_bdm_de_xuat (ma_cau, dang_bai_id, chac, ly_do, nguon) select m, $2, 'vua', $3, 'ai' from unnest($1::text[]) m on conflict (ma_cau) do nothing`, [ma, id, lyDo])
    them += r.rowCount
    console.log(`  ${id} «${dang.find((d) => d.id === id).ten}»: ${r.rowCount}/${ma.length}`)
  }
  const [{ n: duyet }] = await q('select count(*)::int n from dai_cau_hoi where ma_cau = any($1) and da_duyet', [tat])
  const [{ n: gan }] = await q('select count(*)::int n from dai_bdm_gan_cau where ma_cau = any($1)', [tat])
  console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${them} đề xuất · câu đã duyệt sau khi ghi ${duyet} · gán ${gan} · dòng "thiếu dạng" sẵn có ${thieu}`)
  if (them !== 67) throw new Error('số dòng thêm khác 67')
  if (GHI) { await c.query('commit'); console.log('đã COMMIT') } else { await c.query('rollback'); console.log('đã ROLLBACK — DB không đổi') }
} catch (e) { await c.query('rollback'); console.error('✘ LỖI — đã rollback:', e.message); process.exitCode = 1 }
await c.end()
