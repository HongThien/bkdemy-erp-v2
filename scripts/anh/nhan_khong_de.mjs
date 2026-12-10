// ĐẶT TÊN ĐIỂM KHÔNG ĐÈ ĐƯỜNG (Thùy 05/12: "đường thẳng không được đè lên tên điểm, phải căn chỉnh tên điểm").
//
// Hai phần:
//  1. `boHinh()` — dựng hình theo cảnh: mọi đoạn, đường tròn, cung, điểm được GHI NHẬN hình học; tên điểm KHÔNG đặt tay mà
//     được bộ giải chọn chỗ: thử lần lượt 16 hướng × 3 khoảng cách quanh điểm, ưu tiên hướng gợi ý (mặc định: hướng ra xa tâm hình),
//     lấy chỗ đầu tiên mà khung chữ không cắt đường nào, không chạm điểm nào, không chồng tên khác và nằm trong khung hình.
//  2. `kiemSvg(svg)` — kiểm một SVG BẤT KỲ (kể cả hình vẽ tay cũ): đọc <line>, <polyline>, <polygon>, <rect>, <circle>, <path> (M/L/A),
//     <text>; báo mọi tên điểm có khung chữ cắt đường. Dùng làm cổng: hình nào còn đè thì không đưa vào tài liệu.
//
// Khung chữ ước theo phông Times nghiêng: chữ hoa ≈ 0,68 cỡ chữ, chữ thường ≈ 0,5, dấu phẩy trên ≈ 0,28; cao 0,72 cỡ chữ trên đường chân, 0,18 dưới.

const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const khungChu = (x, y, t, co) => ({ x0: x, y0: y - co * 0.72, x1: x + BE_RONG(t, co), y1: y + co * 0.18 })

