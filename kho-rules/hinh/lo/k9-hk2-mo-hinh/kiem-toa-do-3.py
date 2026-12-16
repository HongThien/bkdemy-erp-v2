import math, random, sys
exec(open(__import__('os').path.dirname(__file__)+'/kiem-toa-do.py',encoding='utf-8').read().split("O=P(0,0); R=1")[0])
O=P(0,0); R=1
def circ(a,b,c):
    ax,ay,bx,by,cx,cy=a.real,a.imag,b.real,b.imag,c.real,c.imag
    d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by))
    ux=((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d
    uy=((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d
    return P(ux,uy)
for k in range(3):
    random.seed(20+k)
    m=P(random.uniform(1.5,3),0); A=P(1/m.real, math.sqrt(1-1/m.real**2)); B=A.conjugate()
    phi=random.uniform(0.05,0.3); C,D=line_circle(m, m+P(-math.cos(phi),math.sin(phi)), O,R)
    if abs(m-C)>abs(m-D): C,D=D,C
    I=(C+D)/2; N=inter(C,C+(A-m),A,B); Pp=inter(C,C+(A-m),A,D)
    ok('C4: B,C,I,N đồng viên',cyc(B,C,I,N)); ok('C4: IN // AD',((N-I)*(D-A).conjugate()).imag); ok('C4: N trung điểm CP',abs(N-(C+Pp)/2))
    ok('C4: DN qua trung điểm MA',col(D,N,(m+A)/2))
    P2=inter(C,C+(B-m),A,B); Q=inter(D,P2,m,B); ok('C4b: Q trung điểm MB',abs(Q-(m+B)/2))
    # tam giác nhọn
    while True:
        t=[random.uniform(0,2*math.pi) for _ in range(3)]; a,b,c=[P(math.cos(x),math.sin(x)) for x in t]
        if all(ang(*p)<89 for p in [(b,a,c),(a,b,c),(a,c,b)]) and abs(a-b)<abs(a-c): break
    d=foot(a,b,c); e=foot(b,a,c); f=foot(c,a,b); h=inter(a,d,b,e)
    G=second(a,d,O,R); Kk=foot(G,a,b); S=inter(a,O,b,c); Im=(a+b)/2
    ok('A6: D trung điểm HG',abs(d-(h+G)/2)); ok('A6: AB*AC=AG*AS',abs(a-b)*abs(a-c)-abs(a-G)*abs(a-S)); ok('A6: SI ⊥ HK',((S-Im)*(Kk-h).conjugate()).real)
    ok('A6: GA phân giác CGK',ang(c,G,a)-ang(a,G,Kk))
    # A5: đường tròn đk BC, tiếp tuyến từ A
    Mc=(b+c)/2; r=abs(b-c)/2; dd=abs(a-Mc); tl=math.sqrt(dd*dd-r*r); base=math.atan2((Mc-a).imag,(Mc-a).real); al=math.asin(r/dd)
    T1=a+tl*P(math.cos(base+al),math.sin(base+al)); T2=a+tl*P(math.cos(base-al),math.sin(base-al))
    ok('A5: M,H,N thẳng hàng',col(T1,h,T2))
    # E: hình chiếu của D lên AB, AC
    Mx=foot(d,a,b); Nx=foot(d,a,c); ok('E: OA ⊥ MN',((a-O)*(Nx-Mx).conjugate()).real); ok('E: B,M,N,C đồng viên',cyc(b,Mx,Nx,c))
    Ex=inter(d,d+(b-a),Mx,Nx); ok('E(w28): CE ⊥ AB',((c-Ex)*(b-a).conjugate()).real)
    # E w21: AH=R√2 => M,O,N thẳng hàng — dựng tam giác có AD = √2
    bb=P(math.cos(-0.5),math.sin(-0.5)); cc=bb.conjugate()  # BC dọc
    # A trên đường tròn sao cho khoảng cách tới BC = √2: x_A = cos(-0.5) - √2
    xa=bb.real-math.sqrt(2); aa=P(xa, math.sqrt(1-xa*xa)*(0.3+0.4*k)/ (0.3+0.4*k))
    dd2=foot(aa,bb,cc); ok('E(w21): M,O,N thẳng hàng',col(foot(dd2,aa,bb),O,foot(dd2,aa,cc)))
    # B5: hai đường kính AB ⊥ CD, M cung nhỏ BC
    A5,B5,C5,D5=P(-1,0),P(1,0),P(0,1),P(0,-1); th=random.uniform(0.1,1.4); M5=P(math.cos(th),math.sin(th))
    E5=inter(A5,M5,C5,D5); N5=inter(D5,D5+1,B5,M5); ok('B5: M,N,D,E đồng viên',cyc(M5,N5,D5,E5)); ok('B5: EN // CB',((N5-E5)*(B5-C5).conjugate()).imag); ok('B5: AM*BN=2R²',abs(A5-M5)*abs(B5-N5)-2)
    S5=inter(C5,M5,A5,B5); F5=inter(M5,D5,A5,B5); K5=second(C5,F5,O,R); ok('B5: S,K,D thẳng hàng',col(S5,K5,D5)); ok('B5: SF*SO=SK*SD',abs(S5-F5)*abs(S5)-abs(S5-K5)*abs(S5-D5))
    O2=circ(M5,B5,S5); ok('B5: CB tiếp tuyến (MBS)',((O2-B5)*(C5-B5).conjugate()).real)
