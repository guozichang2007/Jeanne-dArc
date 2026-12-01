"""灰与旗 · 无 Node 环境下的静态检查
1) 逐文件做词法扫描（跳过字符串/模板/注释/正则），校验括号闭合与字符串是否截断
2) 收集场景 id 与跳转目标，检查是否有指向不存在的场景/结局
3) 收集 P('who') 说话人，检查角色 id 是否在 CHARS 中
"""
import glob
import io
import re
import sys

ROOT = "."


def lex_check(path, src):
    """返回 [(line, msg)]"""
    errs = []
    stack = []  # (char, line)
    i = 0
    n = len(src)
    line = 1
    prev = ""  # 上一个有效 token 的末字符
    pairs = {")": "(", "]": "[", "}": "{"}
    while i < n:
        c = src[i]
        if c == "\n":
            line += 1
            i += 1
            continue
        if c in " \t\r":
            i += 1
            continue
        # 注释
        if c == "/" and i + 1 < n and src[i + 1] == "/":
            while i < n and src[i] != "\n":
                i += 1
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "*":
            i += 2
            while i + 1 < n and not (src[i] == "*" and src[i + 1] == "/"):
                if src[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        # 字符串
        if c in "'\"`":
            q = c
            start = line
            i += 1
            closed = False
            while i < n:
                if src[i] == "\\":
                    i += 2
                    continue
                if src[i] == "\n":
                    if q != "`":
                        break
                    line += 1
                if src[i] == q:
                    closed = True
                    i += 1
                    break
                i += 1
            if not closed:
                errs.append((start, "字符串未闭合（引号 %s）" % q))
            prev = q
            continue
        # 正则字面量
        if c == "/" and (prev == "" or prev in "(,=:[!&|?{};+-*%~^<>" or prev == "r"):
            i += 1
            in_class = False
            closed = False
            while i < n and src[i] != "\n":
                if src[i] == "\\":
                    i += 2
                    continue
                if src[i] == "[":
                    in_class = True
                elif src[i] == "]":
                    in_class = False
                elif src[i] == "/" and not in_class:
                    closed = True
                    i += 1
                    break
                i += 1
            if not closed:
                errs.append((line, "正则字面量未闭合"))
            prev = "/"
            continue
        if c in "([{":
            stack.append((c, line))
            prev = c
            i += 1
            continue
        if c in ")]}":
            if not stack:
                errs.append((line, "多余的右括号 %s" % c))
            else:
                op, oline = stack.pop()
                if op != pairs[c]:
                    errs.append((line, "%s 与第 %d 行的 %s 不匹配" % (c, oline, op)))
            prev = c
            i += 1
            continue
        prev = c
        i += 1
    for op, oline in stack:
        errs.append((oline, "%s 未闭合（到文件末尾）" % op))
    return errs


def main():
    files = sorted(glob.glob("js/*.js") + glob.glob("js/story/*.js"))
    bad = 0
    texts = {}
    for path in files:
        src = io.open(path, encoding="utf-8").read()
        texts[path.replace("\\", "/")] = src
        errs = lex_check(path, src)
        if errs:
            bad += 1
            print("语法可疑：%s" % path)
            for ln, msg in errs[:12]:
                print("   第 %d 行：%s" % (ln, msg))
        else:
            print("OK      %s" % path)
    print("")

    # 场景与跳转
    scenes = {}
    for path, src in texts.items():
        for m in re.finditer(r"\bS\('([\w]+)'", src):
            scenes.setdefault(m.group(1), path)
    dup = {}
    for path, src in texts.items():
        for m in re.finditer(r"\bS\('([\w]+)'", src):
            dup.setdefault(m.group(1), []).append(path)
    for sid, where in dup.items():
        if len(where) > 1:
            print("重复定义场景：%s -> %s" % (sid, ", ".join(where)))

    ends = set(re.findall(r"^\s{2}(end_\w+):\s*\{", texts.get("js/story/endings.js", ""), re.M))
    targets = {}
    for path, src in texts.items():
        for m in re.finditer(r"\b(?:GO|NEXT)\('([\w]+)'\)", src):
            targets.setdefault(m.group(1), set()).add(path)
        for m in re.finditer(r"\bCHAP\([^)]*?'([\w]+)'\s*\)", src):
            targets.setdefault(m.group(1), set()).add(path)
        for m in re.finditer(r"\bEND\('([\w]+)'\)", src):
            targets.setdefault(m.group(1), set()).add(path)
    for t, where in sorted(targets.items()):
        if t not in scenes and t not in ends:
            print("跳转目标不存在：%s（引用自 %s）" % (t, ", ".join(sorted(where))))

    # 每个场景的最后一条控制指令是 CHAP / GO / BRANCH / END，而不是 CH（选项之后必须有出口）
    for path, src in texts.items():
        if not path.endswith(("act0.js", "act1.js", "act2.js", "act3.js", "act4.js",
                              "route_clear.js", "route_damned.js")):
            continue
        marks = [(m.start(), m.group(1)) for m in re.finditer(r"\bS\('([\w]+)'", src)]
        for i, (pos, sid) in enumerate(marks):
            end = marks[i + 1][0] if i + 1 < len(marks) else len(src)
            block = src[pos:end]
            last = None
            for m in re.finditer(r"\b(CHAP|CH|GO|BRANCH|END)\(", block):
                last = m.group(1)
            if last is None:
                print("场景没有终止指令：%s（%s）" % (sid, path))
            elif last == "CH":
                print("场景以选项结尾、没有出口：%s（%s）" % (sid, path))

    # 角色 id
    common = texts.get("js/story/common.js", "")
    chars = set(re.findall(r"^\s{2}([a-z][\w]*):\s*\{", common, re.M))
    used = {}
    for path, src in texts.items():
        if path.endswith("common.js"):
            continue
        for m in re.finditer(r"\b(?:P|SP)\(\s*'([\w]+)'", src):
            used.setdefault(m.group(1), set()).add(path)
    for cid, where in sorted(used.items()):
        if cid not in chars:
            print("未定义角色：%s（引用自 %s）" % (cid, ", ".join(sorted(where))))

    print("")
    print("场景 %d 个，结局 %d 个，角色 %d 个。" % (len(scenes), len(ends), len(chars)))
    print("文件 %d 个，语法可疑 %d 个。" % (len(files), bad))


main()
