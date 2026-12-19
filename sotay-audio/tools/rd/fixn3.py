# Đợt 13: pinyin soát tay toàn bộ (n3.py.tsv) → ghi đè n3.txt.json + tạo n3.json
import json
d=json.load(open('n3.txt.json'))
M={}
for l in open('n3.py.tsv',encoding='utf-8'):
  l=l.rstrip('\n')
  if not l or l.startswith('#'): continue
  h,p=l.split('\t'); M[h]=p
miss=[]
for k,o in d.items():
  for i,h in enumerate(o['han']):
    if h in M: o['py'][i]=M[h]
    else: miss.append(h)
print('thiếu:',miss)
json.dump(d,open('n3.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('n3.json','w'),ensure_ascii=False)
