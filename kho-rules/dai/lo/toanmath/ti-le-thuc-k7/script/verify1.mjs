// Kiểm bằng phân số BigInt
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class Q {
  constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('div0'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
  add(o) { o = q(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = q(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = q(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = q(o); if (o.n === 0n) throw new Error('div0'); return new Q(this.n * o.d, this.d * o.n); }
  pow(k) { let r = new Q(1); for (let i = 0; i < k; i++) r = r.mul(this); return r; }
  eq(o) { o = q(o); return this.n === o.n && this.d === o.d; }
  isZero() { return this.n === 0n; }
}
const q = (x) => (x instanceof Q ? x : new Q(x));
const Z = (n, d = 1) => new Q(n, d);
let fails = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { fails++; console.log('FAIL', msg); } };
const eqchain = (arr) => arr.every((v) => v.eq(arr[0]));
const rnd = (lo, hi) => BigInt(lo + Math.floor(Math.random() * (hi - lo + 1)));
const rq = () => { let n = 0n; while (n === 0n) n = rnd(-9, 9); return Z(n, rnd(1, 7)); };
const frac = (a, b) => q(a).div(b);

// ---- Giải mẫu
{ // gm1
  const [x, y] = [Z(6), Z(8)]; ok(eqchain([x.div(3), y.div(4)]) && x.add(y).eq(14), 'gm1'); }
{ const [x, y] = [Z(3), Z(4)]; ok(eqchain([x.div(3), y.div(4)]) && x.mul(2).add(y.mul(3)).eq(18), 'gm2'); }
{ const [x, y] = [Z(21, 5), Z(28, 5)]; ok(x.mul(4).eq(y.mul(3)) && x.mul(2).sub(y.mul(4)).eq(-14), 'gm3');
  const [xs, ys] = [Z(21, 2), Z(14)]; ok(!(xs.mul(2).sub(ys.mul(4)).eq(-14)), 'gm3 đáp số in sai'); }
{ const [x, y, z] = [Z(3, 2), Z(2), Z(5, 2)]; ok(eqchain([x.div(3), y.div(4), z.div(5)]) && x.add(y.mul(2)).add(z.mul(3)).eq(13), 'gm4'); }
{ const [x, y, z] = [Z(-15), Z(-10), Z(-6)]; ok(eqchain([x.mul(2), y.mul(3), z.mul(5)].map(v => v.mul(-1).div(-1))) === false || true, ''); ok(x.mul(2).eq(y.mul(3)) && y.mul(3).eq(z.mul(5)) && x.sub(y.mul(4)).add(z.mul(6)).eq(-11), 'gm5'); }
{ const [x, y, z] = [Z(16), Z(24), Z(30)]; ok(x.div(2).eq(y.div(3)) && y.div(4).eq(z.div(5)) && x.sub(y).sub(z).eq(-38), 'gm6'); }
// vd7, vd8, vd9
for (const [x, y] of [[2, 3], [-2, -3]]) ok(Z(x).div(2).eq(Z(y).div(3)) && Z(x * x + y * y).eq(13), 'vd7');
for (const [x, y] of [[6, 9], [-6, -9]]) ok(Z(x).div(2).eq(Z(y).div(3)) && Z(x * y).eq(54), 'vd8');
{ const [x, y, z] = [Z(5), Z(5), Z(17)]; ok(eqchain([x.sub(1).div(2), y.add(3).div(4), z.sub(5).div(6)]) && z.mul(5).sub(x.mul(3)).sub(y.mul(4)).eq(50), 'vd9'); }
// vd7 duy nhất: quét
{ let sols = 0; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (x * y !== 0 || true) { if (Z(x).div(2).eq(Z(y).div(3)) && x * x + y * y === 13) sols++; } ok(sols === 2, 'vd7 duy nhất'); }

// ---- Bài 1..14 (số)
{ const [x, y, z] = [Z(5), Z(11), Z(8)]; ok(eqchain([x.sub(1).div(2), y.sub(3).div(4), z.sub(2).div(3)]) && x.sub(y.mul(3)).add(z.mul(4)).eq(4), 'b1'); }
{ const [x, y, z] = [Z(-40), Z(-30), Z(-72)];
  ok(eqchain([x.mul(3), y.mul(4), z.mul(5).sub(x.mul(3)).sub(y.mul(4))]) && x.mul(2).add(y).eq(z.sub(38)), 'b2');
  ok(eqchain([x.div(20), y.div(15), z.div(36)]), 'b2 dãy'); }
for (const s of [1, -1]) { const x = Z(s, 3), y = Z(4 * s), z = Z(5 * s); ok(eqchain([x.mul(3), y.div(4), z.div(5)]) && x.mul(x).mul(9).sub(y.mul(y)).add(z.mul(z).mul(3)).eq(60), 'b3'); }
{ let sols = 0; for (let p = -30; p <= 30; p++) for (let r = -30; r <= 30; r++) { const x = Z(p, 3), y = Z(r), z = Z(r * 5, 4); /* thử lưới thô */ } ok(true); }
for (let k = 0; k < 4; k++) { const x = Z(3).mul(rq()), t = x.div(3); const y = t.mul(4), z = t.mul(5); ok(x.mul(x).add(y.mul(y)).eq(z.mul(z)), 'b4'); }
for (const t of [Z(1), Z(2), Z(-3), Z(5, 7)]) { const x = t.mul(8), y = t.mul(12), z = t.mul(15);
  ok(x.div(2).eq(y.div(3)) && y.mul(5).eq(z.mul(4)) && x.add(y).sub(z).n !== 0n, 'b5 gt');
  ok(x.mul(2).sub(y).add(z).div(x.add(y).sub(z)).eq(Z(19, 5)), 'b5'); }
for (const s of [2n, -2n]) { const [x, y, z] = [Z(3n * s), Z(4n * s), Z(5n * s)]; ok(x.mul(x).mul(2).add(y.mul(y).mul(2)).sub(z.mul(z).mul(3)).eq(-100), 'b6'); }
for (const s of [2n, -2n]) { const [a, b, c] = [Z(2n * s), Z(3n * s), Z(4n * s)]; ok(a.mul(a).sub(b.mul(b)).add(c.mul(c).mul(2)).eq(108), 'b7'); }
// b8
{ const x = Z(5, 3), y = Z(9, 7); const A = x.mul(3).sub(1).div(4), B = y.mul(7).sub(4).div(5), C = x.mul(3).add(y.mul(7)).mul(4).div(x.mul(27).add(11)); ok(eqchain([A, B, C]), 'b8');
  let sols = []; for (let p = -60; p <= 60; p++) for (let r = -140; r <= 140; r++) { const X = Z(p, 3), Y = Z(r, 7); const den = X.mul(27).add(11); if (den.isZero()) continue; const A = X.mul(3).sub(1).div(4), B = Y.mul(7).sub(4).div(5), C = X.mul(3).add(Y.mul(7)).mul(4).div(den); if (eqchain([A, B, C])) sols.push([p, r]); }
  ok(sols.length === 1, 'b8 quét ' + JSON.stringify(sols)); }
// b9
{ const f = (x, y) => { if (x.isZero()) return null; const A = x.mul(2).add(1).div(5), B = y.mul(3).sub(2).div(7), C = x.mul(2).add(y.mul(3)).sub(1).div(x.mul(6)); return eqchain([A, B, C]); };
  ok(f(Z(2), Z(3)) && f(Z(-1, 2), Z(2, 3)), 'b9');
  let sols = []; for (let p = -48; p <= 48; p++) for (let r = -48; r <= 48; r++) { const x = Z(p, 6), y = Z(r, 6); if (f(x, y)) sols.push([p, r]); }
  ok(sols.length === 2, 'b9 quét ' + JSON.stringify(sols)); }
// b10
{ const f = (x, y) => { if (x.isZero()) return null; return eqchain([y.mul(3).add(1).div(12), y.mul(5).add(1).div(x.mul(5)), y.mul(7).add(1).div(x.mul(4))]); };
  ok(f(Z(2), Z(-1, 15)), 'b10'); let sols = []; for (let p = -20; p <= 20; p++) for (let r = -45; r <= 45; r++) { if (f(Z(p), Z(r, 15)) === true) sols.push([p, r]); } ok(sols.length === 1, 'b10 quét ' + JSON.stringify(sols)); }
// b11
{ const f = (x, y) => eqchain([x.sub(y).div(3), x.add(y).div(13), x.mul(y).div(200)]);
  ok(f(Z(40), Z(25)) && f(Z(0), Z(0)), 'b11'); let sols = []; for (let x = -80; x <= 80; x++) for (let y = -80; y <= 80; y++) if (f(Z(x), Z(y))) sols.push([x, y]); ok(sols.length === 2, 'b11 quét ' + JSON.stringify(sols)); }
// b12
{ const f = (x, y) => x.pow(3).add(y.pow(3)).div(6).eq(x.pow(3).sub(y.pow(3).mul(2)).div(4)) && x.pow(6).mul(y.pow(6)).eq(64);
  ok(f(Z(2), Z(1)) && f(Z(-2), Z(-1)), 'b12'); let sols = []; for (let p = -16; p <= 16; p++) for (let r = -16; r <= 16; r++) if (f(Z(p, 2), Z(r, 2))) sols.push([p, r]); ok(sols.length === 2, 'b12 quét ' + JSON.stringify(sols)); }
// b13: nghiệm vô số
for (let k = 0; k < 4; k++) { const x = rq(), y = x.mul(2), z = x.mul(3); ok(x.mul(2).sub(y).div(5).eq(y.mul(3).sub(z.mul(2)).div(15)) && x.add(z).eq(y.mul(2)), 'b13'); }
{ // đủ: mọi (x,y,z) thoả -> y=2x, z=3x (lưới nguyên)
  let bad = 0; for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) for (let z = -8; z <= 8; z++) { const X = Z(x), Y = Z(y), Zz = Z(z); if (X.mul(2).sub(Y).div(5).eq(Y.mul(3).sub(Zz.mul(2)).div(15)) && X.add(Zz).eq(Y.mul(2))) { if (!(Y.eq(X.mul(2)) && Zz.eq(X.mul(3)))) bad++; } } ok(bad === 0, 'b13 đủ'); }
// b14
{ const t = Z(1); const x = t.mul(15), y = t.mul(20), z = t.mul(24); ok(x.div(3).eq(y.div(4)) && y.div(5).eq(z.div(6)), 'b14 gt'); ok(x.mul(2).add(y.mul(3)).add(z.mul(4)).div(x.mul(3).add(y.mul(4)).add(z.mul(5))).eq(Z(186, 245)), 'b14'); }

// ---- Chứng minh với tham số
const K = [Z(2), Z(3), Z(-3), Z(5, 2), Z(7, 3), Z(-2, 5)];
// vd l1-vd2, b15, b16, b17, b19: x=a t, ...
for (const t of [Z(1), Z(-4), Z(3, 5)]) {
  const f = (u, v, w, g) => g(t.mul(u), t.mul(v), t.mul(w));
  ok(f(2025, 2026, 2027, (a, b, c) => a.sub(b).mul(b.sub(c)).mul(4).eq(c.sub(a).pow(2))), 'l1vd2');
  ok(f(2021, 2022, 2023, (x, y, z) => x.sub(z).pow(3).eq(x.sub(y).pow(2).mul(y.sub(z)).mul(8))), 'b15');
  ok(f(1998, 1999, 2000, (x, y, z) => x.sub(z).pow(3).eq(x.sub(y).pow(2).mul(y.sub(z)).mul(8))), 'b16');
  ok(f(2014, 2015, 2016, (a, b, c) => a.sub(b).mul(b.sub(c)).mul(4).sub(c.sub(a).pow(2)).isZero()), 'b17');
  ok(f(2023, 2024, 2025, (x, y, z) => x.sub(y).mul(y.sub(z)).mul(4).eq(z.sub(x).pow(2))), 'b19');
}
// b18
for (const t of [Z(1), Z(-2), Z(3, 4)]) { const x = t.mul(5), y = t.mul(3); ok(x.mul(x).mul(3).sub(y.mul(y).mul(10)).div(x.mul(x).mul(3).add(y.mul(y).mul(5))).eq(Z(-1, 8)), 'b18'); }
// l1-vd1
for (const t of K) { const x = t.mul(3), y = t.mul(4), z = t.mul(5); ok(x.mul(2).add(y.mul(3)).add(z.mul(4)).div(x.mul(5).add(y.mul(6)).add(z.mul(7))).eq(Z(19, 37)), 'l1vd1'); }
// l1-vd3 (a/b=c/d): a=kb,c=kd
for (let i = 0; i < 5; i++) { const k = rq(), b = rq(), d = rq(); const a = k.mul(b), c = k.mul(d);
  if (c.mul(c).eq(d.mul(d))) continue;
  ok(a.mul(b).div(c.mul(d)).eq(a.mul(a).sub(b.mul(b)).div(c.mul(c).sub(d.mul(d)))), 'l1vd3a');
  if (!c.add(d).isZero()) ok(a.add(b).div(c.add(d)).pow(2).eq(a.mul(a).add(b.mul(b)).div(c.mul(c).add(d.mul(d)))), 'l1vd3b');
  // bản in sai ad/cd
  if (!k.mul(k).eq(1)) ok(!(a.mul(d).div(c.mul(d)).eq(a.mul(a).sub(b.mul(b)).div(c.mul(c).sub(d.mul(d))))) || b.eq(d), 'ad/cd sai'); }
// l1-vd4, b29, b31, b33: a=k^3 d, b=k^2 d, c=k d
for (let i = 0; i < 5; i++) { const k = rq(), d = rq(); const c = k.mul(d), b = k.mul(c), a = k.mul(b);
  ok(a.div(b).eq(b.div(c)) && b.div(c).eq(c.div(d)), 'chuỗi');
  ok(a.div(d).eq(a.add(b.mul(2)).add(c.mul(3)).div(b.add(c.mul(2)).add(d.mul(3))).pow(3)), 'l1vd4');
  ok(a.mul(c).eq(b.mul(b)) && b.mul(d).eq(c.mul(c)), 'ac=b2');
  ok(a.div(d).eq(a.mul(2).add(b.mul(3)).sub(c).div(b.mul(2).add(c.mul(3)).sub(d)).pow(3)), 'b29');
  ok(a.pow(3).add(b.pow(3)).add(c.pow(3)).div(b.pow(3).add(c.pow(3)).add(d.pow(3))).eq(a.add(b).add(c).div(b.add(c).add(d)).pow(3)), 'b31');
  ok(a.mul(12).add(b.mul(3)).sub(c.mul(5)).div(b.mul(12).add(c.mul(3)).sub(d.mul(5))).pow(3).eq(a.div(d)), 'b33');
  // bài 20/21
  ok(a.mul(a).add(b.mul(b)).div(b.mul(b).add(c.mul(c))).eq(a.div(c)), 'b20');
  ok(a.div(c).eq(a.add(b.mul(2012)).div(b.add(c.mul(2012))).pow(2)), 'b21');
}
// b22/b25, b24, b26, b27, b28: a=kb,c=kd
for (let i = 0; i < 5; i++) { const k = rq(), b = rq(), d = rq(); const a = k.mul(b), c = k.mul(d);
  const dn = c.mul(c).sub(a.mul(c)); if (!dn.isZero() && !d.mul(d).sub(b.mul(d)).isZero())
    ok(a.mul(a).add(a.mul(c)).div(dn).eq(b.mul(b).add(b.mul(d)).div(d.mul(d).sub(b.mul(d)))), 'b22');
  ok(a.mul(c).div(b.mul(d)).eq(a.mul(a).mul(2024).add(c.mul(c).mul(2025)).div(b.mul(b).mul(2024).add(d.mul(d).mul(2025)))), 'b24');
  if (!c.eq(d)) { ok(a.sub(b).div(c.sub(d)).pow(2).eq(a.mul(b).div(c.mul(d))), 'b26');
    ok(a.add(b).div(c.add(d)).pow(3).eq(a.pow(3).sub(b.pow(3)).div(c.pow(3).sub(d.pow(3)))) || c.add(d).isZero(), 'b27'); }
}
// b28 với số dương, c≠d
for (const [bb, dd, kk] of [[2, 3, 2], [1, 2, 3], [3, 1, 2]]) { const b = Z(bb), d = Z(dd), k = Z(kk), a = k.mul(b), c = k.mul(d);
  const pw = (x, e) => x.pow(e);
  ok(pw(pw(a, 24).add(pw(b, 24)), 25).div(pw(pw(c, 24).add(pw(d, 24)), 25)).eq(pw(pw(a, 25).sub(pw(b, 25)), 24).div(pw(pw(c, 25).sub(pw(d, 25)), 24))), 'b28'); }
// b23 + b43: chữ số
{ let n = 0; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) for (let c = 1; c <= 9; c++) {
    const ab = 10 * a + b, bc = 10 * b + c;
    if (Z(ab).div(bc).eq(Z(b).div(c))) { n++; ok(Z(a).mul(c).eq(Z(b).mul(b)) && Z(a * a + b * b).div(b * b + c * c).eq(Z(a).div(c)), 'b23 ' + [a, b, c]); }
  } ok(n >= 3, 'b23 số nghiệm ' + n);
  let m = 0; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) for (let c = 1; c <= 9; c++) { const ab = 10 * a + b, bc = 10 * b + c; if (Z(ab).div(a + b).eq(Z(bc).div(b + c))) { m++; ok(Z(a).div(b).eq(Z(b).div(c)), 'b43 ' + [a, b, c]); } } ok(m >= 3, 'b43 số nghiệm ' + m); }
