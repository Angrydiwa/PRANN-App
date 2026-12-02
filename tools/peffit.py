import sys, site, json, itertools
sys.path.append(site.getusersitepackages())
import fitz
d = fitz.open(sys.argv[1])
data = {"M": {}, "F": {}}
for i, p in enumerate(d):
    toks = p.get_text().split()
    text = p.get_text()
    sex = "F" if "หญิง" in text else "M"
    # heights: run of even numbers starting at 150
    s = toks.index("150")
    hs = [150]
    j = s + 1
    while j < len(toks) and toks[j].isdigit() and int(toks[j]) == hs[-1] + 2:
        hs.append(int(toks[j])); j += 1
    n = len(hs); rest = toks[j:]
    k = 0
    while k + n < len(rest) + 0 and rest[k].isdigit():
        age = int(rest[k]); vals = [int(x) for x in rest[k+1:k+1+n]]
        if len(vals) < n: break
        for h, v in zip(hs, vals): data[sex][(age, h)] = v
        k += n + 1

def solve(M, y):
    n=len(M[0]); A=[[sum(r[i]*r[j] for r in M) for j in range(n)]+[sum(r[i]*v for r,v in zip(M,y))] for i in range(n)]
    for c in range(n):
        piv=max(range(c,n),key=lambda r:abs(A[r][c])); A[c],A[piv]=A[piv],A[c]
        for r in range(n):
            if r!=c and A[c][c]:
                f=A[r][c]/A[c][c]; A[r]=[u-f*w for u,w in zip(A[r],A[c])]
    return [A[i][n]/A[i][i] for i in range(n)]
F={"A":lambda a,h:a,"H":lambda a,h:h,"A2":lambda a,h:a*a/100,"H2":lambda a,h:h*h/100,"AH":lambda a,h:a*h/100,"A2H":lambda a,h:a*a*h/10000,"AH2":lambda a,h:a*h*h/10000}
SC={"A":1,"H":1,"A2":0.01,"H2":0.01,"AH":0.01,"A2H":0.0001,"AH2":0.0001}
for sex,t in data.items():
    ages=sorted({a for a,h in t}); hs=sorted({h for a,h in t})
    print(sex,"ages",ages[0],ages[-1],len(ages),"heights",hs[0],hs[-1],"cells",len(t))
    keys=list(t); y=[t[k] for k in keys]; found=None
    for r in range(2,7):
        for combo in itertools.combinations(list(F),r):
            M=[[1.0]+[F[c](a,h) for c in combo] for a,h in keys]
            co=solve(M,y); err=max(abs(sum(u*w for u,w in zip(co,row))-v) for row,v in zip(M,y))
            if err<1.2 and (found is None or err<found[0]): found=(err,combo,co)
        if found: break
    if found:
        err,combo,co=found
        real=[co[0]]+[c*SC[k] for c,k in zip(co[1:],combo)]
        print(" terms",("1",)+combo,"max abs error %.3f"%err); print(" coef",["%.9g"%c for c in real])
    else: print(" no model within 1.2")
    for k in [(20,150),(30,170),(50,160),(70,156)]: print("  table",k,t.get(k))
json.dump({s: [[a, h, v] for (a, h), v in t.items()] for s, t in data.items()}, open("pef_table.json", "w"))
