// ============================================================================
// sua-dap-an-tn-chu.mjs — sửa lỗi CHẤM SAI OAN trắc nghiệm do đáp án ghi dài (phát hiện 05/12).
//   node scripts/kho/sua-dap-an-tn-chu.mjs [--ghi] [--bat-chap]
// Một transaction, mặc định CHẠY THỬ (ROLLBACK). Bốn việc:
//   A. dựng hàm + trigger chặn tái phát (supabase/migrations/202612051227_chuan_hoa_dap_an_tn.sql)
//   B. kho Đại: dap_an câu trắc nghiệm ⇒ một chữ A–D (chỉ câu suy CHẮC được)
//   C. câu đã chụp vào bài (bai_test_cau.dap_an_key) ⇒ một chữ
//   D. chấm lại: CHỈ lượt máy chấm (cham_boi='exact') đang 'wrong' mà học sinh chọn đúng chữ ⇒ 'correct'.
//      Lượt người chấm tay (cham_boi='manual') KHÔNG đụng. Không đổi cham_at. Chỉ nâng sai→đúng, không hạ đúng→sai.
// Không dùng fn_sua_key_va_cham_lai: hàm đó chấm lại MỌI lượt (đè cả chấm tay) và đổi cham_at.
// Giá trị cũ được ghi ra kho-rules/kiem/sua-dap-an-tn-<lúc>.json TRƯỚC khi commit (đường hoàn lại).
// --ghi: từ chối trong khung 17–22 h VN (K22) trừ khi --bat-chap (chỉ khi người dùng cho phép).
// ============================================================================
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import pg from 'pg'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const env = Object.fromEntries(readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const GHI = process.argv.includes('--ghi')
const gio = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', hour12: false }).format(new Date()))
if (GHI && gio >= 17 && gio < 22 && !process.argv.includes('--bat-chap')) { console.error('✘ 17–22 h VN: không chạy lượt ghi (K22)'); process.exit(3) }

// --ghi giữ khoá <LV>/ghi.lock suốt lượt — một lượt một lô
const khoa = join(process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec', 'ghi.lock')
if (GHI) { try { writeFileSync(khoa, `sua-dap-an-tn ${new Date().toISOString()}
`, { flag: 'wx' }) } catch { console.error('✘ có ghi.lock — một lượt ghi khác đang chạy (hoặc bỏ sót): ' + khoa); process.exit(2) } }
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
const q = async (s, p) => (await db.query(s, p)).rows
let ma = 0
try {
  await db.query('begin')
  await db.query(`set local lock_timeout = '5s'`)
  await db.query(`set local statement_timeout = '60s'`)
  // A
  await db.query(readFileSync(join(root, 'supabase/migrations/202612051227_chuan_hoa_dap_an_tn.sql'), 'utf8'))

  // B — kho Đại
  const khoCu = await q(`select ma_cau, dap_an, public.fn_chu_dap_an_tn(dap_an, lua_chon) moi, da_duyet, duyet_nguon, duyet_at from dai_cau_hoi
    where xoa_at is null and loai_cau = 'trac_nghiem' and btrim(coalesce(dap_an, '')) <> '' and btrim(dap_an) !~ '^[A-Da-d]$' for update`)
  const khoDoi = khoCu.filter((r) => r.moi)
  const ids = khoDoi.map((r) => r.ma_cau)
  const demForm = async () => (await q(`select (select count(*) from dai_cau_form_tn where ma_cau = any($1) and xoa_at is null)::int tn, (select count(*) from dai_cau_form_dien where ma_cau = any($1) and xoa_at is null)::int dien`, [ids]))[0]
  const formTruoc = await demForm()
  await db.query(`update dai_cau_hoi c set dap_an = v.moi from unnest($1::text[], $2::text[]) v(ma_cau, moi) where c.ma_cau = v.ma_cau`, [ids, khoDoi.map((r) => r.moi)])
  const formSau = await demForm()
  const khoSau = new Map((await q(`select ma_cau, da_duyet, duyet_nguon, duyet_at from dai_cau_hoi where ma_cau = any($1)`, [ids])).map((r) => [r.ma_cau, r]))
  const lechDuyet = khoDoi.filter((r) => { const s = khoSau.get(r.ma_cau); return s.da_duyet !== r.da_duyet || s.duyet_nguon !== r.duyet_nguon || String(s.duyet_at) !== String(r.duyet_at) })

  // C — câu đã chụp vào bài
  const snapCu = await q(`select id, ma_cau, dap_an_key, public.fn_chu_dap_an_tn(dap_an_key #>> '{}', lua_chon) moi from bai_test_cau
    where loai_cau = 'trac_nghiem' and jsonb_typeof(dap_an_key) = 'string' and btrim(dap_an_key #>> '{}') !~ '^[A-Da-d]$' for update`)
  const snapDoi = snapCu.filter((r) => r.moi)
  await db.query(`update bai_test_cau b set dap_an_key = to_jsonb(v.moi) from unnest($1::uuid[], $2::text[]) v(id, moi) where b.id = v.id`, [snapDoi.map((r) => r.id), snapDoi.map((r) => r.moi)])

  // D — chấm lại
  const cham = await q(`with moi as (select * from unnest($1::uuid[], $2::text[]) v(id, chu)),
    doi as (update bai_lam_cau l set verdict = 'correct', diem = b.diem
      from bai_test_cau b, moi
      where l.bai_test_cau_id = b.id and moi.id = b.id and l.verdict = 'wrong' and l.cham_boi = 'exact'
        and (l.dap_an_hs #>> '{}') ~ '^[0-3]$' and chr(65 + (l.dap_an_hs #>> '{}')::int) = moi.chu
      returning l.id, l.bai_lam_id, l.bai_test_cau_id)
    select d.id, d.bai_lam_id, d.bai_test_cau_id, bl.hoc_sinh_id, t.loai from doi d join bai_lam bl on bl.id = d.bai_lam_id join bai_test t on t.id = bl.bai_test_id`,
    [snapDoi.map((r) => r.id), snapDoi.map((r) => r.moi)])
  const theoCau = new Map(); for (const r of cham) theoCau.set(r.bai_test_cau_id, (theoCau.get(r.bai_test_cau_id) || 0) + 1)
  const snapMap = new Map(snapDoi.map((r) => [r.id, r]))
  for (const [id, n] of theoCau) {
    const s = snapMap.get(id)
    await db.query(`insert into bai_test_cham_lai_log (bai_test_cau_id, key_cu, key_moi, so_bai, sai_thanh_dung, dung_thanh_sai, ly_do) values ($1, $2::jsonb, $3::jsonb, $4, $4, 0, $5)`,
      [id, JSON.stringify(s.dap_an_key), JSON.stringify(s.moi), n, 'đáp án trắc nghiệm ghi dài làm máy chấm sai oan (sua-dap-an-tn-chu 05/12)'])
  }

  // kiểm trong transaction: trigger tự đổi dạng dài về chữ; quyền gọi hàm của người đăng nhập
  const thu = snapDoi[0]
  let trigger = 'không có dòng để thử'
  if (thu) {
    await db.query(`update bai_test_cau set dap_an_key = to_jsonb($2::text) where id = $1`, [thu.id, `${thu.moi}.`])
    trigger = (await q(`select dap_an_key #>> '{}' k from bai_test_cau where id = $1`, [thu.id]))[0].k === thu.moi ? 'đạt' : 'KHÔNG ĐẠT'
  }
  const donVi = await q(`select public.fn_chu_dap_an_tn(x.k, x.l::jsonb) ra, x.mong from (values
    ('D. Tâm I.', '["Tâm E.","Tâm G.","Tâm F.","Tâm I."]', 'D'), ('$35$', '["$34$","$35$","$36$","$37$"]', 'B'), ('c', '["1","2","3","4"]', 'C'),
    ('A. 5', '["6","5","7","8"]', null), ('9', '["9","9","1","2"]', null), ('12', '["1","2","3","4"]', null), ('A) B; B) C', '["x","y","z","t"]', null)) x(k, l, mong)`)
  const saiDonVi = donVi.filter((r) => r.ra !== r.mong).length
  const quyen = (await q(`select has_function_privilege('authenticated', 'public.fn_chu_dap_an_tn(text, jsonb)', 'execute') a, has_function_privilege('anon', 'public.fn_chu_dap_an_tn(text, jsonb)', 'execute') n`))[0]

  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (sẽ ROLLBACK)')
  console.log(`B. kho Đại: đổi ${khoDoi.length} câu · để nguyên ${khoCu.length - khoDoi.length} (người xem): ${khoCu.filter((r) => !r.moi).map((r) => r.ma_cau).join(' ')}`)
  console.log(`   form trắc nghiệm/điền ô trước ${formTruoc.tn}/${formTruoc.dien} → sau ${formSau.tn}/${formSau.dien} · câu bị đổi trạng thái duyệt: ${lechDuyet.length}`)
  console.log(`C. câu trong bài: đổi ${snapDoi.length} · để nguyên ${snapCu.length - snapDoi.length}: ${snapCu.filter((r) => !r.moi).map((r) => r.ma_cau).join(' ')}`)
  console.log(`D. chấm lại sai→đúng: ${cham.length} lượt · ${new Set(cham.map((r) => r.hoc_sinh_id)).size} HS · ${new Set(cham.map((r) => r.bai_lam_id)).size} bài · theo loại ${JSON.stringify(cham.reduce((a, r) => (a[r.loai] = (a[r.loai] || 0) + 1, a), {}))}`)
  console.log(`Kiểm: trigger ${trigger} · hàm đổi chữ ${donVi.length - saiDonVi}/${donVi.length} ca đúng · quyền authenticated=${quyen.a} anon=${quyen.n}`)
  if (trigger === 'KHÔNG ĐẠT' || saiDonVi || lechDuyet.length || formTruoc.tn !== formSau.tn || !quyen.a) throw new Error('kiểm không đạt')
  if (thu) await db.query(`update bai_test_cau set dap_an_key = to_jsonb($2::text) where id = $1`, [thu.id, thu.moi])

  if (GHI) {
    mkdirSync(join(root, 'kho-rules/kiem'), { recursive: true })
    const tep = `kho-rules/kiem/sua-dap-an-tn-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
    writeFileSync(join(root, tep), JSON.stringify({ kho: khoDoi.map((r) => ({ ma_cau: r.ma_cau, cu: r.dap_an, moi: r.moi })), cau_trong_bai: snapDoi.map((r) => ({ id: r.id, cu: r.dap_an_key, moi: r.moi })), cham_lai_sai_thanh_dung: cham.map((r) => r.id) }, null, 1))
    console.log('giá trị cũ →', tep)
  }
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end(); if (GHI && existsSync(khoa)) unlinkSync(khoa) }
process.exit(ma)