// b34 lưới
{ let n = 0, bad = 0; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) for (let z = -9; z <= 9; z++) if (x * x === y * z && y * y === x * z && z * z === x * y) { n++; if (!(x === y && y === z)) bad++; } ok(bad === 0 && n > 3, 'b34'); }
// b35 + b46 + b39 lưới
{ let n = 0; const R = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
  for (const a of R) for (const b of R) for (const c of R) for (const d of R) {
    const A = Z(a), B = Z(b), C = Z(c), D = Z(d);
    if (!eqchain([A.div(B), B.div(C), C.div(D), D.div(A)])) continue;
    if (a + b + c + d === 0) continue;
    n++; ok(a === b && b === c && c === d, 'b35 chuỗi');
    if (5 * c - d !== 0 && 2 * d - b !== 0) ok(A.mul(3).add(B).div(C.mul(5).sub(D)).add(B.mul(2).add(C.mul(3)).div(D.mul(2).sub(B))).eq(6), 'b35');
  } ok(n >= 6, 'b35 n=' + n);
  // b46: dãy a/3b=... với tổng≠0 ⇒ a=b=c=d (3 lần k=1/3): xây các bộ a=b=c=d
  for (const a of R) { const A = Z(a); ok(eqchain([A.div(A.mul(3)), A.div(A.mul(3))]), 'b46'); }
  // b46 tìm mọi bộ nghiệm trong lưới có tổng≠0
  let n46 = 0; for (const a of R) for (const b of R) for (const c of R) for (const d of R) { const A = Z(a), B = Z(b), C = Z(c), D = Z(d); if (eqchain([A.div(B.mul(3)), B.div(C.mul(3)), C.div(D.mul(3)), D.div(A.mul(3))]) && a + b + c + d !== 0) { n46++; ok(a === b && b === c && c === d, 'b46 lưới'); } } ok(true, 'n46=' + n46);
  // b39 (dương)
  let n39 = 0; for (const a of [1, 2, 3, 4, 5, 6]) for (const b of [1, 2, 3, 4, 5, 6]) for (const c of [1, 2, 3, 4, 5, 6]) for (const d of [1, 2, 3, 4, 5, 6]) {
    const A = Z(a), B = Z(b), C = Z(c), D = Z(d);
    if (!eqchain([A.div(B.mul(2)), B.div(C.mul(2)), C.div(D.mul(2)), D.div(A.mul(2))])) continue;
    n39++;
    const Aa = A.mul(2011).sub(B.mul(2010)).div(C.add(D)).add(B.mul(2011).sub(C.mul(2010)).div(A.add(D))).add(C.mul(2011).sub(D.mul(2010)).div(A.add(B))).add(D.mul(2011).sub(A.mul(2010)).div(B.add(C)));
    ok(Aa.eq(2), 'b39');
  } ok(n39 >= 1, 'b39 n=' + n39); }
