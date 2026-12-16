// Dựng trang duyệt mau.html + bản tách y-tach.json cho 14 bài mẫu "Rút gọn biểu thức chứa căn" K9.
// CHỈ đọc 2 tệp cùng thư mục (mau-goc.json = bản chụp DB 16/12 · tach.json = bản tách tay). KHÔNG đụng DB.
// Chạy: node kho-rules/dai/lo/k9-tach-y-rut-gon/dung-mau.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const goc = JSON.parse(fs.readFileSync(path.join(DIR, 'mau-goc.json'), 'utf8'));
const tach = JSON.parse(fs.readFileSync(path.join(DIR, 'tach.json'), 'utf8'));
const CAU = Object.fromEntries(goc.cau.map(c => [c.ma_cau, c]));
const DANG = goc.dang;

const NHAN = /^\s*([a-f])\)\s*/;

// Đề: lời dẫn = các dòng trước dòng "a)"; mỗi ý = từ nhãn tới nhãn kế.
function tachDe(nd) {
  const dong = nd.replace(/\r/g, '').split('\n');
  const loiDan = [], y = [];
  for (const d of dong) {
    const m = d.match(NHAN);
    if (m) y.push({ nhan: m[1], text: d.replace(NHAN, '').trim() });
    else if (y.length) y[y.length - 1].text += (d.trim() ? '\n' + d.trim() : '');
    else if (d.trim()) loiDan.push(d.trim());
  }
  return { loiDan: loiDan.join('\n'), y };
}

// Lời giải: Phần 2 cắt theo dòng bắt đầu bằng nhãn; phần trước ý đầu = lời giải chung (điều kiện, lưu ý).
function tachLoiGiai(lg) {
  const p2 = (lg.split('**Phần 2. Trình bày**')[1] ?? lg).replace(/\r/g, '');
  const dong = p2.split('\n');
  const chung = [], seg = {};
  let cur = null;
  for (const d of dong) {
    const m = d.match(NHAN);
    if (m) { cur = m[1]; seg[cur] = []; const r = d.replace(NHAN, '').trim(); if (r) seg[cur].push(r); continue; }
    if (cur) seg[cur].push(d); else chung.push(d);
  }
  const gon = a => a.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return { chung: gon(chung), seg: Object.fromEntries(Object.entries(seg).map(([k, v]) => [k, gon(v)])) };
}

const ketQuaTuLoiGiai = s => {
  const v = s.split('\n').filter(l => /^Vậy\s/.test(l.trim())).pop();
  return v ? v.trim().replace(/^Vậy\s+/, '').replace(/\.\s*$/, '') : null;
};

// Bao đóng các ý tiền đề (theo thứ tự nhãn).
function baoDong(bai, nhan) {
  const by = Object.fromEntries(bai.y.map(y => [y.nhan, y]));
  const s = new Set();
  const di = n => { for (const c of by[n].can) if (!s.has(c)) { s.add(c); di(c); } };
  di(nhan);
  return [...s].sort();
}

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n\n+/g, '<br><br>').replace(/\n/g, '<br>');
const tenDang = id => DANG[id] ? `<b>${id}</b> ${esc(DANG[id].ten)} <span class="nh">· ${esc(DANG[id].nhom)} ${esc(DANG[id].nhom_ten)}</span>` : `<b>${id}</b>`;

const ketQua = [];
let soY = 0, demMuc = { chac: 0, phan_van: 0, trong: 0 }, demDoc = 0, demChuoi = 0;
const theBai = [];

