// Data-layer nhánh HÌNH (spec-kho-hinh-v3). UI KHÔNG đụng `supabase` trực tiếp — chỉ gọi ở đây.
// Re-export qua `kho/api.ts` để mọi màn kho có 1 cửa import duy nhất (seam §2.11).
//
// BỐN TẦNG (đọc §0 của spec trước khi sửa file này):
//   ① họ mô hình (các họ ĐỘC LẬP) → ② lưới mô hình (trục GIẢ THIẾT, DAG)
//   → ③ lưới bài toán nhỏ (trục SUY LUẬN, tiền đề đi XUYÊN mô hình) → ④ kho bài vật lý (ÁNH XẠ).
// Hai lưới ②③ là hai lưới RIÊNG, không phải một. Bài (④) KHÔNG phải node của lưới nào.
import { supabase } from '../supabase'
import { mucDoTuCap } from './hinhConfig'

const LIMIT = 10000 // §2.11 — mọi list .limit(10000)

// ══════════════════ KIỂU ══════════════════
export type MoHinh = {
  id: string; mon: string; ma: string; ten: string
  gia_thiet: string; gia_thiet_them: string | null; gt_thay_the: boolean; anh_cau_hinh: string | null
  la_goc_ho: boolean; cap_mo_hinh: number | null; khoi: string | null; ghi_chu: string | null
  // Dọn (spec-hinh-luyen §6 B0.5): 'luyen' | 'hoc' | null = Thùy chưa xem. Lưới Hình luyện ẨN 'hoc' (xem loadLuoi).
  phan: 'luyen' | 'hoc' | null
  // CÂY NHÁNH (spec-hinh-cay-nhanh.md, mig 202610140048). `neo_baitoan_id` = bài mẹ nơi nhánh rẽ ra (null = gốc cây /
  // mô hình con kiểu cũ); cha của nhánh SUY từ neo, không lưu. `la_mo_hinh=false` = nhánh inline.
  neo_baitoan_id?: string | null; la_mo_hinh?: boolean; chu_de_id?: string | null; thu_tu?: number | null
  // NHÓM BÀI (spec-hinh-cay-nhanh §13, mig 202611091539): nhom_bai = giả thiết là đầu ra của nhóm · thanh_vien = con của nhóm,
  // giả thiết nguyên văn đề (gt_thay_the), không có nhánh con.
  vai?: 'thuong' | 'nhom_bai' | 'thanh_vien'
}
// Cạnh giả thiết cha → con. `chinh` (mig 202610221743): nhánh CHÍNH đi thẳng tiếp giả thiết cha (≤1/cha), còn lại là nhánh PHỤ.
export type CanhMoHinh = { mo_hinh_id: string; cha_id: string; chinh?: boolean }
export type BaiToan = {
  id: string; mon: string; ma: string; phat_bieu: string
  mo_hinh_id: string; cap: number
  de_bai_chuan: string | null; anh_chuan: string | null; ghi_chu: string | null
  gia_thiet_phu: string | null   // dữ kiện lẻ (đa số là vẽ thêm "gọi I = AC∩BD") — bám node, hiện ở đề nếu tick / ở bước nếu ẩn
  // Giả thiết RIÊNG của node — mặc định null/false = mượn 100% mô hình (hành vi cũ). Không phải bài nào
  // cũng tuyệt đối kế thừa (Thùy 08-14): xem `giaThietBaiToan()`. KHÁC `gia_thiet_phu` ở trên (đó là dữ
  // kiện lẻ lan theo van tiền đề, cơ chế riêng).
  gia_thiet_rieng: string | null
  gt_thay_the: boolean
  la_trong_diem?: boolean  // nốt đơn là TRỌNG ĐIỂM (spec-hinh-cay-nhanh §13.5) — trưởng khối trở lên bật
  thu_tu?: number | null   // thứ tự trong làn (nhánh/thân) — số hiển thị 1.k suy từ đây ở DB; KHÔNG phải mã
}
/** Biến thể của một node = cùng bài toán, ĐỔI SỐ / ĐỔI ĐỈNH. Treo dưới node (không đẻ node mới, không
 *  phân mảnh mastery). Đề + hình + đáp án riêng, soạn tay. Cùng KP/logic với node gốc. */
export type BienThe = {
  id: string; baitoan_id: string; mon: string; kieu: 'doi_so' | 'doi_dinh'
  de_bai: string; anh: string | null; loi_giai: string | null; anh_loi_giai: string | null
  ghi_chu: string | null; thu_tu: number
  nguon_giai?: string | null; da_duyet?: boolean | null; giai_method?: string | null // xem loiGiaiDungDuoc
  lua_id: string | null       // cùng lua_id = cùng một LỨA clone chuỗi (1 map điểm); null = biến thể lẻ
  tien_de_ids: string[]        // id các biến thể tiền đề TRỰC TIẾP (trong lứa) — ĐÓNG BĂNG lúc clone, không derive
}
export type CachGiai = {
  // dang_id nullable (mig 08-10 — bug "mất đáp án"): Dạng là TAXONOMY, điền sau cũng được; lời giải/
  // tiền đề/bổ đề là CẤU TRÚC, phải lưu được dù chưa phân loại Dạng. Đừng gate lưu-cách-giải theo dang_id.
  id: string; baitoan_id: string; ten: string | null; dang_id: string | null
  loi_giai: string | null; anh_loi_giai: string | null; la_mac_dinh: boolean; thu_tu: number
  // Nhãn nguồn/duyệt (mig 0044/202609041826): dùng cho luật "lời giải Claude phải duyệt" — xem loiGiaiDungDuoc.
  nguon_giai?: string | null; da_duyet?: boolean | null; giai_method?: string | null
}
export type DangHinh = { id: string; mon: string; ma: string; ten: string; cap: 'loai_ch' | 'dang'; cha_id: string | null; thu_tu: number; khoi: string | null; mo_ta?: string }
export type BoDe = { id: string; mon: string; ma: string; ten: string; phat_bieu: string | null; thu_tu: number; khoi: string | null; mo_ta?: string }
export type Bai = {
  id: string; mon: string; ma_bai: string; de_bai: string; anh_de: string
  nguon: string | null; khoi: string | null; trang_thai: 'tam' | 'chinh'
  created_by: string | null; created_at?: string
}
export type Y = {
  id: string; ma_y: string; bai_id: string; thu_tu: number; nhan_hien_thi: string | null
  noi_dung: string; dap_an: string | null; loi_giai: string | null; anh_loi_giai: string | null
  da_duyet: boolean; baitoan_id: string | null; co_thieu_node: boolean; mo_ta_thieu: string | null
}

// ══════════════════ SNAPSHOT LƯỚI ══════════════════
// Lưới (② + ③ + catalog) nhỏ — vài trăm node — và MỌI màn sơ đồ cần cả lưới để vẽ.
// ⇒ nạp 1 phát rồi suy trên bộ nhớ. Đây là suy để HIỂN THỊ, KHÔNG ghi ngược DB
// (CLAUDE.md §2: cấm derive ở client rồi ghi lại DB). Phép đệ quy dùng ở chỗ chỉ cần
// 1 node (M8/M9) thì gọi rpc Postgres — xem `baoDongTienDeDB`.
export type Luoi = {
  moHinh: MoHinh[]
  canh: CanhMoHinh[]
  baiToan: BaiToan[]
  cach: CachGiai[]
  tienDe: { cach_id: string; tien_de_id: string; keo_gt_phu: boolean }[]
  cachBoDe: { cach_id: string; bo_de_id: string }[]
  dang: DangHinh[]
  boDe: BoDe[]
}

// Lưới đi THEO KHỐI (như bản đồ Đại): mỗi khối một graph riêng. `khoi` gắn ở MÔ HÌNH —
// một họ không trải nhiều khối (Trực tâm là chuyện của khối 9). Bài toán nhỏ / cách giải /
// tiền đề KHÔNG mang cột khối, khối của chúng DERIVE từ mô hình (spec §1.1 "derive không lưu cột").
// Catalog (dạng + bổ đề) MANG cột khối và cũng cắt theo khối (Thùy: dạng/bổ đề gắn với PHẠM VI KIẾN THỨC
// của từng khối — loại câu hỏi / bổ đề khối 9 không phải chuyện khối 7). Trước đây dùng chung, nay bỏ.
export async function loadLuoi(khoi?: string): Promise<Luoi> {
  const q = <T,>(t: string, order?: string) => {
    let b = supabase.from(t).select('*').limit(LIMIT)
    if (order) b = b.order(order)
    return b.then(({ data, error }) => { if (error) throw error; return (data ?? []) as T[] })
  }
  let [moHinh, canh, baiToan, cach, tienDe, cachBoDe] = await Promise.all([
    q<MoHinh>('hinh_mo_hinh', 'ma'),
    q<CanhMoHinh>('hinh_mo_hinh_cha'),
    q<BaiToan>('hinh_baitoan', 'cap'),
    q<CachGiai>('hinh_cach_giai', 'thu_tu'),
    q<{ cach_id: string; tien_de_id: string; keo_gt_phu: boolean }>('hinh_cach_tien_de'),
    q<{ cach_id: string; bo_de_id: string }>('hinh_cach_bo_de'),
  ])
  let [dang, boDe] = await Promise.all([q<DangHinh>('hinh_dang', 'thu_tu'), q<BoDe>('hinh_bo_de', 'thu_tu')])

  // Mô hình Thùy đã phân là 'hoc' (phần Học mượn nhãn) KHÔNG thuộc lưới Hình luyện — ẩn luôn, kèm
  // cascade bài toán/cách/tiền đề như cắt theo khối. NULL (chưa xem) vẫn hiện. Màn Dọn đọc fn_hl_don_mo_hinh, không qua đây.
  {
    const giu = new Set(moHinh.filter((m) => m.phan !== 'hoc').map((m) => m.id))
    moHinh = moHinh.filter((m) => giu.has(m.id))
    canh = canh.filter((c) => giu.has(c.mo_hinh_id) && giu.has(c.cha_id))
    baiToan = baiToan.filter((b) => giu.has(b.mo_hinh_id))
    const btIds = new Set(baiToan.map((b) => b.id))
    cach = cach.filter((c) => btIds.has(c.baitoan_id))
    const cachIds = new Set(cach.map((c) => c.id))
    tienDe = tienDe.filter((t) => cachIds.has(t.cach_id) && btIds.has(t.tien_de_id))
    cachBoDe = cachBoDe.filter((x) => cachIds.has(x.cach_id))
  }

  if (khoi) {
    // Cắt lưới về đúng khối: giữ mô hình cùng khối, rồi cascade node → cách → tiền đề/bổ đề.
    // Cạnh tiền đề trỏ sang khối khác (nếu lỡ có) tự rụng — mỗi khối là graph tự chứa.
    const mhIds = new Set(moHinh.filter((m) => m.khoi === khoi).map((m) => m.id))
    moHinh = moHinh.filter((m) => mhIds.has(m.id))
    canh = canh.filter((c) => mhIds.has(c.mo_hinh_id) && mhIds.has(c.cha_id))
    baiToan = baiToan.filter((b) => mhIds.has(b.mo_hinh_id))
    const btIds = new Set(baiToan.map((b) => b.id))
    cach = cach.filter((c) => btIds.has(c.baitoan_id))
    const cachIds = new Set(cach.map((c) => c.id))
    tienDe = tienDe.filter((t) => cachIds.has(t.cach_id) && btIds.has(t.tien_de_id))
    cachBoDe = cachBoDe.filter((x) => cachIds.has(x.cach_id))
    // Catalog cũng theo khối: chỉ giữ dạng/bổ đề của khối này.
    dang = dang.filter((d) => d.khoi === khoi)
    boDe = boDe.filter((b) => b.khoi === khoi)
  }
  return { moHinh, canh, baiToan, cach, tienDe, cachBoDe, dang, boDe }
}

