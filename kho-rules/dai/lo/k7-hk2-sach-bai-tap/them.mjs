import { CAU, dai } from './dang-so.mjs'
import { CHON } from './chon.mjs'
import { TU } from './tu-soan.mjs'
// Câu lấy thêm 19/12 theo lời Thùy: một buổi cần 10–15 câu trên lớp, 10–15 câu về nhà, còn ôn tập ⇒ mỗi nhóm khoảng 30 câu.
// Đã đọc đề và nhẩm đáp số từng câu. xem.mjs trộn vào danh sách ở chon.mjs: trắc nghiệm trước, rồi dễ đến khó.
export const THEM = {
  '1.1.1': 'bt23g-013', '1.1.2': '2952 5246 4384 5733 4959 3166', '1.1.3': 'dtd23dg-003 4193 2805 4122 dtd23dg-002 2812 5731 ns23dc-003 4329 2275 2701 ns23g-018',
  '1.2.1': '2956 4988 bt23g-014 2803 2804 2267 bt23g-003 4096 tl23dg-002', '1.2.2': '4334 2739 dtd23dg-008 4364 dtd23dg-013 ns23dc-004 2738 dtd23dg-010 2885 bt23g-009 pda23dg-005 ns23g-019 yh23dg-012 yh23dg-013 2882 4408 gv23g-006 2937 yh23dg-016 pda23dg-033',
  '1.2.3': 'dtd23dg-007 4948 2767 4370 2658 3023 5026 pda23dg-006 2775 2881 2837 2893 2888 yh23dg-018 2894', '1.2.5': 'cva23dc-003 4956 yh23dg-017 2938 2891',
  '1.3.1': 'yh23dg-019 2769 pda23dg-008', '1.3.2': '2770 2890 2828 cva23dc-005 dtd23dg-026',
  '1.4.1': 'ns23g-015', '1.4.2': '4990 4109 3082 2693 4335 3053 4195 5732 2727 2273 5007', '1.4.4': '4963 4949',
  '1.5.1': 'tl23dg-005', '1.5.2': '2628 4366 yh23dg-002 dt23c-016 5019 tl23dg-006 bt23g-016 4950 4964 2740 3116 3050 bt23g-006 4336', '1.5.3': '2630', '1.5.4': '2743',
  '1.7.1': 'dtd23dg-009 dtd23dg-018 4144 4367 3042 yh23dg-022 2986 4116 pda23dg-014 4300 dtd23dg-038 3271 4391 5027 4372 2941 pda23dg-017 2987 4103',
  '1.7.2': 'gv23g-004 gv23g-007 pda23dg-013 2940 2903 2843 yh23dg-027 2990 dtd23dg-040 2989 3201 2704 pda23dg-018 ams23c-005 3200 3273 2844 bt23g-011',
  '1.8.2': 'dtd23dg-034 yh23dg-045 tl23dg-032 pda23dg-029', '1.9.1': 'yh23dg-047 yh23dg-046 dtd23dg-033 yh23dg-050 cva25-019', '1.9.3': 'ns23dc-042 yh23dg-021 yh23dg-048 dtd23dg-046 dtd23dg-044',
  '2.1.2': 'tc23dc-003 tc23dc-004 bv23c-004 nl23c-026 3436 vp23dc-002 3437 3079 3029 4145 vp23dc-034 3354', '2.1.3': 'ns23dc-007 gt24-012 vp23dc-004 5020 3439 4125 gt24-015 ntc25-013 bv23c-009 pda23dg-020 ntc25-032 ntc25-015', '2.1.4': 'ntc25-022 ntc25-020 ntc25-018 ntc25-023 3478 ntc25-019',
  '2.2.1': '3389 4448 3440 3084', '2.2.2': '3441 gt24-005 3097 3442 3006 pda23dg-022', '2.2.3': '5737 4450 3197 3011 vp23dc-043 3033 yh23dg-031 yh23dg-033 yh23dg-034 yh23dg-032 yh23dg-035 3020',
  '2.3.1': '4347 4975 5250 3066 nbkc25-016 bv23c-005 4435', '2.3.2': 'vp23dc-040 vp23dc-039 vp23dc-041 pda23dg-026 pda23dg-024 nl23c-022 nl23c-034 pda23dg-027', '2.3.3': '3444 kt25-004 kt25-003 3491 3391 3445',
  '2.3.4': 'yh23dg-011 5055 nl23c-027 3168 nbkc25-017 5701 yh23dg-009 5792 3059 3152', '2.3.5': 'nl23c-004 btl23c-005 5743 tc23dc-013 3395 2751 vp23dc-073 3101 pda23dg-028 3160 yh23dg-036',
  '2.3.6': '5172 tl24-006 tc23dc-009 bv23c-010 pda23dg-023 tc23dg-042 3495 vp23c-005 2796 cd23c-004 3052',
  '2.4.1': 'tc23dc-011 pt23dc-005 hbt23c-004 3392 gt24-010 2966 2999 gt24-022 2654 yh23dg-037', '2.4.2': '4113 3098 2650 dt23c-020 nbkc25-018 3452 ns23dc-011 2782 gt24-031 3501 2997 yh23dg-039 4146 3021 3045 3061',
  '2.4.3': 'kt25-007 bv23c-008 tl24-009 3506 pt23dc-032 kt25-019 gt24-029 vp23dc-081 yh23dg-042 yh23dg-041 tl24-039 pt23dc-029 3464 3503 4293 3034', '2.4.4': 'vp23dc-012 kt25-021 kt25-022 cva23dc-032 tc23dc-071 tc23dc-073 gt24-020 pt23dc-035 kt25-009',
  '2.5.1': 'vp23dc-008 pt23dc-008 3497 kt25-014 5192 hbt23c-006 nbkc25-022 nbkc25-015 2277 dp23c-007 3186',
  '2.5.2': 'hht23dc-033 vp23dc-007 kt25-015 bv23c-011 th23c-009 5029 nl23c-023 3172 gt24-019 tl25-020 4419 5174 3458 tl24-043 2705 4983 4943 pd23c-022 2792 3069 ns23dc-029', '2.5.3': 'kt25-013 kt25-012 tl25-019 3122 pt23dc-021 3368',
  '2.6.1': '3398 3455 vp23dc-016 vp23dc-017 3423 3424 tl25-023 hht23dc-006 tl25-024 ns23dc-021 3513 tc23dc-043', '2.6.2': '3426 hht23dc-008 3515 3231 3234 cva23dc-014 vp23dc-057 tl25-027 tl25-026 tc23dc-049 3516 tc23dc-046 btl23c-013',
  '2.6.3': 'ns23dc-022 3258 3370 3220 ns23dc-024 hht23dc-040 3369 3261 3224 3223 3227 dt23c-027 3253', '2.6.4': '', '2.6.5': '3401 3244 hht23dc-042 hht23dc-019 3240 3242 3237 3384 3241 3245 hht23dc-020 3246 3238',
  '2.7.1': 'vp23dc-047', '2.7.2': 'vp23dc-019 vp23dc-010 hht23dc-009 vp23dc-060 tl25-031 3521 vp23dc-061 dt23c-024 3523 cva23dc-017 tl24-055',
  '2.7.3': 'ns23dc-010 hht23dc-012 hht23dc-011 hht23dc-010 ns23dc-027 ns23dc-025 3247 3525 cva23dc-024 3249 cva23dc-022 3526 3250 3256 ns23dc-031 ns23dc-030 3287 3299', '2.8.1': 'ntc25-029 ntc25-034',
  '2.9.2': 'hht23dc-029 tl24-018 tc23dc-081 3430', '2.9.4': 'cva23dc-026 hht23dc-043 hht23dc-024 hht23dc-025 3355 3301 4245 ns23dc-034 4944 3266',
  '2.10.1': 'ns23dc-012 hht23dc-028 ntc25-024 3482 yh23dg-051 tc23dc-075 pt23dc-041 vp23dc-090 tl24-061 gt24-033', '2.10.2': 'hht23dc-030 ntc25-035 pt23dc-040 tc23dc-078 3376',
  '3.1.1': 'ck23g-002 2283 2716 2636', '3.1.2': 'pd23c-003 pd23c-014 dt23c-007', '3.1.3': 'nt24-016 nl23g-004 2708 nbk-gk24-Câu21 nl23g-022 nl23g-014 nbk-gk24-Câu25 2643 pt23dc-014 nl23g-030 nl23g-010', '3.1.4': 'nbk25-013 nbk23g-005 nl23c-002 nl23c-014 nbk25-005 2637',
  '3.2.1': '4439 hbt23c-005 nt-gk24-Câu20 nt-gk24-Câu21 5755 ns23dc-015 3347 3530', '3.2.3': 'btl23c-009 ns23dc-014',
  '3.3.1': 'ns23dc-017 ns23dc-016 pt23dc-002 nbk-gk24-Câu17 3367 pt23dc-017 nt-gk24-Bài6a', '3.3.2': 'ns23dc-018 nbk23g-007 2284 3094 nbk-gk24-Câu16 bv23c-003 cd23c-001 3348 4409 tl24-031 pd23c-028 2312 pt23dc-015',
  '3.3.3': '3387 bv23c-002 2723 2644 pt23dc-016 3533 3060 ntc25-003 bv23c-012 cva25-018 3100 hbt23c-010 2714 th23c-008 2640 nbk-gk24-Bài8 vh23dg-012', '3.3.4': 'ns23dc-019 nl23c-032 nl23c-020 nbk-gk24-Câu23 5784 nbk25-006 ns23dc-013 ns23dc-020 3534 nt-gk24-Bài20b cva23dc-031 cva25-015',
  '4.1.1': '2315 2642 2707 2280 2323 2719 2296 2715 btl23c-001 nt24-022', '4.1.2': '2711 nl23g-025 th23c-001 nl23g-016 2685 cd23g-006 nt24-021 vh23dg-004',
}
// Trộn hai danh sách đã xếp dễ → khó: trắc nghiệm trước, trong mỗi loại đề ngắn đứng trước; thứ tự riêng của từng danh sách giữ nguyên.
const M = new Map([...CAU, ...TU].map((x) => [x.id, x])), dai2 = (m) => M.get(dai(m)).de.replace(/\\[a-zA-Z]+|[${}\\]/g, '').length
const tron = (a, b) => { const r = [], x = [...a], y = [...b]; while (x.length && y.length) r.push(dai2(y[0]) < dai2(x[0]) ? y.shift() : x.shift()); return [...r, ...x, ...y] }
export const SACH = Object.fromEntries(Object.entries(CHON).map(([d, v]) => { const a = v.split(' ').filter(Boolean), b = (THEM[d] ?? '').split(' ').filter(Boolean), c = TU.filter((x) => x.d === d).map((x) => x.id), tn = (m) => !!M.get(dai(m)).lua_chon, ba = (f) => tron(tron(a.filter(f), b.filter(f)), c.filter(f)); return [d, [...ba(tn), ...ba((m) => !tn(m))]] }))
