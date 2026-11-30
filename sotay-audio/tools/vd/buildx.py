# Dùng: python3 vd/buildx.py N vd/srcN.txt data.json S E
# srcN.txt: "k|B|F|D|G" ("=" = giữ nguyên dữ liệu cũ), "Hk|nghĩa H mới". Dòng không có trong src: giữ câu + nghĩa, chỉ tạo lại pinyin.
import json,sys,re
sys.path.insert(0,'rd'); from pinyin_vn import convert
N,src,data,S,E=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
src9=open('vd/fix9.py',encoding='utf-8').read(); G=eval(src9[src9.index('G=[')+2:src9.index('\nF={')])
rows={x['k']:x for x in json.load(open(data))}
ov={};H={}
for l in open(src,encoding='utf-8'):
    l=l.rstrip('\n')
    if not l.strip(): continue
    if l.startswith('H'): k,m=l[1:].split('|',1); H[k]=m; continue
    p=l.split('|'); assert len(p)==5,l; ov[int(p[0])]=p[1:]
out={}; chg=0
for k in range(S,E+1):
    x=rows[k]; w=x['w']; b,f,dd,g=x['B'],x['F'],x['D'],x['G']
    if k in ov:
        nb,nf,nd,ng=ov[k]
        if nb!='=': b=nb; chg+=1
        if nd!='=': dd=nd; chg+=1
        if nf!='=': f=nf
        if ng!='=': g=ng
    for s in (b,dd):
        if w not in s: print('NOWORD',k,w,s)
    if not (b and dd and f and g): print('EMPTY',k,w)
    def py(s):
        p=convert(s)
        for a,c in G: p=p.replace(a,c)
        return p
    out[str(k)]=[w,b,py(b),dd,py(dd),f,g]
out['_H']=H
json.dump(out,open(f'vd/v{N}.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print('rows',len(out)-1,'H',len(H),'câu đổi',chg)
