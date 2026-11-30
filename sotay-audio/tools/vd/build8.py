import json,sys
sys.path.insert(0,'rd'); from pinyin_vn import convert
d={}; H={}
for l in open('vd/src8.txt',encoding='utf-8'):
    l=l.rstrip('\n')
    if not l: continue
    if l.startswith('H'):
        k,m=l[1:].split('|',1); H[k]=m; continue
    p=l.split('|'); assert len(p)==6,l
    k,w,b,f,dd,g=p
    for s in (b,dd):
        if w not in s: print('NOWORD',k,w,s)
        if len(s)>23: print('LONG',k,len(s),s)
    d[k]=[w,b,convert(b),dd,convert(dd),f,g]
d['_H']=H
json.dump(d,open('vd/v8.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(d)-1,len(H))
