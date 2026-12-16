import math, random, sys
exec(open(__import__('os').path.dirname(__file__)+'/kiem-toa-do.py',encoding='utf-8').read().split("O=P(0,0); R=1")[0])
O=P(0,0); R=1
for k in range(3):
    random.seed(30+k)
    m=P(random.uniform(1.5,3),0); A=P(1/m.real, math.sqrt(1-1/m.real**2)); B=A.conjugate(); H=(A+B)/2
    D=-B; E=second(D,m,O,R)
    ok('D: góc HDO = góc HBE', ang(H,D,O)-ang(H,B,E))
    X=A+(A-B)*random.uniform(0.2,1.5)  # X trên tia đối tia BA (phía A)
    N=foot(X,m,B); ok('D(2024): BE qua trung điểm XN', col(B,E,(X+N)/2))
    T=(m+H)/2; Xb=second(B,T,O,R); ok('D(w25): DH ⊥ BT', ((D-H)*(T-B).conjugate()).real)
    # B2: I trung điểm KP ⇒ IE tiếp tuyến (O)
    a=P(-1,0); b=P(1,0); h=random.uniform(-0.8,0.8); Hh=P(h,0); c=P(h,math.sqrt(1-h*h)); d=P(h,-math.sqrt(1-h*h))
    th=random.uniform(0.05, math.acos(h)-0.05); e=P(math.cos(th),math.sin(th)); K=inter(a,e,c,d); Pp=inter(b,e,d,c); I=(K+Pp)/2
    ok('B2: IE ⊥ OE', ((I-e)*(e-O).conjugate()).real); ok('B2: HA*HB = HK*HP', abs(Hh-a)*abs(Hh-b)-abs(Hh-K)*abs(Hh-Pp))
