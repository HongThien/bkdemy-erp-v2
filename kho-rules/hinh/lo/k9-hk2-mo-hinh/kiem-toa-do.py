import math, random
def P(x,y): return complex(x,y)
def foot(p,a,b):  # chân vuông góc từ p xuống ab
    d=b-a; t=((p-a)*d.conjugate()).real/abs(d)**2; return a+t*d
def inter(a,b,c,d):  # giao 2 đường thẳng ab, cd
    x1,y1,x2,y2,x3,y3,x4,y4=a.real,a.imag,b.real,b.imag,c.real,c.imag,d.real,d.imag
    den=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4)
    px=((x1*y2-y1*x2)*(x3-x4)-(x1-x2)*(x3*y4-y3*x4))/den; py=((x1*y2-y1*x2)*(y3-y4)-(y1-y2)*(x3*y4-y3*x4))/den
    return P(px,py)
def second(a,b,O,R):  # giao thứ hai của đường ab với (O,R), a nằm trên (O)
    d=(b-a)/abs(b-a); t=-2*((a-O)*d.conjugate()).real; return a+t*d
def line_circle(a,b,O,R):
    d=(b-a)/abs(b-a); f=a-O; B=2*(f*d.conjugate()).real; C=abs(f)**2-R*R; D=math.sqrt(B*B-4*C)
    return a+(-B-D)/2*d, a+(-B+D)/2*d
def ang(a,o,b): return abs(math.degrees(math.atan2(((b-o)/(a-o)).imag,((b-o)/(a-o)).real)))
def col(a,b,c): return abs(((b-a)*(c-a).conjugate()).imag)/ (abs(b-a)*abs(c-a))
def cyc(a,b,c,d): # 4 điểm đồng viên: cross ratio thực
    z=((a-c)*(b-d))/((a-d)*(b-c)); return abs(z.imag)
ok=lambda name,v: print(('OK ' if abs(v)<1e-7 else 'SAI'),name,round(v,10))
O=P(0,0); R=1
for k in range(3):
    random.seed(k)
    # tam giác nhọn nội tiếp
    while True:
        t=[random.uniform(0,2*math.pi) for _ in range(3)]; A,B,C=[P(math.cos(x),math.sin(x)) for x in t]
        if all(ang(*p)<89 for p in [(B,A,C),(A,B,C),(A,C,B)]) and abs(A-B)<abs(A-C): break
    D=foot(A,B,C); E=foot(B,A,C); F=foot(C,A,B); H=inter(A,D,B,E); M=(B+C)/2; K=2*O-A
    print('--- trực tâm, lần',k)
    ok('OA vuông EF', ((A-O)*(F-E).conjugate()).real)
    Fb=foot(B,A,K); ok('E,Fb,M thẳng hàng', col(E,Fb,M)); ok('DFb vuông AC', ((D-Fb)*(C-A).conjugate()).real)
    ok('MD=MFb', abs(M-D)-abs(M-Fb)); ok('B,O,Fb,M đồng viên', cyc(B,O,Fb,M))
    ok('H,M,K thẳng hàng', col(H,M,K)); ok('AH=2OM', abs(A-H)-2*abs(O-M))
    ok('AE*AK=AB*AH', abs(A-E)*abs(A-K)-abs(A-B)*abs(A-H))
    T=inter(E,F,B,C); ok('TB*TC=TE*TF', abs(T-B)*abs(T-C)-abs(T-E)*abs(T-F))
    Mm=second(A,T,O,R); ok('A,Mm,F,E đồng viên', cyc(A,Mm,F,E)); ok('TD*TM=TE*TF', abs(T-D)*abs(T-M)-abs(T-E)*abs(T-F))
    ok('góc FEM = góc A', ang(F,E,M)-ang(B,A,C))
    Pp=second(B,E,O,R); Q=second(C,F,O,R); ok('EF // PQ', ((F-E)*(Q-Pp).conjugate()).imag)
    Pe=inter(E,F,A,D); I=inter(A,K,B,C); ok('PI // HK', ((I-Pe)*(K-H).conjugate()).imag)
    # đường tròn (KDF) tiếp xúc MF tại F: MF^2 = MD*MT
    ok('MF^2=MD*MT', abs(M-F)**2-abs(M-D)*abs(M-T))
    # --- đường kính vuông góc dây
    print('--- đường kính ⊥ dây, lần',k)
    a=P(-1,0); b=P(1,0); h=random.uniform(-0.9,0.9); Hh=P(h,0); c=P(h,math.sqrt(1-h*h)); d=P(h,-math.sqrt(1-h*h))
    th=random.uniform(0.05, math.acos(h)-0.05); e=P(math.cos(th),math.sin(th))  # e trên cung nhỏ BC
    k_=inter(a,e,c,d); ok('K,E,B,H đồng viên', cyc(k_,e,b,Hh)); ok('AK*AE=AH*AB=AC^2', abs(a-k_)*abs(a-e)-abs(a-c)**2)
    p=inter(b,e,d,c); q=inter(a,p,b,k_); ok('BK vuông AP', ((b-k_)*(p-a).conjugate()).real); ok('HK phân giác EHQ', ang(e,Hh,k_)-ang(k_,Hh,q))
    # --- hai tiếp tuyến + cát tuyến
    print('--- 2 tiếp tuyến + cát tuyến, lần',k)
    m=P(random.uniform(1.5,3),0); ta=P(1/m.real, math.sqrt(1-1/m.real**2)); tb=ta.conjugate(); hh=(ta+tb)/2
    phi=random.uniform(0.05,0.3); cc,dd=line_circle(m, m+P(-math.cos(phi),math.sin(phi)), O,R)
    ok('MC*MD=MA^2', abs(m-cc)*abs(m-dd)-abs(m-ta)**2); ok('C,H,O,D đồng viên', cyc(cc,hh,O,dd))
    ok('HA phân giác CHD', ang(cc,hh,ta)-ang(ta,hh,dd) if True else 0)
    ii=(cc+dd)/2; ok('M,A,I,O đồng viên', cyc(m,ta,ii,O)); ee=inter(ta,tb,cc,dd); ok('1/MC+1/MD=2/ME', 1/abs(m-cc)+1/abs(m-dd)-2/abs(m-ee))
    # --- 2 tiếp tuyến + đường kính (#67): A ngoài, AB, AC tiếp tuyến, BD đường kính, CK ⊥ BD, I = AD ∩ CK
    print('--- 2 tiếp tuyến + đường kính, lần',k)
    Bt=ta; Ct=tb; Am=m; Dd=-Bt; Kk=foot(Ct,Bt,Dd); Ii=inter(Am,Dd,Ct,Kk); ok('I trung điểm CK', abs(Ii-(Ct+Kk)/2))
    Hm=(Bt+Ct)/2; ok('HI vuông AB', ((Hm-Ii)*(Am-Bt).conjugate()).real); ok('HO // CD', ((Hm-O)*(Ct-Dd).conjugate()).imag)
    Ee=second(Dd,Am,O,R); ok('AE*AD=AH*AO', abs(Am-Ee)*abs(Am-Dd)-abs(Am-Hm)*abs(Am-O)); ok('H,E,D,O đồng viên', cyc(Hm,Ee,Dd,O))
