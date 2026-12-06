// ============================================================================
// CÔNG CỤ BẢN ĐỒ của Claude trong một PHIÊN (spec-phong-truong-khoi.md) — tay ghi DUY NHẤT của Claude.
// ----------------------------------------------------------------------------
// Bot (scripts/phien/bot.mjs) chạy Claude với biến môi trường PHIEN_ID và chỉ cho phép Bash
// `node scripts/phien/ban-do.mjs …`. Script này KHÔNG nhận mã phiên từ tham số — chỉ từ PHIEN_ID —
// nên Claude không trỏ được sang phiên/khối khác. Mọi lệnh đi qua RPC fn_phien_bd_* (chỉ service_role):
// DB tự kiểm phiên đang mở, đóng vai người mở phiên, kiểm lại quyền trưởng khối, nút thuộc đúng khối.
// GHI BẢN ĐỒ (Thùy mở lại 27/11 — "tạm thời chưa cần duyệt"): thêm / sửa / xoá / chuyển / sắp xếp nút (Đại · HGT · KHTN · Lý · Hoá · Hình–Học · Hình–Luyện),
//   lý thuyết · ví dụ, ảnh lý thuyết / ví dụ, cây Hình–Luyện ⇒ trưởng khối chốt trong chat là chạy THẲNG các lệnh ghi bên dưới (them_* · sua · chuyen_* · sap_xep ·
//   xoa_* · ghi_noi_dung · hh_bai · hinh · gan_anh_khac). KHÔNG cần phiếu, không chờ Thùy duyệt. Khoá 23/11 ("mọi thay đổi bản đồ phải gửi phiếu") ĐÃ GỠ.
//   DB báo "đang bị tạm chặn" / "đang khoá" ⇒ tài khoản mở phiên bị Thùy chặn riêng: nói lại nguyên văn rồi dừng. KHO (them_cau · phan_dang · duyet_cau ·
//   sua_cau · kho_rac · chuyen_kho · gan_anh câu kho · gan_anh_khac cau_lop/hinh_bai) làm thẳng như cũ.
// PHIẾU — TUỲ CHỌN, chỉ khi chính trưởng khối muốn Thùy xem trước một thay đổi lớn: soạn PHIẾU (danh sách lệnh đúng tham số các lệnh bên dưới + câu mô tả
//   cho Thùy đọc) ⇒ trưởng khối gật ⇒ gui_phieu. Gửi = máy CHẠY THỬ ngay, lỗi thì không nhận. Thùy duyệt ⇒ máy chạy ĐÚNG các lệnh đó trong một giao dịch
//   (một lệnh lỗi ⇒ không lệnh nào ghi). Kết quả về phiên bằng tin hệ thống.
//   gui_phieu <<'HET'  {"tieu_de":"…","ly_do":"vì sao sửa (trưởng khối nói gì)","lenh":[
//       {"ham":"bd_ghi","viec":"them_nhom","ts":{"chu_de_id":"NCD…","chuyen_de_id":"NCH…","ten":"…","mo_ta":"…"},"mo_ta":"Thêm nhóm '…' vào chuyên đề 2.3"},
//       {"ham":"bd_ghi","viec":"them_dang_bai","ts":{"nhom_id":"$1.nhom_id","ten":"…"},"mo_ta":"Thêm dạng '…' vào nhóm vừa tạo"},
//       {"ham":"lt_ghi","ts":{"loai":"dang_bai","id":"NDB…","truong":"ly_thuyet","md5_cu":"…","noi_dung":"##ĐN …"},"mo_ta":"Viết lý thuyết dạng …"},
//       {"ham":"hh_bai","viec":"sua","ts":{"ma_bai":"HH…","ten_bai":"…"},"mo_ta":"…"},
//       {"ham":"hinh","ham_hinh":"fn_hl_them_gia_thiet","args":{"p_cha":"…","p_ten":"…"},"mo_ta":"…"},
//       {"ham":"anh_gan","ts":{"loai":"dang_bai","id":"NDB…","o":"vi_du","url":"<từ tai_anh>","ten_file":"…"},"mo_ta":"…"}]}  HET
//     ham: bd_ghi (viec = them_chu_de · them_chuyen_de · them_nhom · them_dang_bai · sua · chuyen_nhom · chuyen_dang_bai · sap_xep · xoa_*) · lt_ghi (= ghi_noi_dung)
//       · hh_bai · hinh (hàm fn_hl_* / fn_hh_*) · anh_gan (= gan_anh_khac, url lấy bằng tai_anh). "$k.<trường>" = kết quả lệnh thứ k (mã vừa tạo).
//     Mỗi lệnh BẮT BUỘC "mo_ta" tiếng Việt rõ (nút nào — tên + số hiển thị — đổi gì). Xoá: ghi rõ sẽ mất gì. Tối đa 200 lệnh / phiếu.
//   tai_anh '{"file":"<png>"}'          upload ảnh đã vẽ / cắt ⇒ in URL để đặt vào lệnh anh_gan của phiếu
//   phieu                                các phiếu của phiên (số · trạng thái · lý do trả lại / lỗi)
//   huy_phieu '{"id":12}'                huỷ phiếu đang chờ duyệt (khi trưởng khối đổi ý) rồi gửi phiếu mới
//   Thùy TRẢ LẠI ⇒ đọc lý do trong tin hệ thống, sửa theo, gửi phiếu MỚI.
// HÌNH (07/11) — phiên Toán:
//   hh_xem                                                        bài học Hình–Học của khối (mã · tên · chủ đề · số câu · độ dài lý thuyết/ví dụ)
//   hh_bai '{"viec":"them","ten_bai":"…","chu_de_id":"NCD…"}' · '{"viec":"sua","ma_bai":"HH…","mo_ta":"…","vi_du":"…","ly_thuyet":"…"}' · '{"viec":"xoa","ma_bai":"HH…"}'
//   hinh '{"ham":"fn_hl_…|fn_hh_…","args":{"p_…":…}}'             gọi đúng hàm Hình màn sửa tay dùng (danh sách: scripts/phien/loai/ban_do.md §Hình)
//       Kết quả có ảnh (câu Hình–Học, bài / ý / mô hình Hình–Luyện) ⇒ lệnh tự tải ≤ 30 ảnh về, in mục "🖼 ẢNH TRONG KẾT QUẢ" ở CUỐI: Read từng tệp để XEM hình (01/12).
//   Câu Hình–Học (HHC…) dùng chung lệnh kho: them_cau ("nhanh":"hinh_hoc","ma_bai"), duyet_cau ({"ma_bai"}), sua_cau, gan_anh, kho_rac.
// CÂU TRONG KHO (06/11, Thùy: trưởng khối đủ quyền sửa kho) — câu phải đúng môn + khối của phiên:
//   duyet_cau '{"ma_cau":["…"]}' | '{"nhom_id":"…"}' | '{"dang_bai_id":"…"}'     duyệt (cả bản sao) · bo_duyet_cau cùng tham số
//   sua_cau <<'HET'  [{"ma_cau":"…","noi_dung":"…","lua_chon":[…],"dap_an":"…","loi_giai":"…"}]  HET     (chỉ trường có mặt mới sửa)
//   kho_rac <<'HET'  [{"ma_cau":"…","ly_do":"…"}]  HET                          đưa vào kho rác (khôi phục được ở màn kho)
//   chuyen_kho '{"sang":"hgt","ma_cau":["…","…"]}'                               ĐỔI KHO của câu Toán: Đại số ↔ Hình giải tích (01/12; "sang": hgt | dai; ≤ 50 câu / lô).
//       Dùng khi `phan_dang` báo "Dạng bài … không thuộc vùng … (câu … là nhánh dai|hgt)": câu nằm sai kho so với chủ đề của bản đồ
//       (vd câu vectơ khối 10 đang ở kho Đại). Câu sang kho kia nhận MÃ MỚI (in ra "mã cũ → mã mới"), câu cũ vào kho rác ⇒ các lệnh sau
//       (phan_dang, duyet_cau…) PHẢI dùng mã mới. Chỉ chuyển được câu chưa duyệt, chưa phân dạng, chưa dùng ở đâu; câu vướng thì DB nói lý do.
//       Cần người mở phiên là trưởng khối trở lên. Không chuyển được sang / từ kho Hình–Học (HHC…).
//   anh_pdf'{"file":"<pdf>","trang":3,"vung":[x0,y0,x1,y1],"ten":"cau12"}'      cắt hình (vung = tỉ lệ 0–1 của trang) ⇒ in đường dẫn PNG
//   anh_docx '{"file":"<docx>"}'                                                 tách mọi hình trong Word ⇒ in danh sách PNG
//   gan_anh '{"ma_cau":"…","file":"<png đã cắt>","o":"de|dap_an|ca_hai"}'       upload + gắn vào câu. XEM ẢNH (Read) TRƯỚC khi gắn.
//   gan_anh_khac '{"loai":"…","id":"…","o":"…","file":"<png>"}'                 gắn / THAY ảnh NGOÀI câu kho (12/11) — gắn lại = vẽ lại:
//       loai cau_lop  (id = mã câu TRÊN LỚP / ví dụ giảng; o de|dap_an|ca_hai) · nhom (o ly_thuyet) · dang_bai (o ly_thuyet|vi_du) ·
//       hh_bai (id HH…; o vi_du) · hinh_bai (id bài kho Hình–Luyện) · hinh_baitoan (id bài trong cây mô hình) · mo_hinh (id mô hình: ảnh cấu hình)
//       Lý thuyết/ví dụ: ảnh là FILE KÈM của ô (màn hiện "📎 Tài liệu kèm"), không chèn giữa chữ.
//   ve_hinh '{"ten":"cau12","w":420,"h":300,"luoi":30}' <<'HET'                 VẼ hình sạch (không watermark) từ nét SVG ⇒ in đường dẫn PNG
//   <polygon points="60,240 300,240 300,80"/><text x="48" y="262" stroke="none" fill="#111" font-style="italic">A</text>
//   HET     Chỉ thẻ vẽ: g line polyline polygon path circle ellipse rect text tspan (defs marker). Khung sẵn: nền trắng,
//           nét #222 dày 2, chữ Times 26 (chữ nhớ thêm stroke="none" fill="#111"). "luoi" = cạnh ô lưới vuông (px, tuỳ chọn).
//           Toạ độ gốc trên-trái, y hướng xuống; tự tính cho KHỚP dữ kiện đề. Soát ảnh bằng Read rồi gan_anh.
//   dung_hinh <<'HET'  {"ten":"cau7","diem":[["B",[0,0]],["C",[6,0]],["A",[1.5,4]],["H",["chan","A","B","C"]]],
//                       "ve":[["da_giac",["A","B","C"]],["doan","A","H",{"dut":true}],["goc_vuong","H","A","C"],["nhan","tat_ca"]]}  HET
//           DỰNG hình lớp 6–12 KHÔNG tính toạ độ nhẩm: khai điểm bằng toạ độ toán (y hướng LÊN, [x,y,z] = không gian, chiếu xiên)
//           hoặc phép dựng; máy tính toạ độ + tự co khung + tự đặt nhãn. Danh sách phép/nét: loai/nhap_kho.md §Dựng hình.
// GIẢI BÀI TỪ ẢNH (20/11, spec-quan-ly-chat-luong §6.5):
//   thu <<'HET'  (đoạn JavaScript tính độc lập với lời giải, in kết quả bằng console.log)  HET     THỬ đáp số — hộp cát, 10 giây, không file/mạng
//   anh_cat '{"file":"<ảnh đính kèm>","vung":[x0,y0,x1,y1],"phong":2,"ten":"cau3"}'              cắt + phóng vùng ảnh (tỉ lệ 0–1) ⇒ in đường dẫn PNG, Read để xem
// XOÁ (05/11, Thùy: trưởng khối đủ quyền): xoa_chu_de '{"id":..}' · xoa_chuyen_de '{"chu_de_id":..,"chuyen_de_id":..}' ·
// xoa_nhom '{"id":..}' · xoa_dang_bai '{"id":..}' — chỉ chạy sau khi người mở phiên gật trong chat.
//
// Cách dùng (Claude gọi):
//   node scripts/phien/ban-do.mjs xem                    cây bản đồ của khối (mã + tên + mô tả + số câu)
//   node scripts/phien/ban-do.mjs xem --json             như trên, JSON thô
//   node scripts/phien/ban-do.mjs thay-doi [--tu <ISO>]  thay đổi bản đồ khối từ lượt Claude trước (ai sửa · Claude hay sửa tay)
//   node scripts/phien/ban-do.mjs <lệnh> '<json>'        ghi 1 lệnh:
//     them_chu_de     {"ten": "...", "nhanh": "toan|hgt|hinh"}            (nhanh chỉ Toán, mặc định toan)
//     them_chuyen_de  {"chu_de_id": "...", "ten": "...", "mo_ta": "..."}
//     them_nhom       {"chu_de_id": "...", "chuyen_de_id": "...", "ten": "...", "mo_ta": "..."}
//     them_dang_bai   {"nhom_id": "...", "ten": "...", "mo_ta": "..."}
//     sua             {"loai": "chu_de|chuyen_de|nhom|dang_bai", "id": "...", "ten": "...", "mo_ta": "..."}  (chỉ ten, mo_ta)
//     chuyen_nhom     {"id": "<nhóm>", "chu_de_id": "...", "chuyen_de_id": "..."}
//     chuyen_dang_bai {"id": "<dạng bài>", "nhom_id": "..."}
//     sap_xep         {"loai": "chu_de|o|nhom|dang_bai", "ids": ["...", "..."], "chu_de_id": "<chỉ khi loai=o>"}
//   ── phiên LÝ THUYẾT DẠNG ──
//   node scripts/phien/ban-do.mjs doc '{"loai":"nhom|dang_bai|chuyen_de","id":"..."}'   đọc ĐỦ nội dung + md5 từng ô
//   node scripts/phien/ban-do.mjs ghi_noi_dung '{"loai":"dang_bai","id":"...","truong":"ly_thuyet|vi_du|mo_ta","md5_cu":"..."}' <<'HET'
//   <nội dung — dán nguyên văn, $ và \ giữ nguyên vì delimiter có nháy>
//   HET
//     Ô cho phép: chuyen_de.mo_ta · nhom.mo_ta|ly_thuyet · dang_bai.mo_ta|ly_thuyet|vi_du. Ô đang có chữ ⇒ BẮT BUỘC md5_cu
//     (lấy từ doc) — lệch là trưởng khối vừa sửa tay, phải doc lại. Không ghi nội dung trống. Kiểm định dạng trước khi gửi.
//   ── phiên NHẬP KHO & PHÂN DẠNG ──
//   node scripts/phien/ban-do.mjs kho-tong                                    số câu từng hàng của khối (trong · de_xuat · thieu · mau)
//   node scripts/phien/ban-do.mjs kho-cau '{"hang":"trong|de_xuat|thieu|mau","limit":20,"offset":0}'   một trang câu (đề · đáp án · dạng cũ · đề xuất)
//   node scripts/phien/ban-do.mjs kho-dang '{"dang_bai_id":"...","limit":30}'  câu đang nằm trong một dạng (rà lại sau khi sửa mô tả)
//     Câu CÓ HÌNH (01/12): kho-cau / kho-dang tự tải ảnh đề + ảnh đáp án về thư mục tạm của phiên, in dòng "🖼 … <đường dẫn>" ⇒ Read để XEM hình rồi mới phân / duyệt.
//   node scripts/phien/ban-do.mjs anh_xem '{"url":"<địa chỉ ảnh trên kho>"}'   xem ảnh bất kỳ đã nằm trên kho (câu Hình–Học, bài / mô hình Hình–Luyện, file kèm lý thuyết…;
//                                                                              url lấy từ kết quả hinh · hh_xem · doc; nhiều ảnh: {"url":["…","…"]}) ⇒ in đường dẫn, Read để xem
//   ⚠ LỆNH GHI (Thùy chốt 06/12): dữ liệu = JSON MỘT DÒNG trong dấu nháy đơn làm tham số, chạy trần (không 2>/dev/null, không |, không biến/for).
//     Heredoc chỉ khi nội dung có dấu nháy đơn ' hoặc là văn bản nhiều dòng. Lệnh bị máy chạy phiên từ chối ≠ thiếu quyền (CHUNG.md mục 10).
//   node scripts/phien/ban-do.mjs phan_dang '[{"ma_cau":"...","ket_qua":"cao","dang_bai_id":"NDB..."},{"ma_cau":"...","ket_qua":"vua","dang_bai_id":"NDB...","ly_do":"..."}]'
//                                                                              phân một lô ≤ 50 câu; các trường (heredoc khi có dấu '):
//   node scripts/phien/ban-do.mjs phan_dang <<'HET'
//   [{"ma_cau":"...","ket_qua":"cao","dang_bai_id":"NDB..."},
//    {"ma_cau":"...","ket_qua":"vua","dang_bai_id":"NDB...","ly_do":"phân vân với NDB... vì ..."},
//    {"ma_cau":"...","ket_qua":"thieu","ly_do":"câu hỏi ... mà bản đồ chưa có dạng","chu_de_id":"NCD... (tuỳ chọn)"}]
//   HET
//     cao = CHẮC ⇒ tự gán (hậu kiểm mẫu ~10%) · vua = chưa chắc ⇒ trưởng khối duyệt · thieu = bản đồ thiếu dạng.
//     Câu NGƯỜI đã quyết thì DB từ chối — trừ khi người mở phiên bảo đổi: thêm "ghi_de": true vào câu đó. Câu lỗi không kéo cả lô.
//   node scripts/phien/ban-do.mjs them_cau <<'HET'                             đưa ≤ 20 BÀI TẬP MỚI vào kho (04/11):
//   [{"nhanh":"dai","loai_cau":"tu_luan","noi_dung":"...","loi_giai":"...","dap_an":"...","ten_de_goc":"tên tài liệu",
//     "phan":{"ket_qua":"cao","dang_bai_id":"NDB..."}},
//    {"nhanh":"hgt","loai_cau":"trac_nghiem","noi_dung":"...","lua_chon":["A","B","C","D"],"dap_an":"B","phan":{"ket_qua":"thieu","ly_do":"..."}}]
//   HET
//     nhanh dai | hgt · loai_cau trac_nghiem | tra_loi_ngan | tu_luan | dung_sai (Đ/S không kèm phan). Câu trùng kho ⇒ KHÔNG thêm, trả mã cũ.
//     Câu vào dạng chờ của khối, chưa duyệt. `phan` (tuỳ chọn) = xếp luôn, cùng luật phan_dang.
// ============================================================================
import { readFileSync, mkdirSync, existsSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { createClient } from '@supabase/supabase-js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const envRaw = (() => { try { return readFileSync(join(root, '.env.local'), 'utf8') } catch { return '' } })()
const env = (k) => envRaw.match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '') ?? process.env[k]

