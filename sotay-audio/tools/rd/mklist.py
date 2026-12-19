import json,sys
sys.path.insert(0,'sotay-audio/tools'); from h import key
idx=set(open('sotay-audio/idx.txt').read().split())
d=json.load(open(sys.argv[1]));out=[];seen=set()
for k,v in d.items():
  L=v[3]
  for t in v[6].split('\n')+[w.split('|')[0].strip() for w in v[9].split(';')]:
    t=t.strip()
    if t and key('L',t) not in idx and t not in seen: seen.add(t);out.append(f'{L}\tL\t{t}')
open(sys.argv[2],'w').write('\n'.join(out)+'\n');print(len(out))
