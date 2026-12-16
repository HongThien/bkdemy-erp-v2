// Ghi ĐÚNG 14 bài mẫu "Rút gọn biểu thức chứa căn" K9 thành bài nhiều ý (khuôn Hình, mig 202612161521) — lệnh Thùy 16/12.
//   node kho-rules/dai/lo/k9-tach-y-rut-gon/ghi-mau.mjs                 chạy thử, ROLLBACK
//   node kho-rules/dai/lo/k9-tach-y-rut-gon/ghi-mau.mjs --thu-mig <sql>  chạy thử kèm migration trong CÙNG giao dịch, ROLLBACK (trước khi áp)
//   node kho-rules/dai/lo/k9-tach-y-rut-gon/ghi-mau.mjs --ghi           ghi thật (ngoài 17–22 h)
// Nguồn: y-tach.json (dung-mau.mjs) + tach.json. Mỗi ý = câu mới dai_cau_hoi, CHỜ DUYỆT (da_duyet=false), dạng chờ của câu gốc;
// dạng chỉ ĐỀ XUẤT ở dai_bdm_de_xuat (chắc ⇒ cao · phân vân ⇒ vừa + dạng thứ hai). KHÔNG gán dạng, KHÔNG duyệt, KHÔNG đụng câu cả bài cũ.
// Bỏ ra (Thùy chưa trả lời câu 6 — đề lỗi): T1090000003354 ý e · T1090000003356 ý e. Bài đã có trong kho_bai_y (theo ma_cau_goc) thì bỏ qua.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const req = createRequire(path.join(DIR, '../../../../package.json'));
const pg = req('pg');
const args = process.argv.slice(2);
const GHI = args.includes('--ghi');
const iMig = args.indexOf('--thu-mig');
const MIG = iMig >= 0 ? fs.readFileSync(args[iMig + 1], 'utf8') : null;
if (GHI && MIG) { console.error('--ghi và --thu-mig không đi cùng nhau'); process.exit(2); }
const gio = (new Date().getUTCHours() + 7) % 24;
if (GHI && gio >= 17 && gio < 22) { console.error(`Đang ${gio} giờ VN (17–22 h) — không ghi.`); process.exit(2); }

const BO = new Set(['T1090000003354:e', 'T1090000003356:e']);
const yt = JSON.parse(fs.readFileSync(path.join(DIR, 'y-tach.json'), 'utf8'));

// ket_qua chỉ cho ý có ý sau dùng kết quả (cột can trong tach.json); ý khác để NULL (không áp dụng)
const bai = yt.bai.map(b => {
  const dung = new Set(b.y.flatMap(y => y.can_y));
  const y = b.y.filter(y => !BO.has(`${b.ma_cau_goc}:${y.nhan_y}`)).map(y => ({
    nhan_y: y.nhan_y,
    cau_hoi_y: (y.gia_thiet_them ? y.gia_thiet_them + ' ' : '') + y.cau_hoi_y,
    ket_qua: dung.has(y.nhan_y) ? y.ket_qua : null,
    loi_giai: '**Phần 2. Trình bày**\n\n' + (b.loi_giai_chung ? b.loi_giai_chung + '\n\n' : '') + y.loi_giai_y,
    dang: y.dang_de_xuat, muc: y.muc, ly_do: y.ly_do,
  }));
  return { ma_cau_goc: b.ma_cau_goc, loi_dan: b.loi_dan, y };
});