// ── hình học cơ bản ──
const catDoan = (a, b, c, d) => {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]))
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b)
}
const trongKhung = (p, k) => p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1
export function doanCatKhung(a, b, k, dem = 1.5) {
  const r = { x0: k.x0 - dem, y0: k.y0 - dem, x1: k.x1 + dem, y1: k.y1 + dem }
  if (trongKhung(a, r) || trongKhung(b, r)) return true
  const g = [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]
  return [0, 1, 2, 3].some((i) => catDoan(a, b, g[i], g[(i + 1) % 4]))
}
const khungChong = (a, b, dem = 1) => !(a.x1 + dem < b.x0 || b.x1 + dem < a.x0 || a.y1 + dem < b.y0 || b.y1 + dem < a.y0)
const lay = (c, r, t0, t1, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
const thanhDoan = (ds) => ds.slice(1).map((p, i) => [ds[i], p])

// Chuyển cung SVG (điểm đầu, rx, cờ, điểm cuối) sang tâm + góc — công thức chuẩn của SVG (chỉ hỗ trợ rx = ry, không xoay).
function cungSvg(p1, r, lon, chieu, p2) {
  const [x1, y1] = p1, [x2, y2] = p2
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2
  let rr = r; const l = (dx * dx + dy * dy) / (r * r); if (l > 1) rr = r * Math.sqrt(l)
  const s = (lon === chieu ? -1 : 1) * Math.sqrt(Math.max(0, (rr * rr - dx * dx - dy * dy) / (dx * dx + dy * dy)))
  const cx = s * dy + (x1 + x2) / 2, cy = -s * dx + (y1 + y2) / 2
  let t1 = Math.atan2(y1 - cy, x1 - cx), t2 = Math.atan2(y2 - cy, x2 - cx)
  if (chieu === 1 && t2 < t1) t2 += 2 * Math.PI
  if (chieu === 0 && t2 > t1) t2 -= 2 * Math.PI
  return thanhDoan(lay([cx, cy], rr, t1, t2))
}

// ── 1. DỰNG HÌNH THEO CẢNH ──
export function boHinh({ mau = '#1f3a5f', co: coGoc = 15 } = {}) {
  const ve = [], doanHoc = [], diemHoc = [], nhan = []
  const f = (n) => n.toFixed(1)
  const h = {
    doan(p, q, { mau: m = mau, dut = false, day = 1.8 } = {}) {
      ve.push(`<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${m}" stroke-width="${day}"${dut ? ' stroke-dasharray="6 4"' : ''}/>`)
      doanHoc.push([p, q]); return h
    },
    duongTron(c, r, { mau: m = mau, dut = false, day = 1.6 } = {}) {
      ve.push(`<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="none" stroke="${m}" stroke-width="${day}"${dut ? ' stroke-dasharray="6 4"' : ''}/>`)
      doanHoc.push(...thanhDoan(lay(c, r, 0, 2 * Math.PI, 72))); return h
    },
    // Cung từ góc t0 đến t1 (radian, toạ độ màn hình: y hướng xuống).
    cung(c, r, t0, t1, { mau: m = mau, day = 2 } = {}) {
      const ds = lay(c, r, t0, t1, 60)
      ve.push(`<polyline points="${ds.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" fill="none" stroke="${m}" stroke-width="${day}"/>`)
      doanHoc.push(...thanhDoan(ds)); return h
    },
    // Đường gấp khúc / đường cong cho qua dãy điểm (đồ thị hàm, elip vẽ bằng điểm…) — được ghi nhận như đoạn, tên điểm tránh nó.
    duong(ds, { mau: m = mau, dut = false, day = 1.8, kin = false } = {}) {
      const pts = kin ? [...ds, ds[0]] : ds
      ve.push(`<polyline points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" fill="none" stroke="${m}" stroke-width="${day}" stroke-linejoin="round"${dut ? ' stroke-dasharray="6 4"' : ''}/>`)
      doanHoc.push(...thanhDoan(pts)); return h
    },
    // Vùng tô (nền) — KHÔNG phải vật cản cho tên điểm. Gọi TRƯỚC các nét để nằm dưới.
    vung(ds, { to = '#cfe3f7', mo = 1 } = {}) {
      ve.push(`<polygon points="${ds.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}" fill="${to}" fill-opacity="${mo}" stroke="none"/>`); return h
    },
    // Mũi tên p → q (vectơ, trục toạ độ).
    mui(p, q, { mau: m = mau, day = 1.8, dau = 9, dut = false } = {}) {
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], n = [-u[1], u[0]]
      const goc = [q[0] - u[0] * dau, q[1] - u[1] * dau]
      ve.push(`<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(goc[0] + u[0] * 2)}" y2="${f(goc[1] + u[1] * 2)}" stroke="${m}" stroke-width="${day}"${dut ? ' stroke-dasharray="6 4"' : ''}/>`)
      ve.push(`<polygon points="${f(q[0])},${f(q[1])} ${f(goc[0] + n[0] * dau * 0.38)},${f(goc[1] + n[1] * dau * 0.38)} ${f(goc[0] - n[0] * dau * 0.38)},${f(goc[1] - n[1] * dau * 0.38)}" fill="${m}"/>`)
      const t1 = [goc[0] + n[0] * dau * 0.38, goc[1] + n[1] * dau * 0.38], t2 = [goc[0] - n[0] * dau * 0.38, goc[1] - n[1] * dau * 0.38]
      doanHoc.push([p, q], [q, t1], [t1, t2], [t2, q]); return h
    },
    vuong(p, u, v, k = 7) { // dấu góc vuông tại p theo hai hướng đơn vị u, v
      const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
      ve.push(`<polyline points="${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])}" fill="none" stroke="${mau}" stroke-width="1.2"/>`)
      doanHoc.push([a, b], [b, c]); return h
    },
    // Điểm + tên. huong = góc ưu tiên (độ, 0 = phải, 90 = lên); bỏ trống ⇒ hướng ra xa tâm hình.
    diem(p, ten, { mau: m = mau, huong = null, nghieng = true } = {}) {
      ve.push(`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="2.8" fill="${m}"/>`)
      diemHoc.push(p)
      if (ten) nhan.push({ p, ten, m, huong, nghieng }); return h
    },
    // Tên đứng một mình (không chấm điểm), vd tên tia "x", "y" ở đầu tia.
    ten(p, ten, { mau: m = mau, huong = null, nghieng = true } = {}) { nhan.push({ p, ten, m, huong, nghieng }); return h },
    // Xuất SVG. khung = [x0, y0, rộng, cao]; tam = điểm làm gốc cho "hướng ra xa".
    // coChu (tuỳ chọn) = cỡ tên điểm cho RIÊNG hình này: hình có khung rộng bị co nhỏ khi in cùng bề ngang ⇒ tên điểm phải to theo (Thùy 06/12).
    svg(khung, rong, tam, coChu) {
      const co = coChu ?? coGoc
      const [vx, vy, vw, vh] = khung
      const daDat = [], chu = []
      // Chấm của CHÍNH điểm được đặt tên: chỉ cấm chữ đè lên chấm (lề 1 px), không cấm đứng sát — bản đầu coi nó là vật cản lề 3,5 px
      // nên mọi chỗ sát điểm bị loại, tên bị đẩy xa (Thùy 05/12: "tên điểm C cách vị trí điểm C quá xa").
      const vatCan = (k, p) => doanHoc.some(([a, b]) => doanCatKhung(a, b, k)) || trongKhung(p, { x0: k.x0 - 1, y0: k.y0 - 1, x1: k.x1 + 1, y1: k.y1 + 1 })
        || diemHoc.some((d) => (d[0] !== p[0] || d[1] !== p[1]) && trongKhung(d, { x0: k.x0 - 3.5, y0: k.y0 - 3.5, x1: k.x1 + 3.5, y1: k.y1 + 3.5 })) || daDat.some((o) => khungChong(o, k))
      const trongHinh = (k) => k.x0 >= vx + 1 && k.y0 >= vy + 1 && k.x1 <= vx + vw - 1 && k.y1 <= vy + vh - 1
      // Chỗ vừa chật: nếu cỡ chữ đang dùng không có chỗ trống, thử NHỎ DẦN riêng tên đó (tối đa còn 70%) trước khi phải đặt tạm (06/12).
      const timCho = (n, c) => {
        const w = BE_RONG(n.ten, c), hc = c * 0.9
        const goc0 = n.huong != null ? n.huong * Math.PI / 180
          : Math.atan2(-(n.p[1] - tam[1]), n.p[0] - tam[0]) || -Math.PI / 2
        let itNhat = null
        for (const kc of [2, 4, 6, 8, 11, 14, 18, 23, 28, 34]) { // ưu tiên chỗ GẦN điểm nhất, rồi mới tới hướng
          for (let i = 0; i < 32; i++) {
            const lech = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 16   // 0, +11,25°, −11,25°, +22,5°…
            const g = goc0 + lech, u = [Math.cos(g), -Math.sin(g)]
            const cx = n.p[0] + u[0] * (kc + w / 2 * Math.abs(u[0]) + 1), cy = n.p[1] + u[1] * (kc + hc / 2 * Math.abs(u[1]) + 1)
            const x = cx - w / 2, y = cy + hc / 2 - c * 0.18
            const k = khungChu(x, y, n.ten, c)
            if (!trongHinh(k)) continue
            if (!vatCan(k, n.p)) return { tot: { x, y, k, c } }
            if (!itNhat) itNhat = { x, y, k, c }
          }
        }
        return { itNhat }
      }
      for (const n of nhan) {
        let tot = null, itNhat = null
        for (const he of [1, 0.9, 0.8, 0.7]) {
          const c = co * he; if (he < 1 && c < coGoc * 0.95) break
          const r = timCho(n, c); if (!itNhat) itNhat = r.itNhat
          if (r.tot) { tot = r.tot; break }
        }
        const chon = tot ?? itNhat ?? { x: n.p[0] + 5, y: n.p[1] - 5, k: khungChu(n.p[0] + 5, n.p[1] - 5, n.ten, co), c: co }
        if (!tot) console.warn(`⚠ nhan_khong_de: tên "${n.ten}" không tìm được chỗ trống, đặt tạm`)
        daDat.push(chon.k)
        const noiDung = n.ten.replace(/'/g, '′')
        chu.push(`<text x="${f(chon.x)}" y="${f(chon.y)}" font-size="${+chon.c.toFixed(1)}" font-family="Times New Roman, serif"${n.nghieng ? ' font-style="italic"' : ''} fill="${n.m}">${noiDung}</text>`)
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${f(vy)} ${vw} ${f(vh)}" width="${rong}">${ve.join('')}${chu.join('')}</svg>`
    },
  }
  return h
}

// ── 2. KIỂM MỘT SVG BẤT KỲ ──
const so = (s) => Number(s)
const thuocTinh = (the, ten) => { const m = the.match(new RegExp(`\\s${ten}="([^"]*)"`)); return m ? m[1] : null }
export function kiemSvg(svg) {
  const doan = [], diem = [], chu = []
  for (const m of svg.matchAll(/<line\b[^>]*>/g)) doan.push([[so(thuocTinh(m[0], 'x1')), so(thuocTinh(m[0], 'y1'))], [so(thuocTinh(m[0], 'x2')), so(thuocTinh(m[0], 'y2'))]])
  for (const m of svg.matchAll(/<(polyline|polygon)\b[^>]*>/g)) {
    const ds = thuocTinh(m[0], 'points').trim().split(/\s+/).map((c) => c.split(',').map(so))
    doan.push(...thanhDoan(m[1] === 'polygon' ? [...ds, ds[0]] : ds))
  }
  for (const m of svg.matchAll(/<rect\b[^>]*>/g)) {
    const x = so(thuocTinh(m[0], 'x')), y = so(thuocTinh(m[0], 'y')), w = so(thuocTinh(m[0], 'width')), hh = so(thuocTinh(m[0], 'height'))
    doan.push(...thanhDoan([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh], [x, y]]))
  }
  for (const m of svg.matchAll(/<circle\b[^>]*>/g)) {
    const c = [so(thuocTinh(m[0], 'cx')), so(thuocTinh(m[0], 'cy'))], r = so(thuocTinh(m[0], 'r'))
    if (r <= 4) diem.push(c); else doan.push(...thanhDoan(lay(c, r, 0, 2 * Math.PI, 72)))
  }
  for (const m of svg.matchAll(/<path\b[^>]*>/g)) {
    const d = thuocTinh(m[0], 'd'); if (!d) continue
    const tk = d.match(/[MLAZ]|-?[\d.]+/g); let i = 0, cur = null, dau = null
    while (i < tk.length) {
      const lenh = tk[i++]
      if (lenh === 'M') { cur = [so(tk[i++]), so(tk[i++])]; dau = cur }
      else if (lenh === 'L') { const p = [so(tk[i++]), so(tk[i++])]; doan.push([cur, p]); cur = p }
      else if (lenh === 'A') { const r = so(tk[i++]); i++; i++; const lon = so(tk[i++]), chieu = so(tk[i++]); const p = [so(tk[i++]), so(tk[i++])]; doan.push(...cungSvg(cur, r, lon, chieu, p)); cur = p }
      else if (lenh === 'Z') { doan.push([cur, dau]); cur = dau }
    }
  }
  for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
    const co = so(thuocTinh(m[0], 'font-size') ?? 15)
    chu.push({ t: m[2], k: khungChu(so(thuocTinh(m[0], 'x')), so(thuocTinh(m[0], 'y')), m[2], co) })
  }
  const loi = []
  for (const c of chu) {
    const cat = doan.filter(([a, b]) => doanCatKhung(a, b, c.k, 0.5)).length
    const cham = diem.filter((d) => trongKhung(d, c.k)).length
    const chong = chu.filter((o) => o !== c && khungChong(o.k, c.k, 0)).length
    if (cat || cham || chong) loi.push(`"${c.t}": ${cat ? `cắt ${cat} đoạn` : ''}${cham ? ` chạm ${cham} điểm` : ''}${chong ? ` chồng ${chong} tên` : ''}`.trim())
  }
  return loi
}
