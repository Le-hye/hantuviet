import json,sys,os,re,subprocess
for N in map(int,sys.argv[1:]):
    d=json.load(open(f'vd/v{N}.json')); ks=[k for k in d if k!='_H']
    S=2601+200*(N-14); E=min(S+199,13257)
    data={x['k']:x for x in json.load(open(f'/home/claude/vdwork/data{N}.json'))}
    bad=[k for k in ks if not all(d[k][i].strip() for i in range(7)) or d[k][0] not in d[k][1] or d[k][0] not in d[k][3] or d[k][0]!=data[int(k)]['w'] or d[k][1]==d[k][3]]
    lng=[k for k in ks for i in (1,3) if len(re.sub(r'[，。！？、：；“”‘’《》（）,.!?\s]','',d[k][i]))>30]
    chg=sum((d[k][1]!=data[int(k)]['B'])+(d[k][3]!=data[int(k)]['D']) for k in ks)
    dup=subprocess.run(['python3','vd/dupcheck.py',str(N)],capture_output=True,text=True).stdout.strip()
    print(N,len(ks)==E-S+1 and min(map(int,ks))==S and max(map(int,ks))==E,'bad',bad,'long',lng,'H',len(d['_H']),'chg',chg,'DUP' if dup else '')
    if dup: print(dup)