// ══════════════════ DERIVE (§1.1 — KHÔNG lưu cột) ══════════════════
export const chaCua = (L: Luoi, id: string) => L.canh.filter((c) => c.mo_hinh_id === id).map((c) => c.cha_id)
export const conCua = (L: Luoi, id: string) => L.canh.filter((c) => c.cha_id === id).map((c) => c.mo_hinh_id)

function luyThua(next: (id: string) => string[], goc: string): Set<string> {
  const ra = new Set<string>()
  const stack = [goc]
  while (stack.length) {
    for (const x of next(stack.pop()!)) if (!ra.has(x)) { ra.add(x); stack.push(x) }
  }
  return ra // KHÔNG gồm chính goc; `ra.has` chặn vòng
}
export const toTienCua = (L: Luoi, id: string) => luyThua((x) => chaCua(L, x), id)
export const hauDueCua = (L: Luoi, id: string) => luyThua((x) => conCua(L, x), id)

/** ⭐ Mã PHÂN CẤP để HIỂN THỊ (khác `ma` trơ): gốc trong khối đánh 1, 2, 3…
 *  Con CÓ nhánh con (hub) = TẦNG THẬT → đánh SỐ tiếp mã cha (1.1, 1.1.1).
 *  Con LÁ (không con) = VỆ TINH của bố → đánh CHỮ (1a, 1b, 1.1a) — KHÔNG mở tầng mới (Thùy 08-07).
 *  SUY từ cây — tự tính lại khi cây đổi, KHÔNG lưu (id ổn định bên dưới vẫn là `ma`). DAG nhiều cha → đường cha đầu.
 *  Trả map id→mã phân cấp cho cả lưới (build 1 lần, tra O(1)). */
export function maPhanCapMap(L: Luoi): Map<string, string> {
  const map = new Map<string, string>()
  const seen = new Set<string>()
  const theoMa = (id: string) => L.moHinh.find((m) => m.id === id)?.ma ?? ''
  const coCon = (id: string) => conCua(L, id).length > 0
  const chuCai = (n: number) => (n < 26 ? String.fromCharCode(97 + n) : String.fromCharCode(97 + (n % 26)) + (Math.floor(n / 26) + 1))
  const conSorted = (id: string) => conCua(L, id).filter((k) => !seen.has(k)).sort((a, b) => theoMa(a).localeCompare(theoMa(b)))
  const gan = (id: string, code: string) => {
    if (seen.has(id)) return
    seen.add(id); map.set(id, code)
    let hub = 0, la = 0
    for (const k of conSorted(id)) {
      if (coCon(k)) gan(k, `${code}.${++hub}`)  // con phân nhánh → tầng thật, số tiếp
      else gan(k, `${code}${chuCai(la++)}`)      // con lá → vệ tinh, chữ cái
    }
  }
  L.moHinh.filter((m) => m.la_goc_ho).sort((a, b) => a.ma.localeCompare(b.ma)).forEach((m, i) => gan(m.id, String(i + 1)))
  // Mô hình mồ côi (không nối gốc nào) — vẫn cần mã: đánh tiếp số gốc.
  let k = map.size
  L.moHinh.filter((m) => !seen.has(m.id)).forEach((m) => { map.set(m.id, `#${++k}`) })
  return map
}

/** Đường từ GỐC HỌ xuống tới một mô hình (theo cha ĐẦU TIÊN — v1 thường 1 cha). Gồm cả hai đầu. */
export function duongToTien(L: Luoi, id: string): string[] {
  const path: string[] = []
  const seen = new Set<string>()
  let cur: string | undefined = id
  while (cur && !seen.has(cur)) { seen.add(cur); path.unshift(cur); cur = chaCua(L, cur)[0] }
  return path
}
/** ⭐ Giả thiết ĐẦY ĐỦ của một mô hình. Kế thừa có HAI KIỂU (per-node `gt_thay_the`), vì con không phải
 *  lúc nào cũng = giả thiết bố + text thêm:
 *   • CỘNG THÊM (`gt_thay_the=false`, mặc định): full = giả thiết gốc + phần THÊM từng đời (hành vi cũ).
 *   • TỰ PHÁT BIỂU (`gt_thay_the=true`): con là đặc-biệt-hoá được ĐỊNH DANH (vd "hình bình hành" là con
 *     của "hình thang") — "cho hình bình hành ABCD" đã BAO "cho hình thang ABCD", không cộng dồn được.
 *     Node tự viết nguyên câu (ô `gia_thiet`), THAY cách gọi của bố; derive DỪNG leo ở đây.
 *  Quan hệ cha-con (DAG) KHÔNG đổi giữa hai kiểu — chỉ đổi cách render text.
 *  ⇒ BASE = node tự-phát-biểu SÂU NHẤT trên đường tổ tiên (mặc định gốc họ, i=0); base góp giả thiết đầy
 *  đủ của nó, các đời SAU base góp phần thêm. (Giả thiết riêng CỦA BÀI TOÁN — khác tầng — xem `giaThietBaiToan`.) */
export function giaThietDayDu(L: Luoi, moHinhId: string): string {
  const path = duongToTien(L, moHinhId)                       // [gốc … node]
  const nodes = path.map((mid) => L.moHinh.find((x) => x.id === mid)).filter(Boolean) as MoHinh[]
  let baseIdx = 0
  nodes.forEach((m, i) => { if (i > 0 && m.gt_thay_the) baseIdx = i })   // node thay-thế sâu nhất
  const parts: string[] = []
  if (nodes[baseIdx]?.gia_thiet?.trim()) parts.push(nodes[baseIdx].gia_thiet.trim())  // base: full của nó
  for (let i = baseIdx + 1; i < nodes.length; i++) {
    if (nodes[i].gia_thiet_them?.trim()) parts.push(nodes[i].gia_thiet_them!.trim())  // đời sau: phần thêm
  }
  return parts.join('; ')
}
/** Hình cấu hình HIỆN DÙNG của một mô hình = hình của chính nó, thiếu thì leo lên tổ tiên gần nhất có hình. */
export function anhCauHinhCua(L: Luoi, moHinhId: string): string | null {
  for (const mid of duongToTien(L, moHinhId).slice().reverse()) {
    const m = L.moHinh.find((x) => x.id === mid)
    if (m?.anh_cau_hinh) return m.anh_cau_hinh
  }
  return null
}
/** ⭐ Hình HIỆN DÙNG của một BÀI TOÁN con = hình RIÊNG của nó (`anh_chuan`) nếu có, KHÔNG thì mượn hình
 *  cấu hình của mô hình. (Thùy: cùng mô hình KHÔNG có nghĩa hình vẽ giống hệt — node được đặt hình riêng;
 *  mặc định `anh_chuan` null = dùng chung hình mô hình.) */
/** Hình của bài toán — CÙNG LUẬT với giả thiết (Thùy 17/08: "kế thừa giả thiết, hình vẽ của bài toán 1"):
 *  của nó → hình bài CHA (tiền đề gần nhất, đệ quy) → cấu hình mô hình khi không có bài đứng trước. */
export function anhCuaBaiToan(L: Luoi, baiToanId: string, daTham: Set<string> = new Set()): string | null {
  const bt = L.baiToan.find((b) => b.id === baiToanId)
  if (!bt || daTham.has(baiToanId)) return null
  daTham.add(baiToanId)
  if (bt.anh_chuan) return bt.anh_chuan
  const cha = chaKeThua(L, baiToanId, daTham)
  return (cha ? anhCuaBaiToan(L, cha.id, daTham) : null) ?? anhCauHinhCua(L, bt.mo_hinh_id)
}
/** "Bài toán phía trước" — gợi ý làm TIỀN ĐỀ CHÍNH khi tạo node mới trong một mô hình: node cấp cao
 *  nhất đã có trong mô hình đó (hoặc tổ tiên gần nhất có node). */
export function nodeTruoc(L: Luoi, moHinhId: string): BaiToan | null {
  for (const mid of duongToTien(L, moHinhId).slice().reverse()) {
    const ds = L.baiToan.filter((b) => b.mo_hinh_id === mid).sort((a, b) => b.cap - a.cap || b.ma.localeCompare(a.ma))
    if (ds.length) return ds[0]
  }
  return null
}
/** ⭐ Giả thiết ĐẦY ĐỦ của một BÀI TOÁN. Mặc định (`gt_thay_the=false`, `gia_thiet_rieng=null`) MƯỢN
 *  100% của mô hình — y hệt hành vi cũ. Nới model (Thùy 08-14, "không phải bài nào cũng tuyệt đối kế
 *  thừa"): mirror cặp CỘNG THÊM / THAY THẾ đã có ở mô hình con-cha, đặt tầng node→mô hình thay vì
 *  mô hình→mô hình:
 *   • CỘNG THÊM (mặc định): full = giả thiết mô hình + `gia_thiet_rieng` (nếu có).
 *   • THAY THẾ (`gt_thay_the=true`): full = `gia_thiet_rieng` — bỏ qua hẳn giả thiết mô hình, node tự
 *     đứng độc lập. Quan hệ node→mô hình (`mo_hinh_id`) KHÔNG đổi — vẫn xác định context/cây/tiền đề. */
/** "Cha" để kế thừa = TIỀN ĐỀ của cách mặc định (Thùy 17/08: "tiền đề chính là bài 2 sinh ra từ bài 1").
 *  Nhiều tiền đề → CẤP CAO NHẤT trước (cụ thể nhất), rồi tới mã cho ổn định — cùng thứ tự `nodeTruoc()`
 *  để "bài phía trước" và "cha kế thừa" không nói hai chuyện khác nhau. */
function chaKeThua(L: Luoi, baiToanId: string, daTham: Set<string>): BaiToan | null {
  const bts = tienDeCua(L, baiToanId)
    .filter((id) => !daTham.has(id))
    .map((id) => L.baiToan.find((b) => b.id === id))
    .filter(Boolean) as BaiToan[]
  // Nút có ĐỀ ĐẦY ĐỦ riêng (gt_thay_the — nhóm bài, spec-hinh §A5b): tiền đề ở nhóm khác chỉ là kết quả được dùng, không cho mượn giả thiết
  const bt = L.baiToan.find((b) => b.id === baiToanId)
  if (bt && L.moHinh.find((m) => m.id === bt.mo_hinh_id)?.gt_thay_the) return bts.filter((b) => b.mo_hinh_id === bt.mo_hinh_id).sort((a, b) => b.cap - a.cap || b.ma.localeCompare(a.ma))[0] ?? null
  return bts.sort((a, b) => b.cap - a.cap || b.ma.localeCompare(a.ma))[0] ?? null
}
export function giaThietBaiToan(L: Luoi, baiToanId: string, daTham: Set<string> = new Set()): string {
  const bt = L.baiToan.find((b) => b.id === baiToanId)
  if (!bt || daTham.has(baiToanId)) return ''
  daTham.add(baiToanId)
  if (bt.gt_thay_the) return bt.gia_thiet_rieng?.trim() ?? ''
  // ⭐ 17/08 (Thùy) — KẾ THỪA TỔ TIÊN GẦN NHẤT. Tiền đề CHÍNH LÀ "bài mà bài này sinh ra từ" (muốn
  // giải bài 2 phải giải bài 1), nên nguồn mặc định là giả thiết của bài CHA, không phải mô hình.
  // Không có bài toán đứng trước ⇒ mô hình là tổ tiên, y hành vi cũ. Vẫn là MẶC ĐỊNH: người soạn sửa
  // `gia_thiet_rieng` hoặc bật `gt_thay_the` để đè — "khoá lỏng", đúng chữ Thùy dùng.
  //
  // ⚠ CỐ Ý KHÔNG hợp thêm giả thiết mô hình vào. Tao có thử (mô hình ∪ cha) để khỏi mất chữ, nhưng
  // Thùy chốt KHÔNG: giả thiết của cha ĐÁNG LẼ đã đủ cho con: chỗ nào con nghèo hơn mô hình là chỗ
  // DỮ LIỆU NHẬP THIẾU, và hợp lại thì che lỗi đó vĩnh viễn — không ai còn thấy mà sửa.
  // Ba chỗ đang lộ ra khi đổi luật (BT.032 · BT.040 · BT.045) là việc sửa DỮ LIỆU, không phải sửa code.
  const cha = chaKeThua(L, baiToanId, daTham)
  const nen = cha ? giaThietBaiToan(L, cha.id, daTham) : giaThietDayDu(L, bt.mo_hinh_id)
  return [nen, bt.gia_thiet_rieng?.trim()].filter(Boolean).join('; ')
}
/** Đề bài chuẩn của một node = giả thiết đầy đủ của bài toán (mượn mô hình, + riêng nếu có) + câu hỏi
 *  (`phat_bieu`) + hình của node (riêng nếu có, mặc định mượn của mô hình). KHÔNG lưu. */
