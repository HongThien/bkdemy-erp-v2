import math, random, sys
exec(open(__import__('os').path.dirname(__file__)+'/kiem-toa-do.py',encoding='utf-8').read().split("O=P(0,0); R=1")[0])
O=P(0,0); R=1
for k in range(3):
    random.seed(40+k)
    while True:
        t=[random.uniform(0,2*math.pi) for _ in range(3)]; a,b,c=[P(math.cos(x),math.sin(x)) for x in t]
        if all(ang(*p)<89 for p in [(b,a,c),(a,b,c),(a,c,b)]) and abs(a-b)<abs(a-c): break
    d=foot(a,b,c); e=foot(b,a,c); f=foot(c,a,b); K=-a; F=foot(b,a,K); M=(b+c)/2; N=(a+b)/2; I=inter(N,M,d,F)
    ok('A3c7: AB*FI=AF*FM', abs(a-b)*abs(F-I)-abs(a-F)*abs(F-M))
    # E1 câu 5: cách đổi đỉnh đúng nằm ở kiem-toa-do-6.py (trung điểm DF / DE, không phải EF)
    A=P(-1,0); B=P(1,0); h=random.uniform(-0.8,0.8); C=P(h,math.sqrt(1-h*h)); D=P(h,-math.sqrt(1-h*h))
    th=random.uniform(0.05, math.acos(h)-0.05); E=P(math.cos(th),math.sin(th)); Kk=inter(A,E,C,D); Pp=inter(B,E,D,C)
    ok('B2c5: KC*PD=KD*PC', abs(Kk-C)*abs(Pp-D)-abs(Kk-D)*abs(Pp-C))
    hh=-0.5; C2=P(hh,math.sqrt(1-hh*hh)); D2=C2.conjugate(); ok('B1c4: H trung điểm OA ⇒ góc CBD=60', ang(C2,B,D2)-60)
