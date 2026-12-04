# -*- coding: utf-8 -*-
"""tools/check_chess.py —— 国际象棋「一步杀」题目的自检工具（纯 Python，不需要 node）

做三件事：
  1) 复现棋谱：把 SAN 着法串走成局面，打印 FEN —— 用来生成 js/battle.js 里的题目，
     这样题面的子力位置不是靠手抄，而是由程序从真实棋谱走出来。
  2) 验题：对 battle.js 里每道题，检查 FEN 是否合法（双方各一个王、王不在被将军的
     一方、兵不在第一/第八横线），并枚举白方所有「一步将杀」的着法。
  3) 对答案：题目里写的 mate 必须真的落在那一步杀里；若一步杀不止一种，会提示
     （游戏内任意一条将杀着法都判对，不会因为「和标准答案写法不同」而误判）。

用法：
    python tools/check_chess.py                     # 校验 js/battle.js 里的全部题目
    python tools/check_chess.py --replay "e4 e5 Nf3"
    python tools/check_chess.py --probe "7k/8/6P1/8/8/3Q4/8/6K1 w - - 0 1"
"""
import io
import re
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

FILES = "abcdefgh"
KNIGHT = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]
KING = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
DIAG = [(-1, -1), (-1, 1), (1, -1), (1, 1)]
ORTH = [(-1, 0), (1, 0), (0, -1), (0, 1)]
START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"


# ----------------------------------------------------------------- 基础
def other(c):
    return "b" if c == "w" else "w"


def inb(r, f):
    return 0 <= r < 8 and 0 <= f < 8


def sq_name(r, f):
    return FILES[f] + str(8 - r)


def owned(p, color):
    if p == ".":
        return False
    return (p.isupper() and color == "w") or (p.islower() and color == "b")


def parse_fen(fen):
    parts = fen.split()
    rows = parts[0].split("/")
    if len(rows) != 8:
        raise ValueError("FEN 必须正好 8 行：%s" % fen)
    board = []
    for row in rows:
        line = []
        for ch in row:
            if ch.isdigit():
                line.extend(["."] * int(ch))
            elif ch in "prnbqkPRNBQK":
                line.append(ch)
            else:
                raise ValueError("FEN 里有非法字符 %r：%s" % (ch, fen))
        if len(line) != 8:
            raise ValueError("FEN 第 %d 行宽度不是 8：%s" % (len(board) + 1, fen))
        board.append(line)
    return {
        "b": board,
        "turn": parts[1] if len(parts) > 1 else "w",
        "cas": parts[2] if len(parts) > 2 else "-",
        "ep": parts[3] if len(parts) > 3 else "-",
    }


def to_fen(pos):
    rows = []
    for r in range(8):
        s, n = "", 0
        for f in range(8):
            p = pos["b"][r][f]
            if p == ".":
                n += 1
            else:
                if n:
                    s += str(n)
                    n = 0
                s += p
        if n:
            s += str(n)
        rows.append(s)
    return "%s %s %s %s 0 1" % ("/".join(rows), pos["turn"], pos["cas"] or "-", pos["ep"] or "-")


# ----------------------------------------------------------------- 走法生成
def _add(out, mv, captures_only):
    if captures_only and mv[4] is None:
        return
    out.append(mv)


