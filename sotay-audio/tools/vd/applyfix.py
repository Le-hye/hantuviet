# python3 vd/applyfix.py N : áp vd/fixg.py (chung) + vd/fixN_rows.py (theo dòng), in MISS và âm tiết dài
import json,sys,os,re
N=sys.argv[1]; p=f'vd/v{N}.json'; d=json.load(open(p))
G=eval(open('vd/fixg.py').read()); fx=f'vd/fix{N}_rows.py'; F=eval(open(fx).read()) if os.path.exists(fx) else {}
for k,v in d.items():
  if k=='_H': continue
  for i in (2,4):
    for a,b in G: v[i]=v[i].replace(a,b)
for k,L in F.items():
  v=d[k]
  for a,b in L:
    if a in v[2] or a in v[4]: v[2]=v[2].replace(a,b); v[4]=v[4].replace(a,b)
    else: print('MISS',k,a)
json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
for k,v in d.items():
  if k=='_H': continue
  for i in (2,4):
    for w in re.findall(r"[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü']+",v[i]):
      if len(w)>=12: print('LONG',k,w)
