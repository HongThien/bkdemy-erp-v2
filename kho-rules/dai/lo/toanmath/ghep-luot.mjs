// ghep-luot.mjs <BATCH> <MA> [--de|--thu] — ghép khúc chia theo LƯỢT (Hình trước, Đại sau; một mục in có thể rải ở nhiều khúc)
//   thành batch/<B>/<MA>.soan.md theo đúng THỨ TỰ IN. Thứ tự lấy từ batch/<B>/<MA>.go.md (tệp gõ đề đã đối chiếu ảnh):
//   mỗi `### <nhãn bài> | …` là một bài theo thứ tự in. Câu `### <nhãn câu> | …` của khúc gán vào bài có nhãn là
//   tiền tố dài nhất (theo sau là hết chuỗi / chữ cái / dấu chấm — "Bài 1" không ăn "Bài 10").
//   PHẦN = tên mục in ghi trong khúc (bỏ "(tiếp)" khi gộp); PHẦN sắp theo bài in đầu tiên của nó, câu trong PHẦN theo thứ tự in.
//   Khác ghep-khuc.mjs (nối khúc tuần tự, hợp khúc chia theo trang). Mọi khúc phải soát ĐẠT; mọi bài trong go.md phải có câu.
//   Không xoá tệp khúc. Tệp đích đã có ⇒ dừng (thêm --de để ghi đè).
import fs from 'node:fs';
import path from 'node:path';
const [B, MA, co] = process.argv.slice(2);
const thu0 = co === '--thu'; // chạy thử: bỏ qua điều kiện soát ĐẠT + bài thiếu, KHÔNG ghi tệp
if (!B || !MA) { console.error('dùng: node ghep-luot.mjs <BATCH> <MA> [--de]'); process.exit(1); }
const dir = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), 'batch', B);
const doc = (f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');
const loi = (m) => { console.error('❌ ' + m); process.exit(1); };

// 1. thứ tự in từ go.md
const go = doc(`${MA}.go.md`);
const baiIn = [...go.matchAll(/^### (.+?) \| tr /gm)].map(m => m[1].trim());
if (!baiIn.length) loi(`${MA}.go.md không có mục ### <nhãn bài> | tr …`);
if (new Set(baiIn).size !== baiIn.length) loi('go.md có nhãn bài trùng');
const viTri = (nhan) => {
  let tot = -1, dai = -1;
  baiIn.forEach((b, i) => {
    if (nhan.startsWith(b) && b.length > dai) {
      const sau = nhan.slice(b.length);
      if (sau === '' || /^[.a-zđ]/i.test(sau) && !/^\d/.test(sau)) { tot = i; dai = b.length; }
    }
  });
  return tot;
};

// 2. khúc
const khuc = fs.readdirSync(dir).map(f => f.match(new RegExp(`^${MA}\\.k(\\d+)\\.soan\\.md$`))).filter(Boolean)
  .map(m => +m[1]).sort((a, b) => a - b);
if (!khuc.length) loi(`không có khúc ${MA}.k<N>.soan.md`);
const chuaDat = khuc.filter(k => { const f = path.join(dir, `${MA}.k${k}.soat.md`); return !(fs.existsSync(f) && /KẾT LUẬN:\**\s*ĐẠT/.test(fs.readFileSync(f, 'utf8'))); });
if (chuaDat.length && !thu0) loi(`khúc chưa soát ĐẠT: ${chuaDat.map(k => 'k' + k).join(', ')}`);
const dich = path.join(dir, `${MA}.soan.md`), dichSoat = path.join(dir, `${MA}.soat.md`);
if (fs.existsSync(dich) && co !== '--de' && !thu0) loi(`${dich} đã có — thêm --de để ghi đè`);

let dau = null;
const phan = new Map(); // tên chuẩn → { ten, dangThuc, dan, cau: [{nhan, vt, thu, khoi}] }
const ghiChu = [];
let thu = 0;
const chuanTen = (t) => t.replace(/\s*\(tiếp\)\s*/i, ' ').replace(/\s+/g, ' ').trim();
for (const k of khuc) {
  const s = doc(`${MA}.k${k}.soan.md`);
  const i0 = s.search(/^## PHẦN /m);
  if (i0 < 0) loi(`khúc ${k} không có ## PHẦN`);
  const dauK = s.slice(0, i0).trimEnd();
  if (dau === null) dau = dauK;
  else if (dauK !== dau) loi(`đầu tệp khúc ${k} khác khúc ${khuc[0]} (luat/# ĐỀ/kieu/nam/bo_sach)`);
  let rest = s.slice(i0);
  const ig = rest.search(/^## GHI CHÚ CHO NGƯỜI DUYỆT/m);
  if (ig >= 0) { ghiChu.push(`**Khúc ${k}:**\n` + rest.slice(ig).replace(/^## GHI CHÚ CHO NGƯỜI DUYỆT\s*\n/, '').trim()); rest = rest.slice(0, ig); }
  const khoiPhan = rest.split(/^(?=## PHẦN )/m).filter(x => x.trim());
  for (const kp of khoiPhan) {
    const nl = kp.indexOf('\n');
    const dong = nl < 0 ? kp : kp.slice(0, nl);
    const m = dong.match(/^## PHẦN \d+ \| (.+) \| (\S+)\s*$/);
    if (!m) loi(`khúc ${k}: dòng PHẦN lạ: ${dong}`);
    const ten = m[1].trim(), key = chuanTen(ten).toLowerCase();
    const than = nl < 0 ? '' : kp.slice(nl + 1);
    const ic = than.search(/^### /m);
    const dan = (ic < 0 ? than : than.slice(0, ic)).trim();
    const cauKhoi = ic < 0 ? [] : than.slice(ic).split(/^(?=### )/m).filter(x => x.trim());
    if (!phan.has(key)) phan.set(key, { ten, dangThuc: m[2], dan, cau: [] });
    const P = phan.get(key);
    if (P.dangThuc !== m[2]) loi(`PHẦN "${ten}" khác dạng thức giữa các khúc: ${P.dangThuc} / ${m[2]}`);
    if (/\(tiếp\)/i.test(P.ten) && !/\(tiếp\)/i.test(ten)) P.ten = ten;
    if (dan && dan !== P.dan) { if (P.dan) console.warn(`⚠ PHẦN "${ten}" có lời dẫn ở nhiều khúc — giữ lời dẫn khúc đầu, khúc ${k} bỏ: ${dan.slice(0, 60)}…`); else P.dan = dan; }
    for (const c of cauKhoi) {
      const nhan = c.match(/^### (.+?) \|/)?.[1]?.trim();
      if (!nhan) loi(`khúc ${k}: dòng câu lạ: ${c.split('\n')[0]}`);
      const vt = viTri(nhan);
      if (vt < 0) loi(`khúc ${k}: câu "${nhan}" không khớp bài nào trong go.md`);
      P.cau.push({ nhan, vt, thu: thu++, khoi: c.trimEnd(), k });
    }
  }
}

// 3. kiểm đủ + trùng
const tatCa = [...phan.values()].flatMap(p => p.cau);
const trung = tatCa.map(c => c.nhan).filter((x, i, a) => a.indexOf(x) !== i);
if (trung.length) loi(`nhãn câu trùng: ${[...new Set(trung)].join(', ')}`);
const coCau = new Set(tatCa.map(c => c.vt));
const thieu = baiIn.filter((_, i) => !coCau.has(i));
if (thieu.length && thu0) console.warn(`⚠ (thử) bài chưa có câu: ${thieu.join(', ')}`);
else if (thieu.length) loi(`bài trong go.md chưa có câu: ${thieu.join(', ')}`);

// 4. xếp + ghi
const ds = [...phan.values()].filter(p => p.cau.length)
  .map(p => ({ ...p, cau: p.cau.sort((a, b) => a.vt - b.vt || a.thu - b.thu) }))
  .sort((a, b) => a.cau[0].vt - b.cau[0].vt);
let n = 0;
const than = ds.map(p => [`## PHẦN ${++n} | ${p.ten} | ${p.dangThuc}`, p.dan, ...p.cau.map(c => c.khoi)].filter(Boolean).join('\n\n'));
let out = dau + '\n\n' + than.join('\n\n') + '\n';
if (ghiChu.length) out += '\n## GHI CHÚ CHO NGƯỜI DUYỆT\n\n' + ghiChu.join('\n\n') + '\n';
if (/[\x00-\x08\x0b\x0c\x0e-\x1f]|\t/.test(out)) loi('có ký tự điều khiển trong khúc');
if (thu0) { console.log(`(thử) ${tatCa.length} câu · ${ds.length} PHẦN — không ghi`); for (const p of ds) console.log(`  PHẦN | ${p.ten} | ${p.cau.map(c => c.nhan).join(' · ')}`); process.exit(0); }
fs.writeFileSync(dich, out);
fs.writeFileSync(dichSoat, `# Biên bản soát tổng ${MA} (ghép ${khuc.length} khúc theo lượt, thứ tự in theo ${MA}.go.md)\n\n| Khúc | Biên bản |\n|---|---|\n` +
  khuc.map(k => `| k${k} | ${MA}.k${k}.soat.md — ĐẠT |`).join('\n') + `\n\nKẾT LUẬN: ĐẠT\n`);
console.log(`✔ ${MA}: ghép ${khuc.length} khúc · ${n} PHẦN · ${tatCa.length} câu · ${baiIn.length} bài in → ${path.basename(dich)} + ${path.basename(dichSoat)}`);
for (const p of ds) console.log(`  PHẦN | ${p.ten} | ${p.cau.length} câu | khúc ${[...new Set(p.cau.map(c => 'k' + c.k))].join(',')}`);