const loi = (m) => { console.log(`LỖI: ${m}`); process.exit(1) }
const PHIEN = process.env.PHIEN_ID
if (!PHIEN) loi('Không có PHIEN_ID — công cụ này chỉ chạy bên trong một phiên do bot mở.')
const SB_URL = env('VITE_SUPABASE_URL'), SB_SERVICE = env('SUPABASE_SERVICE_ROLE')
if (!SB_URL || !SB_SERVICE) loi('Máy chạy bot thiếu cấu hình Supabase (.env.local).')
const svc = createClient(SB_URL, SB_SERVICE)

const [lenh, ...con] = process.argv.slice(2)
const co = (ten) => { const i = con.indexOf(ten); return i >= 0 ? (con[i + 1] ?? '') : null }

// In cây gọn cho Claude đọc: mã (bất biến, dùng để ra lệnh) + số hiển thị (chỉ để nói với người) + tên + mô tả.
function inCay(cay) {
  const L = []
  const mt = (s) => (s && String(s).trim() ? ` — ${String(s).replace(/\s+/g, ' ').trim().slice(0, 300)}` : '')
  for (const cd of cay?.chu_de ?? []) {
    L.push(`CHỦ ĐỀ ${cd.id} [${cd.thu_tu ?? ''}] ${cd.ten}${cd.nhanh ? ` (vùng ${cd.nhanh})` : ''}`)
    for (const o of cd.o ?? []) {
      const chung = (o.cung_co_o ?? []).length ? ` (dùng chung: ${(o.cung_co_o).map((x) => `${x.ten}/k${x.khoi}`).join(', ')})` : ''
      L.push(`  CHUYÊN ĐỀ ${o.chuyen_de_id} [${o.so ?? o.thu_tu ?? ''}] ${o.ten}${mt(o.mo_ta)}${chung}`)
      for (const n of o.nhom ?? []) {
        L.push(`    NHÓM ${n.id} [${n.so ?? n.thu_tu ?? ''}] ${n.ten}${mt(n.mo_ta)}${n.co_ly_thuyet ? ' · có LT' : ''}`)
        for (const d of n.dang_bai ?? []) {
          L.push(`      DẠNG ${d.id} [${d.so ?? d.thu_tu ?? ''}] ${d.ten}${mt(d.mo_ta)} · ${d.so_cau ?? 0} câu${d.co_ly_thuyet ? ' · LT✓' : ''}${d.co_vi_du ? ' · VD✓' : ''}`)
        }
      }
    }
  }
  return L.length ? L.join('\n') : '(Bản đồ khối này đang trống.)'
}

