# Đợt 13: pinyin soát tay toàn bộ (b14.py.tsv) → ghi đè b14.txt.json + tạo b14.json
import json
d=json.load(open('b14.txt.json'))
M={}
for l in open('b14.py.tsv',encoding='utf-8'):
  l=l.rstrip('\n')
  if not l or l.startswith('#'): continue
  h,p=l.split('\t'); M[h]=p
miss=[]
for k,o in d.items():
  for i,h in enumerate(o['han']):
    if h in M: o['py'][i]=M[h]
    else: miss.append(h)
print('thiếu:',miss)
json.dump(d,open('b14.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b14.json','w'),ensure_ascii=False)