def gen_moves(pos, color=None, captures_only=False):
    """伪合法着法（可能把自己的王送掉），promo 为 None 或 q/r/b/n/ep。"""
    b = pos["b"]
    color = color or pos["turn"]
    out = []
    for r in range(8):
        for f in range(8):
            p = b[r][f]
            if not owned(p, color):
                continue
            k = p.lower()
            if k == "p":
                d = -1 if color == "w" else 1
                start_rank = 6 if color == "w" else 1
                last = 0 if color == "w" else 7
                tr = r + d
                if inb(tr, f) and b[tr][f] == ".":
                    if tr == last:
                        for pr in ("q", "r", "b", "n"):
                            _add(out, (r, f, tr, f, pr), captures_only)
                    else:
                        _add(out, (r, f, tr, f, None), captures_only)
                        tr2 = r + 2 * d
                        if r == start_rank and b[tr2][f] == ".":
                            _add(out, (r, f, tr2, f, None), captures_only)
                for df in (-1, 1):
                    tf = f + df
                    if not inb(tr, tf):
                        continue
                    q = b[tr][tf]
                    if q != "." and not owned(q, color):
                        if tr == last:
                            for pr in ("q", "r", "b", "n"):
                                _add(out, (r, f, tr, tf, pr), captures_only)
                        else:
                            _add(out, (r, f, tr, tf, None), captures_only)
                    elif pos["ep"] != "-" and sq_name(tr, tf) == pos["ep"]:
                        out.append((r, f, tr, tf, "ep"))
            elif k == "n":
                for dr, df in KNIGHT:
                    tr, tf = r + dr, f + df
                    if inb(tr, tf) and not owned(b[tr][tf], color):
                        _add(out, (r, f, tr, tf, None), captures_only)
            elif k == "k":
                for dr, df in KING:
                    tr, tf = r + dr, f + df
                    if inb(tr, tf) and not owned(b[tr][tf], color):
                        _add(out, (r, f, tr, tf, None), captures_only)
                # 王车易位（只有 FEN 里写了易位权才生成）
                if not captures_only:
                    out.extend(_castle(pos, color, r, f))
            else:
                dirs = []
                if k in "bq":
                    dirs += DIAG
                if k in "rq":
                    dirs += ORTH
                for dr, df in dirs:
                    tr, tf = r + dr, f + df
                    while inb(tr, tf):
                        q = b[tr][tf]
                        if q == ".":
                            _add(out, (r, f, tr, tf, None), captures_only)
                        else:
                            if not owned(q, color):
                                _add(out, (r, f, tr, tf, None), captures_only)
                            break
                        tr += dr
                        tf += df
    return out


def _castle(pos, color, r, f):
    b, cas = pos["b"], pos["cas"] or "-"
    if b[r][f].lower() != "k":
        return []
    out = []
    if color == "w" and (r, f) == (7, 4):
        if "K" in cas and b[7][5] == "." and b[7][6] == "." and b[7][7] == "R":
            if not attacked(pos, 7, 4, "b") and not attacked(pos, 7, 5, "b"):
                out.append((7, 4, 7, 6, None))
        if "Q" in cas and b[7][3] == "." and b[7][2] == "." and b[7][1] == "." and b[7][0] == "R":
            if not attacked(pos, 7, 4, "b") and not attacked(pos, 7, 3, "b"):
                out.append((7, 4, 7, 2, None))
    if color == "b" and (r, f) == (0, 4):
        if "k" in cas and b[0][5] == "." and b[0][6] == "." and b[0][7] == "r":
            if not attacked(pos, 0, 4, "w") and not attacked(pos, 0, 5, "w"):
                out.append((0, 4, 0, 6, None))
        if "q" in cas and b[0][3] == "." and b[0][2] == "." and b[0][1] == "." and b[0][0] == "r":
            if not attacked(pos, 0, 4, "w") and not attacked(pos, 0, 3, "w"):
                out.append((0, 4, 0, 2, None))
    return out


def attacked(pos, r, f, by):
    b = pos["b"]
    d = 1 if by == "w" else -1          # 白兵在下方，朝上吃
    for df in (-1, 1):
        pr, pf = r + d, f + df
        if inb(pr, pf):
            p = b[pr][pf]
            if p != "." and owned(p, by) and p.lower() == "p":
                return True
    for dr, df in KNIGHT:
        tr, tf = r + dr, f + df
        if inb(tr, tf):
            p = b[tr][tf]
            if p != "." and owned(p, by) and p.lower() == "n":
                return True
    for dr, df in KING:
        tr, tf = r + dr, f + df
        if inb(tr, tf):
            p = b[tr][tf]
            if p != "." and owned(p, by) and p.lower() == "k":
                return True
    for dirs, kinds in ((DIAG, "bq"), (ORTH, "rq")):
        for dr, df in dirs:
            tr, tf = r + dr, f + df
            while inb(tr, tf):
                p = b[tr][tf]
                if p != ".":
                    if owned(p, by) and p.lower() in kinds:
                        return True
                    break
                tr += dr
                tf += df
    return False


