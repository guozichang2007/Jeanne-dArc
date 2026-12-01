"""收集 art.js 的场景键 与 剧本里使用的 bg id，检查是否都能绘制。"""
import glob
import io
import re

art = io.open("js/art.js", encoding="utf-8").read()
keys = set(re.findall(r"SCENES\.(\w+)\s*=\s*function", art))
print("art scenes (%d): %s" % (len(keys), " ".join(sorted(keys))))

used = {}
for path in glob.glob("js/story/*.js"):
    src = io.open(path, encoding="utf-8").read()
    for m in re.finditer(r"\bbg:\s*'(\w+)'", src):
        used.setdefault(m.group(1), set()).add(path.split("\\")[-1])
    for m in re.finditer(r"\bBG\('(\w+)'\)", src):
        used.setdefault(m.group(1), set()).add(path.split("\\")[-1])

print("\nused bg (%d)" % len(used))
for k in sorted(used):
    if k not in keys:
        print("  MISSING in art.js: %s  <- %s" % (k, ",".join(sorted(used[k]))))
print("\nart 中未被使用的场景：")
for k in sorted(keys):
    if k not in used:
        print("  " + k)
