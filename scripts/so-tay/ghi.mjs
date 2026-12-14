// GHI một cuốn "Sổ tay kiến thức" vào DB — công cụ CHUNG (tách 14/12 khi ghi cuốn Toán 6; trước đó gắn cứng ở kho-rules/dai/lo/k9-so-tay-hk1/ghi.mjs).
// Một cuốn = 1 tài liệu Chuyên đề + các Phần (loai_phan 'buoi') + các MỤC VĂN BẢN (loai_phan 'van_ban', mig 202612021605) — spec-so-tay-kien-thuc.md §6.
// Mỗi cuốn có file cấu hình `ghi.mjs` trong thư mục của nó, gọi ghiSoTay({...}). Mặc định CHỈ KIỂM (không ghi).
//   --ghi        lần đầu: tạo tài liệu + Phần + mục (đã có tài liệu trùng tên ⇒ dừng, không ghi đè, không ghi lần hai)
//   --them-phan  chỉ chèn Phần chưa có trong DB; Phần đã có phải KHỚP nội dung nguồn từng mục, lệch ⇒ dừng
//   --cap-nhat   đồng bộ NỘI DUNG các mục đã có (khớp theo tên Phần + tên mục); lệch tên / thừa / thiếu mục ⇒ dừng, không đoán, không thêm, không xoá
// Tự chặn: đoạn thiếu thẻ, ví dụ thiếu "Bài giải:", số dấu $ lẻ, mục rỗng, Phần chưa có tên hiển thị.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import pg from 'pg'

const THE = ['##PP', '##VD', '##TC', '##CY', '##NX', '##ĐN', '##ĐL']

/**
 * @param {object} ch
 * @param {string} ch.thuMuc   thư mục của cuốn (đường dẫn nguồn tính từ đây)
 * @param {string[]} ch.nguon  các file .md, theo thứ tự
 * @param {string} ch.ten      tên tài liệu trên ERP
 * @param {string} ch.mon
 * @param {string} ch.khoi
 * @param {Record<string,string>} ch.tenPhan  tiêu đề `# …` trong nguồn → tên Phần hiển thị
 * @param {Record<string,string>} [ch.hinh]   id → svg cho dòng `[HÌNH: id]`
 * @param {boolean} [ch.hienHS]  bật "Hiện trên app học sinh" lúc tạo (mặc định true — như cuốn Toán 9)
 */