def king_sq(pos, color):
    for r in range(8):
        for f in range(8):
            p = pos["b"][r][f]
            if p != "." and p.lower() == "k" and owned(p, color):
                return (r, f)
    return None


def in_check(pos, color):
    ks = king_sq(pos, color)
    if ks is None:
        return False
    return attacked(pos, ks[0], ks[1], other(color))


def make(pos, mv):
    b = [row[:] for row in pos["b"]]
    fr, ff, tr, tf, promo = mv
    p = b[fr][ff]
    color = "w" if p.isupper() else "b"
    b[fr][ff] = "."
    if promo == "ep":
        b[fr][tf] = "."
        b[tr][tf] = p
    elif promo in ("q", "r", "b", "n"):
        b[tr][tf] = promo.upper() if color == "w" else promo
    else:
        b[tr][tf] = p
    if p.lower() == "k" and abs(tf - ff) == 2:
        if tf > ff:
            b[tr][5] = b[tr][7]
            b[tr][7] = "."
        else:
            b[tr][3] = b[tr][0]
            b[tr][0] = "."
    cas = (pos["cas"] or "-").replace("-", "")

    def drop(ch):
        nonlocal cas
        cas = cas.replace(ch, "")

    if p.lower() == "k":
        for ch in ("K", "Q") if color == "w" else ("k", "q"):
            drop(ch)
    if p.lower() == "r":
        for sq, ch in (((7, 7), "K"), ((7, 0), "Q"), ((0, 7), "k"), ((0, 0), "q")):
            if (fr, ff) == sq:
                drop(ch)
    for sq, ch in (((7, 7), "K"), ((7, 0), "Q"), ((0, 7), "k"), ((0, 0), "q")):
        if (tr, tf) == sq:
            drop(ch)
    ep = "-"
    if p.lower() == "p" and abs(tr - fr) == 2:
        ep = sq_name((fr + tr) // 2, ff)
    return {"b": b, "turn": other(pos["turn"]), "cas": cas or "-", "ep": ep}


def legal_moves(pos):
    color = pos["turn"]
    out = []
    for mv in gen_moves(pos):
        if not in_check(make(pos, mv), color):
            out.append(mv)
    return out


def is_mate(pos):
    """轮到走棋的一方已经被将死。"""
    return in_check(pos, pos["turn"]) and not legal_moves(pos)


# ----------------------------------------------------------------- SAN
def _san_base(pos, mv):
    fr, ff, tr, tf, promo = mv
    b = pos["b"]
    p = b[fr][ff]
    k = p.lower()
    if k == "k" and abs(tf - ff) == 2:
        return "O-O" if tf > ff else "O-O-O"
    cap = b[tr][tf] != "." or promo == "ep"
    s = ""
    if k == "p":
        if cap:
            s += FILES[ff] + "x"
        s += sq_name(tr, tf)
        if promo in ("q", "r", "b", "n"):
            s += "=" + promo.upper()
    else:
        s += k.upper()
        same = [m for m in legal_moves(pos)
                if m[2] == tr and m[3] == tf and b[m[0]][m[1]].lower() == k
                and not (m[0] == fr and m[1] == ff)]
        if same:
            if not any(m[1] == ff for m in same):
                s += FILES[ff]
            elif not any(m[0] == fr for m in same):
                s += str(8 - fr)
            else:
                s += FILES[ff] + str(8 - fr)
        if cap:
            s += "x"
        s += sq_name(tr, tf)
    return s


def move_san(pos, mv):
    s = _san_base(pos, mv)
    np = make(pos, mv)
    if in_check(np, np["turn"]):
        s += "#" if is_mate(np) else "+"
    return s


def parse_san(pos, san):
    want = san.replace("++", "+").strip().rstrip("!?")
    for mv in legal_moves(pos):
        if move_san(pos, mv).replace("++", "+") == want:
            return mv
    raise ValueError("看不懂这步：%r（FEN %s）" % (san, to_fen(pos)))


def replay(moves, start=START, upto=None):
    pos = parse_fen(start)
    fens = [to_fen(pos)]
    sans = []
    for i, san in enumerate(moves):
        if upto is not None and i >= upto:
            break
        mv = parse_san(pos, san)
        sans.append(move_san(pos, mv))
        pos = make(pos, mv)
        fens.append(to_fen(pos))
    return pos, fens, sans


# ----------------------------------------------------------------- 校验
def mating_moves(fen):
    """白方所有「一步将杀」的着法（SAN）。"""
    pos = parse_fen(fen)
    if in_check(pos, other(pos["turn"])):
        raise ValueError("题面里「不走棋的一方」正在被将军，局面非法：%s" % fen)
    out = []
    for mv in legal_moves(pos):
        np = make(pos, mv)
        if in_check(np, np["turn"]) and not legal_moves(np):
            out.append(move_san(pos, mv))
    return out


def validate_file(path="js/battle.js"):
    src = io.open(path, encoding="utf-8").read()
    raw = re.findall(r"\b([a-z][a-z0-9_]*):\s*\{([^{}]*?)\}", src, re.S)
    puzzles = []
    for pid, body in raw:
        mf = re.search(r"\bfen:\s*'([^']+)'", body)
        mm = re.search(r"\bmate:\s*'([^']*)'", body)
        if mf:
            puzzles.append((pid, mf.group(1), mm.group(1) if mm else ""))
    if not puzzles:
        print("%s 里没有找到题目（没有 fen: '...' 字段）" % path)
        return 1
    print("%s：%d 道题" % (path, len(puzzles)))
    bad = 0
    for pid, fen, mate in puzzles:
        try:
            pos = parse_fen(fen)
            errs = []
            if not king_sq(pos, "w"):
                errs.append("没有白王")
            if not king_sq(pos, "b"):
                errs.append("没有黑王")
            if pos["turn"] != "w":
                errs.append("题目应轮到白方走，FEN 里是 %s" % pos["turn"])
            for r in (0, 7):
                for f in range(8):
                    if pos["b"][r][f].lower() == "p":
                        errs.append("兵到了第八/第一横线：%s" % sq_name(r, f))
            if errs:
                raise ValueError("；".join(errs))
            mates = mating_moves(fen)
            ok = (mate in mates) if mate else bool(mates)
            if not ok:
                bad += 1
            print("  %s %-14s 一步杀 %d 种：%s%s" % (
                "OK  " if ok else "FAIL", pid, len(mates),
                " ".join(mates) or "（无）",
                "" if ok else "    声明答案：%r" % mate))
            if len(mates) > 1:
                print("       提示：这题不止一个一步杀，游戏内任一条都判对；若要唯一解请调整子力。")
        except Exception as e:
            bad += 1
            print("  FAIL %-14s %s" % (pid, e))
    print("")
    print("共 %d 题，问题 %d 题。" % (len(puzzles), bad))
    return 1 if bad else 0


def main(argv):
    if "--replay" in argv:
        moves = argv[argv.index("--replay") + 1].split()
        start = argv[argv.index("--start") + 1] if "--start" in argv else START
        pos, fens, sans = replay(moves, start)
        for n, (san, fen) in enumerate(zip(sans, fens[1:]), 1):
            print("%2d. %-8s %s" % (n, san, fen))
        print("")
        print("终局 FEN：%s" % fens[-1])
        print("终局是否已经将死：%s" % is_mate(pos))
        return 0
    if "--probe" in argv:
        fen = argv[argv.index("--probe") + 1]
        print("FEN：%s" % fen)
        print("一步杀：%s" % (" ".join(mating_moves(fen)) or "（无）"))
        print("合法着法：%d 个" % len(legal_moves(parse_fen(fen))))
        return 0
    path = argv[argv.index("--file") + 1] if "--file" in argv else "js/battle.js"
    return validate_file(path)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))


