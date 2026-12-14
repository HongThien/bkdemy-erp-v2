/* BẢNG KẾT QUẢ "⚡ MỞ CẢ LỚP" — dùng chung cho game bản buổi học (Mở Rương · Chiếm Đất), Thùy 14/12.
   Thầy cô bấm 1 nút trên ERP ⇒ DB rút EXP cho MỌI bạn chưa mở ⇒ ERP gửi 1 tin qua kênh bk-lop:<buổi>:
     { game, loai:'ca_lop', ds:[{ten, hid, giai:1|2|3, exp, qua}] }
   Game diễn hoạt cảnh của mình (rương bật nắp / ô đất mở) rồi gọi BKCaLop.chieu(ds, opt):
   bảng phủ #stage, mỗi bạn 1 thẻ — lúc đầu thẻ CHỈ có tên + 🎁, số EXP lật lần lượt Giải 3 → Nhì → Nhất.
   Promise xong khi thẻ CUỐI đã lật ⇒ lúc đó game mới báo ERP 'xong' (trước đó ERP và bảng lớp vẫn giấu số).
     opt = { tieuDe, beep(f,dur,type,vol), nhanh:boolean, onDong() }   · BKCaLop.dong() gỡ bảng. */
(function () {
  let box = null, hen = []
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const GIAI = { 1: ['🥇 Nhất', 'linear-gradient(90deg,#f5c542,#c98a12)'], 2: ['🥈 Nhì', 'linear-gradient(90deg,#d7dde8,#8a94a8)'], 3: ['🎖 Giải 3', 'linear-gradient(90deg,#f0a868,#a85a1c)'] }

  function css() {
    if (document.getElementById('caLopCss')) return
    const s = document.createElement('style'); s.id = 'caLopCss'
    s.textContent = `
#caLop{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;gap:10px;padding:18px 22px;overflow:auto;background:rgba(8,13,36,.88);backdrop-filter:blur(4px);font-family:"Segoe UI",system-ui,sans-serif;color:#fff;pointer-events:auto;animation:clVao .35s ease-out}
#caLop .cl-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
#caLop .cl-t{font-size:clamp(24px,3.2vw,40px);font-weight:900;color:#ffd166;text-shadow:0 2px 10px rgba(0,0,0,.5)}
#caLop .cl-n{font-size:18px;background:rgba(255,255,255,.14);border-radius:10px;padding:3px 12px;font-weight:700}
#caLop .cl-g{display:inline-block;margin:6px 0 6px;padding:4px 14px;border-radius:10px;font-weight:900;font-size:19px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.4)}
#caLop .cl-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
#caLop .cl-o{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:13px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}
#caLop .cl-o.ra{background:rgba(94,224,138,.16);border-color:rgba(94,224,138,.55);animation:clRa .45s cubic-bezier(.2,1.6,.4,1)}
#caLop .cl-ten{flex:1;min-width:0;font-size:21px;font-weight:800;line-height:1.2;word-break:break-word}
#caLop .cl-exp{font-size:26px;font-weight:900;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.5);white-space:nowrap}
#caLop .cl-o.ra .cl-exp{color:#7dffab}
#caLop .cl-f{display:flex;justify-content:center;margin-top:6px;min-height:52px}
#caLop .cl-b{font:inherit;font-size:22px;font-weight:900;padding:10px 30px;border-radius:14px;border:0;cursor:pointer;color:#2a1a00;background:linear-gradient(180deg,#ffe08a,#ffb020);box-shadow:0 6px 20px rgba(0,0,0,.4)}
@keyframes clVao{from{opacity:0}to{opacity:1}}
@keyframes clRa{0%{transform:scale(.9)}60%{transform:scale(1.07)}100%{transform:scale(1)}}`
    document.head.appendChild(s)
  }

  function dong() {
    hen.splice(0).forEach(clearTimeout)
    if (box) { box.remove(); box = null }
  }

  function chieu(ds, opt) {
    opt = opt || {}
    dong(); css()
    const hs = (ds || []).map((x) => ({ ten: x.ten, giai: +x.giai || 3, exp: +x.exp || 0, qua: x.qua || null }))
    box = document.createElement('div'); box.id = 'caLop'
    let h = `<div class="cl-h"><span class="cl-t">${esc(opt.tieuDe || '⚡ MỞ CẢ LỚP')}</span><span class="cl-n">${hs.length} bạn</span></div>`
    const thuTu = [] // thứ tự lật: Giải 3 → Nhì → Nhất (hồi hộp dồn về cuối)
    for (const g of [1, 2, 3]) {
      const nhom = hs.map((x, i) => [x, i]).filter(([x]) => x.giai === g).sort((a, b) => String(a[0].ten).localeCompare(String(b[0].ten), 'vi'))
      if (!nhom.length) continue
      h += `<div><div class="cl-g" style="background:${GIAI[g][1]}">${GIAI[g][0]} · ${nhom.length}</div><div class="cl-l">` +
        nhom.map(([x, i]) => `<div class="cl-o" data-i="${i}"><span class="cl-ten">${esc(x.ten)}</span><span class="cl-exp">🎁</span></div>`).join('') + '</div></div>'
    }
    for (const g of [3, 2, 1]) hs.forEach((x, i) => { if (x.giai === g) thuTu.push(i) })
    h += '<div class="cl-f"></div>'
    box.innerHTML = h;
    (document.getElementById('stage') || document.body).appendChild(box)
    const cuaToi = box
    const buoc = opt.nhanh ? Math.max(50, Math.min(130, Math.round(1300 / Math.max(1, hs.length)))) : Math.max(110, Math.min(320, Math.round(3200 / Math.max(1, hs.length))))
    return new Promise((xong) => {
      const lat = (k) => {
        if (box !== cuaToi) return xong() // bảng đã bị gỡ giữa chừng
        if (k >= thuTu.length) {
          const b = document.createElement('button'); b.className = 'cl-b'; b.textContent = 'Xong ▶'
          b.onclick = () => (opt.onDong ? opt.onDong() : dong())
          const f = cuaToi.querySelector('.cl-f'); if (f) f.appendChild(b)
          return xong()
        }
        const x = hs[thuTu[k]], o = cuaToi.querySelector(`.cl-o[data-i="${thuTu[k]}"]`)
        if (o) {
          o.classList.add('ra')
          o.querySelector('.cl-exp').textContent = (x.qua ? '🧋 ' : '') + '+' + x.exp
          if (o.scrollIntoView) o.scrollIntoView({ block: 'nearest' })
        }
        if (opt.beep) try { opt.beep(x.giai === 1 ? 1175 : x.giai === 2 ? 880 : 660, .14, 'triangle', .07) } catch (e) { /* tiếng không quan trọng */ }
        hen.push(setTimeout(() => lat(k + 1), buoc))
      }
      hen.push(setTimeout(() => lat(0), 500))
    })
  }

  window.BKCaLop = { chieu, dong }
})()
