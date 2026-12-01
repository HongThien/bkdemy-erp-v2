-- ============================================================================
-- 202612012219 — Sổ chi phí AI, kênh PHIÊN: bỏ số tiền CỘNG DỒN của Claude Code, tính tiền theo token × bảng giá
-- VÌ SAO (Thùy 01/12 "sửa lỗi luôn đi"): bot phiên lưu `total_cost_usd` của Claude Code vào claude_phien_tin.usage.cost_usd, mà số đó
--   CỘNG DỒN cả session qua mỗi lần --resume (thử thật 01/12: 0,1255 → 0,1282 → 0,1288 USD sau hai lượt "OK"; modelUsage.costUSD cũng
--   cộng dồn; còn số token trong usage là của RIÊNG lượt). _ai_usd ưu tiên cost_cli_usd rồi fn_ai_chi_phi CỘNG các lượt ⇒ thổi phồng:
--   phiên "Mẫu số liệu" anh Đạt sổ ghi 1.876,8 USD, thật ~110; cả kênh phiên 1.935 USD trên 55 lượt có số.
-- ĐỐI CHIẾU trước khi chọn (hiệu số tiền cộng dồn giữa hai lượt liền nhau ↔ token × ai_bang_gia cùng lượt):
--   fable-5-2 phiên anh Đạt 99,41 ↔ 98,78 · fable-5-2 phiên khác 2,53 ↔ 2,53 · opus-5-5 5,12 ↔ 4,98 ⇒ bảng giá đủ chính xác.
--   Lấy hiệu số thì hỏng khi phiên chạy tiếp ở máy khác (mỗi máy một bộ đếm; đã thấy 2 lần số tụt) ⇒ KHÔNG dùng.
-- CÁCH: trigger kênh phiên bỏ khoá cost_usd / cost_usd_cong_don khỏi usage trước khi ghi sổ (cost_cli_usd = NULL ⇒ _ai_usd tính theo bảng giá,
--   giống kênh claude_code); gỡ hậu tố "[1m]" của tên model (claude-opus-4-8[1m] không khớp bảng giá ⇒ lượt "chưa có giá").
--   Bot (scripts/phien/bot.mjs) từ nay lưu số thô dưới tên cost_usd_cong_don cho rõ nghĩa.
-- MẤT GÌ: ô cost_cli_usd của 55 dòng ai_luot_dung kênh 'phien' về NULL (sổ là bản suy từ claude_phien_tin — số thô Claude Code báo VẪN NGUYÊN
--   trong claude_phien_tin.usage.cost_usd, không đụng). Không xoá dòng nào.
-- ============================================================================

create or replace function public._ai_tg_phien_tin()
returns trigger language plpgsql security definer set search_path = public as $$
declare p claude_phien; v_u jsonb;
begin
  if new.vai <> 'claude' or new.usage is null or jsonb_typeof(new.usage) <> 'object' then return null; end if;
  select * into p from claude_phien where id = new.phien_id;
  -- Tiền Claude Code báo là CỘNG DỒN cả session (mig 202612012219) ⇒ không đưa vào sổ; tiền tính theo token của lượt × ai_bang_gia.
  v_u := new.usage - 'cost_usd' - 'cost_usd_cong_don';
  if v_u ? 'model' then v_u := v_u || jsonb_build_object('model', regexp_replace(v_u->>'model', '\[[^]]*\]$', '')); end if;
  perform public._ai_ghi_luot('phien', new.id::text, coalesce(new.updated_at, new.created_at), p.nhan_su_id, p.mon, p.khoi, p.loai, p.id,
                              null, v_u, true);
  return null;
end $$;
revoke execute on function public._ai_tg_phien_tin() from public, anon, authenticated;

-- Sửa sổ cũ: bỏ số cộng dồn, chuẩn tên model.
update public.ai_luot_dung
   set cost_cli_usd = null,
       model = regexp_replace(model, '\[[^]]*\]$', '')
 where kenh = 'phien' and (cost_cli_usd is not null or model ~ '\[[^]]*\]$');

comment on column public.ai_luot_dung.cost_cli_usd is
  'Chi phí nguồn tự báo cho RIÊNG lượt này (NULL ⇒ tính token × ai_bang_gia). Kênh phien luôn NULL từ mig 202612012219: Claude Code chỉ báo số cộng dồn cả session.';
