"""用 esprima 解析所有 js 文件，输出语法错误报告（无 Node 环境时的替代检查）。"""
import glob
import io
import sys

try:
    import esprima
except ImportError:
    print("NO_ESPRIMA")
    sys.exit(2)

files = sorted(glob.glob("js/*.js", recursive=True) + glob.glob("js/story/*.js", recursive=True))
ok = 0
for path in files:
    src = io.open(path, encoding="utf-8").read()
    try:
        esprima.parseScript(src)
        ok += 1
        print("OK   " + path)
    except Exception as e:
        print("FAIL " + path + " -> " + str(e))
print("---- %d/%d parsed ----" % (ok, len(files)))