export function deBaiChuanCua(L: Luoi, baiToanId: string): { giaThiet: string; cauHoi: string; anh: string | null } {
  const bt = L.baiToan.find((b) => b.id === baiToanId)
  if (!bt) return { giaThiet: '', cauHoi: '', anh: null }
  return { giaThiet: giaThietBaiToan(L, baiToanId), cauHoi: bt.phat_bieu, anh: anhCuaBaiToan(L, bt.id) }
}

/** Gốc họ của một mô hình: truy lên tới `la_goc_ho`. Không thấy → chính nó (họ 1 node). */
export function gocHoCua(L: Luoi, id: string): string {
  const mh = L.moHinh.find((m) => m.id === id)
  if (mh?.la_goc_ho) return id
  for (const t of toTienCua(L, id)) if (L.moHinh.find((m) => m.id === t)?.la_goc_ho) return t
  return id
}
/** Mọi mô hình thuộc một họ = gốc + toàn bộ hậu duệ. */
export const moHinhCuaHo = (L: Luoi, gocId: string) => new Set<string>([gocId, ...hauDueCua(L, gocId)])
/** Độ sâu trong họ = số bước từ gốc họ (gốc = 0). */
export function doSauTrongHo(L: Luoi, id: string): number {
  const goc = gocHoCua(L, id)
  if (goc === id) return 0
  let lop = new Set<string>([goc]); let d = 0
  const daQua = new Set<string>([goc])
  while (lop.size && d < 50) {
    d++
    const tiep = new Set<string>()
    for (const x of lop) for (const c of conCua(L, x)) {
      if (c === id) return d
      if (!daQua.has(c)) { daQua.add(c); tiep.add(c) }
    }
    lop = tiep
  }
  return d
}

/** Cách mặc định của một bài toán: `la_mac_dinh`, không có thì `thu_tu` nhỏ nhất (v1 mỗi node 1 cách). */
export function cachMacDinh(L: Luoi, baiToanId: string): CachGiai | null {
  const ds = L.cach.filter((c) => c.baitoan_id === baiToanId)
  if (!ds.length) return null
  return ds.find((c) => c.la_mac_dinh) ?? ds.slice().sort((a, b) => a.thu_tu - b.thu_tu)[0]
}
/** LỜI GIẢI DÙNG ĐƯỢC (CEO chốt 09/09/2026: "Gemini giải tạm đạt · Claude giải KHÔNG đạt, phải duyệt · sau này tất cả
 *  phải duyệt"). Lời giải do luồng Claude Code ghi (`giai_method='claude_code'`) mà chưa `da_duyet` = CHƯA ĐẠT: kho vẫn
 *  hiện để người duyệt nhưng kèm nhãn đỏ, KHÔNG in, KHÔNG làm đáp án tham chiếu, KHÔNG làm mẫu cho Claude giải bài khác.
 *  CẤU TRÚC (tiền đề/dạng/cấp/bổ đề) vẫn đi theo cách mặc định như cũ — luật này chỉ gate NỘI DUNG lời giải. */
export const loiGiaiDungDuoc = (c: { giai_method?: string | null; da_duyet?: boolean | null } | null | undefined): boolean =>
  !!c && !(c.giai_method === 'claude_code' && !c.da_duyet)
export const cachCua = (L: Luoi, baiToanId: string) => L.cach.filter((c) => c.baitoan_id === baiToanId)
export const tienDeCuaCach = (L: Luoi, cachId: string) => L.tienDe.filter((t) => t.cach_id === cachId).map((t) => t.tien_de_id)
export const boDeCuaCach = (L: Luoi, cachId: string) => L.cachBoDe.filter((t) => t.cach_id === cachId).map((t) => t.bo_de_id)
/** Tiền đề "hiệu lực" của một node = tiền đề của CÁCH MẶC ĐỊNH (§2 luật 5: tiền đề gắn ở cách giải). */
export function tienDeCua(L: Luoi, baiToanId: string): string[] {
  const c = cachMacDinh(L, baiToanId)
  return c ? tienDeCuaCach(L, c.id) : []
}

/** Cấp gợi ý = 1 + max(cap tiền đề); không tiền đề ⇒ 1. CHỈ để đối chiếu — không ghi đè `cap` nhập tay. */
export function capGoiY(L: Luoi, baiToanId: string): number {
  const td = tienDeCua(L, baiToanId)
  if (!td.length) return 1
  const caps = td.map((id) => L.baiToan.find((b) => b.id === id)?.cap ?? 0)
  return 1 + Math.max(...caps)
}
export function lechCap(L: Luoi, bt: BaiToan): number {
  return bt.cap - capGoiY(L, bt.id)
}
/** Độ khó của node: ngưỡng từ `cap`, +1 bậc nếu cách mặc định có bổ đề. */
export function mucDoCua(L: Luoi, baiToanId: string): number | null {
  const bt = L.baiToan.find((b) => b.id === baiToanId)
  if (!bt) return null
  const c = cachMacDinh(L, baiToanId)
  return mucDoTuCap(bt.cap, !!c && boDeCuaCach(L, c.id).length > 0)
}

/** Thứ tự các ý được hỏi: GIỮ thứ tự người chọn (popup chọn xếp theo số B = đúng thứ tự chip trên hàng Hình), chỉ đẩy ý lên
 *  sau tiền đề của nó (ý tick là tiền đề của ý tick khác ⇒ phải đứng trước). Trước đây sort cap↑ ⇒ lệch chip (B12 cap 3 đứng sau B24 cap 2). */
function thuTuYTick(L: Luoi, tickIds: string[]): BaiToan[] {
  const ds = tickIds.map((id) => L.baiToan.find((b) => b.id === id)).filter(Boolean) as BaiToan[]
  const set = new Set(ds.map((b) => b.id))
  const tienDeTick = new Map(ds.map((b) => [b.id, [...baoDongTienDe(L, b.id).keys()].filter((x) => set.has(x) && x !== b.id)]))
  const out: BaiToan[] = []; const xong = new Set<string>(); const con = [...ds]
  while (con.length) {
    const i = con.findIndex((b) => (tienDeTick.get(b.id) ?? []).every((x) => xong.has(x)))
    const [b] = con.splice(i < 0 ? 0 : i, 1)   // vòng (không xảy ra với DAG) ⇒ lấy tiếp theo thứ tự chọn
    out.push(b); xong.add(b.id)
  }
  return out
}

/** Bao đóng tiền đề trên snapshot (theo cách mặc định) — id → số bước lùi tối thiểu. */
export function baoDongTienDe(L: Luoi, goc: string): Map<string, number> {
  const ra = new Map<string, number>()
  let lop = [goc]; let d = 0
  while (lop.length && d < 200) {
    d++
    const tiep: string[] = []
    for (const x of lop) for (const t of tienDeCua(L, x)) {
      if (!ra.has(t)) { ra.set(t, d); tiep.push(t) }
    }
    lop = tiep
  }
  return ra
}
/** Bản Postgres của bao đóng — dùng khi chỉ cần 1 node, không muốn tải cả lưới. */
export async function baoDongTienDeDB(baiToanId: string): Promise<{ id: string; do_sau: number }[]> {
  const { data, error } = await supabase.rpc('hinh_bao_dong_tien_de', { goc: baiToanId })
  if (error) throw error
  return (data ?? []) as { id: string; do_sau: number }[]
}

/** Chuỗi tiền đề của một node = node + BAO ĐÓNG tiền đề (mọi bài nó CẦN), sắp topo (cấp↑ rồi mã).
 *  Dùng cho clone ĐỔI ĐỈNH cả chuỗi: bổ đề (tiền đề) đứng trước, node đang mở là câu cuối. */
export function chuoiTienDe(L: Luoi, baiToanId: string): BaiToan[] {
  const bd = baoDongTienDe(L, baiToanId)
  const ids = new Set<string>([baiToanId, ...bd.keys()])
  return [...ids].map((id) => L.baiToan.find((b) => b.id === id)).filter(Boolean).sort((a, b) => a!.cap - b!.cap || a!.ma.localeCompare(b!.ma)) as BaiToan[]
}
/** Chuỗi LIÊN THÔNG chứa node — đi tiền đề CẢ HAI CHIỀU (bài nó cần + bài dùng nó), sắp topo.
 *  Nhờ vậy click BẤT KỲ node nào trong chuỗi (đầu/giữa/cuối) đều ra cả chuỗi; người tick chọn câu. */
export function chuoiKetNoi(L: Luoi, baiToanId: string): BaiToan[] {
  const td = new Map<string, string[]>()      // node → tiền đề của nó (theo cách mặc định)
  for (const b of L.baiToan) td.set(b.id, tienDeCua(L, b.id))
  const nguoc = new Map<string, string[]>()    // node → ai DÙNG nó làm tiền đề
  for (const [id, ts] of td) for (const t of ts) { const a = nguoc.get(t) ?? []; a.push(id); nguoc.set(t, a) }
  const seen = new Set<string>([baiToanId]); const stack = [baiToanId]
  while (stack.length) {
    const x = stack.pop()!
    for (const y of [...(td.get(x) ?? []), ...(nguoc.get(x) ?? [])]) if (!seen.has(y)) { seen.add(y); stack.push(y) }
  }
  return [...seen].map((id) => L.baiToan.find((b) => b.id === id)).filter(Boolean).sort((a, b) => a!.cap - b!.cap || a!.ma.localeCompare(b!.ma)) as BaiToan[]
}

/** VAN trồi giả thiết phụ: tiền đề của một node qua các cạnh `keo_gt_phu=true` (theo cách mặc định). */
function tienDeVan(L: Luoi, baiToanId: string): string[] {
  const c = cachMacDinh(L, baiToanId)
  if (!c) return []
  return L.tienDe.filter((t) => t.cach_id === c.id && t.keo_gt_phu).map((t) => t.tien_de_id)
}
export type YKhung = { node: BaiToan; buocNodes: BaiToan[]; gtPhuKeo: string[] }
/** ⭐ NỞ đáp án cho tập node ĐƯỢC HỎI (tick) trong một chuỗi/cây hội tụ (docs/spec-kho-hinh-soan-chuoi).
 *  - Mỗi node tick = 1 Ý (sắp cap↑; đích = cap cao nhất = ý cuối).
 *  - Node ẨN (bao đóng tiền đề \ tick) nở thành BƯỚC trong ý ĐẦU TIÊN cần tới nó — cắt tại node tick,
 *    mỗi node đúng 1 LẦN ("đề không hỏi vẫn phải có mới giải được").
 *  - `gtPhuKeo` = giả thiết phụ trồi lên ĐỀ của ý qua VAN `keo_gt_phu` (truyền bắc cầu cạnh bật, dừng ở tick).
 *  Trả KHUNG node-only; nội dung (lời giải/câu hỏi/hình) do caller resolve — đề chuẩn ↔ biến thể lứa. */
