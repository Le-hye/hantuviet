"""Tạo font Kaiti cho trang: font/kai.css + font/k*.woff2 (tách nhỏ, trình duyệt chỉ tải phần có chữ đang hiện).
Chạy lại khi muốn đổi font: pip install fonttools brotli; lấy 2 gói Debian fonts-arphic-gkai00mp, fonts-arphic-ukai
  python3 tools/build-font.py gkai00mp.ttf ukai.ttc
Chữ chính lấy từ AR PL KaitiM GB (cùng dáng với nét viết tập viết), chữ thiếu lấy từ AR PL UKai CN."""
import glob, hashlib, io, os, sys
from collections import Counter
from fontTools import subset
from fontTools.ttLib import TTCollection, TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "font")
EXTRA = [0xB7, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026]  # · — ‘ ’ “ ” …
han = lambda c: 0x2E80 <= c <= 0x9FFF or 0xF900 <= c <= 0xFAFF or 0xFF00 <= c <= 0xFFEF or c >= 0x20000 or c in EXTRA

def gkai(): return TTFont(sys.argv[1])
def ukai(): return next(f for f in TTCollection(sys.argv[2]).fonts if f["name"].getDebugName(4) == "AR PL UKai CN")

used = Counter()
for f in glob.glob(ROOT + "/*.js") + [ROOT + "/index.html"]:
    if "pinyinpro" in f: continue
    used.update(ord(c) for c in open(f, encoding="utf8").read() if han(ord(c)))

def ranges(cs):
    out, cs = [], sorted(cs)
    for c in cs:
        if out and out[-1][1] == c - 1: out[-1][1] = c
        else: out.append([c, c])
    return ",".join(f"U+{a:x}" if a == b else f"U+{a:x}-{b:x}" for a, b in out)

os.makedirs(OUT, exist_ok=True)
for f in glob.glob(OUT + "/k*"): os.remove(f)
css, total = ["/* Tự tạo bởi tools/build-font.py, đừng sửa tay. Giấy phép: ARPHICPL.txt */"], 0

def emit(load, chars):
    global total
    font = load()
    o = subset.Options(flavor="woff2", hinting=False, layout_features=[], name_IDs=[0, 1, 2, 4, 5, 6, 13], notdef_outline=True)
    o.drop_tables += ["EBDT", "EBLC", "EBSC", "vhea", "vmtx", "GSUB", "GPOS"]
    s = subset.Subsetter(o); s.populate(unicodes=chars); s.subset(font)
    font["name"].setName("Subset and converted to WOFF2 for hantuviet, 2027-01-02, by tools/build-font.py", 10, 3, 1, 0x409)
    b = io.BytesIO(); font.flavor = "woff2"; font.save(b); b = b.getvalue(); total += len(b)
    name = f"k{len(css):02d}-{hashlib.sha1(b).hexdigest()[:8]}.woff2"
    open(os.path.join(OUT, name), "wb").write(b)
    css.append(f'@font-face{{font-family:"HTV Kai";font-display:swap;size-adjust:110%;src:url({name}) format("woff2");unicode-range:{ranges(chars)}}}')

have = {c for c in gkai().getBestCmap() if han(c)}
uk = {c for c in ukai().getBestCmap() if han(c)}
punct = [c for c in have if c in EXTRA or 0x3000 <= c <= 0x303F or c >= 0xFF00]
words = [c for c, _ in used.most_common() if c in have and c not in punct]  # chữ hay gặp nằm chung gói đầu
rest = sorted(have - set(words) - set(punct))
first = True
for group in (words, rest):
    for i in range(0, len(group), 200):
        emit(gkai, group[i:i + 200] + (punct if first else [])); first = False
more = sorted((set(used) & uk) - have)
if more: emit(ukai, more)
open(OUT + "/kai.css", "w").write("\n".join(css) + "\n")
print(len(css) - 1, "gói,", total // 1024, "KB,", len(words), "chữ trong app; UKai:", len(more), "; thiếu:", "".join(chr(c) for c in used if c not in have | uk))