// In nội dung đọc được: mỗi ô kèm md5 (để ghi đè an toàn) — Claude đọc chữ thật, không phải JSON lồng.
function inNoiDung(d) {
  const o = (ten, nd, md5) => `── ${ten}${md5 ? ` (md5 ${md5})` : ''}:\n${nd && String(nd).trim() ? nd : '(trống)'}`
  const L = []
  if (d.loai === 'nhom') {
    L.push(`NHÓM ${d.id} — ${d.ten}  (chủ đề ${d.chu_de} › chuyên đề ${d.chuyen_de})${d.co_file_ly_thuyet ? '  · có FILE lý thuyết đính kèm' : ''}`)
    L.push(o('mo_ta', d.mo_ta, d.md5?.mo_ta), o('ly_thuyet', d.ly_thuyet, d.md5?.ly_thuyet))
    for (const x of d.dang_bai ?? []) {
      L.push(`\n== DẠNG ${x.id} [${x.thu_tu}] ${x.ten}`)
      L.push(o('mo_ta', x.mo_ta, x.md5?.mo_ta), o('ly_thuyet', x.ly_thuyet, x.md5?.ly_thuyet), o('vi_du', x.vi_du, x.md5?.vi_du))
    }
  } else if (d.loai === 'dang_bai') {
    L.push(`DẠNG ${d.id} — ${d.ten}  (nhóm ${d.nhom?.id} ${d.nhom?.ten})`)
    L.push(o('mo_ta', d.mo_ta, d.md5?.mo_ta), o('ly_thuyet', d.ly_thuyet, d.md5?.ly_thuyet), o('vi_du', d.vi_du, d.md5?.vi_du))
    L.push(`\n── lý thuyết NHÓM cha (đừng chép lặp):\n${d.nhom?.ly_thuyet?.trim() ? d.nhom.ly_thuyet : '(trống)'}`)
    L.push(`\n── các dạng anh em (mô tả phải phân biệt được):\n${(d.dang_anh_em ?? []).map((x) => `- ${x.id} ${x.ten}${x.mo_ta ? ` — ${x.mo_ta}` : ''}`).join('\n') || '(không có)'}`)
  } else {
    L.push(`CHUYÊN ĐỀ ${d.id} — ${d.ten}`, o('mo_ta', d.mo_ta, d.md5?.mo_ta))
    L.push(`Nhóm trong khối: ${(d.nhom ?? []).map((x) => `${x.id} ${x.ten}`).join(' · ') || '(chưa có)'}`)
  }
  return L.join('\n')
}

