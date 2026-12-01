"""_zh.py —— 给剧本补中文的临时工具（用完可删）

剧本里每句文字的写法：
  N('fr')                  → 追加中文：N('fr', 'zh')
  G / J / TAG / CH('fr',[) → 同上
  P('who','fr')            → P('who','fr','zh')
  CHAP('fr','fr','id')     → 多两个参数：CHAP('fr','zh','fr','zh','id')
  { t:'fr', … }            → 追加 { t:'fr', z:'zh', … }
  { hint:'fr', … }         → 追加 { hint:'fr', hintZ:'zh', … }

用法：
  python tools/_zh.py dump            # 列出每个文件的待译槽位（法语原文）
  python tools/_zh.py apply x.json    # 按顺序插入中文（json: {文件: [中文…]}）
  python tools/_zh.py check           # 打印法语/中文对照，检查对齐
  python tools/_zh.py missing         # 统计仍缺中文的调用
"""
import io
import json
import re
import sys

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

FILES = ['js/story/act0.js', 'js/story/act1.js', 'js/story/act2.js',
         'js/story/act3.js', 'js/story/act4.js', 'js/story/route_clear.js',
         'js/story/route_damned.js']

CALLS = ('N', 'G', 'J', 'P', 'TAG', 'CHAP', 'CH')


def skip_string(src, i):
    q = src[i]
    i += 1
    n = len(src)
    while i < n:
        if src[i] == '\\':
            i += 2
            continue
        if src[i] == q:
            return i + 1
        i += 1
    return n


def parse_args(src, p):
    """p 指向 '('；返回 (参数字面量列表, 结束位置)"""
    n = len(src)
    i = p + 1
    depth = 1
    spans = []
    cur = i
    while i < n:
        ch = src[i]
        if ch in '\'"`':
            i = skip_string(src, i)
            continue
        if ch == '/' and i + 1 < n and src[i + 1] == '/':
            while i < n and src[i] != '\n':
                i += 1
            continue
        if ch == '/' and i + 1 < n and src[i + 1] == '*':
            i += 2
            while i + 1 < n and not (src[i] == '*' and src[i + 1] == '/'):
                i += 1
            i += 2
            continue
        if ch in '([{':
            depth += 1
            i += 1
            continue
        if ch in ')]}':
            depth -= 1
            if depth == 0:
                spans.append((cur, i))
                return classify(src, spans), i + 1
            i += 1
            continue
        if ch == ',' and depth == 1:
            spans.append((cur, i))
            cur = i + 1
            i += 1
            continue
        i += 1
    return [], n


def classify(src, spans):
    out = []
    for a, b in spans:
        raw = src[a:b]
        seg = raw.strip()
        off = a + (len(raw) - len(raw.lstrip()))
        if len(seg) >= 2 and seg[0] == "'" and seg[-1] == "'":
            j = 1
            ok = False
            while j < len(seg):
                if seg[j] == '\\':
                    j += 2
                    continue
                if seg[j] == "'":
                    ok = (j == len(seg) - 1)
                    break
                j += 1
            if ok:
                out.append((off + 1, off + len(seg) - 1, seg[1:-1]))
                continue
        out.append(None)
    return out


def parse_calls(src):
    """返回 [(call, [字面量…])]，只认顶层参数中的纯字符串字面量"""
    out = []
    i, n = 0, len(src)
    while i < n:
        ch = src[i]
        if ch == '/' and i + 1 < n and src[i + 1] == '/':
            while i < n and src[i] != '\n':
                i += 1
            continue
        if ch == '/' and i + 1 < n and src[i + 1] == '*':
            i += 2
            while i + 1 < n and not (src[i] == '*' and src[i + 1] == '/'):
                i += 1
            i += 2
            continue
        if ch in '\'"`':
            i = skip_string(src, i)
            continue
        hit = None
        for name in CALLS:
            if src.startswith(name, i) and (i == 0 or not (src[i - 1].isalnum() or src[i - 1] in '_$')):
                j = i + len(name)
                while j < n and src[j] in ' \t':
                    j += 1
                if j < n and src[j] == '(':
                    hit = (name, j)
                    break
        if not hit:
            i += 1
            continue
        name, p = hit
        args, end = parse_args(src, p)
        out.append((name, args))
        i = p + 1          # 继续向内扫描：选项的 reply 里还有 N/G/P
    return out


def slots_ts(src):
    """选项对象里的 t: / hint: 槽位（已有 z:/hintZ: 的跳过）"""
    out = []
    for m in re.finditer(r"(?<![\w$])(t|hint)\s*:\s*('(?:[^'\\]|\\.)*')", src):
        key = m.group(1)
        lit = m.group(2)
        tail = src[m.end():m.end() + 12]
        if re.match(r"\s*,\s*(z|hintZ)\s*:", tail):
            continue
        start = m.start(2) + 1
        out.append((key, start + len(lit) - 2, lit[1:-1]))
    return out


