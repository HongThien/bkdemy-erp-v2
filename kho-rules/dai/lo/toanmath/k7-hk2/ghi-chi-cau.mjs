// ghi-chi-cau.mjs — ĐẨY CÂU KHÔNG CẦN HÌNH của một lô K7 vào kho TRƯỚC, chưa dựng đề (Thùy 01/12: "câu có hình tạm gác lại, đẩy các câu khác vào kho trước").
//   node kho-rules/dai/lo/toanmath/k7-hk2/ghi-chi-cau.mjs <LÔ>          chạy thử — mỗi đề một transaction rồi ROLLBACK
//   node kho-rules/dai/lo/toanmath/k7-hk2/ghi-chi-cau.mjs <LÔ> --ghi    ghi thật, tuần tự từng đề; giữ khoá <BK_LV>/ghi.lock suốt lượt
// Vì sao: hình của lô (hình cắt + hình vẽ) chỉ có ở máy nhà, chưa đẩy lên kho ⇒ ở máy công ty cổng chặn cả đề. Lượt này:
//   cổng `--bo-cau-thieu-hinh` (bỏ câu thiếu tệp hình khỏi de.json) → `ghi.mjs --chi-cau` (chỉ chèn câu; trường dang= ⇒ ĐỀ XUẤT dạng).
// Sau này có hình: chạy `ghi-batch.sh <LÔ> 7` như thường — câu đã vào kho được nhận là trùng nội dung, đề trỏ về câu cũ; câu có hình vào mới.
// Chỉ lấy tệp có <MA>.soat.md "KẾT LUẬN: ĐẠT"; bỏ đề đã ghi trọn (batch/<LÔ>/da-ghi.json) và đề đã đẩy câu (sổ chi-cau-<LÔ>.json).
// Sổ kết quả (theo git): kho-rules/dai/lo/toanmath/k7-hk2/chi-cau-<LÔ>.json — mã câu đã cấp + câu bị bỏ vì thiếu hình, để máy nhà biết còn thiếu gì.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs'
import path from 'node:path'
const [LO, ...co] = process.argv.slice(2); const GHI = co.includes('--ghi'); const KHOI = '7'
if (!/^B\d{3}$/.test(LO || '')) { console.error('Dùng: ghi-chi-cau.mjs <LÔ, vd B076> [--ghi]'); process.exit(2) }
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const REPO = path.resolve(HERE, '../../../../..'); process.chdir(REPO)
const BKLV = process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'; const LVG = `${BKLV}/de-thi/toanmath/${LO}`
const BD = `kho-rules/dai/lo/toanmath/batch/${LO}`
const chay = (a) => { try { return { ok: true, ra: execFileSync('node', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 }) } } catch (e) { return { ok: false, ra: (e.stdout || '') + (e.stderr || '') } } }
const daGhiTron = existsSync(`${BD}/da-ghi.json`) ? JSON.parse(readFileSync(`${BD}/da-ghi.json`, 'utf8')) : {}
const fSo = path.join(HERE, `chi-cau-${LO}.json`); const so = existsSync(fSo) ? JSON.parse(readFileSync(fSo, 'utf8')) : {}

