import json,sys
from pypinyin import pinyin, Style
src=sys.argv[1:-1]; out_f=sys.argv[-1]
M={l.split('\t')[0]:l.rstrip('\n').split('\t') for l in open('meta_new.tsv')}
W=json.load(open('wpy_new.json'))
out={}
for f in src:
  for k,v in json.load(open(f)).items():
    for p in v[3].split(';'):
      w=p.split('|')[0].strip()
      if w not in W: W[w]=''.join(x[0] for x in pinyin(w,style=Style.TONE))
json.dump(W,open('wpy_new.json','w'),ensure_ascii=False)
for f in src:
  for k,v in json.load(open(f)).items():
    m=M[k]; show='\n'.join(f"{p.split('|')[0].strip()}   {W[p.split('|')[0].strip()]}   –   {p.split('|',1)[1].strip()}" for p in v[3].split(';'))
    out[k]=[k,m[1],m[2],m[3],m[4],'Từ mới']+v+[show]
json.dump(out,open(out_f,'w'),ensure_ascii=False)
print(len(out))