// ẢNH ĐÃ NẰM TRÊN KHO (01/12 — trưởng khối báo "Claude chưa đọc được hình"): tải về thư mục tạm của phiên để Claude Read.
// Trước 01/12 kho-cau / kho-dang chỉ in "ĐỀ CÓ HÌNH (bạn không xem được)" ⇒ mọi câu có hình bị đẩy về trưởng khối duyệt tay (Toán 10: ~7.700 câu chờ phân).
// Chỉ tải ảnh trong kho lưu trữ của chính hệ (…/storage/v1/object/public/<bucket>/…) — URL lạ không tải. Tên tệp bám tên ảnh trên kho ⇒ ảnh bị thay thì tải bản mới.
async function taiAnhKhoVeTam(url, ten) {
  const goc = `${SB_URL.replace(/\/+$/, '')}/storage/v1/object/public/`
  const u = String(url ?? '').trim()
  if (!u.startsWith(goc)) return { loi: 'ảnh nằm ngoài kho lưu trữ của hệ' }
  const [bucket, ...phan] = decodeURIComponent(u.slice(goc.length).split(/[?#]/)[0]).split('/')
  const tep = phan.at(-1) ?? ''
  if (!bucket || !tep || phan.includes('..')) return { loi: 'đường dẫn ảnh không hợp lệ' }
  const duoi = (tep.match(/\.(png|jpe?g|webp|gif)$/i)?.[1] ?? '').toLowerCase()
  if (!duoi) return { loi: 'không phải tệp ảnh png / jpg / webp / gif' }
  const tam = join(root, 'scripts', 'phien', '.tam', PHIEN, 'kho-anh'); mkdirSync(tam, { recursive: true })
  const dich = join(tam, `${String(ten).replace(/[^\w.-]/g, '_')}-${createHash('md5').update(`${bucket}/${phan.join('/')}`).digest('hex').slice(0, 8)}.${duoi}`)
  if (!existsSync(dich)) {
    const { data, error } = await svc.storage.from(bucket).download(phan.join('/'))
    if (error || !data) return { loi: error?.message ?? 'tải không được' }
    writeFileSync(dich, Buffer.from(await data.arrayBuffer()))
  }
  return { file: dich }
}
// Ảnh đề + ảnh đáp án của một trang câu: gắn đường dẫn tệp vào từng câu (_anh_de_file / _anh_dap_an_file) cho inCau in ra. 6 ảnh một lượt.
async function taiAnhCuaCau(rows) {
  const viec = []
  for (const c of rows) for (const o of ['anh_de', 'anh_dap_an']) {
    if (typeof c[o] !== 'string' || !c[o].trim()) continue
    viec.push(async () => {
      const r = await taiAnhKhoVeTam(c[o], `${c.ma_cau}-${o === 'anh_de' ? 'de' : 'dap_an'}`).catch((e) => ({ loi: e.message }))
      if (r.file) c[`_${o}_file`] = r.file; else c[`_${o}_loi`] = r.loi
    })
  }
  for (let i = 0; i < viec.length; i += 6) await Promise.all(viec.slice(i, i + 6).map((f) => f()))
}

// Ảnh nằm RẢI RÁC trong một kết quả JSON bất kỳ (lệnh `hinh`: câu Hình–Học, bài / ý / mô hình Hình–Luyện): dò mọi giá trị chữ là địa chỉ ảnh trên kho, tải về,
// trả các dòng "<mã đối tượng> · <ô> → <tệp>" để in SAU khối JSON. Mã = ma_y / ma_cau / ma_bai / ma / id của đối tượng gần nhất chứa ô ảnh. Tối đa `toiDa` ảnh một lượt.
async function taiAnhTrongJson(data, toiDa = 30) {
  const goc = `${SB_URL.replace(/\/+$/, '')}/storage/v1/object/public/`
  const thay = [], daCo = new Set()
  const di = (v, ma, khoa) => {
    if (typeof v === 'string') { if (v.startsWith(goc) && /\.(png|jpe?g|webp|gif)([?#]|$)/i.test(v) && !daCo.has(v)) { daCo.add(v); thay.push({ url: v, ma, khoa }) } return }
    if (Array.isArray(v)) { for (const x of v) di(x, ma, khoa); return }
    if (v && typeof v === 'object') {
      const m = v.ma_y ?? v.ma_cau ?? v.ma_bai ?? v.ma ?? v.id ?? ma
      for (const [k, x] of Object.entries(v)) di(x, typeof m === 'string' || typeof m === 'number' ? String(m) : ma, k)
    }
  }
  di(data, 'anh', 'anh')
  const lay = thay.slice(0, toiDa), dong = []
  for (let i = 0; i < lay.length; i += 6) {
    await Promise.all(lay.slice(i, i + 6).map(async (a) => {
      const r = await taiAnhKhoVeTam(a.url, `${a.ma}-${a.khoa}`).catch((e) => ({ loi: e.message }))
      a.kq = r.file ? r.file : `KHÔNG tải được (${r.loi})`
    }))
  }
  for (const a of lay) dong.push(`  ${a.ma} · ${a.khoa} → ${a.kq}`)
  if (thay.length > lay.length) dong.push(`  … còn ${thay.length - lay.length} ảnh chưa tải — thu hẹp tham số (p_limit / p_gioi_han / p_offset) hoặc dùng anh_xem với địa chỉ trong kết quả.`)
  return dong
}

// Một câu cho Claude đọc khi phân dạng. Câu có HÌNH: in đường dẫn ảnh đã tải về để Claude Read (taiAnhCuaCau chạy trước); tải hỏng ⇒ ghi rõ để tự hạ mức chắc.
function inCau(c) {
  const L = [`CÂU ${c.ma_cau}${c.nhanh ? ` [${c.nhanh}]` : ''}${c.loai || c.loai_cau ? ` (${c.loai ?? c.loai_cau})` : ''}${c.nguon_gan ? ` · đang gán: ${c.nguon_gan === 'ai' ? 'AI' : c.nguon_gan}` : ''}`]
  if (c.dang_cu || c.chuyen_de_cu) L.push(`  bản đồ cũ: ${[c.chuyen_de_cu, c.dang_cu].filter(Boolean).join(' › ')}`)
  L.push(`  đề: ${String(c.noi_dung ?? '').trim()}`)
  if (Array.isArray(c.lua_chon) && c.lua_chon.length) L.push(`  lựa chọn: ${c.lua_chon.join(' | ')}`)
  if (Array.isArray(c.menh_de) && c.menh_de.length) L.push(`  mệnh đề: ${c.menh_de.map((m) => m.noi_dung ?? '').join(' | ')}`)
  if (c.dap_an) L.push(`  đáp án: ${c.dap_an}`)
  if (c.loi_giai) L.push(`  lời giải: ${String(c.loi_giai).replace(/\s+/g, ' ').slice(0, 600)}`)
  if (c._anh_de_file) L.push(`  🖼 ĐỀ CÓ HÌNH: ${c._anh_de_file} — Read ảnh này TRƯỚC khi phân dạng / duyệt câu (đề phụ thuộc hình mà chưa xem ảnh thì đừng phân "cao")`)
  else if (c.anh_de) L.push(`  ⚠ ĐỀ CÓ HÌNH nhưng chưa tải được ảnh (${c._anh_de_loi ?? 'chưa tải'}) — đề phụ thuộc hình thì đừng phân "cao"`)
  if (c._anh_dap_an_file) L.push(`  🖼 đáp án / lời giải có hình: ${c._anh_dap_an_file} (Read khi cần soát đáp án)`)
  else if (c.anh_dap_an) L.push(`  ⚠ đáp án có hình nhưng chưa tải được ảnh (${c._anh_dap_an_loi ?? 'chưa tải'})`)
  if (c.dang_bai_id) L.push(`  dạng hiện tại/đề xuất: ${c.dang_bai_id} ${c.dang_bai ?? ''}${c.nhom ? ` (nhóm ${c.nhom})` : ''}${c.chac ? ` · mức ${c.chac}` : ''}`)
  if (c.ly_do) L.push(`  lý do trước: ${c.ly_do}`)
  return L.join('\n')
}

// Kiểm định dạng theo spec-format-noidung.md + khuôn K9/K11 (kho-rules/dai/k11.md §4). Lỗi ⇒ chặn; cảnh báo ⇒ vẫn ghi.
const KI_HIEU = ['ĐL', 'DL', 'ĐN', 'DN', 'TC', 'CY', 'PP', 'VD', 'NX', 'BT']
function kiemDinhDang(t, truong) {
  const loi = [], canh_bao = []
  const doiDo = (t.replace(/\\\$/g, '').match(/\$/g) ?? []).length
  if (doiDo % 2) loi.push('số dấu $ lẻ — có công thức chưa đóng')
  if (/\$\$/.test(t)) loi.push('không dùng $$…$$ — chỉ $…$')
  if (/\\\(|\\\[/.test(t)) loi.push('không dùng \\( \\[ — chỉ $…$')
  for (const m of t.matchAll(/^##(\S*)/gm)) if (!KI_HIEU.includes(m[1])) loi.push(`kí hiệu khối lạ "##${m[1]}" — chỉ ##ĐL ##ĐN ##TC ##CY ##PP ##VD ##NX ##BT`)
  if (truong === 'vi_du' && !/^##VD/m.test(t)) canh_bao.push('ô ví dụ nên mở mỗi ví dụ bằng ##VD')
  if (truong === 'vi_du' && /^##VD/m.test(t) && !/^(Bài giải|Lời giải|Giải)\s*[:.]/m.test(t)) canh_bao.push('ví dụ chưa có dòng "Bài giải:"')
  if (/\\times/.test(t)) canh_bao.push('dấu nhân nên dùng \\cdot thay \\times')
  if (/^(?:Bước|B)\s*\d+\s*[:.]/m.test(t)) canh_bao.push('##PP không ghi "Bước N" — app tự đánh số')
  if (/(^|[^*])\*[^*\s][^*]*\*(?!\*)/.test(t)) canh_bao.push('chỉ dùng **đậm**, không *nghiêng*')
  return { loi, canh_bao }
}

// Upload 1 ảnh png/jpg lên bucket kho-anh (tên ngẫu nhiên, không ghi đè ảnh cũ) ⇒ trả URL công khai. Dùng chung gan_anh + gan_anh_khac.
async function taiAnh(file) {
  const { readFileSync: doc, existsSync: co } = await import('node:fs')
  const { extname: duoiFile } = await import('node:path')
  if (!co(file)) loi(`Không thấy file ${file}`)
  const duoi = duoiFile(file).toLowerCase().replace('.', '')
  if (!['png', 'jpg', 'jpeg'].includes(duoi)) loi('Chỉ gắn ảnh png / jpg.')
  const duongDan = `${crypto.randomUUID()}.${duoi}`
  const { error } = await svc.storage.from('kho-anh').upload(duongDan, doc(file), { contentType: duoi === 'png' ? 'image/png' : 'image/jpeg', upsert: false })
  if (error) loi(`Upload lỗi: ${error.message}`)
  return svc.storage.from('kho-anh').getPublicUrl(duongDan).data.publicUrl
}

function docStdin() {
  return new Promise((resolve) => {
    let s = ''
    const het = setTimeout(() => loi('Không nhận được nội dung: dùng heredoc  … ghi_noi_dung \'{…}\' <<\'HET\'  (nội dung)  HET'), 10_000)
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', (d) => { s += d })
    process.stdin.on('end', () => { clearTimeout(het); resolve(s) })
  })
}

if (!lenh || lenh === 'tro-giup' || lenh === '--help') {
  // In đúng khối "Cách dùng" ở đầu file — một nguồn, không chép hướng dẫn hai nơi.
  const dong = readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n')
  // 12/11: in TỪ dòng HÌNH (đầu khối lệnh) — trước chỉ in từ "Cách dùng" nên lệnh Hình/kho/ảnh/vẽ bị giấu, phiên tưởng chưa có lệnh.
  const tu = dong.findIndex((l) => l.startsWith('// GHI BẢN ĐỒ'))   // 01/12: khối "ghi thẳng" đứng đầu (23/11–27/11 là khối PHIẾU bắt buộc)
  const den = dong.findIndex((l, i) => i > tu && l.startsWith('// ====='))
  console.log(dong.slice(tu, den).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'))
  process.exit(0)
}

if (lenh === 'xem') {
  const { data, error } = await svc.rpc('fn_phien_bd_xem', { p_phien: PHIEN })
  if (error) loi(error.message)
  if (con.includes('--json')) console.log(JSON.stringify(data, null, 1))
  else {
    console.log(`Bản đồ ${data.mon} khối ${data.khoi}\n\n${inCay(data.cay)}`)
    // 12/11: chủ đề vùng hinh chỉ in tên ở cây trên ⇒ in luôn phần bên trong (Hình–Học: bài · Hình–Luyện: mô hình).
    // Trước đó phiên Toán 7 xem bản đồ không thấy gì của Hình ⇒ tưởng chưa có lệnh, treo "chờ Thùy mở lệnh" 2 ngày.
    if (data.mon === 'Toán' && JSON.stringify(data.cay ?? '').includes('"hinh"')) {
      const hh = await svc.rpc('fn_phien_hh_xem', { p_phien: PHIEN })
      const mh = await svc.rpc('fn_phien_hinh_goi', { p_phien: PHIEN, p_ham: 'fn_hl_mo_hinh_luyen', p_args: { p_khoi: data.khoi } })
      console.log('\n── PHẦN HÌNH ── (lệnh: hh_xem · hh_bai · hinh {"ham":"fn_hl_…|fn_hh_…","args":{…}} — danh sách hàm: loai/ban_do.md §Hình)')
      console.log('HÌNH – HỌC (bài học = dạng, mã HH…):')
      if (hh.error) console.log('  (lỗi: ' + hh.error.message + ')')
      else for (const x of (Array.isArray(hh.data) ? hh.data : [])) console.log(`  ${x.ma_bai} · ${x.ten_bai} · ${x.chu_de ? 'chủ đề ' + x.chu_de + ' (' + x.chu_de_id + ')' : 'chưa gắn chủ đề'} · ${x.so_cau} câu (${x.so_cau_duyet} duyệt) · LT ${x.ky_tu_ly_thuyet} · VD ${x.ky_tu_vi_du} ký tự`)
      console.log('HÌNH – LUYỆN (mô hình — đọc: hinh fn_hl_goc_mo_hinh {"p_mh":id} · fn_hl_kho_cua_mo_hinh {"p_mo_hinh":id,"p_gioi_han":50} · fn_hl_nhom_bai_cua_cay {"p_goc":id}):')
      if (mh.error) console.log('  (lỗi: ' + mh.error.message + ')')
      else for (const x of mh.data ?? []) console.log(`  ${x.ma} · ${x.ten} · chủ đề ${x.chu_de_id} · ${x.so_bai} bài · id ${x.id}`)
    }
  }
  process.exit(0)
}

if (lenh === 'thay-doi') {
  const { data, error } = await svc.rpc('fn_phien_bd_thay_doi', { p_phien: PHIEN, p_tu: co('--tu') || null })
  if (error) loi(error.message)
  const ds = data.thay_doi ?? []
  if (!ds.length) { console.log(`Không có thay đổi nào trên bản đồ khối ${data.khoi} từ ${data.tu}.`); process.exit(0) }
  // Ô chữ dài (lý thuyết, ví dụ) chỉ hiện độ dài + đầu đoạn — muốn đọc đủ thì dùng lệnh doc.
  const gon = (r) => r ? JSON.stringify(Object.fromEntries(Object.entries(r)
    .filter(([k]) => !['created_at', 'updated_at'].includes(k) && !k.endsWith('_file_url') && !k.endsWith('_ten_file'))
    .map(([k, v]) => ['ly_thuyet', 'vi_du', 'mo_ta'].includes(k) && typeof v === 'string' && v.length > 80 ? [k, `«${v.length} ký tự: ${v.slice(0, 80).replace(/\s+/g, ' ')}…»`] : [k, v]))) : '∅'
  console.log(`${ds.length} thay đổi trên bản đồ khối ${data.khoi} từ ${data.tu}:`)
  for (const t of ds) console.log(`- ${t.at} · ${t.nguon === 'claude' ? 'CLAUDE (qua phiên)' : 'SỬA TAY'} · ${t.ai_sua} · ${t.hanh_dong} ${t.loai}\n    cũ: ${gon(t.cu)}\n    mới: ${gon(t.moi)}`)
  process.exit(0)
}

if (lenh === 'kho-tong') {
  const { data, error } = await svc.rpc('fn_phien_kho_tong', { p_phien: PHIEN })
  if (error) loi(error.message)
  const d = data.dem ?? {}
  console.log(`Kho khối ${data.khoi}: chưa có dạng (trong) ${d.trong ?? '?'} · đề xuất chờ duyệt ${d.de_xuat ?? '?'} · thiếu dạng ${d.thieu ?? '?'} · mẫu hậu kiểm chờ xem ${d.mau ?? '?'}` +
    (d.kiem_n != null ? ` · đã kiểm mẫu ${d.kiem_n} câu, giữ ${d.kiem_giu}` : ''))
  process.exit(0)
}

// THỬ ĐÁP SỐ (spec-giai-bai §A12, spec-quan-ly-chat-luong §6.5.5): chạy đoạn JavaScript tính độc lập với lời giải.
// Hộp cát: tiến trình riêng với `node --permission` (cấm đọc/ghi file, mạng, tiến trình con, worker), env gần như rỗng, hết giờ 10 giây.
if (lenh === 'thu') {
  const { spawnSync } = await import('node:child_process')
  const ma = (await docStdin()).replace(/^\n+|\s+$/g, '')
  if (!ma) loi('Không có đoạn mã. Dùng: node scripts/phien/ban-do.mjs thu <<\'HET\'  (mã JS, in kết quả bằng console.log)  HET')
  if (ma.length > 20000) loi('Đoạn mã quá dài (tối đa 20.000 ký tự).')
  const kq = spawnSync(process.execPath, ['--permission', '-e', ma], {
    timeout: 10_000, encoding: 'utf8', maxBuffer: 1 << 20, windowsHide: true,
    env: process.platform === 'win32' ? { SystemRoot: process.env.SystemRoot ?? 'C:\\Windows' } : {},
  })
  if (kq.error?.code === 'ETIMEDOUT') loi('Quá 10 giây — thu gọn phép thử (bớt vòng lặp vét cạn).')
  if (kq.error) loi(`Không chạy được: ${kq.error.message}`)
  console.log((kq.stdout ?? '').slice(0, 6000) || '(không in gì — dùng console.log để in kết quả)')
  if (kq.stderr?.trim()) console.log(`⚠ lỗi khi chạy (exit ${kq.status}):\n${kq.stderr.trim().slice(0, 1500)}`)
  process.exit(0)
}

let ts
const thamSo = con[0] ?? (['phan_dang', 'them_cau', 'sua_cau', 'kho_rac', 'dung_hinh', 'gui_phieu'].includes(lenh) ? await docStdin() : '{}')
try { ts = JSON.parse(thamSo) } catch { loi(`Tham số phải là JSON MỘT DÒNG trong dấu nháy đơn (heredoc chỉ khi nội dung có dấu nháy đơn), vd: node scripts/phien/ban-do.mjs ${lenh} '{"ten":"..."}'`) }

if (lenh === 'doc') {
  const { data, error } = await svc.rpc('fn_phien_bd_doc', { p_phien: PHIEN, p_loai: ts.loai, p_id: ts.id })
  if (error) loi(error.message)
  console.log(inNoiDung(data))
  process.exit(0)
}

if (lenh === 'kho-cau' || lenh === 'kho-dang') {
  const { data, error } = lenh === 'kho-cau'
    ? await svc.rpc('fn_phien_kho_hang', { p_phien: PHIEN, p_hang: ts.hang ?? 'trong', p_limit: ts.limit ?? 20, p_offset: ts.offset ?? 0 })
    : await svc.rpc('fn_phien_kho_dang', { p_phien: PHIEN, p_dang_bai: ts.dang_bai_id, p_limit: ts.limit ?? 30, p_offset: ts.offset ?? 0 })
  if (error) loi(error.message)
  const rows = lenh === 'kho-cau' ? (data.rows ?? []) : (data ?? [])
  const tong = lenh === 'kho-cau' ? data.tong : rows[0]?.tong
  await taiAnhCuaCau(rows)   // 01/12: câu có hình ⇒ tải ảnh về thư mục tạm của phiên, inCau in đường dẫn để Claude Read
  console.log(lenh === 'kho-cau' ? `Hàng "${ts.hang ?? 'trong'}": ${tong ?? 0} câu — trang này ${rows.length} câu (offset ${ts.offset ?? 0})` : `Dạng ${ts.dang_bai_id}: ${tong ?? 0} câu — trang này ${rows.length}`)
  console.log(rows.map(inCau).join('\n\n') || '(không có câu)')
  process.exit(0)
}

// XEM ẢNH BẤT KỲ ĐANG NẰM TRÊN KHO (01/12): ảnh câu Hình–Học, bài / mô hình Hình–Luyện, file kèm lý thuyết / ví dụ… — URL lấy từ kết quả `hinh` · `hh_xem` · `doc`.
if (lenh === 'anh_xem') {
  const ds = (Array.isArray(ts.url) ? ts.url : [ts.url]).filter((u) => typeof u === 'string' && u.trim())
  if (!ds.length) loi('anh_xem cần {"url":"<địa chỉ ảnh trên kho>"} hoặc {"url":["…","…"]} (tối đa 20).')
  if (ds.length > 20) loi('Mỗi lượt xem tối đa 20 ảnh.')
  for (const [i, u] of ds.entries()) {
    const r = await taiAnhKhoVeTam(u, `xem${i + 1}`).catch((e) => ({ loi: e.message }))
    console.log(r.file ? `Ảnh ${i + 1}: ${r.file} — dùng Read để xem.` : `Ảnh ${i + 1}: KHÔNG tải được (${r.loi}).`)
  }
  process.exit(0)
}

if (lenh === 'phan_dang') {
  if (!Array.isArray(ts)) loi('phan_dang cần một MẢNG câu (xem tro-giup).')
  const { data, error } = await svc.rpc('fn_phien_kho_phan', { p_phien: PHIEN, p_ds: ts })
  if (error) loi(error.message)
  console.log(`Phân lô: ${data.ok} câu OK · ${data.loi} câu lỗi`)
  for (const x of data.chi_tiet ?? []) if (!x.ok) console.log(`  ✗ ${x.ma_cau}: ${x.loi}`)
  process.exit(0)
}

if (lenh === 'hh_xem') {
  const { data, error } = await svc.rpc('fn_phien_hh_xem', { p_phien: PHIEN })
  if (error) loi(error.message)
  const moTa = (b) => (b.mo_ta ? `\n    mô tả: ${String(b.mo_ta).replace(/\s+/g, ' ').slice(0, 200)}` : '')
  console.log((data ?? []).map((b) => `${b.ma_bai} · ${b.ten_bai}${b.chu_de ? ` [${b.chu_de_id} ${b.chu_de}]` : ''} · ${b.so_cau} câu (${b.so_cau_duyet} duyệt) · lý thuyết ${b.ky_tu_ly_thuyet} ký tự · ví dụ ${b.ky_tu_vi_du}${moTa(b)}`).join('\n') || '(khối chưa có bài học Hình)')
  process.exit(0)
}

if (lenh === 'hh_bai') {
  const { data, error } = await svc.rpc('fn_phien_hh_bai', { p_phien: PHIEN, p_viec: ts.viec, p_ts: ts })
  if (error) loi(error.message)
  console.log(`OK hh_bai ${ts.viec}: ${JSON.stringify(data)}`)
  process.exit(0)
}

if (lenh === 'hinh') {
  if (!ts.ham) loi('Thiếu "ham" (fn_hl_… / fn_hh_…).')
  const { data, error } = await svc.rpc('fn_phien_hinh_goi', { p_phien: PHIEN, p_ham: ts.ham, p_args: ts.args ?? {} })
  if (error) loi(error.message)
  const s = JSON.stringify(data, null, 1)
  console.log(s.length > 20000 ? s.slice(0, 20000) + '\n… (cắt — thu hẹp tham số)' : s)
  // 01/12: kết quả có địa chỉ ảnh trên kho (anh_de · anh_dap_an · ảnh cấu hình mô hình…) ⇒ tải về thư mục tạm của phiên, in đường dẫn để Claude Read.
  const anh = await taiAnhTrongJson(data)
  if (anh.length) console.log(`\n── 🖼 ẢNH TRONG KẾT QUẢ — đã tải về, dùng Read để XEM hình trước khi kết luận về bài / câu có hình:\n${anh.join('\n')}`)
  process.exit(0)
}

if (lenh === 'duyet_cau' || lenh === 'bo_duyet_cau') {
  const { data, error } = await svc.rpc('fn_phien_kho_duyet', { p_phien: PHIEN, p_ts: { ...ts, duyet: lenh === 'duyet_cau' } })
  if (error) loi(error.message)
  console.log(`${lenh === 'duyet_cau' ? 'Duyệt' : 'Bỏ duyệt'}: ${data.ok} câu OK · ${data.loi} câu lỗi${data.ghi_chu ? ' — ' + data.ghi_chu : ''}`)
  for (const x of data.chi_tiet ?? []) console.log(`  ✗ ${x.ma_cau}: ${x.loi}`)
  process.exit(0)
}

if (lenh === 'sua_cau' || lenh === 'kho_rac') {
  if (!Array.isArray(ts)) loi(`${lenh} cần một MẢNG câu (xem tro-giup).`)
  const { data, error } = await svc.rpc(lenh === 'sua_cau' ? 'fn_phien_kho_sua_cau' : 'fn_phien_kho_rac', { p_phien: PHIEN, p_ds: ts })
  if (error) loi(error.message)
  console.log(`${lenh === 'sua_cau' ? 'Sửa' : 'Kho rác'}: ${data.ok} câu OK · ${data.loi} câu lỗi`)
  for (const x of data.chi_tiet ?? []) console.log(`  ✗ ${x.ma_cau}: ${x.loi}`)
  process.exit(0)
}

// ĐỔI KHO CỦA CÂU: Đại số ↔ Hình giải tích (01/12, Thùy "Làm lệnh dùng chung" — phiên Toán 10 kẹt câu vectơ nằm ở kho Đại).
// Hai kho là hai bảng, mã khác tiền tố ⇒ câu nhận MÃ MỚI ở kho đích, câu cũ vào kho rác; rào + sổ mã cũ → mới ở DB (mig 202612011640).
if (lenh === 'chuyen_kho') {
  if (!ts || !['hgt', 'dai'].includes(ts.sang) || !Array.isArray(ts.ma_cau) || !ts.ma_cau.length) loi('chuyen_kho cần {"sang":"hgt" | "dai","ma_cau":["…","…"]} (tối đa 50 câu).')
  const { data, error } = await svc.rpc('fn_phien_kho_chuyen', { p_phien: PHIEN, p_ds: { sang: ts.sang, ma_cau: ts.ma_cau } })
  if (error) loi(error.message)
  console.log(`Chuyển sang kho ${ts.sang === 'hgt' ? 'Hình giải tích' : 'Đại số'}: ${data.ok} câu OK · ${data.loi} câu lỗi`)
  if (data.chuyen?.length) console.log(`MÃ CŨ → MÃ MỚI (từ giờ dùng MÃ MỚI cho phan_dang / duyet_cau…; mã cũ đã vào kho rác):\n${data.chuyen.map((x) => `  ${x.ma_cau} → ${x.ma_moi}`).join('\n')}`)
  for (const x of data.chi_tiet ?? []) console.log(`  ✗ ${x.ma_cau}: ${x.loi}`)
  process.exit(0)
}

// VẼ HÌNH (09/11, Thùy "Làm đi" — trưởng khối Dương nhờ "hình vẽ đẹp, bỏ watermark" mà phiên chỉ cắt được ảnh sách).
// Claude KHÔNG được viết file/chạy mã ⇒ gửi nét vẽ dạng SVG qua stdin; script CHỈ nhận thẻ/thuộc tính vẽ trong danh sách trắng
// (không script, không link, không ảnh nhúng, không thực thể), bọc khung chuẩn của ve_hinh_lib (nền trắng, nét #222 dày 2),
// rồi Chrome chụp ra PNG 2x vào thư mục ảnh tạm của phiên (mọi request mạng bị chặn). Soát bằng Read rồi mới gan_anh.
// Chụp SVG ra PNG 2x bằng Chrome: JS tắt, mọi request mạng bị chặn. Dùng chung ve_hinh + dung_hinh.
async function chupPng(svg, w, h, ra) {
  const { writeFileSync } = await import('node:fs')
  const { default: puppeteer } = await import('puppeteer-core')
  const CHROME = env('CHROME_PATH') || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  const br = await puppeteer.launch({ executablePath: CHROME, headless: 'new' })
  try {
    const pg = await br.newPage()
    await pg.setJavaScriptEnabled(false)
    await pg.setRequestInterception(true)
    pg.on('request', (r) => (r.url().startsWith('data:') || r.url() === 'about:blank' ? r.continue() : r.abort()))
    await pg.setViewport({ width: w, height: h, deviceScaleFactor: 2 })
    await pg.setContent(`<body style="margin:0;background:#fff">${svg}</body>`)
    await pg.screenshot({ path: ra, clip: { x: 0, y: 0, width: w, height: h } })
  } catch (e) { loi(`Chrome lỗi khi vẽ (máy bot cần Chrome, hoặc đặt CHROME_PATH): ${String(e.message).slice(0, 200)}`) }
  finally { await br.close() }
  writeFileSync(ra.replace(/.png$/, '.svg'), svg)
}

// DỰNG HÌNH (09/11, Thùy: "hình lớp 9 10 thì m làm như nào") — mô tả cách dựng từng điểm, máy tính toạ độ (scripts/phien/dung_hinh.mjs).
if (lenh === 'dung_hinh') {
  const { mkdirSync } = await import('node:fs')
  const { dungHinh } = await import('./dung_hinh.mjs')
  const tam = join(root, 'scripts', 'phien', '.tam', PHIEN); mkdirSync(tam, { recursive: true })
  const ten = String(ts.ten ?? 'hinh').replace(/[^\w.-]/g, '_').slice(0, 60)
  let kq
  try { kq = dungHinh(ts) } catch (e) { loi(`dung_hinh: ${e.message}`) }
  const ra = join(tam, `${ten}.png`)
  await chupPng(kq.svg, kq.w, kq.h, ra)
  console.log(`Đã dựng: ${ra}  (${kq.w}×${kq.h}, ảnh 2x)`)
  console.log(`Toạ độ đã tính: ${JSON.stringify(kq.toaDo)}`)
  console.log(`ĐỌC ảnh để soát (khớp đề, nhãn không đè nét, không lộ đáp án) rồi gan_anh '{"ma_cau":"…","file":"${ra.replace(/\\/g, '/')}","o":"de"}'`)
  process.exit(0)
}

if (lenh === 've_hinh') {
  const { mkdirSync } = await import('node:fs')
  const tam = join(root, 'scripts', 'phien', '.tam', PHIEN); mkdirSync(tam, { recursive: true })
  const w = Math.round(Number(ts.w)), h = Math.round(Number(ts.h))
  if (!(w >= 40 && w <= 1600 && h >= 40 && h <= 1600)) loi('Cần "w" và "h" (40–1600 px), vd {"ten":"cau5","w":420,"h":300}.')
  const ten = String(ts.ten ?? 'hinh').replace(/[^\w.-]/g, '_').slice(0, 60)
  const than = (await docStdin()).trim()
  if (!than) loi('Thiếu nét vẽ: gửi phần thân SVG qua heredoc  ve_hinh \'{…}\' <<\'HET\'  <line …/><text …>A</text>  HET')
  if (than.length > 200_000) loi('Hình quá dài (> 200.000 ký tự).')
  const THE = new Set(['g', 'line', 'polyline', 'polygon', 'path', 'circle', 'ellipse', 'rect', 'text', 'tspan', 'defs', 'marker', 'title'])
  const THUOC_TINH = new Set(['x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'points', 'd', 'dx', 'dy',
    'fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'opacity',
    'transform', 'font-family', 'font-size', 'font-style', 'font-weight', 'text-anchor', 'dominant-baseline', 'id', 'class',
    'marker-start', 'marker-end', 'marker-mid', 'markerWidth', 'markerHeight', 'refX', 'refY', 'orient', 'markerUnits', 'viewBox'])
  if (/<!|<\?|&(?!(?:lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(than)) loi('SVG không được có <!…>, <?…> hay thực thể lạ.')
  for (const m of than.matchAll(/<\/?\s*([A-Za-z][\w:-]*)([^>]*)>/g)) {
    const the = m[1]
    if (!THE.has(the)) loi(`Thẻ <${the}> không được dùng — chỉ: ${[...THE].join(' ')}.`)
    for (const a of m[2].matchAll(/([A-Za-z_:][\w:.-]*)\s*=\s*("[^"]*"|'[^']*')/g)) {
      const ten_tt = a[1], gt = a[2].slice(1, -1)
      if (!THUOC_TINH.has(ten_tt)) loi(`Thuộc tính "${ten_tt}" (thẻ <${the}>) không được dùng.`)
      if (/url\(\s*(?!#)|javascript:|expression\(|@import/i.test(gt)) loi(`Giá trị "${gt.slice(0, 40)}" không được dùng (chỉ url(#id) nội bộ).`)
    }
    // còn sót chữ không phải cặp tên="giá trị" (vd thuộc tính không nháy) ⇒ chặn cho chắc
    if (m[2].replace(/([A-Za-z_:][\w:.-]*)\s*=\s*("[^"]*"|'[^']*')/g, '').replace(/[\s/]/g, '')) loi(`Thẻ <${the}> có thuộc tính viết sai (giá trị phải trong dấu nháy).`)
  }
  if (/<[^>]*$/.test(than)) loi('SVG có thẻ chưa đóng.')
  const o = Number(ts.luoi ?? 0)
  const luoi = o >= 8 && o <= 200
    ? `<g stroke="#c9ced6" stroke-width="1">${Array.from({ length: Math.floor(w / o) + 1 }, (_, i) => `<line x1="${i * o}" y1="0" x2="${i * o}" y2="${h}"/>`).join('')}${Array.from({ length: Math.floor(h / o) + 1 }, (_, i) => `<line x1="0" y1="${i * o}" x2="${w}" y2="${i * o}"/>`).join('')}</g>`
    : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#fff"/>${luoi}<g stroke="#222" stroke-width="2" stroke-linecap="round" fill="none" font-family="'Times New Roman',Times,serif" font-size="26">${than}</g></svg>`
  const ra = join(tam, `${ten}.png`)
  await chupPng(svg, w, h, ra)
  console.log(`Đã vẽ: ${ra}  (${w}×${h}, ảnh 2x) — ĐỌC ảnh này để soát (nhãn đủ, khớp đề, không chồng chữ) rồi mới gan_anh '{"ma_cau":"…","file":"${ra.replace(/\\/g, '/')}","o":"de"}'`)
  process.exit(0)
}

// CẮT-PHÓNG VÙNG ẢNH ĐÍNH KÈM (spec-giai-bai §A11 "không đọc chắc thì phóng to"; §6.5.5). Chỉ file trong thư mục tạm của phiên. Cần Windows (System.Drawing).
if (lenh === 'anh_cat') {
  const { execFileSync } = await import('node:child_process')
  const { mkdirSync, existsSync } = await import('node:fs')
  const { resolve } = await import('node:path')
  const tam = join(root, 'scripts', 'phien', '.tam', PHIEN)
  const f = ts.file ? resolve(ts.file) : ''
  if (!f || !existsSync(f)) loi(`Không thấy file: ${ts.file ?? '(thiếu "file")'}`)
  if (!f.toLowerCase().startsWith(resolve(tam).toLowerCase())) loi('File phải nằm trong thư mục ảnh tạm của phiên (đường dẫn bot đã ghi ở tin).')
  const v = ts.vung ?? [0, 0, 1, 1], phong = Math.min(4, Math.max(1, Number(ts.phong ?? 2)))
  if (v.length !== 4 || v.some((x) => !(x >= 0 && x <= 1)) || v[2] <= v[0] || v[3] <= v[1]) loi('"vung":[x0,y0,x1,y1] là tỉ lệ 0–1 của ảnh (x1>x0, y1>y0).')
  if (process.platform !== 'win32') loi('anh_cat hiện chỉ chạy trên máy bot Windows.')
  const ra = join(tam, 'cat'); mkdirSync(ra, { recursive: true })
  const dich = join(ra, `${String(ts.ten ?? 'vung').replace(/[^\w.-]/g, '_')}.png`)
  const ps = `Add-Type -AssemblyName System.Drawing; $s=[System.Drawing.Image]::FromFile($env:ANH_VAO); try{` +
    `$x=[int]($env:V0*$s.Width);$y=[int]($env:V1*$s.Height);$w=[Math]::Max(1,[int](($env:V2-$env:V0)*$s.Width));$h=[Math]::Max(1,[int](($env:V3-$env:V1)*$s.Height));` +
    `$k=[double]$env:PHONG;$b=New-Object System.Drawing.Bitmap([int]($w*$k),[int]($h*$k));$g=[System.Drawing.Graphics]::FromImage($b);` +
    `$g.InterpolationMode='HighQualityBicubic';$g.DrawImage($s,(New-Object System.Drawing.Rectangle(0,0,$b.Width,$b.Height)),$x,$y,$w,$h,'Pixel');$b.Save($env:ANH_RA,[System.Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$b.Dispose()}finally{$s.Dispose()}`
  try {
    execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', ps], { stdio: 'pipe', windowsHide: true,
      env: { ...process.env, ANH_VAO: f, ANH_RA: dich, V0: String(v[0]), V1: String(v[1]), V2: String(v[2]), V3: String(v[3]), PHONG: String(phong) } })
  } catch (e) { loi(`Cắt ảnh lỗi: ${String(e.stderr ?? e.message).slice(0, 300)}`) }
  console.log(`Đã cắt${phong > 1 ? ` và phóng ${phong}×` : ''}: ${dich} — dùng Read để xem.`)
  process.exit(0)
}

// ẢNH: cắt / tách vào thư mục tạm TRONG repo (Claude đọc được bằng Read để soát), rồi gan_anh mới upload + ghi DB.
if (lenh === 'anh_pdf' || lenh === 'anh_docx' || lenh === 'gan_anh') {
  const { execFileSync } = await import('node:child_process')
  const { mkdirSync, existsSync, readdirSync, writeFileSync } = await import('node:fs')
  const { resolve, extname, basename } = await import('node:path')
  const tam = join(root, 'scripts', 'phien', '.tam', PHIEN); mkdirSync(tam, { recursive: true })
  const TAI_LIEU = (env('PHIEN_TAI_LIEU_DIR') ?? '').split(';').map((x) => x.trim()).filter(Boolean).map((x) => resolve(x).toLowerCase())
  const trongDuoc = (f) => { const a = resolve(f).toLowerCase(); return a.startsWith(resolve(tam).toLowerCase()) || TAI_LIEU.some((d) => a.startsWith(d)) }
  if (!ts.file || !existsSync(ts.file)) loi(`Không thấy file: ${ts.file ?? '(thiếu "file")'}`)
  if (!trongDuoc(ts.file)) loi('File phải nằm trong thư mục tài liệu hoặc thư mục ảnh tạm của phiên.')
  if (lenh === 'anh_pdf') {
    const trang = Number(ts.trang), v = ts.vung ?? [0, 0, 1, 1]
    if (!(trang >= 1) || v.length !== 4 || v.some((x) => !(x >= 0 && x <= 1)) || v[2] <= v[0] || v[3] <= v[1]) loi('Cần "trang" ≥ 1 và "vung":[x0,y0,x1,y1] tỉ lệ 0–1 (x1>x0, y1>y0).')
    const goc = join(tam, `_trang${trang}`)
    try { execFileSync('pdftoppm', ['-f', String(trang), '-l', String(trang), '-r', '200', '-png', '-singlefile', ts.file, goc], { stdio: 'pipe' }) }
    catch (e) { loi(`pdftoppm lỗi (máy bot cần cài poppler): ${String(e.message).slice(0, 200)}`) }
    const { PNG } = (await import('pngjs')).default
    const anh = PNG.sync.read(readFileSync(`${goc}.png`))
    const x0 = Math.floor(v[0] * anh.width), y0 = Math.floor(v[1] * anh.height), w = Math.max(1, Math.floor((v[2] - v[0]) * anh.width)), h = Math.max(1, Math.floor((v[3] - v[1]) * anh.height))
    const cat = new PNG({ width: w, height: h })
    PNG.bitblt(anh, cat, x0, y0, Math.min(w, anh.width - x0), Math.min(h, anh.height - y0), 0, 0)
    const ra = join(tam, `${String(ts.ten ?? `trang${trang}`).replace(/[^\w.-]/g, '_')}.png`)
    writeFileSync(ra, PNG.sync.write(cat))
    console.log(`Đã cắt: ${ra}  (${w}×${h}px; cả trang: ${goc}.png) — đọc ảnh này để soát trước khi gan_anh`)
  } else if (lenh === 'anh_docx') {
    const ra = join(tam, basename(ts.file, extname(ts.file)).replace(/[^\w.-]/g, '_'))
    try { execFileSync(process.execPath, [join(root, 'scripts', 'anh', 'docx_trich.mjs'), ts.file, ra], { stdio: 'pipe' }) }
    catch (e) { loi(`Tách Word lỗi: ${String(e.message).slice(0, 200)}`) }
    const ds = existsSync(join(ra, 'png')) ? readdirSync(join(ra, 'png')) : []
    console.log(`Đã tách ${ds.length} hình vào ${join(ra, 'png')} · văn bản đánh dấu vị trí hình: ${join(ra, 'van_ban.md')}`)
    for (const f of ds) console.log(`  ${join(ra, 'png', f)}`)
  } else {
    if (!ts.ma_cau) loi('Thiếu "ma_cau".')
    const url = await taiAnh(ts.file)
    const { data, error } = await svc.rpc('fn_phien_kho_anh', { p_phien: PHIEN, p_ma_cau: ts.ma_cau, p_url: url, p_o: ts.o ?? 'ca_hai' })
    if (error) loi(error.message)
    console.log(`OK gan_anh ${data.ma_cau} (${data.o}): ${data.url}`)
  }
  process.exit(0)
}

// 23/11 PHIẾU sửa bản đồ (Thùy duyệt rồi máy mới chạy) — từ 27/11 là TUỲ CHỌN, xem đầu file.
if (lenh === 'tai_anh') {
  if (!ts.file) loi('Cần "file".')
  console.log(`URL: ${await taiAnh(ts.file)}`)
  process.exit(0)
}
if (lenh === 'phieu') {
  const { data, error } = await svc.from('phien_phieu').select('id, tieu_de, trang_thai, ghi_chu_duyet, created_at, duyet_at, lenh')
    .eq('phien_id', PHIEN).order('id', { ascending: false }).limit(50)
  if (error) loi(error.message)
  const ten = { cho_duyet: '⏳ chờ Thùy duyệt', tra_lai: '↩️ bị trả lại', da_chay: '✅ đã chạy', loi: '⚠️ chạy lỗi', huy: '🗑️ đã huỷ' }
  if (!data.length) console.log('Phiên chưa gửi phiếu nào.')
  for (const p of data) console.log(`#${p.id} ${ten[p.trang_thai] ?? p.trang_thai} · "${p.tieu_de}" · ${p.lenh.length} lệnh${p.ghi_chu_duyet ? ` · ${p.ghi_chu_duyet}` : ''}`)
  process.exit(0)
}
if (lenh === 'huy_phieu') {
  const { data, error } = await svc.rpc('fn_phien_phieu_huy', { p_phien: PHIEN, p_id: ts.id })
  if (error) loi(error.message)
  console.log(`OK huỷ phiếu #${data.phieu_id}`)
  process.exit(0)
}
if (lenh === 'gui_phieu') {
  if (!Array.isArray(ts.lenh)) loi('gui_phieu cần {"tieu_de","ly_do","lenh":[…]} (xem tro-giup).')
  for (const [i, l] of ts.lenh.entries()) {
    if (l.ham === 'lt_ghi' && typeof l.ts?.noi_dung === 'string') {
      l.ts.noi_dung = l.ts.noi_dung.replace(/\r\n/g, '\n').replace(/^\n+|\s+$/g, '')
      const k = kiemDinhDang(l.ts.noi_dung, l.ts.truong)
      if (k.loi.length) loi(`Lệnh ${i + 1}: nội dung chưa đúng định dạng, CHƯA gửi phiếu: ${k.loi.join(' · ')}`)
    }
  }
  const { data, error } = await svc.rpc('fn_phien_phieu_gui', { p_phien: PHIEN, p_ts: ts })
  if (error) loi(error.message)
  console.log(`OK đã gửi phiếu #${data.phieu_id} (${data.so_lenh} lệnh) — chạy thử đạt, chờ Thùy duyệt. CHƯA có gì ghi vào bản đồ.`)
  for (const t of (data.thay_doi ?? []).slice(0, 40)) console.log(`  ${t.hanh_dong} ${t.loai}: ${(t.moi ?? t.cu)?.ten ?? (t.moi ?? t.cu)?.id ?? ''}`)
  process.exit(0)
}

// 12/11 (Thùy: trưởng khối ra lệnh vẽ mới / vẽ lại hình của lý thuyết, ví dụ, kho bài) — gắn/THAY ảnh ngoài câu kho.
if (lenh === 'gan_anh_khac') {
  if (!ts.loai || !ts.id || !ts.file) loi('Cần "loai", "id", "file" (xem tro-giup).')
  const url = await taiAnh(ts.file)
  const { data, error } = await svc.rpc('fn_phien_anh_gan', { p_phien: PHIEN, p_ts: { loai: ts.loai, id: ts.id, o: ts.o, url, ten_file: String(ts.file).split(/[\\/]/).pop() } })
  if (error) loi(error.message)
  console.log(`OK gan_anh_khac ${data.loai} ${data.id} (${data.o}): ${data.url}`)
  process.exit(0)
}

if (lenh === 'them_cau') {
  if (!Array.isArray(ts)) loi('them_cau cần một MẢNG câu (xem tro-giup).')
  const { data, error } = await svc.rpc('fn_phien_kho_them', { p_phien: PHIEN, p_ds: ts })
  if (error) loi(error.message)
  console.log(`Đưa vào kho: ${data.them} câu mới · ${data.trung} câu trùng (đã có, không thêm) · ${data.loi} câu lỗi`)
  for (const x of data.chi_tiet ?? []) {
    if (!x.ok) console.log(`  ✗ "${x.dau_de}…": ${x.loi}`)
    else console.log(`  ${x.trung ? '= trùng' : '+ mới '} ${x.ma_cau}${x.phan ? ` → ${x.phan.ket_qua}${x.phan.dang_bai_id ? ' ' + x.phan.dang_bai_id : ''}` : ''}`)
  }
  process.exit(0)
}

if (lenh === 'ghi_noi_dung') {
  if (typeof ts.noi_dung !== 'string') ts.noi_dung = await docStdin()
  ts.noi_dung = ts.noi_dung.replace(/\r\n/g, '\n').replace(/^\n+|\s+$/g, '')
  const k = kiemDinhDang(ts.noi_dung, ts.truong)
  if (k.loi.length) loi(`nội dung chưa đúng định dạng, CHƯA ghi:\n- ${k.loi.join('\n- ')}`)
  const { data, error } = await svc.rpc('fn_phien_lt_ghi', { p_phien: PHIEN, p_ts: ts })
  if (error) loi(error.message)
  console.log(`OK ghi_noi_dung: ${JSON.stringify(data)}`)
  if (k.canh_bao.length) console.log(`Lưu ý định dạng (đã ghi, nên sửa ở lượt sau):\n- ${k.canh_bao.join('\n- ')}`)
  process.exit(0)
}
const { data, error } = await svc.rpc('fn_phien_bd_ghi', { p_phien: PHIEN, p_viec: lenh, p_ts: ts })
if (error) loi(error.message)
console.log(`OK ${lenh}: ${JSON.stringify(data)}`)
