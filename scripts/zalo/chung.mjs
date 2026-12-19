// Phần dùng chung: cấu hình, kết nối DB, ghi log. Đọc .env.local của repo (cùng tệp với các bot khác).
import { readFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'
import { createClient } from '@supabase/supabase-js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const raw = (() => { try { return readFileSync(join(root, '.env.local'), 'utf8') } catch { return '' } })()
export const env = (k) => raw.match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '') ?? process.env[k]

// Phiên đăng nhập Zalo nằm NGOÀI repo: ai có tệp này là vào được nick.
export const THU_MUC = env('ZALO_THU_MUC') ?? join(homedir(), '.bk-zalo')
export const TEP_PHIEN = join(THU_MUC, 'phien.json')
export const taoThuMuc = () => mkdirSync(THU_MUC, { recursive: true, mode: 0o700 })

export const log = (...a) => console.log(new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }), ...a)
export const cho = (ms) => new Promise((r) => setTimeout(r, ms))

let svc
export async function goi(ham, thamSo = {}) {
  if (!svc) {
    const url = env('VITE_SUPABASE_URL'), khoa = env('SUPABASE_SERVICE_ROLE')
    if (!url || !khoa) throw new Error('Thiếu VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE trong .env.local')
    svc = createClient(url, khoa, { auth: { persistSession: false } })
  }
  const { data, error } = await svc.rpc(ham, thamSo)
  if (error) throw new Error(`${ham}: ${error.message}`)
  return data
}
export const nhip = (ma, trangThai, ghiChu = null) =>
  goi('fn_zl_nhip', { p_ma: ma, p_trang_thai: trangThai, p_ghi_chu: ghiChu }).catch((e) => log('không ghi được nhịp:', e.message))
