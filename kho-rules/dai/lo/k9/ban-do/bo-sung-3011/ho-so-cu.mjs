// ho-so-cu.mjs — CHỈ ĐỌC DB (begin read only), không ghi repo. Cho các dạng K9 nhánh Toán CÒN THIẾU theo cổng B3 (có mô tả, thiếu lý thuyết / ví dụ):
// thêm vào hồ sơ bdm/k9/<NDB>.md (đã dựng lại bằng ho-so-k9.mjs) hai nguồn thật: (a) câu trong kho đang GÁN vào dạng (dai_bdm_gan_cau) có lời giải,
// (b) câu đề thi / đề cương K9 trong tệp soạn có dang=<mã>. In danh sách dạng + ghi bdm/k9hk2/ds-dang-cu.json.
//   (chạy từ thư mục Repo)  node C:/Users/WBPC/bk-kho-lam-viec/bdm/k9hk2/ho-so-cu.mjs
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const REPO = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2'; const HS = 'C:/Users/WBPC/bk-kho-lam-viec/bdm/k9'
const pg = createRequire(path.join(REPO, 'package.json'))('pg')
const env = Object.fromEntries(fs.readFileSync(path.join(REPO, '.env'), 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect(); await c.query('begin read only')
const q = async (s, p = []) => (await c.query(s, p)).rows
const co = (x) => (x ?? '').trim() !== ''
const dich = await q(`select d.id, d.ten, d.mo_ta, d.ly_thuyet, d.vi_du, d.thu_tu d_tt, n.id nhom, n.ten nhom_ten, n.ly_thuyet nhom_lt, n.thu_tu n_tt, cd.id cde, cd.ten chu_de, cd.thu_tu cd_tt, ch.ten chuyen_de, o.thu_tu o_tt
  from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id=d.nhom_id join dai_bdm_chu_de cd on cd.id=n.chu_de_id join dai_bdm_chuyen_de ch on ch.id=n.chuyen_de_id
  left join dai_bdm_o o on o.chu_de_id=n.chu_de_id and o.chuyen_de_id=n.chuyen_de_id
  where cd.khoi='9' and cd.nhanh='toan' order by cd.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`)
const thieu = dich.filter((d) => co(d.mo_ta) && ((!co(d.ly_thuyet) && !co(d.nhom_lt)) || !co(d.vi_du)))
const khongMoTa = dich.filter((d) => !co(d.mo_ta)).map((d) => d.id)
// (b) tệp soạn K9
const cauSoan = {}
const bj = JSON.parse(fs.readFileSync(path.join(REPO, 'kho-rules/dai/lo/toanmath/batch.json'), 'utf8'))
const K9 = bj.filter((b) => (b.bai[0]?.files?.[0] || '').startsWith('K9')).map((b) => b.ma)
for (const B of K9) {
  const dir = path.join(REPO, 'kho-rules/dai/lo/toanmath/batch', B); if (!fs.existsSync(dir)) continue
  for (const f of fs.readdirSync(dir).filter((f) => /^B\d+-\d+\.soan\.md$/.test(f))) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n'); const ten = (s.match(/^# ĐỀ \| (.+)$/m) || [])[1] || f
    const iGc = s.search(/^## GHI CHÚ/m); const than = iGc >= 0 ? s.slice(0, iGc) : s
    for (const k of than.split(/^### /m).slice(1)) {
      const dau = k.slice(0, k.indexOf('\n')); const m = dau.match(/dang=(NDB\d+)/); if (!m) continue
      ;(cauSoan[m[1]] = cauSoan[m[1]] || []).push({ nguon: `${f.replace('.soan.md', '')} · ${ten} · ${dau.split('|')[0].trim()} · chac=${(dau.match(/chac=([^\s|]+)/) || [])[1] || ''}`, noi: k.slice(k.indexOf('\n') + 1).split(/^## /m)[0].trim() })
    }
  }
}
const MOC = '\n\n---\n## NGUỒN THẬT cho ví dụ\n'
const ra = []
for (const d of thieu) {
  const kho = await q(`select c.ma_cau, c.noi_dung, c.dap_an, c.loi_giai, c.da_duyet, g.nguon from dai_bdm_gan_cau g join dai_cau_hoi c on c.ma_cau=g.ma_cau
    where g.dang_bai_id=$1 and c.xoa_at is null and length(coalesce(c.loi_giai,''))>80 and coalesce(c.anh_de,'') = '' order by (g.nguon='nguoi') desc, c.da_duyet desc, c.ma_cau limit 4`, [d.id]).catch(async () => { await c.query('rollback'); await c.query('begin read only'); return q(`select c.ma_cau, c.noi_dung, c.dap_an, c.loi_giai, c.da_duyet, g.nguon from dai_bdm_gan_cau g join dai_cau_hoi c on c.ma_cau=g.ma_cau where g.dang_bai_id=$1 and c.xoa_at is null and length(coalesce(c.loi_giai,''))>80 order by (g.nguon='nguoi') desc, c.da_duyet desc, c.ma_cau limit 4`, [d.id]) })
  const tong = (await q(`select count(*)::int n from dai_bdm_gan_cau where dang_bai_id=$1`, [d.id]))[0].n
  const f = path.join(HS, d.id + '.md'); if (!fs.existsSync(f)) { console.log('⚠ thiếu hồ sơ', d.id); continue }
  let s = fs.readFileSync(f, 'utf8'); const i = s.indexOf(MOC); if (i >= 0) s = s.slice(0, i)
  s += MOC + `Cần soạn: ${!co(d.ly_thuyet) ? 'LÝ THUYẾT dạng (ô đang trống' + (co(d.nhom_lt) ? '; nhóm ĐÃ có lý thuyết — đọc tệp nhóm để không lặp' : '; nhóm cũng chưa có lý thuyết') + ')' : 'KHÔNG soạn lý thuyết (dạng đã có)'} · ${!co(d.vi_du) ? 'VÍ DỤ (ô đang trống)' : 'KHÔNG soạn ví dụ (dạng đã có)'}.\n`
  s += `\n### (a) Câu trong kho đang gán vào dạng này (${tong} câu; trích ${kho.length})\n`
  for (const k of kho) s += `\n**${k.ma_cau}** (gán bởi ${k.nguon}${k.da_duyet ? ', đã duyệt' : ''})\n\n\`\`\`\n${(k.noi_dung || '').slice(0, 900)}\nĐáp án: ${k.dap_an ?? ''}\nLời giải: ${(k.loi_giai || '').slice(0, 2600)}\n\`\`\`\n`
  const ds = (cauSoan[d.id] || []).slice(0, 3)
  s += `\n### (b) Câu đề thi / đề cương khối 9 đã giải và kiểm, trạm soạn đề xếp vào dạng này (${(cauSoan[d.id] || []).length} câu; trích ${ds.length})\n`
  for (const x of ds) s += `\n#### ${x.nguon}\n\n${x.noi.slice(0, 3800)}\n`
  fs.writeFileSync(f, s)
  ra.push({ id: d.id, ten: d.ten, cde: d.cde, chu_de: d.chu_de, chuyen_de: d.chuyen_de, nhom: d.nhom, nhom_ten: d.nhom_ten, can_lt: !co(d.ly_thuyet), nhom_co_lt: co(d.nhom_lt), can_vd: !co(d.vi_du), cau_kho: tong, cau_soan: (cauSoan[d.id] || []).length, mo_ta: d.mo_ta.trim().slice(0, 150) })
}
fs.writeFileSync('C:/Users/WBPC/bk-kho-lam-viec/bdm/k9hk2/ds-dang-cu.json', JSON.stringify(ra, null, 1))
let cd0 = ''
for (const r of ra) { if (r.cde !== cd0) { cd0 = r.cde; console.log(`\n# ${r.cde} ${r.chu_de}`) } console.log(`${r.id} [${r.nhom} ${r.nhom_ten.slice(0, 34)}] ${r.ten.slice(0, 62)} · ${r.can_lt ? 'LT' : '--'}${r.nhom_co_lt ? '(nhóm có)' : ''} ${r.can_vd ? 'VD' : '--'} · kho ${r.cau_kho} · soạn ${r.cau_soan}`) }
console.log(`\n${ra.length} dạng cần điền · không mô tả (bỏ qua): ${khongMoTa.join(' ')}`)
await c.query('rollback'); await c.end()
