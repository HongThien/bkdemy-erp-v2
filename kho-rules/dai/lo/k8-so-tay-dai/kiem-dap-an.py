# Kiểm đáp án trong kho của các câu "phân tích thành nhân tử" và "tìm x" trong chup.json (Sổ tay Đại số 8, 14/12).
# So đa thức đề bài với đáp án (khai triển rồi trừ), giải lại phương trình rồi so tập nghiệm. Chỉ đọc tệp, không đụng DB.
#   python kho-rules/dai/lo/k8-so-tay-dai/kiem-dap-an.py kho-rules/dai/lo/k8-so-tay-dai/chup.json
import json, re, sys
from sympy import expand, simplify, solve, Symbol, Rational, nsimplify, S
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor
T = standard_transformations + (implicit_multiplication_application, convert_xor)
d = json.load(open(sys.argv[1], encoding='utf-8'))
def frac(s):
    # \dfrac{a}{b} → ((a)/(b)), lồng nhau
    while True:
        m = re.search(r'\\[dt]?frac', s)
        if not m: return s
        i = m.end(); parts = []
        for _ in range(2):
            assert s[i] == '{', s
            dep = 0; j = i
            while True:
                if s[j] == '{': dep += 1
                elif s[j] == '}':
                    dep -= 1
                    if dep == 0: break
                j += 1
            parts.append(s[i+1:j]); i = j + 1
        s = s[:m.start()] + '((' + parts[0] + ')/(' + parts[1] + '))' + s[i:]
def tex(s):
    s = s.replace('\\left', '').replace('\\right', '').replace('\\cdot', '*').replace('\\,', '').replace('\\ ', '').replace('−', '-')
    s = frac(s)
    s = re.sub(r'\^\{([^{}]*)\}', r'^(\1)', s)
    s = s.replace('{', '(').replace('}', ')').replace('[', '(').replace(']', ')')
    s = re.sub(r'(?<=[\dA-Za-z\)])\.(?=[\(A-Za-z])', '*', s)
    s = s.replace(',', '.') if re.fullmatch(r'-?\d+,\d+', s.strip()) else s
    return s
def P(s):
    return parse_expr(tex(s), transformations=T)
def da(c):
    x = c.get('ds')
    if x is None: return ''
    return x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)
ok = sai = bo = 0
for c in d['cau']:
    ma = c['id'] + ' ' + c['ma']; nd = c.get('nd') or ''; a = da(c).strip()
    if not a or c.get('loai') == 'trac_nghiem': continue
    try:
        if re.search(r'[Pp]hân tích', nd):
            ex = re.findall(r'\$([^$]+)\$', nd)
            if not ex: bo += 1; continue
            e = ex[0]; e = e.split('=')[-1] if re.match(r'^[A-Z]\s*=', e.strip()) else e
            if '=' in e: e = e.split('=')[0]
            aa = a.strip().strip('$')
            df = expand(P(e) - P(aa))
            if df == 0: ok += 1
            else: sai += 1; print('SAI-PT', ma, '|', e, '| ĐS', aa, '| đúng:', __import__('sympy').factor(P(e)))
        elif re.search(r'Tìm\s*\$?x\$?', nd) and nd.count('$') >= 2 and 'x' in nd and not re.search(r'[yz]', re.sub(r'\\[a-z]+', '', ' '.join(re.findall(r'\$([^$]+)\$', nd)))):
            eqs = [e for e in re.findall(r'\$([^$]+)\$', nd) if '=' in e]
            if not eqs: bo += 1; continue
            l, r = eqs[0].split('=')[:2]
            x = Symbol('x')
            ng = set(solve(P(l) - P(r), x))
            ng = {n for n in ng if n.is_real}
            nums = set()
            a2 = a.replace('$', '').replace('{', ' { ').replace('}', ' } ')
            a2 = frac(a.replace('$', ''))
            for t in re.split(r'[;]|(?<!\d),(?!\d)|\s+hoặc\s+', re.sub(r'x\s*=', '', a2).strip('{} ')):
                t = t.strip().strip('{}').strip()
                if not t: continue
                t = t.replace(',', '.')
                nums.add(nsimplify(parse_expr(t.replace('{','(').replace('}',')'), transformations=T)))
            if ng == nums: ok += 1
            else: sai += 1; print('SAI-TX', ma, '|', eqs[0], '| ĐS', a, '| đúng:', sorted(ng))
        else: bo += 1
    except Exception as ex_:
        bo += 1; print('KHÔNG-KIỂM', ma, '|', nd[:70].replace('\n', ' '), '| ĐS', a[:40], '|', str(ex_)[:60])
print('khớp', ok, '· sai', sai, '· không kiểm', bo)
