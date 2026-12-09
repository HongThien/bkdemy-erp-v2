-- _hs_on_thi_hien (mig 202612091542) là hàm nội bộ: chỉ gọi bên trong fn_hs_on_thi_ds / _xem / _luyen_sinh (security definer,
-- owner claude_build). Client không cần gọi thẳng ⇒ đóng (K1, spec-kien-truc.md).
revoke execute on function public._hs_on_thi_hien(timestamptz, timestamptz, jsonb, text) from public, anon, authenticated;
