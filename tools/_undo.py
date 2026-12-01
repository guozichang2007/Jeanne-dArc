"""_undo.py —— 撤销一次错误的插入（把 ', 'ZH'' 还原成 '）

只用于开发期救急：_zh.py 早期版本把中文插在了引号内侧。
"""
import io
import re
import sys

sys.stdout.reconfigure(encoding='utf-8', errors='replace')

PATTERNS = [
    (re.compile(r", '([^']*)''"), "'"),
    (re.compile(r", z: '([^']*)''"), "'"),
    (re.compile(r", hintZ: '([^']*)''"), "'"),
]

for path in sys.argv[1:]:
    src = io.open(path, encoding='utf-8').read()
    total = 0
    for rx, rep in PATTERNS:
        src, n = rx.subn(rep, src)
        total += n
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(src)
    print('%s 还原 %d 处' % (path, total))
