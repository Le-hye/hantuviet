# Đợt 13: pinyin soát tay toàn bộ (b15.py.tsv) → ghi đè b15.txt.json + tạo b15.json
import json
d=json.load(open('b15.txt.json'))
M={}
for l in open('b15.py.tsv',encoding='utf-8'):
  l=l.rstrip('\n')
  if not l or l.startswith('#'): continue
  h,p=l.split('\t'); M[h]=p
miss=[]
for k,o in d.items():
  for i,h in enumerate(o['han']):
    if h in M: o['py'][i]=M[h]
    else: miss.append(h)
print('thiếu:',miss)
json.dump(d,open('b15.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b15.json','w'),ensure_ascii=False)