for (const bt of tach.bai) {
  const c = CAU[bt.ma];
  if (!c) throw new Error('Thiếu câu trong mau-goc.json: ' + bt.ma);
  const de = tachDe(c.noi_dung), lg = tachLoiGiai(c.loi_giai);
  const deY = Object.fromEntries(de.y.map(y => [y.nhan, y.text]));
  if (de.y.length !== bt.y.length || bt.y.some(y => !(y.nhan in deY)))
    throw new Error(`${bt.ma}: số / nhãn ý của đề (${de.y.map(y => y.nhan)}) khác bản tách tay (${bt.y.map(y => y.nhan)})`);
  for (const y of bt.y) if (!(y.nhan in lg.seg)) throw new Error(`${bt.ma}: lời giải không có đoạn ${y.nhan})`);

  const yOut = bt.y.map(y => {
    let text = deY[y.nhan], gt = null, gtDeXuat = null;
    if (y.gt_them) {
      if (text.startsWith(y.gt_them)) { gt = y.gt_them; text = text.slice(gt.length).trim(); }
      else gtDeXuat = y.gt_them;
    }
    return { ...y, cau_hoi_y: text, gia_thiet_them: gt, gt_de_xuat_sua: gtDeXuat,
      loi_giai_y: lg.seg[y.nhan], ket_qua: y.ket_qua ?? ketQuaTuLoiGiai(lg.seg[y.nhan]) };
  });
  const by = Object.fromEntries(yOut.map(y => [y.nhan, y]));

  const yHtml = yOut.map(y => {
    soY++; demMuc[y.muc]++;
    const tien = baoDong(bt, y.nhan);
    if (tien.length) demChuoi++; else demDoc++;
    const gtTruoc = tien.map(n => by[n].gia_thiet_them).filter(Boolean);
    const daBiet = tien.map(n => by[n].ket_qua).filter(Boolean);
    const quanHe = tien.length
      ? `<span class="tag chuoi">CHUỖI ${[...tien, y.nhan].join(' → ')}</span>`
      : `<span class="tag doc">ĐỘC LẬP</span>`;
    const dang = y.muc === 'trong'
      ? `<span class="muc trong">để trống</span>`
      : `<span class="muc ${y.muc}">${y.muc === 'chac' ? 'chắc 1 dạng' : 'phân vân 2 dạng'}</span> ${y.dang.map(tenDang).join('<br><span class="hoac">hoặc</span> ')}`;
    // Đề hiển thị khi chọn LẺ ý này (không chọn câu hỏi các ý tiền đề)
    const deLe = [de.loiDan, ...gtTruoc, ...(daBiet.length ? ['<span class="cho">Biết ' + daBiet.join('; ') + '.</span>'] : []),
      (y.gia_thiet_them ? y.gia_thiet_them + ' ' : '') + y.cau_hoi_y];
    // Đề khi chọn CẢ CHUỖI (các ý tiền đề + ý này), đánh nhãn lại a) b) c) lúc hiển thị
    const chuoi = [...tien, y.nhan];
    const deChuoi = [de.loiDan, ...chuoi.map((n, i) => `${'abcdef'[i]}) ${(by[n].gia_thiet_them ? by[n].gia_thiet_them + ' ' : '') + by[n].cau_hoi_y}`)];
    return `<div class="y">
  <div class="yh"><span class="nhan">${y.nhan})</span> ${quanHe} <span class="ma">mã ý: sinh lúc ghi (mã gốc mới)</span></div>
  <div class="ycol">
   <div><div class="lb">Câu hỏi của ý</div><div class="box">${y.gia_thiet_them ? `<span class="gt">${md(y.gia_thiet_them)}</span> ` : ''}${md(y.cau_hoi_y)}${y.gt_de_xuat_sua ? `<div class="canh">⚠ ${md(y.gt_de_xuat_sua)}</div>` : ''}</div>
    <div class="lb">Đề khi chọn LẺ ý ${y.nhan}) ${tien.length ? '<span class="nh">(kết quả ý trước cho sẵn)</span>' : ''}</div><div class="box de">${deLe.map(md).join('<br>').replace(/&lt;span class="cho"&gt;(.*?)&lt;\/span&gt;/g, '<span class="cho">$1</span>')}</div>
    ${tien.length ? `<div class="lb">Đề khi chọn CẢ CHUỖI ${chuoi.join('-')}</div><div class="box de">${deChuoi.map(md).join('<br>')}</div>` : ''}
   </div>
   <div><div class="lb">Dạng đề xuất (một lần đo riêng)</div><div class="box">${dang}<div class="lydo">${esc(y.ly_do)}</div></div>
    <div class="lb">Lời giải của ý <button onclick="this.parentNode.nextElementSibling.classList.toggle('an')">ẩn / hiện</button></div><div class="box lg an">${lg.chung ? `<div class="chung">${md(lg.chung)}</div>` : ''}${md(y.loi_giai_y)}</div>
    ${y.ket_qua ? `<div class="lb">Kết quả ý (cho sẵn khi ý sau chọn lẻ)</div><div class="box kq">${md(y.ket_qua)}</div>` : ''}
   </div>
  </div>
 </div>`;
  }).join('\n');

  const cu = c.dang_bai_hien_tai ? tenDang(c.dang_bai_hien_tai) : '<i>chưa gán</i>';
  theBai.push(`<section class="bai" id="${bt.ma}">
 <h2>${bt.ma} ${c.de_standard ? '<span class="sao">⭐ ' + esc(c.de_standard.join('; ')) + '</span>' : ''}</h2>
 <div class="meta">Câu cả bài GIỮ NGUYÊN (mã ${bt.ma}, không đổi, không xoá): dạng đang gán ${cu} · nằm ở ${c.so_cho_trong_tai_lieu} chỗ trong tài liệu · ${c.so_o_cham} ô chấm buổi · ${c.so_cau_tren_app} câu bài trên app ⇒ sau khi tách: rút khỏi kho, điểm cũ vẫn tính theo dạng câu cả bài.</div>
 ${bt.loi_de ? `<div class="canh">⚠ Đề gốc có lỗi: ${esc(bt.loi_de)}</div>` : ''}
 <details><summary>Đề gốc (câu cả bài)</summary><div class="box de">${md(c.noi_dung)}</div></details>
 <div class="lb">Lời dẫn chung (thuộc BÀI)</div><div class="box de">${md(de.loiDan)}</div>
 ${yHtml}
</section>`);

  ketQua.push({ ma_cau_goc: bt.ma, loi_dan: de.loiDan, loi_giai_chung: lg.chung || null, loi_de: bt.loi_de ?? null,
    y: yOut.map(y => ({ nhan_y: y.nhan, can_y: y.can, gia_thiet_them: y.gia_thiet_them, gt_de_xuat_sua: y.gt_de_xuat_sua,
      cau_hoi_y: y.cau_hoi_y, ket_qua: y.ket_qua, loi_giai_y: y.loi_giai_y, dang_de_xuat: y.dang, muc: y.muc, ly_do: y.ly_do })) });
}

