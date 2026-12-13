// Thử: một hệ số giãn ngang s (scan / in méo) có đưa đồng thời E về 90 và K về 120 không
// Vectơ lấy từ khớp đường (do-goc.mjs) — đọc lại hướng bằng toạ độ đầu mút đo trên ảnh 300 dpi
const EH = [40 - 113.8, 115 - 327.7], EG = [320 - 113.8, 250 - 327.7];
const KI = [655 - 842, 45 - 158], KL = [845 - 842, 375 - 158];
const g = (a, b, s) => {
  const A = [a[0] * s, a[1]], B = [b[0] * s, b[1]];
  return Math.acos((A[0] * B[0] + A[1] * B[1]) / Math.hypot(...A) / Math.hypot(...B)) * 180 / Math.PI;
};
for (const s of [0.96, 0.98, 1, 1.02, 1.04]) console.log('s', s, 'E', g(EH, EG, s).toFixed(2), 'K', g(KI, KL, s).toFixed(2));
