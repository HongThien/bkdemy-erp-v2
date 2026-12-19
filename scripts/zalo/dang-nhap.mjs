// Đăng nhập nick phụ bằng QR (người quét bằng điện thoại của nick). Chạy lại khi trang xem báo "cần đăng nhập".
import { join } from 'node:path'
import { spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { THU_MUC, goi } from './chung.mjs'
import { dangNhapQR } from './zalo.mjs'

const tepQR = join(THU_MUC, 'qr.png')
const NOI = {
  qr: () => { console.log(`\nMã QR: ${tepQR}\nMở Zalo trên điện thoại CỦA NICK PHỤ → quét mã → xác nhận.`); if (process.platform === 'win32') spawn('explorer.exe', [tepQR], { detached: true, stdio: 'ignore' }).unref() },
  het_han: () => console.log('Mã hết hạn, đang lấy mã mới…'),
  da_quet: (ten) => console.log(`Đã quét bằng nick "${ten}". Bấm xác nhận trên điện thoại.`),
  tu_choi: () => console.log('Điện thoại đã từ chối đăng nhập.'),
}
try {
  const z = await dangNhapQR({ tepQR, khi: (s, x) => NOI[s](x) })
  const ds = await z.nhom()
  await goi('fn_zl_ghi_nhom', { p_nhom: ds })
  console.log(`\n✔ Đăng nhập xong. Nick đang ở ${ds.length} nhóm (tất cả đang TẮT theo dõi):`)
  for (const g of ds) console.log(`   · ${g.ten} (${g.so_thanh_vien ?? '?'} người)`)
  console.log('\nTiếp theo: npm run chay, rồi bật nhóm cần theo dõi ở http://127.0.0.1:5199')
  process.exitCode = 0
} catch (e) { console.error('\n✗ Không đăng nhập được:', e.message); process.exitCode = 1 }
finally { rmSync(tepQR, { force: true }); setTimeout(() => process.exit(), 300) }
