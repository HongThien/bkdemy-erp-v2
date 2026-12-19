// ============================================================================
// BÀI GIỚI THIỆU CẬP NHẬT — Thùy SỬA CHỮ Ở ĐÂY, không cần đụng code màn (Thùy 19/12: "làm 1 cái tutorial kiểu bài viết giới thiệu update,
// học sinh vào app là thấy ngay để biết sắp có update mới").
// Bài `TU_MO` tự mở MỘT lần khi em vào màn chính (đã qua hành trình đầu + ô Trò chơi đang mở cho em); xem lại ở Trò chơi và Thư viện BK.
// "Đã xem" ghi theo TÀI KHOẢN vào hs_tutorial bằng `id` của bài (≤ 40 chữ) ⇒ bài mới = id MỚI, sửa chữ bài cũ thì giữ id (em xem rồi không bị mở lại).
// Ảnh: public/bk-ui/hs/cap-nhat/<bài>/ — chụp từ bản thử. Giá, tỉ lệ, ngày mở CHƯA chốt ⇒ không nêu số trong bài.
// ============================================================================
export type AnhCapNhat = { src: string; mo: string; chu?: string; rong: number; cao: number }
export type MucCapNhat = { tieuDe: string; doan: string[]; anh?: AnhCapNhat[] }
export type BaiCapNhat = { id: string; nhan: string; tieuDe: string; moDau: string; bia: AnhCapNhat; /** ảnh bìa cỡ nhỏ (640×437) cho dải nổi bật ở màn chính */ biaNho: string; muc: MucCapNhat[] }

const G = '/bk-ui/hs/cap-nhat/game-thu/'
const anh = (ten: string, mo: string, chu?: string, rong = 1280, cao = 800): AnhCapNhat => ({ src: `${G}${ten}.jpg`, mo, chu, rong, cao })

export const BAI_GAME_THU: BaiCapNhat = {
  id: 'cap_nhat_game_thu_1219', nhan: 'Sắp ra mắt', tieuDe: 'Game mới: nuôi thú và bắt thú',
  moDau: 'Thầy cô đang làm một game mới cho các em. Em sẽ có một bé thú của riêng mình để chăm, mặc đồ, làm nhà rồi đem đi đua. Xem trước vài hình chụp trong game nhé!',
  bia: anh('bia', 'Các bé thú đeo cánh, đeo kính đứng ở vạch xuất phát'),
  biaNho: `${G}bia-nho.jpg`,
  muc: [
    { tieuDe: 'Nhận một bé thú về nuôi',
      doan: ['Em được tặng bé thú đầu tiên, tự chọn và tự đặt tên. Bé sống trên một hòn đảo nhỏ có chuồng riêng.', 'Mỗi ngày em cho bé ăn, chơi cùng và tắm cho bé. Chăm đều thì bé lên cấp.'],
      anh: [anh('chinh', 'Bé cáo xanh đứng trước chuồng trên đảo'), anh('da-bong', 'Bé cáo làm thủ môn bắt bóng', 'Đá bóng: em sút, bé bắt', 880, 550), anh('tam', 'Bé cáo đầy bọt xà phòng trong chậu tắm', 'Tắm: xoa xà phòng rồi xả nước', 880, 550)] },
    { tieuDe: 'Cho bé đi chơi, xem chuyện gì xảy ra',
      doan: ['Mỗi ngày bé được đi một nơi: đi dạo, đi học, tự đi tắm hoặc đi tìm kho báu. Không ai đoán trước được bé sẽ gặp gì.', 'Như hôm nọ bé Lửa ra hồ chơi, lúc về có ba con vịt con theo sau, gọi Lửa là mẹ.'],
      anh: [anh('chuyen', 'Ba chú vịt con đi theo bé cáo bên hồ', 'Ảnh mỗi chuyến đi được cất vào album', 668, 501)] },
    { tieuDe: 'Mặc đồ cho bé: cánh, mũ, kính, đuôi lửa',
      doan: ['Riêng cánh đã có hơn chục kiểu. Đồ càng hiếm càng đẹp, đồ Huyền thoại còn bốc cháy và lấp lánh thật.'],
      anh: [anh('do', 'Tủ đồ với nhiều kiểu cánh, bé cáo đang đeo cánh lửa')] },
    { tieuDe: 'Làm chuồng theo ý em',
      doan: ['Nhà nấm, nhà bí ngô, lều vải hay cung điện rực lửa đều có. Em bày thêm cây, đài phun nước, hàng rào, lối đi cầu vồng ở quanh nhà.'],
      anh: [anh('chuong', 'Hòn đảo có cung điện, cối xay gió, đài phun nước và bảng chọn kiểu nhà')] },
    { tieuDe: 'Nông trại đổi được kiểu nhà, cây, ao',
      doan: ['Nông trại trong game mới cho em đổi kiểu nhà, cây, ao và luống trồng, rồi dời mọi thứ tới chỗ em thích.', 'Nông trại em đang chơi vẫn giữ nguyên như cũ, em cứ chơi bình thường nhé.'],
      anh: [anh('trai', 'Lâu đài trên mây trong nông trại và bảng chọn kiểu nhà')] },
    { tieuDe: 'Đi bắt thú hoang',
      doan: ['Có bốn vùng để đi: Đồng Hoa, Đảo Tuyết, Núi Lửa và Đồi Sao. Gặp thú hoang, em cho bé ra chiêu, chặn đòn đúng lúc rồi ném bóng để bắt. Thú càng hiếm càng khó bắt.'],
      anh: [anh('danh', 'Bé cáo phun lửa vào Hổ Sương giữa trời tuyết')] },
    { tieuDe: 'Linh thú: không cửa hàng nào bán',
      doan: ['Muốn có linh thú thì phải tự đi bắt. Đây là Hổ Sương, chúa rừng ngủ quên trên đỉnh tuyết.', 'Còn năm linh thú nữa, trong đó có hai con Huyền thoại. Em tự đi tìm nhé!'],
      anh: [anh('ho-suong', 'Hổ Sương với dãy băng trên vai')] },
    { tieuDe: 'Đem bé ra đường đua',
      doan: ['Sáu bé chạy 200 mét, em xem và cổ vũ. Bé cấp cao, có trang bị tốt thì chạy nhanh hơn. Các bé cùng bậc mới đua với nhau.'],
      anh: [anh('dua', 'Bé cáo đeo cánh lửa đang đuổi theo bé thỏ trên đường đua')] },
    { tieuDe: 'Làm sao để có đồ đẹp?',
      doan: ['Game có hai cửa hàng: một bên trả bằng điểm học tập, một bên trả bằng xu. Em làm bài đều thì có điểm để sắm đồ cho bé.'] },
    { tieuDe: 'Event bí mật Giáng sinh và Năm mới',
      doan: ['Sắp tới còn có event bí mật dịp Giáng sinh và Năm mới. Đã là bí mật thì thầy cô chưa kể đâu, em chờ xem nhé!'] },
    { tieuDe: 'Khi nào được chơi?',
      doan: ['Thầy cô đang làm nốt những phần cuối. Ngày mở sẽ được báo ngay trong app này. Hình ở trên chụp từ bản đang làm, lúc ra mắt có thể khác đôi chút.'] },
  ],
}
/** Bài tự mở khi em vào app (null = không có bài nào). Game mở rồi thì đổi thành null hoặc thay bằng bài mới. */
export const TU_MO: BaiCapNhat | null = BAI_GAME_THU