export function noDapAn(L: Luoi, tickIds: string[]): YKhung[] {
  const tick = new Set(tickIds)
  const bt = (id: string) => L.baiToan.find((b) => b.id === id)
  const ticks = thuTuYTick(L, tickIds)
  const emitted = new Set<string>()   // node ẩn đã nở ở ý trước ⇒ không nở lại (hiện 1 lần)
  const gom = (goc: string, next: (id: string) => string[], stop: (id: string) => boolean): BaiToan[] => {
    const out: BaiToan[] = []; const seen = new Set<string>(); const stack = [...next(goc)]
    while (stack.length) {
      const x = stack.pop()!
      if (tick.has(x) || seen.has(x) || stop(x)) continue
      seen.add(x)
      const n = bt(x); if (n) out.push(n)
      stack.push(...next(x))
    }
    return out.sort((a, b) => a.cap - b.cap || a.ma.localeCompare(b.ma))
  }
  return ticks.map((T) => {
    const buocNodes = gom(T.id, (id) => tienDeCua(L, id), (id) => emitted.has(id))
    for (const n of buocNodes) emitted.add(n.id)
    const gtPhuKeo = gom(T.id, (id) => tienDeVan(L, id), () => false)
      .map((n) => n.gia_thiet_phu?.trim()).filter(Boolean) as string[]
    return { node: T, buocNodes, gtPhuKeo }
  })
}
/** Như `noDapAn` NHƯNG cấu trúc ẩn/bước lấy từ tiền-đề ĐÓNG BĂNG của LỨA (`bien_the.tien_de_ids`),
 *  KHÔNG derive từ đề-chuẩn sống → lứa giữ nguyên chuỗi lúc clone dù đề-chuẩn về sau chèn/bỏ node giữa
 *  chừng (§DANH-TÍNH: khoá tự nhiên, không vị trí). Trả KHUNG node-only (caller gắn nội dung biến thể).
 *  `tickIds` = node (đề-chuẩn) được hỏi. Van (gtPhuKeo) vẫn đọc live — van chưa đóng băng vào lứa. */
export function noDapAnLua(L: Luoi, bienThes: BienThe[], tickIds: string[]): YKhung[] {
  const bt = (id: string) => L.baiToan.find((b) => b.id === id)
  const vById = new Map(bienThes.map((v) => [v.id, v]))                 // id biến thể → biến thể
  const varOfNode = new Map(bienThes.map((v) => [v.baitoan_id, v]))     // node → biến thể (mỗi node ≤1)
  const nodeOfVar = (vid: string) => vById.get(vid)?.baitoan_id         // id biến thể → node
  // cạnh ĐÓNG BĂNG (node → node): tien_de_ids của biến thể node đó, map ngược về node
  const frozenTd = (nodeId: string): string[] => {
    const v = varOfNode.get(nodeId)
    return v ? (v.tien_de_ids.map(nodeOfVar).filter(Boolean) as string[]) : []
  }
  const tick = new Set(tickIds)
  const ticks = thuTuYTick(L, tickIds)
  const emitted = new Set<string>()
  const gom = (goc: string, next: (id: string) => string[], stop: (id: string) => boolean): BaiToan[] => {
    const out: BaiToan[] = []; const seen = new Set<string>(); const stack = [...next(goc)]
    while (stack.length) {
      const x = stack.pop()!
      if (tick.has(x) || seen.has(x) || stop(x)) continue
      seen.add(x)
      const n = bt(x); if (n) out.push(n)
      stack.push(...next(x))
    }
    return out.sort((a, b) => a.cap - b.cap || a.ma.localeCompare(b.ma))
  }
  return ticks.map((T) => {
    const buocNodes = gom(T.id, frozenTd, (id) => emitted.has(id))
    for (const n of buocNodes) emitted.add(n.id)
    const gtPhuKeo = gom(T.id, (id) => tienDeVan(L, id), () => false)
      .map((n) => n.gia_thiet_phu?.trim()).filter(Boolean) as string[]
    return { node: T, buocNodes, gtPhuKeo }
  })
}

/** Lý thuyết của một mô hình = bài toán của chính nó + KẾ THỪA toàn bộ từ tổ tiên (§1.1). */
export function lyThuyetCuaMoHinh(L: Luoi, moHinhId: string): { rieng: BaiToan[]; keThua: BaiToan[] } {
  const tt = toTienCua(L, moHinhId)
  return {
    rieng: L.baiToan.filter((b) => b.mo_hinh_id === moHinhId),
    keThua: L.baiToan.filter((b) => tt.has(b.mo_hinh_id)),
  }
}

/** Dạng (lá) của một bài toán, theo cách mặc định. */
export function dangCua(L: Luoi, baiToanId: string): DangHinh | null {
  const c = cachMacDinh(L, baiToanId)
  return c ? L.dang.find((d) => d.id === c.dang_id) ?? null : null
}
/** Nhãn dạng 2 tầng: "loại câu hỏi › cách xử lý". */
export function tenDangDayDu(L: Luoi, dangId: string | null): string {
  const d = L.dang.find((x) => x.id === dangId)
  if (!d) return ''
  const cha = d.cha_id ? L.dang.find((x) => x.id === d.cha_id) : null
  return cha ? `${cha.ten} › ${d.ten}` : d.ten
}

/** Thống kê một họ cho M0: số mô hình con · số bài toán · dải cấp. */
export function thongKeHo(L: Luoi, gocId: string) {
  const trongHo = moHinhCuaHo(L, gocId)
  const bts = L.baiToan.filter((b) => trongHo.has(b.mo_hinh_id))
  const caps = bts.map((b) => b.cap)
  return {
    soMoHinhCon: trongHo.size - 1,
    soBaiToan: bts.length,
    capTu: caps.length ? Math.min(...caps) : null,
    capDen: caps.length ? Math.max(...caps) : null,
  }
}

// ══════════════════ CRUD ② MÔ HÌNH ══════════════════
export type MoHinhInput = Partial<Omit<MoHinh, 'id' | 'mon'>> & { ten: string; gia_thiet: string }

