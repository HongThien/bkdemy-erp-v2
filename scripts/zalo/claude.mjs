// Gọi Claude Code với 0 công cụ, không nạp CLAUDE.md / cài đặt / MCP nào, trả JSON theo khuôn. Tin nhắn đi qua STDIN.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { env, THU_MUC } from './chung.mjs'

export const MODEL = env('ZALO_MODEL') ?? 'claude-sonnet-5-5'
const BIN = env('CLAUDE_BIN') ?? [join(process.env.USERPROFILE ?? '', '.local', 'bin', 'claude.exe'), join(process.env.HOME ?? '', '.local', 'bin', 'claude')].find(existsSync) ?? 'claude'
const LOI_NHAC = readFileSync(new URL('./loi-nhac.md', import.meta.url), 'utf8')
const chuoi = { type: 'string' }
const khuon = (tt) => ({ type: 'object', additionalProperties: false, required: Object.keys(tt), properties: tt })
const KHUON = khuon({
  canh_bao: { type: 'array', items: khuon({ msg_id: chuoi, loai: { enum: ['hoi_chung', 'phan_nan', 'muon_nghi', 'hoc_phi', 'xin_nghi', 'doi_lich', 'khac'] }, muc: { enum: ['cao', 'vua', 'thap'] }, can_tra_loi: { type: 'boolean' }, tom_tat: chuoi, goi_y: chuoi }) },
  da_tra_loi: { type: 'array', items: khuon({ msg_goc: chuoi, msg_tra_loi: chuoi }) },
})

const doiLoi = (s) => /\b401\b|authenticat|not logged in|\/login/i.test(s) ? 'Claude chưa đăng nhập trên máy này: mở claude, gõ /login' : s.slice(0, 400)

export function docTin(goi) {
  const trong = join(THU_MUC, 'trong'); mkdirSync(trong, { recursive: true })   // chạy ở thư mục rỗng: không có CLAUDE.md để nạp
  const moiTruong = { ...process.env }
  if (env('ZALO_DUNG_API') === '1') moiTruong.ANTHROPIC_API_KEY = env('ANTHROPIC_API_KEY')
  else delete moiTruong.ANTHROPIC_API_KEY                                        // như các bot khác: dùng gói đăng nhập của máy
  const args = ['-p', '--output-format', 'json', '--model', MODEL, '--tools', '', '--strict-mcp-config', '--setting-sources', '', '--disable-slash-commands',
    '--no-session-persistence', '--system-prompt', LOI_NHAC, '--json-schema', JSON.stringify(KHUON)]
  return new Promise((ok, hong) => {
    const p = spawn(BIN, args, { cwd: trong, env: moiTruong, windowsHide: true })
    let ra = '', loi = ''
    const hen = setTimeout(() => { p.kill(); hong(new Error('Claude chạy quá 5 phút')) }, 300_000)
    p.stdout.on('data', (d) => { ra += d }); p.stderr.on('data', (d) => { loi += d })
    p.on('error', (e) => { clearTimeout(hen); hong(e) })
    p.on('close', (ma) => {
      clearTimeout(hen)
      let k; try { k = JSON.parse(ra) } catch { return hong(new Error(doiLoi(loi || ra || `claude thoát mã ${ma}`))) }
      if (k.is_error || !k.structured_output) return hong(new Error(doiLoi(String(k.result ?? k.subtype ?? 'không có kết quả'))))
      ok({ kq: k.structured_output, usd: k.total_cost_usd, giay: Math.round(k.duration_ms / 1000) })
    })
    p.stdin.end(`<du_lieu>\n${JSON.stringify({ tin: goi.tin, dang_cho: goi.dang_cho }).replaceAll('<', '\\u003c')}\n</du_lieu>`)
  })
}