const cb = chay(['kho-rules/dai/lo/toanmath/chuan-bi-batch.mjs', LO]); if (!cb.ok) { console.error('❌ chuẩn bị lô lỗi:\n' + cb.ra.slice(0, 600)); process.exit(1) }
const LOCK = path.join(BKLV, 'ghi.lock')
if (GHI) writeFileSync(LOCK, `ghi-chi-cau ${LO} ${new Date().toISOString()}\n`, { flag: 'wx' }) // phiên khác đang ghi ⇒ ném lỗi, không ghi
const tong = { de: 0, moi: 0, trung: 0, bo: 0, loi: 0 }
try {
  for (const f of readdirSync(BD).filter((x) => new RegExp(`^${LO}-\\d\\d\\.soan\\.md$`).test(x)).sort()) {
    const MA = f.replace('.soan.md', ''), LV = `${LVG}/${MA}`, SOAN = `${BD}/${f}`
    if (daGhiTron[MA]) { console.log(`· ${MA} đề đã ghi trọn trước (${daGhiTron[MA]})`); continue }
    if (so[MA]?.ghi) { console.log(`· ${MA} đã đẩy câu ${so[MA].luc} (${so[MA].moi} mới)`); continue }
    const soat = existsSync(`${BD}/${MA}.soat.md`) ? readFileSync(`${BD}/${MA}.soat.md`, 'utf8') : ''
    if (!/KẾT LUẬN:\**\s*ĐẠT/.test(soat)) { console.log(`⏸ ${MA}: soát chưa ĐẠT / thiếu biên bản`); continue }
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]|\t|\n(otin|abla|ewline|eq\b|eg\b)/.test(readFileSync(SOAN, 'utf8'))) { console.log(`❌ ${MA}: tệp soạn có ký tự điều khiển / lệnh \\n… bị tách dòng`); tong.loi++; continue }
    const cg = chay(['scripts/kho/de-thi/dung-de-tu-soan.mjs', SOAN, '--lam-viec', LV, '--khoi', KHOI, '--bo-cau-thieu-hinh'])
    if (!cg.ok) { console.log(`❌ ${MA} cổng: ${cg.ra.split('\n').filter((l) => /❌|^  P/.test(l)).slice(0, 3).join(' | ')}`); tong.loi++; continue }
    const dang = (cg.ra.match(/dạng từ tệp soạn: [^\n]*/) || [''])[0]
    const bo = JSON.parse(readFileSync(`${LV}/bo-thieu-hinh.json`, 'utf8'))
    const de = JSON.parse(readFileSync(`${LV}/de.json`, 'utf8')); if (!de.cau.length) { console.log(`⏸ ${MA}: không còn câu nào sau khi bỏ câu thiếu hình`); continue }
    const g = chay(['--env-file=.env', 'scripts/kho/de-thi/ghi.mjs', LV, '--chi-cau', ...(GHI ? ['--ghi'] : [])])
    const tk = g.ra.match(/câu mới (\d+) · trùng câu đã có (\d+) · ở dạng chờ (\d+)/)
    const maLine = g.ra.split('\n').find((l) => l.startsWith('{"ma_cau"'))
    if (!g.ok || !tk || !maLine || !(GHI ? /✔ Đã ghi câu\./ : /Đã ROLLBACK/).test(g.ra)) { console.log(`❌ ${MA} ghi: ${g.ra.split('\n').filter((l) => /❌|✘|LỖI|lỗi|Error|thiếu|không/.test(l)).slice(0, 3).join(' | ').slice(0, 400)}`); tong.loi++; continue }
    const ma = JSON.parse(maLine).ma_cau.map((x) => x.ma); const soDang = de.cau.filter((q) => q.dang_bai).length
    tong.de++; tong.moi += +tk[1]; tong.trung += +tk[2]; tong.bo += bo.length
    console.log(`${GHI ? '✔' : '○'} ${MA} | ${de.cau.length} câu vào (Đại ${de.cau.filter((q) => q.kho === 'dai').length} · Hình ${de.cau.filter((q) => q.kho === 'hinh_hoc').length}) · mới ${tk[1]} · trùng ${tk[2]} · có dạng ${soDang} · bỏ vì thiếu hình ${bo.length}${dang ? '' : ''}`)
    if (GHI) { so[MA] = { ghi: true, luc: new Date().toISOString().slice(0, 16), ten: de.ten, moi: +tk[1], trung: +tk[2], co_dang: soDang, ma_cau: ma, bo_thieu_hinh: bo.map((b) => `${b.nhan} [${b.kho}] ${b.thieu.join(', ')}`) }; writeFileSync(fSo, JSON.stringify(so, null, 1)) }
  }
} finally { if (GHI) unlinkSync(LOCK) }
console.log(`${GHI ? 'ĐÃ GHI' : 'THỬ (rollback)'} ${LO}: ${tong.de} đề · câu mới ${tong.moi} · trùng ${tong.trung} · bỏ vì thiếu hình ${tong.bo} · đề lỗi ${tong.loi}`)
process.exitCode = tong.loi ? 1 : 0
