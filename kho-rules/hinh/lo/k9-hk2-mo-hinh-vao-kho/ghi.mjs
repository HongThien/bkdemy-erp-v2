// Đưa 6 mô hình · 24 nhóm bài · các bài mẫu của Sổ tay Hình 9 kì 2 (../k9-hk2-so-tay/*.md) vào kho Hình–Luyện,
// dưới chủ đề NCD00289 "Tứ giác nội tiếp đường tròn" (Thùy tạo 19/12: "t làm chủ đề Hình rồi đấy, m add các mô hình vào kho đi").
// Cách đặt vào bảng đang có (spec-hinh §A5b, không migration):
//   mô hình = hinh_mo_hinh gốc (la_mo_hinh) · nhóm bài = nút con, gt_thay_the = true ⇒ gia_thiet = ĐỀ BÀI ĐẦY ĐỦ của nhóm, gia_thiet_them = phần nhóm thêm
//   bài mẫu = hinh_baitoan + hinh_cach_giai · trỏ câu khác `câu @A1.2` ⇒ "Bài n" (n = số B… màn cây hiện trong mô hình)
//   tiền đề chỉ nối trong CÙNG nhóm (khác nhóm thì chữ "Bài n" trong lời giải vẫn còn; nối vào thì màn cây báo "sai nhánh")
// Chạy từ gốc repo:  node --env-file=.env <file này>          chạy thử (giao dịch ROLLBACK)
//                    node --env-file=.env <file này> --ghi    ghi thật, rồi ghi da-ghi.json (mã từng câu)
import pg from 'pg'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const DAY = dirname(fileURLToPath(import.meta.url)), ST = join(DAY, '../k9-hk2-so-tay'), GHI = process.argv.includes('--ghi')
export const CHU_DE = 'NCD00289', DAU = 'Sổ tay Hình 9 kì 2'
const MO_HINH = {
  A: 'Tam giác nhọn nội tiếp có ba đường cao', B: 'Đường kính vuông góc với dây', C: 'Hai tiếp tuyến và một cát tuyến',
  D: 'Hai tiếp tuyến và đường kính qua một tiếp điểm', E: 'Hình chiếu của chân đường cao lên hai cạnh', F: 'Tam giác vuông và đường tròn đường kính một cạnh',
}
// phần nhóm thêm so với giả thiết gốc của mô hình (chữ ngắn hiện trên cây)
const THEM = {
  A1: 'Giả thiết gốc của mô hình', A2: 'Kẻ đường kính $AK$ của $(O)$; $M$ là trung điểm của $BC$',
  A3: 'Chỉ kẻ hai đường cao $AD$, $BE$; đường kính $AK$; $F$ là hình chiếu của $B$ trên $AK$; $M$ là trung điểm của $BC$',
  A4: '$EF$ cắt $BC$ tại $T$; $AT$ cắt $(O)$ tại điểm thứ hai $N$; $M$ là trung điểm của $BC$',
  A5: 'Không cho $(O)$: đường tròn $(M)$ đường kính $BC$ cắt $AB$, $AC$ tại $F$, $E$; $I$ là trung điểm của $AH$',
  A6: '$AD$ cắt $(O)$ tại điểm thứ hai $G$; $AO$ cắt $BC$ tại $S$',
  B1: 'Giả thiết gốc của mô hình', B2: 'Tia $BE$ cắt tia $DC$ tại $P$; $AP$ cắt $BK$ tại $Q$; $I$ là trung điểm của $KP$', B3: 'Kẻ $CN\\perp AE$ tại $N$',
  B4: 'Hai dây $AC$, $BD$ cắt nhau tại $E$ trong đường tròn; $EH\\perp AB$ tại $H$', B5: 'Hai đường kính $AB\\perp CD$; $M$ thuộc cung nhỏ $BC$; $AM$, $MD$, $CM$ cắt $CD$, $AB$, $AB$ tại $E$, $F$, $S$',
  B6: '$\\triangle ABC$ nội tiếp $(O)$; $K$ là điểm chính giữa cung $BC$ không chứa $A$; đường kính $KS$ cắt $BC$ tại $M$; $AK$ cắt $BC$ tại $D$',
  C1: 'Giả thiết gốc của mô hình', C2: '$I$ là trung điểm của $CD$; $AB$ cắt $CD$ tại $E$', C3: 'Kẻ dây $AN$ song song với cát tuyến $MCD$; $AB$ cắt $CD$ tại $E$; $I$ là trung điểm của $CD$',
  C4: 'Qua $C$ kẻ đường thẳng song song với $MA$, cắt $AB$ tại $N$, cắt $AD$ tại $P$; $I$ là trung điểm của $CD$', C5: 'Bỏ cát tuyến: $F$ cố định ngoài $(O)$, $M$ chạy trên $d\\perp OF$ tại $F$; $AB$ cắt $OM$, $OF$ tại $H$, $K$',
  D1: 'Giả thiết gốc của mô hình', D2: 'Nửa đường tròn đường kính $AB$, hai tiếp tuyến $Ax$, $By$; tiếp tuyến tại $M$ cắt $Ax$, $By$ tại $C$, $D$; $MH\\perp AB$',
  E1: 'Giả thiết gốc của mô hình', E2: 'Tam giác vuông: $C$ thuộc nửa đường tròn đường kính $AB$; $CH\\perp AB$; $M$, $N$ là hình chiếu của $H$ trên $AC$, $BC$', E3: 'Chiếu trung điểm $M$ của $BC$ lên $AB$, $AC$',
  F1: 'Giả thiết gốc của mô hình', F2: 'Đường tròn đường kính $AB$ cắt $BC$ tại $D$; $AH\\perp OC$; $AH$ cắt $BC$ tại $M$',
}
export function doc() {
  const nhom = []; let g = null, hinh = null
  for (const f of ['a1', 'a2', 'b1', 'b2', 'c', 'd', 'ef']) for (const k of readFileSync(join(ST, f + '.md'), 'utf8').replace(/\r/g, '').split(/\n[ \t]*\n/).map((x) => x.trim()).filter(Boolean)) {
    let m
    if (/^# /.test(k)) continue
    if ((m = k.match(/^### [\d.]+ Bài toán ([A-F]\d) — (.+)$/))) { g = { id: m[1], ten: m[2].trim(), bai: [] }; nhom.push(g); hinh = null; continue }
    if ((m = k.match(/^\[HÌNH: ([\w-]+)\]$/))) { if (hinh) throw new Error('hai hình liền nhau ' + m[1]); hinh = m[1]; continue }
    if ((m = k.match(/^##TC Đề bài\n([\s\S]+)$/))) { g.de = m[1].trim(); continue }
    if ((m = k.match(/^##NX (Cách (?:cho|hỏi) khác)\n([\s\S]+)$/))) { const b = g.bai.at(-1); b.ghi = [b.ghi, `${m[1]}: ${m[2].trim()}`].filter(Boolean).join('\n'); continue }
    if ((m = k.match(/^##VD\n([\s\S]+?)\nBài giải:\n([\s\S]+)$/))) { if (!hinh) throw new Error(`${g.id}: câu thiếu hình`); g.bai.push({ q: m[1].trim(), lg: m[2].trim(), hinh, ghi: null }); hinh = null; continue }
    throw new Error(`${f}.md: không hiểu khối: ${k.slice(0, 120)}`)
  }
  // số "Bài n" trong mô hình + đổi chỗ trỏ
  const so = new Map(), dem = {}
  for (const n of nhom) n.bai.forEach((b, i) => { b.khoa = `${n.id}.${i + 1}`; b.so = dem[n.id[0]] = (dem[n.id[0]] ?? 0) + 1; so.set(b.khoa, b.so) })
  const khacNhom = []
  for (const n of nhom) for (const b of n.bai) {
    const doi = (s) => s && s.replace(/([Cc]âu )?@([A-F]\d\.\d+)/g, (_, c, x) => {
      if (!so.has(x)) throw new Error(`${b.khoa} trỏ hỏng @${x}`)
      if (x[0] !== n.id[0]) throw new Error(`${b.khoa} trỏ sang mô hình khác @${x}`)
      return (c ? 'Bài ' : '') + so.get(x)
    })
    const tro = [...new Set([...(b.q + '\n' + b.lg).matchAll(/@([A-F]\d\.\d+)/g)].map((m) => m[1]))].filter((x) => x !== b.khoa)
    b.td = tro.filter((x) => x.startsWith(n.id + '.')); tro.filter((x) => !x.startsWith(n.id + '.')).forEach((x) => khacNhom.push(`${b.khoa}→${x}`))
    b.q = doi(b.q); b.lg = doi(b.lg).replace(/^- /gm, '') /* màn ERP tự đặt dấu đầu dòng */; b.ghi = doi(b.ghi)
    if (/@[A-F]\d/.test(b.q + b.lg + (b.ghi ?? ''))) throw new Error(b.khoa + ' còn trỏ chưa đổi')
  }
  // cấp = 1 + cấp cao nhất của tiền đề; vòng thì dừng
  const M = new Map(nhom.flatMap((n) => n.bai).map((b) => [b.khoa, b]))
  const cap = (k, d = []) => { if (d.includes(k)) throw new Error('vòng tiền đề ' + [...d, k].join('→')); const b = M.get(k); return (b.cap ??= 1 + Math.max(0, ...b.td.map((x) => cap(x, [...d, k])))) }
  for (const k of M.keys()) cap(k)
  return { nhom, khacNhom }
}
if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === join(process.cwd(), process.argv[1]).toLowerCase() || process.argv[1] === fileURLToPath(import.meta.url)) {
  const { nhom, khacNhom } = doc()
  const data = Object.entries(MO_HINH).map(([id, ten]) => { const ds = nhom.filter((n) => n.id[0] === id); return { id, ten, gt: ds[0].de, nhom: ds.map((n) => ({ ...n, them: THEM[n.id] })) } })
  const tong = nhom.flatMap((n) => n.bai)
  console.log(`${data.length} mô hình · ${nhom.length} nhóm · ${tong.length} bài · ${tong.reduce((s, b) => s + b.td.length, 0)} tiền đề cùng nhóm · ${khacNhom.length} trỏ khác nhóm (chỉ để chữ): ${khacNhom.join(' ')}`)
  if (nhom.length !== 24 || nhom.some((n) => !n.de || !THEM[n.id] || n.bai.length < 3)) throw new Error('thiếu đề / nhóm')
  const c = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 15000, statement_timeout: 60000 }); await c.connect()
  try {
    await c.query('begin')
    await c.query(`select set_config('bk.mh', $1, true), set_config('bk.cd', $2, true), set_config('bk.dau', $3, true)`, [JSON.stringify(data), CHU_DE, DAU])
    await c.query(`do $do$
declare d jsonb := current_setting('bk.mh')::jsonb; cd text := current_setting('bk.cd'); dau text := current_setting('bk.dau');
  m jsonb; n jsonb; b jsonb; g uuid; nn uuid; bb uuid; cc uuid; i int; j int;
begin
  if not exists (select 1 from dai_bdm_chu_de where id = cd and khoi = '9' and nhanh = 'hinh') then raise exception 'không thấy chủ đề %', cd; end if;
  if exists (select 1 from hinh_mo_hinh where ghi_chu like dau || ' · %') then raise exception 'đã đưa vào rồi (ghi_chu %)', dau; end if;
  create temp table _m(khoa text primary key, id uuid, cach uuid) on commit drop;
  for m in select * from jsonb_array_elements(d) loop
    g := fn_hl_tao_mo_hinh('9', m->>'ten', m->>'gt', null);
    update hinh_mo_hinh set chu_de_id = cd, ghi_chu = dau || ' · ' || (m->>'id'), thu_tu = ascii(m->>'id') - 64 where id = g;
    i := 0;
    for n in select * from jsonb_array_elements(m->'nhom') loop
      i := i + 1;
      insert into hinh_mo_hinh(ten, gia_thiet, gia_thiet_them, gt_thay_the, la_mo_hinh, phan, khoi, thu_tu, ghi_chu)
      values (n->>'ten', n->>'de', n->>'them', true, false, 'luyen', '9', i, dau || ' · ' || (n->>'id')) returning id into nn;
      insert into hinh_mo_hinh_cha(mo_hinh_id, cha_id, chinh) values (nn, g, false);
      j := 0;
      for b in select * from jsonb_array_elements(n->'bai') loop
        j := j + 1;
        insert into hinh_baitoan(mo_hinh_id, phat_bieu, cap, thu_tu, ghi_chu) values (nn, b->>'q', (b->>'cap')::int, j, b->>'ghi') returning id into bb;
        insert into hinh_cach_giai(baitoan_id, loi_giai, la_mac_dinh, thu_tu, nguon_giai, giai_method) values (bb, b->>'lg', true, 0, 'ai', 'claude_code') returning id into cc;
        insert into _m values (b->>'khoa', bb, cc);
      end loop;
    end loop;
  end loop;
  insert into hinh_cach_tien_de(cach_id, tien_de_id)
  select c.cach, t.id
    from jsonb_array_elements(d) xm, jsonb_array_elements(xm->'nhom') xn, jsonb_array_elements(xn->'bai') xb, jsonb_array_elements_text(xb->'td') x(khoa), _m t, _m c
   where t.khoa = x.khoa and c.khoa = xb->>'khoa';
end $do$`)
    const r = (await c.query(`select k.khoa, b.ma, s.so, n.ma nhom, left(n.ghi_chu, 60) gc, g.ma goc, fn_hl_gia_thiet_hieu_luc(b.id) gt, b.phat_bieu q, cg.loi_giai lg
      from _m k join hinh_baitoan b on b.id = k.id join hinh_mo_hinh n on n.id = b.mo_hinh_id join hinh_mo_hinh_cha ch on ch.mo_hinh_id = n.id
      join hinh_mo_hinh g on g.id = ch.cha_id join hinh_cach_giai cg on cg.id = k.cach join lateral fn_hl_so_hien_thi(g.id) s on s.baitoan_id = b.id`)).rows
    const N = new Map(nhom.map((n) => [n.id, n])), M = new Map(tong.map((b) => [b.khoa, b])), sai = []
    for (const x of r) { const b = M.get(x.khoa); if (x.so !== 'B' + b.so) sai.push(`${x.khoa} số ${x.so} ≠ B${b.so}`); if (x.gt !== N.get(x.khoa.slice(0, 2)).de) sai.push(x.khoa + ' giả thiết lệch'); if (x.q !== b.q || x.lg !== b.lg) sai.push(x.khoa + ' chữ lệch') }
    const nh = (await c.query(`select g.ma, count(*)::int sai from hinh_mo_hinh g, lateral fn_hl_sai_nhanh(g.id) where g.ghi_chu like $1 and g.la_mo_hinh group by 1`, [DAU + ' · %'])).rows
    const mh = (await c.query(`select g.ma, g.ten, g.chu_de_id, count(distinct ch.mo_hinh_id)::int nhom, count(b.id)::int bai from hinh_mo_hinh g join hinh_mo_hinh_cha ch on ch.cha_id = g.id join hinh_baitoan b on b.mo_hinh_id = ch.mo_hinh_id where g.ghi_chu like $1 group by 1,2,3 order by 1`, [DAU + ' · %'])).rows
    const td = (await c.query(`select count(*)::int n from hinh_cach_tien_de t join _m k on k.cach = t.cach_id`)).rows[0].n
    console.table(mh); console.log(`đọc lại ${r.length} bài, ${td} tiền đề, lệch ${sai.length}`, sai.slice(0, 5), 'sai nhánh:', nh)
    if (sai.length || nh.length || r.length !== tong.length || td !== tong.reduce((s, b) => s + b.td.length, 0)) throw new Error('đọc lại không khớp ⇒ không ghi')
    if (!GHI) { await c.query('rollback'); console.log('CHẠY THỬ — đã rollback') }
    else {
      await c.query('commit')
      writeFileSync(join(DAY, 'da-ghi.json'), JSON.stringify(Object.fromEntries(r.sort((a, b) => a.khoa.localeCompare(b.khoa, 'en', { numeric: true })).map((x) => [x.khoa, { ma: x.ma, nhom: x.nhom, mo_hinh: x.goc, hinh: M.get(x.khoa).hinh }])), null, 1))
      console.log('ĐÃ GHI')
    }
  } catch (e) { await c.query('rollback').catch(() => {}); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
}