export async function createMoHinh(input: MoHinhInput, chaIds: string[] = []): Promise<MoHinh> {
  const { data, error } = await supabase.from('hinh_mo_hinh')
    .insert({ ...input, la_goc_ho: input.la_goc_ho ?? chaIds.length === 0 }).select('*').single()
  if (error) throw error
  if (chaIds.length) await setChaMoHinh(data.id, chaIds)
  return data as MoHinh
}
export async function updateMoHinh(id: string, patch: Partial<MoHinhInput>): Promise<void> {
  const { error } = await supabase.from('hinh_mo_hinh').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
/** Nối cha (DAG). CHẶN CHU TRÌNH: cha mới không được nằm trong hậu duệ của node (rpc Postgres). */
export async function setChaMoHinh(moHinhId: string, chaIds: string[]): Promise<void> {
  const { data, error: e1 } = await supabase.rpc('hinh_mo_hinh_hau_due', { goc: moHinhId })
  if (e1) throw e1
  const cam = new Set<string>([moHinhId, ...((data ?? []) as { id: string }[]).map((r) => r.id)])
  const xau = chaIds.find((c) => cam.has(c))
  if (xau) throw new Error('Không nối được: mô hình cha nằm trong nhánh con → tạo vòng.')
  const { error: e2 } = await supabase.from('hinh_mo_hinh_cha').delete().eq('mo_hinh_id', moHinhId)
  if (e2) throw e2
  if (chaIds.length) {
    const { error: e3 } = await supabase.from('hinh_mo_hinh_cha').insert(chaIds.map((cha_id) => ({ mo_hinh_id: moHinhId, cha_id })))
    if (e3) throw e3
  }
  await updateMoHinh(moHinhId, { la_goc_ho: chaIds.length === 0 })
}
export async function deleteMoHinh(id: string): Promise<void> {
  // Chặn nếu còn bài toán (mất tri thức) HOẶC còn mô hình con (xoá cha = con mồ côi, không hiện trên
  // lưới nữa: cạnh cha cascade mất, con giữ la_goc_ho=false nhưng không còn đường lên).
  const [{ count: nBt, error: e0 }, { count: nCon, error: e1 }] = await Promise.all([
    supabase.from('hinh_baitoan').select('id', { count: 'exact', head: true }).eq('mo_hinh_id', id),
    supabase.from('hinh_mo_hinh_cha').select('mo_hinh_id', { count: 'exact', head: true }).eq('cha_id', id),
  ])
  if (e0) throw e0
  if (e1) throw e1
  if (nBt) throw new Error(`Mô hình còn ${nBt} bài toán nhỏ — chuyển/xoá chúng trước.`)
  if (nCon) throw new Error(`Mô hình còn ${nCon} mô hình con — xoá/tách chúng trước.`)
  const { error } = await supabase.from('hinh_mo_hinh').delete().eq('id', id)
  if (error) throw error
}

// ══════════════════ CRUD ③ BÀI TOÁN NHỎ ══════════════════
export type BaiToanInput = Partial<Omit<BaiToan, 'id' | 'mon'>> & { phat_bieu: string; mo_hinh_id: string; cap: number }

export async function createBaiToan(input: BaiToanInput): Promise<BaiToan> {
  const { data, error } = await supabase.from('hinh_baitoan').insert(input).select('*').single()
  if (error) throw error
  return data as BaiToan
}
export async function updateBaiToan(id: string, patch: Partial<BaiToanInput>): Promise<void> {
  const { error } = await supabase.from('hinh_baitoan').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteBaiToan(id: string): Promise<void> {
  // Ý thật đang trỏ vào node ⇒ xoá node là làm rụng con trỏ IM LẶNG (CLAUDE.md §2). Chặn.
  const { count, error: e0 } = await supabase.from('hinh_y').select('id', { count: 'exact', head: true }).eq('baitoan_id', id)
  if (e0) throw e0
  if (count) throw new Error(`Còn ${count} ý thật đang trỏ vào node này — gỡ gán trước khi xoá.`)
  const { error } = await supabase.from('hinh_baitoan').delete().eq('id', id)
  if (error) throw error
}
// ── Biến thể của node (đổi số / đổi đỉnh) — soạn tay, load on-demand ở detail ──
export async function listBienThe(baiToanId: string): Promise<BienThe[]> {
  const { data, error } = await supabase.from('hinh_baitoan_bien_the')
    .select('*').eq('baitoan_id', baiToanId).order('thu_tu').order('created_at').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as BienThe[]
}
export async function createBienThe(input: Partial<Omit<BienThe, 'id' | 'mon'>> & { baitoan_id: string }): Promise<BienThe> {
  const { data, error } = await supabase.from('hinh_baitoan_bien_the').insert(input).select('*').single()
  if (error) throw error
  return data as BienThe
}
export async function updateBienThe(id: string, patch: Partial<Omit<BienThe, 'id' | 'baitoan_id' | 'mon'>>): Promise<void> {
  const { error } = await supabase.from('hinh_baitoan_bien_the').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteBienThe(id: string): Promise<void> {
  const { error } = await supabase.from('hinh_baitoan_bien_the').delete().eq('id', id)
  if (error) throw error
}
/** Lưu MỘT LỨA biến thể (clone đổi đỉnh cả chuỗi): mỗi node 1 biến thể, CHUNG một `lua_id`.
 *  Tiền đề bài-tầng ĐÓNG BĂNG vào `tien_de_ids`: `tienDeBaiToanIds` = node-tiền-đề TRỰC TIẾP (trong lứa)
 *  → map sang id biến thể tương ứng. Sinh id client trước để tự trỏ trong cùng lô. Trả `lua_id`. */
export async function saveLuaBienThe(items: { baitoan_id: string; de_bai: string; anh: string | null; loi_giai: string | null; anh_loi_giai: string | null; tienDeBaiToanIds: string[] }[]): Promise<string> {
  const lua_id = crypto.randomUUID()
  const idOf = new Map<string, string>()          // baitoan_id → id biến thể (sinh trước)
  for (const it of items) idOf.set(it.baitoan_id, crypto.randomUUID())
  const rows = items.map((it, i) => ({
    id: idOf.get(it.baitoan_id)!, baitoan_id: it.baitoan_id,
    de_bai: it.de_bai, anh: it.anh, loi_giai: it.loi_giai, anh_loi_giai: it.anh_loi_giai,
    kieu: 'doi_dinh', lua_id, thu_tu: i,
    tien_de_ids: it.tienDeBaiToanIds.map((bid) => idOf.get(bid)).filter(Boolean) as string[],  // chỉ tiền đề CÓ trong lứa
  }))
  const { error } = await supabase.from('hinh_baitoan_bien_the').insert(rows)
  if (error) throw error
  return lua_id
}
/** Các biến thể của một LỨA (mọi node), kèm node — để tài liệu ghép a,b,c sau này. */
export async function bienTheCuaLua(luaId: string): Promise<BienThe[]> {
  const { data, error } = await supabase.from('hinh_baitoan_bien_the').select('*').eq('lua_id', luaId).order('thu_tu').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as BienThe[]
}

/** Search-before-create (§2 luật 7): tìm node gần giống theo phát biểu. NHẮC, không chặn. */
export async function searchBaiToan(q: string, moHinhIds?: string[]): Promise<BaiToan[]> {
  if (!q.trim()) return []
  let b = supabase.from('hinh_baitoan').select('*').ilike('phat_bieu', `%${q.trim()}%`).limit(50)
  if (moHinhIds?.length) b = b.in('mo_hinh_id', moHinhIds)
  const { data, error } = await b
  if (error) throw error
  return (data ?? []) as BaiToan[]
}

// ── cách giải + tiền đề + bổ đề ──
export async function createCachGiai(input: { baitoan_id: string; dang_id: string | null; ten?: string | null; loi_giai?: string | null; anh_loi_giai?: string | null; la_mac_dinh?: boolean; thu_tu?: number }): Promise<CachGiai> {
  const { data, error } = await supabase.from('hinh_cach_giai').insert(input).select('*').single()
  if (error) throw error
  return data as CachGiai
}
export async function updateCachGiai(id: string, patch: Partial<Omit<CachGiai, 'id' | 'baitoan_id'>>): Promise<void> {
  const { error } = await supabase.from('hinh_cach_giai').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteCachGiai(id: string): Promise<void> {
  const { error } = await supabase.from('hinh_cach_giai').delete().eq('id', id)
  if (error) throw error
}
/** Tiền đề của một cách. CHẶN CHU TRÌNH: node chủ không được nằm trong bao đóng của tiền đề mới. */
export async function setTienDe(cachId: string, baiToanChuId: string, tienDeIds: string[], vanIds?: Set<string> | string[]): Promise<void> {
  const van = vanIds instanceof Set ? vanIds : new Set(vanIds ?? [])   // tien_de_id có VAN "trồi gt phụ lên đề"
  for (const t of tienDeIds) {
    if (t === baiToanChuId) throw new Error('Bài toán không thể là tiền đề của chính nó.')
    const bd = await baoDongTienDeDB(t)
    if (bd.some((x) => x.id === baiToanChuId)) throw new Error('Không nối được: tiền đề này lại cần chính bài toán đang sửa → vòng.')
  }
  const { error: e1 } = await supabase.from('hinh_cach_tien_de').delete().eq('cach_id', cachId)
  if (e1) throw e1
  if (tienDeIds.length) {
    const { error: e2 } = await supabase.from('hinh_cach_tien_de').insert(tienDeIds.map((tien_de_id) => ({ cach_id: cachId, tien_de_id, keo_gt_phu: van.has(tien_de_id) })))
    if (e2) throw e2
  }
}
export async function setBoDeCuaCach(cachId: string, boDeIds: string[]): Promise<void> {
  const { error: e1 } = await supabase.from('hinh_cach_bo_de').delete().eq('cach_id', cachId)
  if (e1) throw e1
  if (boDeIds.length) {
    const { error: e2 } = await supabase.from('hinh_cach_bo_de').insert(boDeIds.map((bo_de_id) => ({ cach_id: cachId, bo_de_id })))
    if (e2) throw e2
  }
}

// ══════════════════ CATALOG: DẠNG (M6) + BỔ ĐỀ (M7) ══════════════════
export async function listDang(): Promise<DangHinh[]> {
  const { data, error } = await supabase.from('hinh_dang').select('*').order('thu_tu').order('ma').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as DangHinh[]
}
export async function createDang(input: { ten: string; cap: 'loai_ch' | 'dang'; cha_id?: string | null; thu_tu?: number; khoi: string | null }): Promise<DangHinh> {
  if (input.cap === 'dang' && !input.cha_id) throw new Error('Dạng (cách xử lý) phải nằm dưới một loại câu hỏi.')
  const { data, error } = await supabase.from('hinh_dang').insert(input).select('*').single()
  if (error) throw error
  return data as DangHinh
}
export async function updateDang(id: string, patch: { ten?: string; thu_tu?: number; cha_id?: string | null; mo_ta?: string }): Promise<void> {
  const { error } = await supabase.from('hinh_dang').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteDang(id: string): Promise<void> {
  const [{ count: nCon }, { count: nCach }] = await Promise.all([
    supabase.from('hinh_dang').select('id', { count: 'exact', head: true }).eq('cha_id', id),
    supabase.from('hinh_cach_giai').select('id', { count: 'exact', head: true }).eq('dang_id', id),
  ])
  if (nCon) throw new Error(`Còn ${nCon} dạng con — xoá/chuyển chúng trước.`)
  if (nCach) throw new Error(`Còn ${nCach} cách giải đang gắn dạng này — đổi dạng của chúng trước.`)
  const { error } = await supabase.from('hinh_dang').delete().eq('id', id)
  if (error) throw error
}

export async function listBoDe(): Promise<BoDe[]> {
  const { data, error } = await supabase.from('hinh_bo_de').select('*').order('thu_tu').order('ma').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as BoDe[]
}
export async function createBoDe(input: { ten: string; phat_bieu?: string | null; thu_tu?: number; khoi: string | null }): Promise<BoDe> {
  const { data, error } = await supabase.from('hinh_bo_de').insert(input).select('*').single()
  if (error) throw error
  return data as BoDe
}
export async function updateBoDe(id: string, patch: { ten?: string; phat_bieu?: string | null; thu_tu?: number; mo_ta?: string }): Promise<void> {
  const { error } = await supabase.from('hinh_bo_de').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteBoDe(id: string): Promise<void> {
  const { count } = await supabase.from('hinh_cach_bo_de').select('bo_de_id', { count: 'exact', head: true }).eq('bo_de_id', id)
  if (count) throw new Error(`Còn ${count} cách giải dùng bổ đề này — gỡ trước khi xoá.`)
  const { error } = await supabase.from('hinh_bo_de').delete().eq('id', id)
  if (error) throw error
}

/** Tra ngược M6/M7 trên snapshot: dạng/bổ đề → các bài toán nhỏ dùng nó (kèm tag mô hình ở UI). */
export function baiToanTheoDang(L: Luoi): Map<string, BaiToan[]> {
  const m = new Map<string, BaiToan[]>()
  for (const c of L.cach) {
    if (!c.dang_id) continue // chưa phân loại Dạng — không tính vào tra-cứu-theo-dạng
    const bt = L.baiToan.find((b) => b.id === c.baitoan_id)
    if (!bt) continue
    const arr = m.get(c.dang_id) ?? []
    if (!arr.some((x) => x.id === bt.id)) arr.push(bt)
    m.set(c.dang_id, arr)
  }
  return m
}
export function baiToanTheoBoDe(L: Luoi): Map<string, BaiToan[]> {
  const m = new Map<string, BaiToan[]>()
  for (const lk of L.cachBoDe) {
    const c = L.cach.find((x) => x.id === lk.cach_id)
    const bt = c && L.baiToan.find((b) => b.id === c.baitoan_id)
    if (!bt) continue
    const arr = m.get(lk.bo_de_id) ?? []
    if (!arr.some((x) => x.id === bt.id)) arr.push(bt)
    m.set(lk.bo_de_id, arr)
  }
  return m
}
/** Rollup M6: đếm gộp lên tầng "loại câu hỏi" (đọc tầng trên = mẫu lớn, tín hiệu chắc). */
export function demTheoDangRollup(L: Luoi): Map<string, number> {
  const theo = baiToanTheoDang(L)
  const ra = new Map<string, number>()
  for (const d of L.dang) ra.set(d.id, theo.get(d.id)?.length ?? 0)
  for (const d of L.dang) {
    if (d.cap === 'dang' && d.cha_id) ra.set(d.cha_id, (ra.get(d.cha_id) ?? 0) + (theo.get(d.id)?.length ?? 0))
  }
  return ra
}

// ══════════════════ ④ KHO BÀI VẬT LÝ (M3/M4/M5) ══════════════════
export type BaiFull = Bai & { ys: Y[] }

// ══════════════════ HÌNH LUYỆN — fn_hl_* (spec-hinh-luyen.md; mig 202610131535) ══════════════════
// Mọi con số/khung in tính ở Postgres (CLAUDE.md §2.0). Client chỉ gọi + hiển thị.
export type DonMoHinhRow = {
  id: string; ma: string; ten: string; khoi: string | null; phan: 'luyen' | 'hoc' | null; la_goc_ho: boolean; gia_thiet: string
  so_bai_mo_hinh: number; so_cau_hoc: number; so_bai_kho: number; so_con: number; so_luot_hs: number
}
const soHoa = <T extends Record<string, unknown>>(r: T): T => {
  const o: Record<string, unknown> = { ...r }
  for (const k of Object.keys(o)) if (k.startsWith('so_') && typeof o[k] === 'string') o[k] = Number(o[k])
  return o as T
}
/** B0.5 — danh sách MỌI mô hình (kể cả 'hoc') kèm đếm, để Thùy phân loại / xoá. */
export async function listDonMoHinh(khoi: string | null): Promise<DonMoHinhRow[]> {
  const { data, error } = await supabase.rpc('fn_hl_don_mo_hinh', { p_khoi: khoi })
  if (error) throw error
  return ((data ?? []) as DonMoHinhRow[]).map(soHoa)
}
export async function datPhanMoHinh(id: string, phan: 'luyen' | 'hoc' | null): Promise<void> {
  const { error } = await supabase.rpc('fn_hl_dat_phan', { p_id: id, p_phan: phan })
  if (error) throw error
}
export type MoHinhSeMat = {
  mo_hinh: { ma: string; ten: string; khoi: string | null } | null
  mo_hinh_con: { ma: string; ten: string }[]; bai_mo_hinh: { ma: string; phat_bieu: string }[]
  so_cach_giai: number; so_bien_the: number; tien_de_tu_ngoai: string[]
  cau_hoc_mat_nhan: number; bai_kho_mat_nhan: number; y_mat_gan: number; chan_luot_hs: number; chan_form_dien: number
}
/** Chỉ đọc: liệt kê những gì sẽ mất nếu xoá mô hình — hiện cho Thùy TRƯỚC khi bấm xoá (luật xoá). */
export async function moHinhSeMat(id: string): Promise<MoHinhSeMat> {
  const { data, error } = await supabase.rpc('fn_hl_mo_hinh_se_mat', { p_id: id })
  if (error) throw error
  return data as MoHinhSeMat
}
/** Xoá THẬT lá → gốc trong 1 transaction; Postgres từ chối khi còn mô hình con / lịch sử đo. */
export async function xoaMoHinhThat(id: string): Promise<MoHinhSeMat> {
  const { data, error } = await supabase.rpc('fn_hl_xoa_mo_hinh', { p_id: id })
  if (error) throw error
  return data as MoHinhSeMat
}
export type TienDoHL = {
  mo_hinh_id: string | null; ma: string | null; ten: string; phan: string | null
  so_bai_kho: number; so_bai_chua_hinh: number; so_y: number; so_y_chua_duyet: number; so_y_chua_gan: number; so_bai_mo_hinh: number
}
export async function tienDoHL(khoi: string): Promise<TienDoHL[]> {
  const { data, error } = await supabase.rpc('fn_hl_tien_do', { p_khoi: khoi })
  if (error) throw error
  return ((data ?? []) as TienDoHL[]).map(soHoa)
}
export type YHL = Y & { gia_thiet_them: string | null; anh_de: string | null; anh_hieu_luc: string | null; gia_thiet_hieu_luc: string }
export type BaiFullHL = { bai: Bai & { gia_thiet_chung: string | null; mo_hinh_id: string | null }; ys: YHL[] }
export async function baiFullHL(baiId: string): Promise<BaiFullHL | null> {
  const { data, error } = await supabase.rpc('fn_hl_bai_full', { p_bai: baiId })
  if (error) throw error
  return (data ?? null) as BaiFullHL | null
}
/** Khung in khi chọn tập ý bất kỳ (CEO D3): ý bỏ chọn phía trước nở thành `buoc` của ý chọn kế tiếp. */
export type ChonYHL = { bai: BaiFullHL['bai']; gia_thiet: string | null; anh: string | null; ys: (YHL & { buoc: Pick<YHL, 'id' | 'ma_y' | 'nhan_hien_thi' | 'thu_tu' | 'noi_dung' | 'dap_an' | 'loi_giai' | 'anh_loi_giai'>[] })[] }
export async function chonYHL(baiId: string, yIds: string[]): Promise<ChonYHL | null> {
  const { data, error } = await supabase.rpc('fn_hl_chon_y', { p_bai: baiId, p_y: yIds })
  if (error) throw error
  return (data ?? null) as ChonYHL | null
}

export async function listBai(trangThai?: 'tam' | 'chinh', khoi?: string): Promise<Bai[]> {
  let b = supabase.from('hinh_bai').select('*').order('created_at', { ascending: false }).limit(LIMIT)
  if (trangThai) b = b.eq('trang_thai', trangThai)
  if (khoi) b = b.eq('khoi', khoi)
  const { data, error } = await b
  if (error) throw error
  return (data ?? []) as Bai[]
}
export async function listY(baiIds?: string[]): Promise<Y[]> {
  let b = supabase.from('hinh_y').select('*').order('thu_tu').limit(LIMIT)
  if (baiIds) { if (!baiIds.length) return []; b = b.in('bai_id', baiIds) }
  const { data, error } = await b
  if (error) throw error
  return (data ?? []) as Y[]
}
export async function getBaiFull(id: string): Promise<BaiFull | null> {
  const { data, error } = await supabase.from('hinh_bai').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  if (!data) return null
  return { ...(data as Bai), ys: await listY([id]) }
}
export async function createBai(input: { de_bai: string; anh_de: string; nguon?: string | null; khoi?: string | null; created_by?: string | null }): Promise<Bai> {
  const { data, error } = await supabase.from('hinh_bai').insert(input).select('*').single()
  if (error) throw error
  return data as Bai
}
export async function updateBai(id: string, patch: Partial<Pick<Bai, 'de_bai' | 'anh_de' | 'nguon' | 'khoi'>>): Promise<void> {
  const { error } = await supabase.from('hinh_bai').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteBai(id: string): Promise<void> {
  const { error } = await supabase.from('hinh_bai').delete().eq('id', id) // ý cascade
  if (error) throw error
}
export async function addY(baiId: string, input: { thu_tu: number; noi_dung: string; nhan_hien_thi?: string | null; dap_an?: string | null; loi_giai?: string | null; anh_loi_giai?: string | null }): Promise<Y> {
  const { data, error } = await supabase.from('hinh_y').insert({ bai_id: baiId, ...input }).select('*').single()
  if (error) throw error
  return data as Y
}
export async function updateY(id: string, patch: Partial<Omit<Y, 'id' | 'bai_id'>>): Promise<void> {
  const { error } = await supabase.from('hinh_y').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteY(id: string): Promise<void> {
  const { error } = await supabase.from('hinh_y').delete().eq('id', id)
  if (error) throw error
}
/** Gán ý → node lưới. Gán được thì cờ thiếu tự tắt (§0.5 bottom-up: bài tự nối được). */
export async function ganY(yId: string, baiToanId: string): Promise<void> {
  await updateY(yId, { baitoan_id: baiToanId, co_thieu_node: false, mo_ta_thieu: null })
}
export async function goGanY(yId: string): Promise<void> {
  await updateY(yId, { baitoan_id: null })
}
/** "Thiếu node trong sơ đồ" → hàng chờ. KHÔNG chặn nhập liệu (§2 luật 3), bài vẫn ở kho tạm. */
export async function baoThieuNode(yId: string, moTa: string): Promise<void> {
  await updateY(yId, { co_thieu_node: true, mo_ta_thieu: moTa, baitoan_id: null })
}
/** CỔNG 1 → kho chính: mọi ý đã gán `baitoan_id`. Cổng 2 (tiền đề/cấp) KHÔNG chặn cổng này. */
export async function chuyenKhoChinh(baiId: string): Promise<void> {
  const ys = await listY([baiId])
  if (!ys.length) throw new Error('Bài chưa có ý nào.')
  const chuaGan = ys.filter((y) => !y.baitoan_id)
  if (chuaGan.length) throw new Error(`Còn ${chuaGan.length}/${ys.length} ý chưa gán node — chưa qua cổng 1.`)
  const { error } = await supabase.from('hinh_bai').update({ trang_thai: 'chinh', updated_at: new Date().toISOString() }).eq('id', baiId)
  if (error) throw error
}
export async function traVeKhoTam(baiId: string): Promise<void> {
  const { error } = await supabase.from('hinh_bai').update({ trang_thai: 'tam', updated_at: new Date().toISOString() }).eq('id', baiId)
  if (error) throw error
}
/** M5 hàng chờ — kênh bottom-up: CẤP TÍN HIỆU, không cấp quyền ghi vào lưới. Lọc theo khối của bài. */
export async function listHangCho(khoi?: string): Promise<{ y: Y; bai: Bai }[]> {
  const { data, error } = await supabase.from('hinh_y').select('*').eq('co_thieu_node', true).limit(LIMIT)
  if (error) throw error
  const ys = (data ?? []) as Y[]
  if (!ys.length) return []
  let bq = supabase.from('hinh_bai').select('*').in('id', [...new Set(ys.map((y) => y.bai_id))]).limit(LIMIT)
  if (khoi) bq = bq.eq('khoi', khoi)
  const { data: bais, error: e2 } = await bq
  if (e2) throw e2
  const m = new Map((bais ?? []).map((b: any) => [b.id, b as Bai]))
  return ys.map((y) => ({ y, bai: m.get(y.bai_id)! })).filter((x) => x.bai)
}
/** Các ý thực tế đang trỏ tới một node (detail panel M1). */
export async function yTheoNode(baiToanId: string): Promise<{ y: Y; bai: Bai }[]> {
  const { data, error } = await supabase.from('hinh_y').select('*').eq('baitoan_id', baiToanId).limit(LIMIT)
  if (error) throw error
  const ys = (data ?? []) as Y[]
  if (!ys.length) return []
  const { data: bais } = await supabase.from('hinh_bai').select('*').in('id', [...new Set(ys.map((y) => y.bai_id))]).limit(LIMIT)
  const m = new Map((bais ?? []).map((b: any) => [b.id, b as Bai]))
  return ys.map((y) => ({ y, bai: m.get(y.bai_id)! })).filter((x) => x.bai)
}

/** Mô hình của một BÀI = hợp mô hình của các node mà ý trỏ tới (một bài có thể mang NHIỀU tag). */
export function moHinhCuaBai(L: Luoi, ys: Y[]): MoHinh[] {
  const ids = new Set<string>()
  for (const y of ys) {
    const bt = y.baitoan_id ? L.baiToan.find((b) => b.id === y.baitoan_id) : null
    if (bt) ids.add(bt.mo_hinh_id)
  }
  return L.moHinh.filter((m) => ids.has(m.id))
}

/** ĐÁP ÁN HAI BẬC (§3): ý có lời giải riêng = bậc CHUẨN XÁC; trống ⇒ rơi về node = bậc THAM CHIẾU. */
export function dapAnHaiBac(L: Luoi, y: Y): { bac: 'chuan_xac' | 'tham_chieu' | 'chua_co'; loiGiai: string | null; anh: string | null; deBaiChuan?: string | null } {
  if (y.loi_giai || y.anh_loi_giai) return { bac: 'chuan_xac', loiGiai: y.loi_giai, anh: y.anh_loi_giai }
  const bt = y.baitoan_id ? L.baiToan.find((b) => b.id === y.baitoan_id) : null
  if (!bt) return { bac: 'chua_co', loiGiai: null, anh: null }
  const c0 = cachMacDinh(L, bt.id)
  const c = loiGiaiDungDuoc(c0) ? c0 : null // lời giải Claude chưa duyệt ⇒ coi như chưa có (không in, không tham chiếu)
  // Hình tham chiếu: ảnh lời giải của cách → thiếu thì hình cấu hình của MÔ HÌNH (node không có hình riêng).
  // Đề chuẩn = giả thiết đầy đủ của mô hình + câu hỏi (derive), không đọc cột de_bai_chuan cũ nữa.
  return { bac: 'tham_chieu', loiGiai: c?.loi_giai ?? null, anh: c?.anh_loi_giai ?? anhCuaBaiToan(L, bt.id), deBaiChuan: bt.phat_bieu }
}

// ══════════════════ M9 ÔN TẬP — rút từ BÀI THẬT theo DẠNG ══════════════════
// Chọn dạng, KHÔNG ràng buộc mô hình: cùng một cách xử lý, gặp ở họ nào cũng được.
// PostgREST không lọc được quan hệ lồng ⇒ đi 2 nhịp: dạng → node → ý.
export async function listYTheoDang(L: Luoi, dangIds: string[], opts?: { khoi?: string | null; doKhoTu?: number; doKhoDen?: number }): Promise<{ y: Y; bai: Bai; bt: BaiToan }[]> {
  const nodeIds = L.cach.filter((c) => c.dang_id && dangIds.includes(c.dang_id)).map((c) => c.baitoan_id)
  if (!nodeIds.length) return []
  const { data, error } = await supabase.from('hinh_y').select('*').in('baitoan_id', [...new Set(nodeIds)]).limit(LIMIT)
  if (error) throw error
  const ys = (data ?? []) as Y[]
  if (!ys.length) return []
  let bq = supabase.from('hinh_bai').select('*').in('id', [...new Set(ys.map((y) => y.bai_id))]).eq('trang_thai', 'chinh').limit(LIMIT)
  if (opts?.khoi) bq = bq.eq('khoi', opts.khoi)
  const { data: bais, error: e2 } = await bq
  if (e2) throw e2
  const mb = new Map((bais ?? []).map((b: any) => [b.id, b as Bai]))
  return ys.flatMap((y) => {
    const bai = mb.get(y.bai_id); const bt = L.baiToan.find((b) => b.id === y.baitoan_id)
    if (!bai || !bt) return []
    const dk = mucDoCua(L, bt.id) ?? 0
    if (opts?.doKhoTu != null && dk < opts.doKhoTu) return []
    if (opts?.doKhoDen != null && dk > opts.doKhoDen) return []
    return [{ y, bai, bt }]
  })
}

// ══════════════════ M8 TÀI LIỆU CHUẨN — CHUỖI node ══════════════════
// Một chuỗi = tập node mà một bài thật chạm tới, ĐÓNG theo bao đóng tiền đề rồi sắp topo.
// Nhiều bài khác trường/khác tên điểm đi cùng chuỗi ⇒ DÙNG CHUNG một tài liệu chuẩn.
export type Chuoi = { key: string; nodeIds: string[]; baiIds: string[] }

export function chuoiCuaBai(L: Luoi, ys: Y[]): string[] {
  const goc = ys.map((y) => y.baitoan_id).filter(Boolean) as string[]
  const tap = new Set<string>(goc)
  for (const g of goc) for (const t of baoDongTienDe(L, g).keys()) tap.add(t)
  // sắp topo: theo `cap` rồi `ma` — cấp là số tính chất phải CM trước ⇒ đã là thứ tự dạy được.
  return [...tap]
    .map((id) => L.baiToan.find((b) => b.id === id)!)
    .filter(Boolean)
    .sort((a, b) => a.cap - b.cap || a.ma.localeCompare(b.ma))
    .map((b) => b.id)
}
export function gomChuoi(L: Luoi, bais: Bai[], ys: Y[]): Chuoi[] {
  const theoBai = new Map<string, Y[]>()
  for (const y of ys) { const a = theoBai.get(y.bai_id) ?? []; a.push(y); theoBai.set(y.bai_id, a) }
  const m = new Map<string, Chuoi>()
  for (const b of bais) {
    const nodeIds = chuoiCuaBai(L, theoBai.get(b.id) ?? [])
    if (!nodeIds.length) continue
    const key = nodeIds.join('>')
    const c = m.get(key) ?? { key, nodeIds, baiIds: [] }
    c.baiIds.push(b.id)
    m.set(key, c)
  }
  return [...m.values()].sort((a, b) => b.baiIds.length - a.baiIds.length)
}
/** Mô hình SÂU NHẤT mà chuỗi chạm tới — đề chuẩn + hình chuẩn của tài liệu lấy từ đây (§4 M8). */
export function moHinhSauNhat(L: Luoi, nodeIds: string[]): MoHinh | null {
  let best: MoHinh | null = null; let bestD = -1
  for (const id of nodeIds) {
    const bt = L.baiToan.find((b) => b.id === id); if (!bt) continue
    const mh = L.moHinh.find((m) => m.id === bt.mo_hinh_id); if (!mh) continue
    const d = doSauTrongHo(L, mh.id)
    if (d > bestD) { bestD = d; best = mh }
  }
  return best
}

// ══════════════════ M9 GIẢNG DẠY — khúc A→B ══════════════════
// Một buổi = MỘT KHÚC, không in lại từ cấp 1. Tiền đề nằm DƯỚI A ⇒ buổi trước đã dạy ⇒
// mục "nhắc lại"; KHÔNG nằm dưới A ⇒ HS chưa học ⇒ CẢNH BÁO HỞ.
export type Khuc = {
  trong: BaiToan[]          // node phải dạy trong buổi (A..B), đã sắp topo
  nhacLai: BaiToan[]        // tiền đề nằm dưới A — buổi trước đã dạy
  hoHang: BaiToan[]         // tiền đề KHÔNG nằm dưới A và không trong khúc — HS chưa học
  mocChuong: { truocNodeId: string; moHinh: MoHinh }[]  // chỗ đường đi cắt biên mô hình
}

export function tinhKhuc(L: Luoi, aId: string, bId: string, daHoc: Set<string> = new Set()): Khuc {
  const duoiA = baoDongTienDe(L, aId)          // mọi thứ A cần ⇒ buổi trước đã đi qua
  duoiA.set(aId, 0)
  const canChoB = baoDongTienDe(L, bId)
  const bt = (id: string) => L.baiToan.find((x) => x.id === id)

  // Khúc = node nằm TRÊN ĐƯỜNG A→B, tức vừa (B cần tới) vừa (phụ thuộc vào A).
  // ⚠ KHÔNG lấy cả bao đóng của B trừ đi dưới-A: làm thế thì mọi tiền đề nhánh khác tự động
  //   rơi vào buổi và "cảnh báo hở" thành code chết — đúng cái spec muốn nhìn thấy thì mất.
  //   Node B cần nhưng KHÔNG phụ thuộc A ⇒ HS chưa học ⇒ phải BÁO ĐỎ, người dạy quyết.
  const phuThuocA = new Set<string>([aId])
  for (let i = 0; i < 200; i++) {
    let them = false
    for (const n of L.baiToan) {
      if (phuThuocA.has(n.id)) continue
      if (tienDeCua(L, n.id).some((t) => phuThuocA.has(t))) { phuThuocA.add(n.id); them = true }
    }
    if (!them) break
  }
  const trongIds = [bId, ...canChoB.keys()].filter((id) => phuThuocA.has(id))
  const trong = trongIds.map(bt).filter(Boolean) as BaiToan[]
  trong.sort((x, y) => x.cap - y.cap || x.ma.localeCompare(y.ma))

  const nhacLai: BaiToan[] = []; const hoHang: BaiToan[] = []
  const trongSet = new Set(trong.map((x) => x.id))
  for (const n of trong) {
    for (const t of tienDeCua(L, n.id)) {
      if (trongSet.has(t)) continue
      const node = bt(t); if (!node) continue
      if (duoiA.has(t)) { if (!nhacLai.some((x) => x.id === t)) nhacLai.push(node) }
      else if (!daHoc.has(t) && !hoHang.some((x) => x.id === t)) hoHang.push(node)
    }
  }
  // Tự chia chương: đi dọc khúc, mỗi lần đổi mô hình ⇒ chèn mốc "nay cho thêm: …".
  const mocChuong: { truocNodeId: string; moHinh: MoHinh }[] = []
  let mhTruoc: string | null = null
  for (const n of trong) {
    if (n.mo_hinh_id !== mhTruoc) {
      const mh = L.moHinh.find((m) => m.id === n.mo_hinh_id)
      if (mh) mocChuong.push({ truocNodeId: n.id, moHinh: mh })
      mhTruoc = n.mo_hinh_id
    }
  }
  return { trong, nhacLai, hoHang, mocChuong }
}

// ══════════════════ HOOK ĐO LƯỜNG (spec §8 — reserve, chưa phải Measurement đầy đủ) ══════════════════
// Quan sát vận hành trỏ vào Hình phải mang ĐỦ HAI nhãn: ý nào + LƯỢT DẠY nào.
// Thiếu nhãn lượt thì ba trục (mô hình / dạng / bổ đề) chồng lên một quan sát, sau này không gỡ ra được:
//   · lượt `mo_hinh` (buổi 1) — dạng + bổ đề đã scaffold sẵn ⇒ sai ⇒ quy về MÔ HÌNH
//   · lượt `dang`    (buổi 2) — mô hình đã quen         ⇒ sai ⇒ quy về DẠNG
//   · lượt `luyen_de`         — ôn/thi, không scaffold gì
export type NguCanhLuot = 'mo_hinh' | 'dang' | 'luyen_de'
export const NGU_CANH_LUOT: { v: NguCanhLuot; label: string; mo_ta: string }[] = [
  { v: 'mo_hinh', label: 'Lượt 1 — dạy mô hình', mo_ta: 'dạng + bổ đề đã scaffold sẵn; sai ⇒ quy về mô hình' },
  { v: 'dang', label: 'Lượt 2 — dạy dạng', mo_ta: 'mô hình đã quen; sai ⇒ quy về dạng' },
  { v: 'luyen_de', label: 'Luyện đề', mo_ta: 'không scaffold; đọc dè dặt' },
]

/** Khai LƯỢT DẠY của buổi. Đây là Ý ĐỊNH của buổi — dòng quan sát tự snapshot lúc sinh, đổi sau
 *  KHÔNG viết lại lịch sử đã đo. */
export async function setNguCanhLuotBuoi(buoiHocId: string, v: NguCanhLuot | null): Promise<void> {
  const { error } = await supabase.from('buoi_hoc').update({ ngu_canh_luot: v }).eq('id', buoiHocId)
  if (error) throw error
}
export async function getNguCanhLuotBuoi(buoiHocId: string): Promise<NguCanhLuot | null> {
  const { data, error } = await supabase.from('buoi_hoc').select('ngu_canh_luot').eq('id', buoiHocId).maybeSingle()
  if (error) throw error
  return (data?.ngu_canh_luot ?? null) as NguCanhLuot | null
}

/** Nối một câu đang chấm (ingame/ET/MT/BTVN) về Ý Hình sinh ra nó + lượt dạy tại thời điểm đó. */
export async function ganYVaoProblem(problemId: string, hinhYId: string | null, nguCanh: NguCanhLuot | null): Promise<void> {
  const { error } = await supabase.from('gami_session_problems')
    .update({ hinh_y_id: hinhYId, ngu_canh_luot: nguCanh }).eq('id', problemId)
  if (error) throw error
}
/** Nối một cảnh báo yếu về Ý Hình + lượt dạy. */
export async function ganYVaoCanhBao(canhBaoId: string, hinhYId: string | null, nguCanh: NguCanhLuot | null): Promise<void> {
  const { error } = await supabase.from('canh_bao_yeu')
    .update({ hinh_y_id: hinhYId, ngu_canh_luot: nguCanh }).eq('id', canhBaoId)
  if (error) throw error
}

/** Mọi quan sát đã ghi cho một ý, tách theo lượt dạy — đầu vào của Measurement 3 trục sau này. */
export async function quanSatCuaY(hinhYId: string): Promise<{ problems: { id: string; buoi_hoc_id: string; phase: string; ngu_canh_luot: NguCanhLuot | null }[]; canhBao: { id: string; hoc_sinh_id: string; ngu_canh_luot: NguCanhLuot | null }[] }> {
  const [p, cb] = await Promise.all([
    supabase.from('gami_session_problems').select('id, buoi_hoc_id, phase, ngu_canh_luot').eq('hinh_y_id', hinhYId).limit(LIMIT),
    supabase.from('canh_bao_yeu').select('id, hoc_sinh_id, ngu_canh_luot').eq('hinh_y_id', hinhYId).limit(LIMIT),
  ])
  if (p.error) throw p.error
  if (cb.error) throw cb.error
  return { problems: (p.data ?? []) as any, canhBao: (cb.data ?? []) as any }
}

// ══════════════════ LÝ THUYẾT của DẠNG (tái dùng LyThuyetModal của Đại) ══════════════════
// Cùng shape LyThuyetApi (list/upsert/remove keyed by string) như dai_dang_ly_thuyet, nhưng khoá theo
// hinh_dang.id (uuid). Gắn ở TERMINAL dạng (lá cây loại-câu-hỏi › cách-xử-lý).
export const hinhDangLyThuyet = {
  async list(): Promise<Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }>> {
    const { data, error } = await supabase.from('hinh_dang_ly_thuyet').select('*').limit(LIMIT)
    if (error) throw error
    const m: Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }> = {}
    for (const r of (data ?? []) as any[]) m[r.dang_id] = { noi_dung: r.noi_dung ?? '', file_url: r.file_url, ten_file: r.ten_file, cap_nhat_at: r.cap_nhat_at }
    return m
  },
  async upsert(dangId: string, noiDung: string, fileUrl: string | null, tenFile: string | null): Promise<void> {
    const { error } = await supabase.from('hinh_dang_ly_thuyet')
      .upsert({ dang_id: dangId, noi_dung: noiDung, file_url: fileUrl, ten_file: tenFile, cap_nhat_at: new Date().toISOString() }, { onConflict: 'dang_id' })
    if (error) throw error
  },
  async remove(dangId: string): Promise<void> {
    const { error } = await supabase.from('hinh_dang_ly_thuyet').delete().eq('dang_id', dangId)
    if (error) throw error
  },
}

// ══════════════════ LÝ THUYẾT + VÍ DỤ của BỔ ĐỀ (tái dùng LyThuyetModal của Đại) ══════════════════
// Bổ đề là cấu trúc TO: có lý thuyết + ví dụ đàng hoàng. Cùng shape LyThuyetApi như hinh_dang_ly_thuyet,
// khoá theo hinh_bo_de.id. `ten`/`phat_bieu` ở hinh_bo_de = tiêu đề + phát biểu cô đọng; `noi_dung` đây
// = lý thuyết + ví dụ đầy đủ (bóc được từ ảnh/PDF).
export const hinhBoDeLyThuyet = {
  async list(): Promise<Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }>> {
    const { data, error } = await supabase.from('hinh_bo_de_ly_thuyet').select('*').limit(LIMIT)
    if (error) throw error
    const m: Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }> = {}
    for (const r of (data ?? []) as any[]) m[r.bo_de_id] = { noi_dung: r.noi_dung ?? '', file_url: r.file_url, ten_file: r.ten_file, cap_nhat_at: r.cap_nhat_at }
    return m
  },
  async upsert(boDeId: string, noiDung: string, fileUrl: string | null, tenFile: string | null): Promise<void> {
    const { error } = await supabase.from('hinh_bo_de_ly_thuyet')
      .upsert({ bo_de_id: boDeId, noi_dung: noiDung, file_url: fileUrl, ten_file: tenFile, cap_nhat_at: new Date().toISOString() }, { onConflict: 'bo_de_id' })
    if (error) throw error
  },
  async remove(boDeId: string): Promise<void> {
    const { error } = await supabase.from('hinh_bo_de_ly_thuyet').delete().eq('bo_de_id', boDeId)
    if (error) throw error
  },
}

// ══════════════════ LÝ THUYẾT của MÔ HÌNH (tái dùng LyThuyetModal của Đại) ══════════════════
// "Mô hình cần có chỗ gán lý thuyết cho nó" (Thùy 08-10) — mô hình có giả thiết+hình nhưng chưa có chỗ
// giải thích lý thuyết/tính chất của chính cấu hình đó. Cùng shape LyThuyetApi, khoá theo hinh_mo_hinh.id.
export const hinhMoHinhLyThuyet = {
  async list(): Promise<Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }>> {
    const { data, error } = await supabase.from('hinh_mo_hinh_ly_thuyet').select('*').limit(LIMIT)
    if (error) throw error
    const m: Record<string, { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }> = {}
    for (const r of (data ?? []) as any[]) m[r.mo_hinh_id] = { noi_dung: r.noi_dung ?? '', file_url: r.file_url, ten_file: r.ten_file, cap_nhat_at: r.cap_nhat_at }
    return m
  },
  async upsert(moHinhId: string, noiDung: string, fileUrl: string | null, tenFile: string | null): Promise<void> {
    const { error } = await supabase.from('hinh_mo_hinh_ly_thuyet')
      .upsert({ mo_hinh_id: moHinhId, noi_dung: noiDung, file_url: fileUrl, ten_file: tenFile, cap_nhat_at: new Date().toISOString() }, { onConflict: 'mo_hinh_id' })
    if (error) throw error
  },
  async remove(moHinhId: string): Promise<void> {
    const { error } = await supabase.from('hinh_mo_hinh_ly_thuyet').delete().eq('mo_hinh_id', moHinhId)
    if (error) throw error
  },
}

// ══════════════════ GIẢI BIẾN THỂ BẰNG AI (27/08 — Story 2, song song với Đại) ══════════════════
// Biến thể (đổi số/đổi đỉnh) thiếu loi_giai — mẫu tham khảo = cách giải MẶC ĐỊNH của đúng bài toán
// gốc sinh ra biến thể đó (sát hơn cả "cùng dạng" bên Đại, vì đây chính là bài toán nó bắt nguồn).
// KHÔNG xử lý bài toán chưa có cách giải nào (không có mẫu để bám — bài toán khác, khó hơn, để riêng).
export type BienTheChuaGiai = { id: string; baitoan_id: string; de_bai: string; kieu: string }
export async function listBienTheChuaGiai(khoi?: string): Promise<BienTheChuaGiai[]> {
  let q = supabase.from('hinh_baitoan_bien_the').select('id, baitoan_id, de_bai, kieu, hinh_baitoan!inner(mo_hinh_id, hinh_mo_hinh!mo_hinh_id!inner(khoi))').is('loi_giai', null).limit(LIMIT)
  if (khoi) q = q.eq('hinh_baitoan.hinh_mo_hinh.khoi', khoi)
  const { data, error } = await q
  if (error) throw error
  return (data ?? []).map((r: any) => ({ id: r.id, baitoan_id: r.baitoan_id, de_bai: r.de_bai, kieu: r.kieu }))
}
// Mẫu tham khảo: cách giải mặc định của bài toán gốc. null = chưa có cách giải nào — bỏ qua, không giải.
export async function layCachMacDinhBaiToan(baitoanId: string): Promise<CachGiai | null> {
  const { data, error } = await supabase.from('hinh_cach_giai').select('*').eq('baitoan_id', baitoanId).limit(LIMIT)
  if (error) throw error
  const ds = ((data ?? []) as CachGiai[]).filter(loiGiaiDungDuoc) // mẫu tham khảo phải là lời giải ĐÃ đạt
  if (!ds.length) return null
  return ds.find((c) => c.la_mac_dinh) ?? ds.slice().sort((a, b) => a.thu_tu - b.thu_tu)[0]
}
export async function giaiBienTheAI(id: string, loiGiai: string): Promise<void> {
  const { error } = await supabase.from('hinh_baitoan_bien_the').update({ loi_giai: loiGiai, nguon_giai: 'ai', giai_method: 'claude_code' }).eq('id', id)
  if (error) throw error
}

// ══ TAB "CHƯA CÓ LỜI GIẢI" — nhánh HÌNH (Thùy 04/09: "cuối cùng vẫn là từng bài một"; mig 202609041826/1835) ══
// 1 "bài" = bài toán gốc (node — chưa có cách giải nào có nội dung) HOẶC biến thể (chưa có loi_giai/anh_loi_giai).
// List/đặt/ghi đều là function Postgres; đề = giả thiết mô hình + phát biểu, khối = mô hình.
export type HinhLoaiBai = 'baitoan' | 'bien_the'
export type HinhChuaGiai = {
  loai: HinhLoaiBai; id: string; ma: string; khoi: string; mo_hinh_ma: string; mo_hinh_ten: string
  gia_thiet: string; de_bai: string; anh: string | null; kieu: string | null; created_at: string
  yeu_cau_id: string | null; yeu_cau_at: string | null; yeu_cau_ghi_chu: string | null
  yeu_cau_nguoi_giai: string | null; yeu_cau_nguoi_giai_ten: string | null; yeu_cau_trang_thai: string | null
}
export async function listHinhChuaGiai(khoi: string): Promise<HinhChuaGiai[]> {
  const { data, error } = await supabase.rpc('fn_hinh_cau_chua_giai', { p_khoi: khoi, p_limit: LIMIT })
  if (error) throw error
  return (data ?? []) as HinhChuaGiai[]
}
export async function datClaudeGiaiHinh(loai: HinhLoaiBai, ids: string[], ghiChu: string, nguoiYeuCau: string): Promise<number> {
  const { data, error } = await supabase.rpc('fn_hinh_dat_giai', { p_loai: loai, p_ids: ids, p_ghi_chu: ghiChu, p_nguoi: nguoiYeuCau })
  if (error) throw error
  return Number(data ?? 0)
}
export async function huyYeuCauGiaiHinh(loai: HinhLoaiBai, yeuCauId: string): Promise<void> {
  const tbl = loai === 'baitoan' ? 'hinh_baitoan_yeu_cau_giai' : 'hinh_bien_the_yeu_cau_giai'
  const { error } = await supabase.from(tbl).delete().eq('id', yeuCauId).is('xu_ly_at', null)
  if (error) throw error
}
// Người tự giải: 1 RPC transactional — node: điền vào cách giải rỗng sẵn có / tạo cách mặc định; biến thể: update.
export async function luuLoiGiaiNguoiHinh(loai: HinhLoaiBai, id: string, a: { loiGiai: string | null; anh: string | null }): Promise<void> {
  const { error } = await supabase.rpc('fn_hinh_luu_loi_giai_nguoi', { p_loai: loai, p_id: id, p_loi_giai: a.loiGiai, p_anh: a.anh })
  if (error) throw error
}

// Cho màn "Duyệt lời giải AI" gộp (xem api.ts listCauChoDuyetLoiGiai cho Đại/KHTN/HGT) — Hình
// bảng khác hẳn (bien_the, không phải cau_hoi) nên hàm riêng, KHÔNG ép vào registry chung.
// chiMoi: true = chỉ lời giải MỚI (giai_method='claude_code') · false/undefined = backlog cũ.
export type BienTheChoDuyetLoiGiai = { id: string; khoi: string; deBai: string; loiGiai: string }
export async function listBienTheChoDuyetLoiGiai(khoi?: string, chiMoi?: boolean): Promise<BienTheChoDuyetLoiGiai[]> {
  let q = supabase.from('hinh_baitoan_bien_the')
    .select('id, de_bai, loi_giai, hinh_baitoan!inner(hinh_mo_hinh!mo_hinh_id!inner(khoi))')
    .eq('nguon_giai', 'ai').eq('da_duyet', false).limit(LIMIT)
  q = chiMoi ? q.eq('giai_method', 'claude_code') : q.is('giai_method', null)
  if (khoi) q = q.eq('hinh_baitoan.hinh_mo_hinh.khoi', khoi)
  const { data, error } = await q
  if (error) throw error
  return (data ?? []).map((r: any) => ({ id: r.id, khoi: r.hinh_baitoan?.hinh_mo_hinh?.khoi ?? '', deBai: r.de_bai, loiGiai: r.loi_giai ?? '' }))
}
export async function duyetLoiGiaiBienThe(id: string, nguoiDuyet: string): Promise<void> {
  const { error } = await supabase.from('hinh_baitoan_bien_the').update({ da_duyet: true, duyet_boi: nguoiDuyet, duyet_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

// Cách giải của BÀI TOÁN GỐC (khác biến thể — tầng trên, xem migration 202608271400).
export type CachGiaiChoDuyetLoiGiai = { id: string; khoi: string; deBai: string; loiGiai: string }
export async function listCachGiaiChoDuyetLoiGiai(khoi?: string, chiMoi?: boolean): Promise<CachGiaiChoDuyetLoiGiai[]> {
  let q = supabase.from('hinh_cach_giai')
    .select('id, loi_giai, hinh_baitoan!baitoan_id!inner(phat_bieu, hinh_mo_hinh!mo_hinh_id!inner(khoi))')
    .eq('nguon_giai', 'ai').eq('da_duyet', false).limit(LIMIT)
  q = chiMoi ? q.eq('giai_method', 'claude_code') : q.is('giai_method', null)
  if (khoi) q = q.eq('hinh_baitoan.hinh_mo_hinh.khoi', khoi)
  const { data, error } = await q
  if (error) throw error
  return (data ?? []).map((r: any) => ({ id: r.id, khoi: r.hinh_baitoan?.hinh_mo_hinh?.khoi ?? '', deBai: r.hinh_baitoan?.phat_bieu ?? '', loiGiai: r.loi_giai ?? '' }))
}
export async function duyetLoiGiaiCachGiai(id: string, nguoiDuyet: string): Promise<void> {
  const { error } = await supabase.from('hinh_cach_giai').update({ da_duyet: true, duyet_boi: nguoiDuyet, duyet_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

// ══════════════════ VÍ DỤ của DẠNG / BỔ ĐỀ (mig 202610191656, Thùy 19/10) ══════════════════
// Cùng khuôn *_ly_thuyet (shape LyThuyetApi) để dùng chung LyThuyetModal — dạng/bổ đề có đủ Mô tả · Lý thuyết · Ví dụ như Đại.
function apiViDu(bang: 'hinh_dang_vi_du' | 'hinh_bo_de_vi_du', khoa: 'dang_id' | 'bo_de_id') {
  type ND = { noi_dung: string; file_url: string | null; ten_file: string | null; cap_nhat_at?: string }
  return {
    async list(): Promise<Record<string, ND>> {
      const { data, error } = await supabase.from(bang).select('*').limit(LIMIT)
      if (error) throw error
      const m: Record<string, ND> = {}
      for (const r of (data ?? []) as any[]) m[r[khoa]] = { noi_dung: r.noi_dung ?? '', file_url: r.file_url, ten_file: r.ten_file, cap_nhat_at: r.cap_nhat_at }
      return m
    },
    async upsert(id: string, noiDung: string, fileUrl: string | null, tenFile: string | null): Promise<void> {
      const { error } = await supabase.from(bang)
        .upsert({ [khoa]: id, noi_dung: noiDung, file_url: fileUrl, ten_file: tenFile, cap_nhat_at: new Date().toISOString() }, { onConflict: khoa })
      if (error) throw error
    },
    async remove(id: string): Promise<void> {
      const { error } = await supabase.from(bang).delete().eq(khoa, id)
      if (error) throw error
    },
  }
}
export const hinhDangViDu = apiViDu('hinh_dang_vi_du', 'dang_id')
export const hinhBoDeViDu = apiViDu('hinh_bo_de_vi_du', 'bo_de_id')
