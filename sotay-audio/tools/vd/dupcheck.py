# Dùng: python3 vd/dupcheck.py N  — liệt kê câu trong vN.json đã dùng ở dòng khác (mọi v*.json); giữ lần xuất hiện ở số dòng nhỏ nhất.
import json,sys,glob,re
N=int(sys.argv[1]); D={}
for f in glob.glob('vd/v*.json'):
    d=json.load(open(f))
    for k,v in d.items():
        if k=='_H': continue
        for i in (1,3): D.setdefault(v[i],set()).add((int(k),i))
me=json.load(open(f'vd/v{N}.json'))
for k,v in me.items():
    if k=='_H': continue
    for i in (1,3):
        L=sorted(D[v[i]])
        if len(L)>1 and L[0]!=(int(k),i): print('DUP',k,v[0],'BD'[i//2],v[i],'| đã dùng ở',L[0][0])
