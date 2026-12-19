// TRANG XEM của bản thử — chỉ mở được trên chính máy này (127.0.0.1). Chữ phụ huynh luôn vào trang bằng textContent, không bao giờ thành HTML.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { goi as goiDb, env, log } from './chung.mjs'

export const CONG = Number(env('ZALO_CONG') ?? 5199)
const VAI = ['phu_huynh', 'nhan_su', 'hoc_sinh', 'khac']
const VIEC = {   // tên việc trên trang → [hàm DB, dựng tham số]; ngoài danh sách này không gọi được gì
  bang: ['fn_zl_bang', () => ({})],
  tin: ['fn_zl_tin_nhom', (x) => ({ p_group: String(x.group_id) })],
  theo_doi: ['fn_zl_dat_theo_doi', (x) => ({ p_group: String(x.group_id), p_bat: x.bat === true })],
  vai: ['fn_zl_dat_vai', (x) => { if (!VAI.includes(x.vai)) throw new Error('vai lạ'); return { p_uid: String(x.uid), p_vai: x.vai } }],
  cham: ['fn_zl_cham', (x) => ({ p_id: String(x.id), p_dung: x.dung === true })],
  bo_sot: ['fn_zl_bo_sot', (x) => ({ p_group: String(x.group_id), p_msg: String(x.msg_id) })],
}

export function taoMay({ goi = goiDb, cong = CONG } = {}) {
  const the = randomBytes(24).toString('hex')   // thẻ ngẫu nhiên mỗi lần chạy: trang web khác trong cùng trình duyệt không gọi ké được
  const trang = readFileSync(new URL('./trang.html', import.meta.url), 'utf8').replace('__THE__', the)
  return createServer(async (req, res) => {
    const tra = (ma, than, kieu = 'application/json') => res.writeHead(ma, { 'content-type': `${kieu}; charset=utf-8`, 'cache-control': 'no-store', 'x-frame-options': 'DENY',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'" }).end(than)
    if (![`127.0.0.1:${cong}`, `localhost:${cong}`].includes(req.headers.host)) return tra(403, '{}')
    if (req.method === 'GET' && req.url === '/') return tra(200, trang, 'text/html')
    if (req.method !== 'POST' || !req.url.startsWith('/viec/')) return tra(404, '{}')
    if (req.headers['x-the'] !== the) return tra(403, '{}')
    const ten = req.url.slice(6)
    if (!Object.hasOwn(VIEC, ten)) return tra(404, '{}')
    try {
      let than = ''
      for await (const d of req) { than += d; if (than.length > 10_000) return tra(413, '{}') }
      const [ham, ts] = VIEC[ten]
      tra(200, JSON.stringify((await goi(ham, ts(JSON.parse(than || '{}')))) ?? null))
    } catch (e) { tra(500, JSON.stringify({ loi: e.message })) }
  })
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) taoMay().listen(CONG, '127.0.0.1', () => log(`trang xem: http://127.0.0.1:${CONG}`))