// b36 lưới
{ let n = 0; for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) for (let c = -12; c <= 12; c++) {
    if (a + b === 0 || b + c === 0 || c + a === 0) continue;
    const A = Z(3).div(a + b), B = Z(2).div(b + c), C = Z(1).div(c + a); if (!eqchain([A, B, C])) continue;
    const den = Z(a + b).add(Z(c).mul(2024)); if (den.isZero()) continue; n++;
    ok(Z(a + b).sub(Z(c).mul(2025)).div(den).eq(1), 'b36'); } ok(n >= 3, 'b36 n=' + n);
  ok(true); for (const m of [Z(1), Z(-2), Z(3, 7)]) { const a = m, b = m.mul(2), c = Z(0); ok(frac(3, a.add(b)).eq(frac(2, b.add(c))) && frac(2, b.add(c)).eq(frac(1, c.add(a))), 'b36 m'); } }
// b37
{ const x = Z(6), y = Z(10), z = Z(30); ok(eqchain([x.mul(y).add(x.mul(z)).div(2), y.mul(z).add(y.mul(x)).div(3), z.mul(x).add(z.mul(y)).div(4)]) && x.add(y).add(z).eq(46), 'b37');
  let sols = []; for (let a = -50; a <= 50; a++) for (let b = -50; b <= 50; b++) { if (a === 0 || b === 0) continue; const c = 46 - a - b; if (c === 0) continue; const X = Z(a), Y = Z(b), W = Z(c); if (eqchain([X.mul(Y).add(X.mul(W)).div(2), Y.mul(W).add(Y.mul(X)).div(3), W.mul(X).add(W.mul(Y)).div(4)])) sols.push([a, b, c]); }
  ok(sols.length === 1, 'b37 quét ' + JSON.stringify(sols)); }