const env = fs.readFileSync(path.join(DIR, '../../../../.env'), 'utf8');
const url = process.env.DATABASE_URL_RW ?? env.match(/^DATABASE_URL=(.*)$/m)[1].trim().replace(/^["']|["']$/g, '');
const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await c.connect();
await c.query(`set statement_timeout = '60s'; set lock_timeout = '5s'`);
await c.query('begin');
const t0 = Date.now();
try {
  if (MIG) await c.query(MIG);
  let nBai = 0, nY = 0, nDx = 0, boQua = 0;
  const kiem = [];
  for (const b of bai) {
    const goc = (await c.query(`select ma_cau, dang_chinh, nguon, ten_de_goc, nguon_loai, nguon_giai, giai_method from dai_cau_hoi where ma_cau = $1 and xoa_at is null`, [b.ma_cau_goc])).rows[0];
    if (!goc) throw new Error('Không thấy câu gốc ' + b.ma_cau_goc);
    if ((await c.query(`select 1 from kho_bai_y where kho = 'dai' and ma_cau_goc = $1 and xoa_at is null`, [b.ma_cau_goc])).rowCount) { boQua++; continue; }
    const mb = (await c.query(`insert into kho_bai_y (kho, mon, loi_dan, ma_cau_goc) values ('dai', 'Toán', $1, $2) returning ma_bai_y`, [b.loi_dan, b.ma_cau_goc])).rows[0].ma_bai_y;
    nBai++;
    for (const y of b.y) {
      // Mã câu theo luật cấp mã của luồng nhập kho (scripts/_kho_insert.mjs): <mã dạng chờ> + số chạy (max + 1, tính cả câu trong kho rác),
      // cùng hai khoá advisory với _kho_insert.mjs / fn_bdm_nhap_cau ⇒ không giẫm mã với đường nhập khác.
      const dang = goc.dang_chinh;
      await c.query(`select pg_advisory_xact_lock(hashtextextended($1, 0))`, [`macau:dai:${dang}`]);
      await c.query(`select pg_advisory_xact_lock(hashtext($1))`, [`dai_cau_hoi:${dang}`]);
      const nxt = Number((await c.query(`select coalesce(max(nullif(substring(ma_cau from ${dang.length + 1}), '')::int), 0) + 1 nxt
          from dai_cau_hoi where ma_cau like $1 || '%' and substring(ma_cau from ${dang.length + 1}) ~ '^[0-9]+$'`, [dang])).rows[0].nxt);
      const maMoi = dang + String(nxt).padStart(3, '0');
      const mc = (await c.query(`
        insert into dai_cau_hoi (ma_cau, dang_chinh, loai_cau, noi_dung, loi_giai, nguon, ten_de_goc, nguon_loai, nguon_giai, giai_method, da_duyet, kho,
                                 bai_y, nhan_y, cau_hoi_y, ket_qua)
        values ($12, $1, 'tu_luan', '', $2, $3, $4, $5, coalesce($6, 'nguoi'), $7, false, 'dai', $8, $9, $10, $11) returning ma_cau`,
        [goc.dang_chinh, y.loi_giai, goc.nguon, goc.ten_de_goc, goc.nguon_loai, goc.nguon_giai, goc.giai_method, mb, y.nhan_y, y.cau_hoi_y, y.ket_qua, maMoi])).rows[0].ma_cau;
      nY++;
      if (y.muc !== 'trong' && y.dang.length) {
        await c.query(`insert into dai_bdm_de_xuat (ma_cau, dang_bai_id, chac, ly_do, nguon, dang_bai_id_2, ly_do_2, kho) values ($1, $2, $3, $4, 'ai', $5, $6, 'dai')`,
          [mc, y.dang[0], y.muc === 'chac' ? 'cao' : 'vua', y.ly_do, y.dang[1] ?? null, y.dang[1] ? y.ly_do : null]);
        nDx++;
      }
      kiem.push({ goc: b.ma_cau_goc, bai: mb, ma: mc, nhan: y.nhan_y });
    }
  }
  // đọc lại đề ghép của 2 bài để soi
  const soi = await c.query(`select ma_cau, nhan_y, noi_dung, gia_thiet_them from dai_cau_hoi where bai_y in (
      select ma_bai_y from kho_bai_y where ma_cau_goc in ('T1090000003354', 'T1090000001641')) order by bai_y, nhan_y`);
  for (const r of soi.rows) console.log(`--- ${r.ma_cau} ${r.nhan_y}) gt=${r.gia_thiet_them ?? '-'}\n${r.noi_dung}`);
  // câu ý KHÔNG vào kho chuẩn khi chưa duyệt
  const kc = (await c.query(`select count(*) filter (where kho_chuan) chuan, count(*) n from dai_cau_hoi where bai_y is not null`)).rows[0];
  console.log(`\nbài ${nBai} · ý ${nY} · đề xuất dạng ${nDx} · bỏ qua (đã có) ${boQua} · câu ý kho_chuan=${kc.chuan}/${kc.n} · ${Date.now() - t0} ms`);
  fs.writeFileSync(path.join(DIR, GHI ? 'da-ghi.json' : 'thu-ghi.json'), JSON.stringify(kiem, null, 1));
  if (GHI) { await c.query('commit'); console.log('ĐÃ GHI.'); } else { await c.query('rollback'); console.log('ROLLBACK (chạy thử).'); }
} catch (e) { await c.query('rollback'); console.error('LỖI — rollback:', e.message); process.exitCode = 1; }
finally { await c.end(); }
