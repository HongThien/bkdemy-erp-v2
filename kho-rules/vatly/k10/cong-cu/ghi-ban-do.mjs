// Ghi cây đề xuất (cay-v1.md) vào BẢN ĐỒ MỚI môn VẬT LÝ (vatly_bdm_*) — khối 10, chủ đề 0 · 1 · 2.
// Thùy 09/12: "ghi thẳng vào DB đi rồi giáo viên sửa trên DB". Cùng cách đã ghi khối 12 (k12/cong-cu/ghi-ban-do.mjs, 12/11).
//   chủ đề → vatly_bdm_chu_de (khoi '10') · chuyên đề → vatly_bdm_chuyen_de + ô (chu_de × chuyen_de) · nhóm → vatly_bdm_nhom · dạng → vatly_bdm_dang_bai (ten + mo_ta)
//   Mã gốc do DB cấp (LCD/LCH/LNB/LDB…), mã tạm M1.1.1… KHÔNG lưu. Không ghi câu, không ghi lý thuyết / ví dụ.
//   Nhãn [ngoài SGK] · [nâng cao] của DẠNG giữ ở đầu mô tả (người duyệt trên bản đồ cần thấy); [thí nghiệm] · [chưa có câu] và nhãn của nhóm thì bỏ.
//   Khối 10 đã có chủ đề ⇒ TỪ CHỐI (không nhân đôi, không đè việc người đã sửa).
// Chạy (từ gốc repo):  node kho-rules/vatly/k10/cong-cu/ghi-ban-do.mjs        → thử trong ROLLBACK, in số
//                      node kho-rules/vatly/k10/cong-cu/ghi-ban-do.mjs --ghi  → ghi thật (lệch số ⇒ ROLLBACK)
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'
process.loadEnvFile('.env')
const GHI = process.argv.includes('--ghi')
const KHOI = '10'
const CAY = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..', 'cay-v1.md')
const GIU_NHAN = ['ngoài SGK', 'nâng cao']

