// Chạy cả ba: máy nghe + máy đọc + trang xem. Tiến trình nào chết thì dựng lại sau 1 phút (trừ khi cần người quét QR).
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { log } from './chung.mjs'
const con = new Set()
function dung(tep) {
  const p = spawn(process.execPath, [fileURLToPath(new URL(tep, import.meta.url))], { stdio: 'inherit', windowsHide: true })
  con.add(p)
  p.on('exit', (ma) => {
    con.delete(p)
    if (tep === './nghe.mjs' && ma === 3) return log('⛔ Máy nghe dừng: chạy "npm run dang-nhap" để quét lại QR, rồi chạy lại "npm run chay".')
    log(`${tep} dừng (mã ${ma}), dựng lại sau 1 phút`); setTimeout(() => dung(tep), 60_000)
  })
}
for (const t of ['./nghe.mjs', './doc.mjs', './xem.mjs']) dung(t)
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { for (const p of con) p.kill(); process.exit(0) })