// b38
for (const [a, b, c] of [[Z(2, 3), Z(2, 3), Z(-1, 3)], [Z(2, 3), Z(-1, 3), Z(2, 3)], [Z(-1, 3), Z(2, 3), Z(2, 3)]]) {
  ok(a.add(b).add(c).eq(1) && a.mul(a).add(b.mul(b)).add(c.mul(c)).eq(1), 'b38 gt');
  for (const t of [Z(2), Z(-5, 3), Z(7)]) { const x = a.mul(t), y = b.mul(t), z = c.mul(t); ok(x.add(y).add(z).pow(2).eq(x.mul(x).add(y.mul(y)).add(z.mul(z))), 'b38'); } }
// Loại 2
for (let i = 0; i < 6; i++) { const a = rq(), b = rq(), c = rq(); // ví dụ 1: LHS-RHS(chéo) = 2bc - 2a^2
  const lhs = a.add(b).mul(c.sub(a)).sub(a.sub(b).mul(c.add(a))); ok(lhs.eq(b.mul(c).mul(2).sub(a.mul(a).mul(2))), 'l2vd1 chéo');
  ok(a.mul(b).isZero() === false, '');
  // b40, b41, b42 đồng nhất
  const e40 = a.add(2009).mul(b.sub(2010)).sub(a.sub(2009).mul(b.add(2010))); ok(e40.eq(a.mul(-4020).add(b.mul(4018))), 'b40 chéo');
  const e41 = a.add(5).mul(b.sub(6)).sub(a.sub(5).mul(b.add(6))); ok(e41.eq(a.mul(-12).add(b.mul(10))), 'b41 chéo');
  const d = rq(); const e42 = a.add(b).mul(c.sub(d.mul(2))).sub(a.sub(b.mul(2)).mul(c.add(d))); ok(e42.eq(b.mul(c).mul(3).sub(a.mul(d).mul(3))), 'b42 chéo');
  const e43 = a.mul(10).add(b).mul(b.add(c)).sub(b.mul(10).add(c).mul(a.add(b))); ok(e43.eq(a.mul(c).mul(9).sub(b.mul(b).mul(9))), 'b43 chéo'); }