export async function ghiSoTay({ thuMuc, nguon: NGUON, ten: TEN, mon: MON, khoi: KHOI, tenPhan: TEN_PHAN, hinh: HINH = {}, hienHS = true }) {
  const GHI = process.argv.includes('--ghi')
  const nguon = NGUON.map((t) => readFileSync(join(thuMuc, t), 'utf8').replace(/\r\n/g, '\n').trim()).join('\n\n')
  const loi = []
  const phans = []   // [{ tieu_de, muc: [{ tieu_de, noi_dung }] }]
  for (const doan of nguon.split(/\n[ \t]*\n/).map((d) => d.trim()).filter(Boolean)) {
    if (doan.startsWith('# ')) {
      const t = TEN_PHAN[doan.slice(2)]
      if (!t) loi.push('Phần chưa có tên hiển thị: ' + doan)
      phans.push({ tieu_de: t ?? doan.slice(2), muc: [] }); continue
    }
    const p = phans[phans.length - 1]
    if (!p) { loi.push('Đoạn nằm ngoài mọi Phần: ' + doan.slice(0, 50)); continue }
    if (doan.startsWith('### ')) { p.muc.push({ tieu_de: doan.slice(4).trim(), doan: [] }); continue }
    const m = p.muc[p.muc.length - 1]
    if (!m) { loi.push('Đoạn nằm ngoài mọi mục: ' + doan.slice(0, 50)); continue }
    const mh = doan.match(/^\[HÌNH: ([a-z0-9-]+)\]$/)
    if (mh) {
      if (!HINH[mh[1]]) { loi.push('Thiếu hình ' + mh[1]); continue }
      m.doan.push(`![](data:image/svg+xml;base64,${Buffer.from(HINH[mh[1]], 'utf8').toString('base64')})`); continue
    }
    const dong = doan.split('\n')
    if (!THE.some((k) => dong[0].startsWith(k))) loi.push(`[${m.tieu_de}] đoạn thiếu thẻ: ${doan.slice(0, 50)}`)
    if (dong[0].startsWith('##VD') && !dong.some((l) => /^Bài giải:/.test(l))) loi.push(`[${m.tieu_de}] ví dụ thiếu "Bài giải:"`)
    if (dong.length < 2) loi.push(`[${m.tieu_de}] khối rỗng: ${doan}`)
    if ((doan.split('$').length - 1) % 2) loi.push(`[${m.tieu_de}] số dấu $ lẻ: ${doan.slice(0, 50)}`)
    m.doan.push(doan)
  }
  for (const p of phans) for (const m of p.muc) { m.noi_dung = m.doan.join('\n\n'); if (!m.noi_dung.trim()) loi.push('Mục rỗng: ' + m.tieu_de) }
  console.log(phans.map((p) => `${p.tieu_de} — ${p.muc.length} mục`).join('\n'))
  if (loi.length) { console.error('❌ KHÔNG GHI — còn lỗi:\n' + loi.join('\n')); process.exit(1) }
  const CAP_NHAT = process.argv.includes('--cap-nhat'), THEM_PHAN = process.argv.includes('--them-phan')
  if (!GHI && !CAP_NHAT && !THEM_PHAN) { console.log('\nChỉ kiểm, CHƯA ghi. Thêm --ghi (lần đầu) hoặc --cap-nhat (sửa nội dung mục đã có) để ghi DB.'); process.exit(0) }

  const env = Object.fromEntries(readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
  await db.connect()
  if (CAP_NHAT) {
    // Đồng bộ NỘI DUNG các mục đã có (khớp theo tên Phần + tên mục). Lệch tên / thừa / thiếu mục ⇒ dừng, không đoán, không thêm, không xoá.
    try {
      await db.query('begin')
      const tl = (await db.query(`select id from tai_lieu where loai = 'chuyen_de' and ten = $1 and mon = $2 and khoi = $3`, [TEN, MON, KHOI])).rows
      if (tl.length !== 1) throw new Error(`Cần đúng 1 tài liệu "${TEN}", đang có ${tl.length}`)
      const trong = (await db.query(`select p.id, b.tieu_de phan, p.tieu_de, p.noi_dung from tai_lieu_phan p join tai_lieu_phan b on b.id = p.cha_id where p.tai_lieu_id = $1 and p.loai_phan = 'van_ban'`, [tl[0].id])).rows
      const khoa = (ph, m) => ph + ' ‖ ' + m
      const trongDb = new Map(trong.map((r) => [khoa(r.phan, r.tieu_de), r]))
      // Chỉ đối chiếu các Phần ĐÃ CÓ trong DB — Phần mới (chưa ghi) thêm bằng --them-phan.
      const phanCo = new Set(trong.map((r) => r.phan))
      const nguonMuc = phans.filter((p) => phanCo.has(p.tieu_de)).flatMap((p) => p.muc.map((m) => ({ k: khoa(p.tieu_de, m.tieu_de), m })))
      const thieu = nguonMuc.filter((x) => !trongDb.has(x.k)).map((x) => x.k)
      const thua = [...trongDb.keys()].filter((k) => !nguonMuc.some((x) => x.k === k))
      if (thieu.length || thua.length) throw new Error('Mục không khớp tên — nguồn có mà DB không: ' + JSON.stringify(thieu) + ' · DB có mà nguồn không: ' + JSON.stringify(thua))
      let doi = 0
      for (const { k, m } of nguonMuc) {
        const r = trongDb.get(k)
        if (r.noi_dung === m.noi_dung) continue
        await db.query(`update tai_lieu_phan set noi_dung = $2 where id = $1 and loai_phan = 'van_ban'`, [r.id, m.noi_dung]); doi++
        console.log('  sửa:', k)
      }
      if (doi) await db.query('update tai_lieu set updated_at = now() where id = $1', [tl[0].id])
      await db.query('commit'); console.log(`\n✔ Đã cập nhật ${doi} mục (tài liệu ${tl[0].id}).`)
    } catch (e) { await db.query('rollback'); console.error('❌ ĐÃ ROLLBACK:', e.message); process.exitCode = 1 } finally { await db.end() }
    process.exit()
  }
  if (THEM_PHAN) {
    try {
      await db.query('begin')
      const tl = (await db.query(`select id from tai_lieu where loai = 'chuyen_de' and ten = $1 and mon = $2 and khoi = $3 for update`, [TEN, MON, KHOI])).rows
      if (tl.length !== 1) throw new Error(`Cần đúng 1 tài liệu "${TEN}", đang có ${tl.length}`)
      const id = tl[0].id
      const phanDb = (await db.query(`select id, tieu_de from tai_lieu_phan where tai_lieu_id = $1 and loai_phan = 'buoi'`, [id])).rows
      const mucDb = (await db.query(`select b.tieu_de phan, p.tieu_de, p.noi_dung from tai_lieu_phan p join tai_lieu_phan b on b.id = p.cha_id where p.tai_lieu_id = $1 and p.loai_phan = 'van_ban'`, [id])).rows
      const lech = []
      for (const p of phans.filter((p) => phanDb.some((b) => b.tieu_de === p.tieu_de))) {
        const trongDb = mucDb.filter((r) => r.phan === p.tieu_de)
        if (trongDb.length !== p.muc.length) lech.push(`${p.tieu_de}: DB ${trongDb.length} mục, nguồn ${p.muc.length}`)
        for (const m of p.muc) { const r = trongDb.find((x) => x.tieu_de === m.tieu_de); if (!r || r.noi_dung !== m.noi_dung) lech.push(`${p.tieu_de} ‖ ${m.tieu_de}`) }
      }
      const thuaDb = phanDb.filter((b) => !phans.some((p) => p.tieu_de === b.tieu_de)).map((b) => b.tieu_de)
      if (lech.length || thuaDb.length) throw new Error('Phần đã có lệch nguồn (dùng --cap-nhat trước): ' + JSON.stringify(lech) + ' · Phần trong DB không có ở nguồn: ' + JSON.stringify(thuaDb))
      const moi = phans.filter((p) => !phanDb.some((b) => b.tieu_de === p.tieu_de))
      if (!moi.length) throw new Error('Không có Phần mới nào để thêm.')
      let tt = +(await db.query('select coalesce(max(thu_tu), -1) + 1 n from tai_lieu_phan where tai_lieu_id = $1', [id])).rows[0].n, soMuc = 0
      for (const p of moi) {
        const b = (await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [id, tt++, p.tieu_de])).rows[0].id
        for (const m of p.muc) {
          await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id, tieu_de, noi_dung, hien_lt) values ($1, $2, 'van_ban', $3, $4, $5, false)`, [id, tt++, b, m.tieu_de, m.noi_dung])
          soMuc++
        }
        console.log('  thêm:', p.tieu_de, '—', p.muc.length, 'mục')
      }
      const dem = (await db.query(`select count(*) filter (where loai_phan = 'buoi') phan, count(*) filter (where loai_phan = 'van_ban') muc from tai_lieu_phan where tai_lieu_id = $1`, [id])).rows[0]
      const tongMuc = phans.reduce((a, p) => a + p.muc.length, 0)
      if (+dem.phan !== phans.length || +dem.muc !== tongMuc) throw new Error('Số dòng sau khi ghi không khớp nguồn: ' + JSON.stringify(dem))
      await db.query('update tai_lieu set updated_at = now() where id = $1', [id])
      await db.query('commit'); console.log(`\n✔ Đã thêm ${moi.length} Phần, ${soMuc} mục vào tài liệu ${id} (tổng ${dem.phan} Phần, ${dem.muc} mục).`)
    } catch (e) { await db.query('rollback'); console.error('❌ ĐÃ ROLLBACK:', e.message); process.exitCode = 1 } finally { await db.end() }
    process.exit()
  }
  try {
    await db.query('begin')
    const co = (await db.query(`select id from tai_lieu where loai = 'chuyen_de' and ten = $1 and mon = $2 and khoi = $3`, [TEN, MON, KHOI])).rows
    if (co.length) throw new Error(`Đã có tài liệu "${TEN}" (${co[0].id}) — không ghi lần hai. Sửa nội dung thì sửa trên builder Chuyên đề.`)
    const tl = (await db.query(
      `insert into tai_lieu (loai, ten, mon, khoi, ban_do, cau_hinh) values ('chuyen_de', $1, $2, $3, 'moi', $4::jsonb) returning id`, [TEN, MON, KHOI, JSON.stringify({ hienHS: !!hienHS })])).rows[0].id
    let tt = 0, soMuc = 0
    for (const p of phans) {
      const b = (await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl, tt++, p.tieu_de])).rows[0].id
      for (const m of p.muc) {
        await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id, tieu_de, noi_dung, hien_lt) values ($1, $2, 'van_ban', $3, $4, $5, false)`, [tl, tt++, b, m.tieu_de, m.noi_dung])
        soMuc++
      }
    }
    const dem = (await db.query(`select count(*) filter (where loai_phan = 'buoi') phan, count(*) filter (where loai_phan = 'van_ban') muc from tai_lieu_phan where tai_lieu_id = $1`, [tl])).rows[0]
    if (+dem.phan !== phans.length || +dem.muc !== soMuc) throw new Error('Số dòng ghi không khớp: ' + JSON.stringify(dem))
    await db.query('commit')
    console.log(`\n✔ ĐÃ GHI tài liệu ${tl}: ${dem.phan} Phần, ${dem.muc} mục, ${hienHS ? 'bật' : 'CHƯA bật'} hiện trên app học sinh.`)
  } catch (e) { await db.query('rollback'); console.error('❌ ĐÃ ROLLBACK:', e.message); process.exitCode = 1 } finally { await db.end() }
}
