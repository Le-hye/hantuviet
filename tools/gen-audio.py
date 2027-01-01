#!/usr/bin/env python3
"""Thu giọng cho các từ/câu trang chưa có ghi âm: nam 云扬, nữ 晓晓, tốc độ -8%.
  pip install edge-tts      (cần ffmpeg và mạng tới speech.platform.bing.com)
  python3 tools/gen-audio.py DANH_SACH.json [số luồng]     DANH_SACH = [["L"|"M", "câu"], …]
Ghi audio/<mã>.mp3 rồi cập nhật audm.js. Chạy lại thì chỉ thu phần còn thiếu.
Mã = fnv(câu); nếu câu đã có ghi âm giọng kia thì mã = fnv("M|câu") / fnv("L|câu"). Xong chạy node tools/build-audio.js."""
import asyncio, json, os, re, ssl, sys, time
import edge_tts, edge_tts.communicate as _c
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
VOICE = {"M": "zh-CN-YunyangNeural", "L": "zh-CN-XiaoxiaoNeural"}
ca = os.path.expanduser("~/.ccr/ca-bundle.crt")
if os.path.exists(ca): _c._SSL_CTX = ssl.create_default_context(cafile=ca)
# Chữ đơn máy tự đọc sai so với pinyin trong bài → đưa chữ đồng âm cho máy đọc
READ = {"长": "常", "教": "交", "将": "江", "数": "树", "只": "纸"}
TRIM = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"

def fnv(s):
    x = 0x811C9DC5
    for b in s.encode(): x = ((x ^ b) * 0x01000193) & 0xFFFFFFFF
    return f"{x:08x}"

path = os.path.join(ROOT, "audm.js"); src = open(path, encoding="utf-8").read()
m = re.search(r"window\.AUDM=(\{.*?\})", src, re.S); A = json.loads(m[1])
todo, plan = [], {}
for who, t in json.load(open(sys.argv[1], encoding="utf-8")):
    k = fnv(t); have = A.get(k) or plan.get(k)
    if have == who: continue
    if have: k = fnv(who + "|" + t)
    if k in A or k in plan: continue
    plan[k] = who; todo.append((k, who, t))
ok, fail, t0 = {}, [], time.time()

async def one(k, who, t, sem):
    async with sem:
        out = os.path.join(ROOT, "audio", k + ".mp3"); raw = out + ".raw"
        if not os.path.exists(out):
            for a in range(5):
                try:
                    await edge_tts.Communicate(READ.get(t, t), VOICE[who], rate="-8%", proxy=os.environ.get("HTTPS_PROXY")).save(raw)
                    if os.path.getsize(raw) > 500: break
                except Exception as e: err = e; await asyncio.sleep(2 + 3 * a)
            else: fail.append((who, t)); return
            p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", TRIM, "-ac", "1", "-ar", "24000", "-b:a", "24k", "-f", "mp3", out + ".tmp")
            rc = await p.wait(); os.remove(raw)
            if rc or os.path.getsize(out + ".tmp") < 300: fail.append((who, t)); return
            os.replace(out + ".tmp", out)
        ok[k] = who
        if len(ok) % 500 == 0: print(f"{len(ok)}/{len(todo)} lỗi {len(fail)} {time.time()-t0:.0f}s", flush=True)

async def main():
    sem = asyncio.Semaphore(int(sys.argv[2]) if len(sys.argv) > 2 else 10)
    await asyncio.gather(*[one(*x, sem) for x in todo])
print("cần thu", len(todo), flush=True); asyncio.run(main())
A.update(ok)
open(path, "w", encoding="utf-8").write(src[:m.start(1)] + json.dumps(A, separators=(",", ":")) + src[m.end(1):])
print(f"xong {len(ok)}, lỗi {len(fail)}, {time.time()-t0:.0f}s", fail[:5])