const boNhan = s => s.replace(/\s*\[[^\]]*\]/g, '').trim()
const cay = []; let cd, cdd, nh
for (const l of fs.readFileSync(decodeURIComponent(CAY), 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^## [A-Z] — (.*)/))) { cd = { ten: m[1].trim(), cdd: [] }; cay.push(cd) }
  else if (/^## /.test(l)) cd = null
  else if ((m = l.match(/^### [A-Z]\d+ (.*)/)) && cd) { cdd = { ten: boNhan(m[1]), nhom: [] }; cd.cdd.push(cdd) }
  else if ((m = l.match(/^#### [A-Z]\d+\.\d+ (.*)/)) && cd) { nh = { ten: boNhan(m[1]), dang: [] }; cdd.nhom.push(nh) }
  else if ((m = l.match(/^- [A-Z]\d+\.\d+\.\d+ (.*?) — (.*)/)) && cd) {
    const nhan = [...m[1].matchAll(/\[([^\]]+)\]/g)].map(x => x[1]).filter(t => GIU_NHAN.includes(t))
    nh.dang.push({ ten: boNhan(m[1]), mo_ta: (nhan.map(t => `[${t}] `).join('') + m[2].trim()) })
  }
  else if (/^- /.test(l) && cd) throw new Error('dòng dạng sai khuôn: ' + l.slice(0, 80))
}
const dem = { chu_de: cay.length, chuyen_de: 0, nhom: 0, dang_bai: 0 }
cay.forEach(c => c.cdd.forEach(x => { dem.chuyen_de++; x.nhom.forEach(n => { dem.nhom++; dem.dang_bai += n.dang.length }) }))
console.log('cây đọc được:', dem, '·', cay.map(c => c.ten).join(' | '))
if (!dem.chu_de || !dem.dang_bai) throw new Error('cây rỗng')

const c = new pg.Client({ connectionString: process.env.DATABASE_URL })
await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows
await c.query('begin')
try {
  const co = await q('select count(*)::int n from vatly_bdm_chu_de where khoi = $1', [KHOI])
  if (co[0].n > 0) throw new Error(`khối ${KHOI} đã có ${co[0].n} chủ đề — không ghi đè`)
  const [truoc] = await q('select (select count(*)::int from vatly_bdm_chu_de) cd, (select count(*)::int from vatly_bdm_chuyen_de) ch, (select count(*)::int from vatly_bdm_nhom) nb, (select count(*)::int from vatly_bdm_dang_bai) db')
  let i = 0
  for (const x of cay) {
    const [{ id: cdId }] = await q('insert into vatly_bdm_chu_de (khoi, ten, thu_tu) values ($1, $2, $3) returning id', [KHOI, x.ten, ++i])
    let j = 0
    for (const y of x.cdd) {
      const [{ id: chId }] = await q('insert into vatly_bdm_chuyen_de (ten) values ($1) returning id', [y.ten])
      await q('insert into vatly_bdm_o (chu_de_id, chuyen_de_id, thu_tu) values ($1, $2, $3)', [cdId, chId, ++j])
      let k = 0
      for (const n of y.nhom) {
        const [{ id: nId }] = await q('insert into vatly_bdm_nhom (chu_de_id, chuyen_de_id, ten, thu_tu) values ($1, $2, $3, $4) returning id', [cdId, chId, n.ten, ++k])
        let h = 0
        for (const d of n.dang) await q('insert into vatly_bdm_dang_bai (nhom_id, ten, mo_ta, thu_tu) values ($1, $2, $3, $4)', [nId, d.ten, d.mo_ta, ++h])
      }
    }
  }
  const [s] = await q(`select (select count(*)::int from vatly_bdm_chu_de where khoi=$1) chu_de,
      (select count(*)::int from vatly_bdm_o o join vatly_bdm_chu_de c on c.id=o.chu_de_id where c.khoi=$1) chuyen_de,
      (select count(*)::int from vatly_bdm_nhom n join vatly_bdm_chu_de c on c.id=n.chu_de_id where c.khoi=$1) nhom,
      (select count(*)::int from vatly_bdm_dang_bai d join vatly_bdm_nhom n on n.id=d.nhom_id join vatly_bdm_chu_de c on c.id=n.chu_de_id where c.khoi=$1) dang_bai`, [KHOI])
  console.log('DB sau khi ghi (khối ' + KHOI + '):', s)
  if (JSON.stringify(s) !== JSON.stringify(dem)) throw new Error('lệch số — ROLLBACK')
  const [sau] = await q('select (select count(*)::int from vatly_bdm_chu_de) cd, (select count(*)::int from vatly_bdm_chuyen_de) ch, (select count(*)::int from vatly_bdm_nhom) nb, (select count(*)::int from vatly_bdm_dang_bai) db')
  console.log('cả bảng trước → sau:', truoc, '→', sau)
  if (sau.cd - truoc.cd !== dem.chu_de || sau.ch - truoc.ch !== dem.chuyen_de || sau.nb - truoc.nb !== dem.nhom || sau.db - truoc.db !== dem.dang_bai) throw new Error('số dòng thêm không khớp cây — ROLLBACK')
  const [k12] = await q("select count(*)::int n from vatly_bdm_chu_de where khoi = '12'")
  console.log('khối 12 vẫn còn', k12.n, 'chủ đề')
  console.log(await q(`select c.id cd, c.thu_tu ct, c.ten, o.thu_tu ot, ch.id ch, ch.ten cdd,
      (select count(*)::int from vatly_bdm_nhom n where n.chu_de_id=c.id and n.chuyen_de_id=ch.id) nhom,
      (select count(*)::int from vatly_bdm_dang_bai d join vatly_bdm_nhom n on n.id=d.nhom_id where n.chu_de_id=c.id and n.chuyen_de_id=ch.id) dang
    from vatly_bdm_chu_de c join vatly_bdm_o o on o.chu_de_id=c.id join vatly_bdm_chuyen_de ch on ch.id=o.chuyen_de_id where c.khoi=$1 order by 2,4`, [KHOI]))
  console.log('dạng mẫu có nhãn:', await q(`select d.id, d.ten, left(d.mo_ta, 70) mo_ta from vatly_bdm_dang_bai d join vatly_bdm_nhom n on n.id=d.nhom_id join vatly_bdm_chu_de c on c.id=n.chu_de_id where c.khoi=$1 and d.mo_ta like '[%' order by d.id limit 3`, [KHOI]))
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ ĐÃ GHI' : '(chạy thử — đã ROLLBACK; thêm --ghi để ghi thật)')
} catch (e) { await c.query('rollback'); console.error('✖', e.message); process.exitCode = 1 }
await c.end()