def gather(path):
    src = io.open(path, encoding='utf-8').read()
    items = []   # (插入位置, 种类, 文本, 调用名)
    for name, args in parse_calls(src):
        filled = {'N': 1, 'G': 1, 'J': 1, 'TAG': 1, 'CH': 1, 'P': 2, 'CHAP': 3}[name]
        if len(args) > filled and args[filled]:
            continue                      # 已有中文，跳过
        want = {'N': [0], 'G': [0], 'J': [0], 'TAG': [0], 'CH': [0], 'P': [1], 'CHAP': [0, 1]}[name]
        for idx in want:
            if idx < len(args) and args[idx]:
                s, e, txt = args[idx]
                items.append((e + 1, 'lit', txt, name))
    for key, pos, txt in slots_ts(src):
        items.append((pos + 1, key, txt, key))
    items.sort(key=lambda x: x[0])
    return src, items


def cmd_dump(only=None):
    for path in FILES:
        if only and only not in path:
            continue
        src, items = gather(path)
        print('===== %s  %d 槽' % (path, len(items)))
        for k, (pos, kind, txt, call) in enumerate(items, 1):
            print('%3d %-5s %s' % (k, call, txt))


def cmd_apply(json_path):
    raw = io.open(json_path, encoding='utf-8').read()
    data = json.JSONDecoder().raw_decode(raw.lstrip())[0]
    for path in FILES:
        if path not in data:
            print('跳过 %s（无中文）' % path)
            continue
        zh = data[path]
        src, items = gather(path)
        if len(zh) != len(items):
            print('!! %s 中文 %d 条 / 槽位 %d 个，未写入' % (path, len(zh), len(items)))
            continue
        for (pos, kind, txt, call), z in reversed(list(zip(items, zh))):
            if not z:
                continue
            esc = z.replace('\\', '\\\\').replace("'", "\\'")
            if kind == 'lit':
                ins = ", '" + esc + "'"
            elif kind == 't':
                ins = ", z: '" + esc + "'"
            else:
                ins = ", hintZ: '" + esc + "'"
            src = src[:pos] + ins + src[pos:]
        # 回写（保持原编码与行尾）
        with io.open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(src)
        print('写入 %s（%d 条）' % (path, len(zh)))


def cmd_check(out=None):
    buf = []

    def w(s):
        buf.append(s)
    for path in FILES:
        src = io.open(path, encoding='utf-8').read()
        pairs = []
        for name, args in parse_calls(src):
            if name in ('N', 'G', 'J', 'TAG', 'CH'):
                pairs.append((args[0][2] if args and args[0] else '',
                              args[1][2] if len(args) > 1 and args[1] else '—— 缺中文 ——'))
            elif name == 'P':
                pairs.append((args[1][2] if len(args) > 1 and args[1] else '',
                              args[2][2] if len(args) > 2 and args[2] else '—— 缺中文 ——'))
            elif name == 'CHAP':
                for a, b in ((0, 1), (2, 3)):
                    pairs.append((args[a][2] if len(args) > a and args[a] else '',
                                  args[b][2] if len(args) > b and args[b] else '—— 缺中文 ——'))
        for m in re.finditer(r"\bt\s*:\s*('(?:[^'\\]|\\.)*')\s*,\s*z\s*:\s*('(?:[^'\\]|\\.)*')", src):
            pairs.append((m.group(1)[1:-1], m.group(2)[1:-1]))
        w('===== %s  对照 %d 组' % (path, len(pairs)))
        for fr, zh in pairs:
            w('  FR %s' % fr)
            w('  ZH %s' % zh)
    text = '\n'.join(buf) + '\n'
    if out:
        with io.open(out, 'w', encoding='utf-8', newline='') as f:
            f.write(text)
        print('已写入 %s（%d 行）' % (out, len(buf)))
    else:
        print(text)


def cmd_missing():
    total = 0
    for path in FILES:
        src = io.open(path, encoding='utf-8').read()
        n = 0
        for name, args in parse_calls(src):
            need = {'N': 2, 'G': 2, 'J': 2, 'TAG': 2, 'CH': 2, 'P': 3, 'CHAP': 4}[name]
            if len([a for a in args if a]) < need:
                n += 1
        if n:
            print('%-24s 缺中文的调用 %d 处' % (path, n))
        total += n
    print('合计缺中文 %d 处' % total)


def cmd_dumpfiles(outdir):
    import os
    if not os.path.isdir(outdir):
        os.makedirs(outdir)
    for path in FILES:
        src, items = gather(path)
        lines = ['===== %s  %d 槽' % (path, len(items))]
        for k, (pos, kind, txt, call) in enumerate(items, 1):
            lines.append('%3d %-5s %s' % (k, call, txt))
        name = os.path.splitext(os.path.basename(path))[0] + '.txt'
        with io.open(os.path.join(outdir, name), 'w', encoding='utf-8', newline='') as f:
            f.write('\n'.join(lines) + '\n')
        print('%s  %d 槽' % (name, len(items)))


def cmd_names():
    from collections import Counter
    for path in FILES:
        src = io.open(path, encoding='utf-8').read()
        c = Counter(name for name, args in parse_calls(src))
        print('%-24s %s  CHAP=%d' % (path, c, src.count('CHAP(')))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'dump'
    if cmd == 'dump':
        cmd_dump(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == 'dumpfiles':
        cmd_dumpfiles(sys.argv[2])
    elif cmd == 'apply':
        cmd_apply(sys.argv[2])
    elif cmd == 'check':
        cmd_check(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == 'missing':
        cmd_missing()
    elif cmd == 'names':
        cmd_names()
    else:
        print(__doc__)