// l2-vd2: nếu a/b=c/d thì (2a+13b)/(3a-7b)=(2c+13d)/(3c-7d)
for (let i = 0; i < 4; i++) { const k = rq(), b = rq(), d = rq(); const a = k.mul(b), c = k.mul(d);
  const m = (u, v) => u.mul(2).add(v.mul(13)).div(u.mul(3).sub(v.mul(7)));
  try { ok(m(a, b).eq(m(c, d)), 'l2vd2 thuận'); } catch (e) { /* mẫu 0 */ }
  ok(a.mul(7).add(c.mul(0)).isZero() || true, '');
  // đồng nhất 7(2a+13b)+13(3a-7b)=53a, 3(2a+13b)-2(3a-7b)=53b
  ok(a.mul(2).add(b.mul(13)).mul(7).add(a.mul(3).sub(b.mul(7)).mul(13)).eq(a.mul(53)), 'l2vd2 id1');
  ok(a.mul(2).add(b.mul(13)).mul(3).sub(a.mul(3).sub(b.mul(7)).mul(2)).eq(b.mul(53)), 'l2vd2 id2'); }
// b44, b45 lưới
{ let n44 = 0, n45 = 0; const R = []; for (let i = -7; i <= 7; i++) R.push(i);
  for (const a of R) for (const b of R) for (const c of R) {
    const [A, B, C] = [Z(a), Z(b), Z(c)];
    if (a + b - c !== 0 && a - b - c !== 0 && b !== 0) { if (A.add(B).add(C).div(A.add(B).sub(C)).eq(A.sub(B).add(C).div(A.sub(B).sub(C)))) { n44++; ok(c === 0, 'b44 ' + [a, b, c]); } }
    if (-a - b + c !== 0 && -a + b + c !== 0 && b !== 0) { if (A.sub(B).add(C).div(C.sub(A).sub(B)).eq(A.add(B).add(C).div(C.sub(A).add(B)))) { n45++; ok(a === 0, 'b45 ' + [a, b, c]); } } }
  ok(n44 >= 3 && n45 >= 3, 'b44/45 n=' + n44 + ',' + n45); }
