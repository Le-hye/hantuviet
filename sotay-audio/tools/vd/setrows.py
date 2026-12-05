# python3 vd/setrows.py N file : mỗi dòng "k|B|câu|nghĩa" hoặc "k|D|câu|nghĩa" → ghi vào vN.json (tạo pinyin + fixg) và nối vào srcN.txt dạng ghi chú; in pinyin để soát
import json,sys
sys.path.insert(0,'rd'); from pinyin_vn import convert
N,f=sys.argv[1],sys.argv[2]; p=f'vd/v{N}.json'; d=json.load(open(p))
G=eval(open('vd/fixg.py').read())
fx=open('vd/fixx.py',encoding='utf-8').read(); exec(fx[fx.index('R=['):fx.index('fx=f')]); G=R+G
src9=open('vd/fix9.py',encoding='utf-8').read(); G9=eval(src9[src9.index('G=[')+2:src9.index('\nF={')])
for l in open(f,encoding='utf-8'):
    l=l.rstrip('\n')
    if not l.strip(): continue
    k,c,s,m=l.split('|'); v=d[k]; i=1 if c=='B' else 3
    assert v[0] in s,(k,s)
    py=convert(s)
    for a,b in G9+G: py=py.replace(a,b)
    v[i]=s; v[i+1]=py; v[i+4 if i==1 else i+3]=m
    print(k,s,'|',py)
json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
open(f'vd/src{N}.txt','a',encoding='utf-8').write(''.join('#SET '+x for x in open(f,encoding='utf-8')))