fs.writeFileSync(path.join(DIR, 'y-tach.json'), JSON.stringify({ _ghi_chu: 'Bản tách máy dựng từ mau-goc.json + tach.json (dung-mau.mjs). Đây là dữ liệu SẼ ghi nếu Thùy duyệt — CHƯA ghi DB.', bai: ketQua }, null, 1));

const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Mẫu tách ý — Rút gọn biểu thức chứa căn K9</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})"></script>
<style>
body{font-family:system-ui,Segoe UI,Arial,sans-serif;max-width:1180px;margin:0 auto;padding:16px 28px;background:#f6f7f9;color:#1d2433;font-size:15px}
h1{font-size:22px;margin:8px 0} h2{font-size:17px;margin:0 0 6px}
.tom{background:#fff;border:1px solid #d9dee7;border-radius:10px;padding:12px 16px;margin-bottom:14px;line-height:1.55}
.muc-luc a{display:inline-block;margin:2px 6px 2px 0;font-size:13px}
.bai{background:#fff;border:1px solid #d9dee7;border-radius:12px;padding:14px 18px;margin:16px 0}
.meta{font-size:13px;color:#5a6478;margin-bottom:6px}
.sao{font-size:12px;font-weight:500;background:#fff4cf;border:1px solid #ecd27a;border-radius:6px;padding:1px 6px;margin-left:6px}
.y{border:1px solid #e3e7ee;border-left:4px solid #7c8db5;border-radius:8px;padding:10px 12px;margin:10px 0;background:#fbfcfe}
.yh{margin-bottom:6px} .nhan{font-weight:700;font-size:16px;margin-right:6px}
.ycol{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lb{font-size:12px;font-weight:600;color:#5a6478;text-transform:uppercase;margin:8px 0 3px}
.lb button{font-size:11px;margin-left:6px}
.box{background:#fff;border:1px solid #e3e7ee;border-radius:6px;padding:8px 10px;line-height:1.6}
.box.de{background:#fdfdf7} .box.kq{background:#f2f8f2}
.box.an{display:none}
.chung{color:#5a6478;border-bottom:1px dashed #ccd;margin-bottom:6px;padding-bottom:4px}
.gt{background:#eaf1ff;border-radius:4px;padding:0 3px}
.cho{background:#eef7ee;border-radius:4px;padding:0 3px}
.tag{font-size:12px;font-weight:600;border-radius:5px;padding:2px 7px}
.tag.doc{background:#e5f4ea;color:#1e6b3a} .tag.chuoi{background:#e8ecfb;color:#2c3e8f}
.ma{font-size:12px;color:#8a93a6;margin-left:8px}
.muc{font-size:12px;font-weight:600;border-radius:5px;padding:1px 6px;margin-right:4px}
.muc.chac{background:#e5f4ea;color:#1e6b3a} .muc.phan_van{background:#fff1d6;color:#8a5a00} .muc.trong{background:#f1f1f1;color:#666}
.hoac{font-size:12px;color:#8a5a00} .nh{font-size:12px;color:#8a93a6;font-weight:400}
.lydo{font-size:13px;color:#4a5468;margin-top:5px}
.canh{background:#fff3f0;border:1px solid #f1c3b8;color:#8f2d17;border-radius:6px;padding:5px 9px;margin:6px 0;font-size:13px}
details{margin:6px 0} summary{cursor:pointer;font-size:13px;color:#2c3e8f}
@media (max-width:900px){.ycol{grid-template-columns:1fr}}
</style></head><body>
<h1>Mẫu tách bài nhiều ý — "Rút gọn biểu thức chứa căn" Toán 9</h1>
<div class="tom">
<b>Bản XEM để Thùy duyệt — chưa ghi DB, chưa có migration.</b> Thiết kế đầy đủ: <code>THIET-KE.md</code> cùng thư mục.<br>
${tach.bai.length} bài · ${soY} ý · ${demDoc} ý <span class="tag doc">ĐỘC LẬP</span> · ${demChuoi} ý <span class="tag chuoi">CHUỖI</span> (dùng kết quả ý trước) ·
dạng đề xuất: ${demMuc.chac} chắc 1 dạng · ${demMuc.phan_van} phân vân 2 dạng · ${demMuc.trong} để trống.<br>
Cách đọc: mỗi ý thành MỘT câu riêng trong kho Đại (mã gốc mới), gán dạng riêng, mỗi lần làm là MỘT lần đo của dạng đó.
"Đề khi chọn lẻ" = người soạn chỉ chọn ý này: đề vẫn mang lời dẫn + giả thiết của ý trước (<span class="gt">nền xanh dương</span>) + kết quả ý trước cho sẵn (<span class="cho">nền xanh lá</span>), không có câu hỏi của ý trước.
"Đề khi chọn cả chuỗi" = kéo theo các ý tiền đề, nhãn a) b) c) đánh lại lúc hiển thị.
Nguồn: 113 câu tự luận K9 "biểu thức … Rút gọn … a)" đang sống trong kho Đại (đo 16/12): 21 đã gán dạng, 6 nằm trong đề ⭐ Standard, 8 có ô chấm, 3 đã lên app.
<div class="muc-luc">${tach.bai.map(b => `<a href="#${b.ma}">${b.ma}${CAU[b.ma].de_standard ? '⭐' : ''}</a>`).join('')}</div>
</div>
${theBai.join('\n')}
</body></html>`;
fs.writeFileSync(path.join(DIR, 'mau.html'), html);
console.log(`Đã dựng mau.html + y-tach.json: ${tach.bai.length} bài, ${soY} ý (độc lập ${demDoc}, chuỗi ${demChuoi}); chắc ${demMuc.chac}, phân vân ${demMuc.phan_van}, trống ${demMuc.trong}`);