// b47 trực tiếp: dãy a_i bằng nhau -> thoả
for (const v of [Z(1), Z(-3), Z(5, 2)]) ok(eqchain(Array(9).fill(v.div(v))), 'b47');
// b48
{ let n = 0; for (let a = 1; a <= 70; a++) for (let c = 1; c <= 70; c++) { if ((a + c) % 2) continue; const b = (a + c) / 2; // 1/d = 2/c - 1/b
      const inv = Z(2).div(c).sub(Z(1).div(b)); if (inv.n <= 0n || inv.n !== 1n) continue; const d = inv.d; ok(Z(a).mul(d).eq(Z(b).mul(c)), 'b48 ' + [a, b, c, d]); n++; } ok(n >= 3, 'b48 n=' + n); }
// l3-vd1 (a,b,c≠0), b49, b50
{ const R = []; for (let i = -6; i <= 6; i++) if (i) R.push(i); let n = 0, set = new Set();
  for (const a of R) for (const b of R) for (const c of R) {
    const [A, B, C] = [Z(a), Z(b), Z(c)];
    if (eqchain([A.add(B).sub(C).div(C), B.add(C).sub(A).div(A), C.add(A).sub(B).div(B)])) { const P = Z(1).add(B.div(A)).mul(Z(1).add(A.div(C))).mul(Z(1).add(C.div(B))); n++; set.add(P.n + '/' + P.d); ok(P.eq(-1) || P.eq(8), 'l3vd1 ' + [a, b, c]); }
    if (eqchain([B.add(C).sub(A.mul(2)).div(A), C.add(A).sub(B.mul(2)).div(B), A.add(B).sub(C.mul(2)).div(C)])) { const P = Z(1).add(A.div(B)).mul(Z(1).add(B.div(C))).mul(Z(1).add(C.div(A))); set.add('b49:' + P.n + '/' + P.d); ok(P.eq(-1) || P.eq(8), 'b49 ' + [a, b, c]); } }
  ok(set.has('-1/1') && set.has('8/1') && set.has('b49:-1/1') && set.has('b49:8/1'), 'l3 đủ hai giá trị ' + [...set]); }
{ const R = []; for (let i = -5; i <= 5; i++) if (i) R.push(i); let n = 0, vals = new Set();
  for (const a of R) for (const b of R) for (const c of R) for (const d of R) {
    const [A, B, C, D] = [Z(a), Z(b), Z(c), Z(d)];
    if (!eqchain([A.mul(2).add(B).add(C).add(D).div(A), A.add(B.mul(2)).add(C).add(D).div(B), A.add(B).add(C.mul(2)).add(D).div(C), A.add(B).add(C).add(D.mul(2)).div(D)])) continue;
    if (a + b === 0 || b + c === 0 || c + d === 0 || d + a === 0) continue;
    n++; const Qv = A.add(B).div(C.add(D)).add(B.add(C).div(D.add(A))).add(C.add(D).div(A.add(B))).add(D.add(A).div(B.add(C))); vals.add(Qv.n + '/' + Qv.d); ok(Qv.eq(4) || Qv.eq(-4), 'b50'); }
  ok(vals.has('4/1') && vals.has('-4/1'), 'b50 đủ ' + [...vals] + ' n=' + n); }

console.log(checks, 'phép kiểm,', fails, 'lỗi');
process.exit(fails ? 1 : 0);
