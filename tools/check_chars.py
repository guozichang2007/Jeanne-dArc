"""交叉检查：剧本里用到的角色 id（chars / P / 立绘指令）
是否都在 js/art.js 的 PAL / SPEC 表里，顺便列出没被用到的表项。
用法：python tools/check_chars.py
"""
import glob
import io
import re

art = io.open("js/art.js", encoding="utf-8").read()

pal = set(re.findall(r"^\s{4}(\w+):\s*\{[^}]*body:", art, re.M))
spec = set(re.findall(r"^\s{4}(\w+):\s*\{[^}]*gownTop:", art, re.M))

used = {}


def add(name, path):
    name = (name or "").strip()
    if name:
        used.setdefault(name, set()).add(path.split("\\")[-1].split("/")[-1])


for path in glob.glob("js/story/*.js"):
    src = io.open(path, encoding="utf-8").read()
    # chars: [ { id: '...' }, ... ]
    for m in re.finditer(r"\bchars:\s*\[(.*?)\]", src, re.S):
        for cid in re.findall(r"id:\s*'([^']+)'", m.group(1)):
            add(cid, path)
    # P('name', ...) / N 之外的说话人
    for m in re.finditer(r"\bP\(\s*'([^']+)'", src):
        add(m.group(1), path)
    # CHAR('name', ...) 一类的立绘指令
    for m in re.finditer(r"\bCHAR\(\s*'([^']+)'", src):
        add(m.group(1), path)

print("PAL  %d：%s" % (len(pal), " ".join(sorted(pal))))
print("SPEC %d：%s" % (len(spec), " ".join(sorted(spec))))

# common.js 的 CHARS 表把 char id 映射到 sprite（engine 里 Art.drawSprite(cv, sprite)）
common = io.open("js/story/common.js", encoding="utf-8").read()
chmap = dict(re.findall(r"^\s*(\w+):\s*\{[^}]*sprite:\s*'([^']+)'", common, re.M))
print("CHARS %d" % len(chmap))

print("\n剧本里用到但 art.js 没有：")
missing = sorted(set(used) - spec - pal)
for k in missing:
    print("  MISSING: %s  <- %s" % (k, ",".join(sorted(used[k]))))
if not missing:
    print("  无")

print("\nCHARS 映射的 sprite 不在 SPEC/PAL 里：")
badmap = sorted(k for k, v in chmap.items() if v not in spec or v not in pal)
for k in badmap:
    print("  BAD sprite: %s -> %s" % (k, chmap[k]))
if not badmap:
    print("  无")
missing = missing + badmap

print("\nart.js 有但剧本没直接用到的（可能是旁白/人群）：")
for k in sorted((spec | pal) - set(used)):
    print("  " + k)

raise SystemExit(1 if missing else 0)
