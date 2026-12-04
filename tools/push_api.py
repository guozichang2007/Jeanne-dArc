# -*- coding: utf-8 -*-
"""tools/push_api.py —— 不装 git 也能把整个作品发布到 GitHub（纯 REST API）。

为什么会有这个脚本：这台机器上没有 git，而 GitHub Release 的大文件下载时常被卡住，
装不上 Git for Windows。GitHub 的 Git Data API 只要一个 token 就能做同样的事：
逐文件上传 blob -> 组装 tree -> 建 commit -> 移动分支指针。

token 只从本地文件读取，不经过命令行参数、环境变量或日志，
所以不会进 shell 历史、也不会出现在终端回显里。

用法（在仓库根目录执行；token 文件里就一行 PAT）：

    python tools/push_api.py D:\\ghtoken.txt
    python tools/push_api.py D:\\ghtoken.txt guozichang2007 Jeanne-dArc main .

参数：<token 文件> [owner] [repo] [branch] [根目录]
后四个都有默认值，默认就是本仓库、main 分支、脚本所在仓库的根目录。

fine-grained token 需要的权限：
    Repository permissions -> Contents: Read and write
    （Metadata 会自动带上 Read）
不勾 Contents: write 会得到 403 / "Resource not accessible by personal access token"。

注意：本脚本是「整份覆盖式发布」——远端分支会指向一个包含当前目录全部文件的提交，
不是增量 diff。适合静态作品，不适合多人协作的代码仓库。
与 `.gitignore` 对齐：`selftest_*`、`probe_*`、`tmp_selftest_*` 等验收临时产物
（DOM 快照、报告、本地服务器日志）不会上传，免得它们被发布到 Pages 上。
"""

import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request

API = "https://api.github.com"
DEFAULT_OWNER = "guozichang2007"
DEFAULT_REPO = "Jeanne-dArc"
DEFAULT_BRANCH = "main"
SKIP_DIRS = {".git", "__pycache__", ".vscode", "node_modules"}
SKIP_DIR_PREFIX = ("tmp_selftest_",)
SKIP_SUFFIX = (".pyc", ".log", ".tmp")
# 验收脚本的临时产物：DOM 快照、报告、服务器日志。与 .gitignore 保持一致，
# 免得没有 git 的人用本脚本发布时把这些几 KB 的快照也推到 Pages 上。
SKIP_NAMES = {"Thumbs.db", "desktop.ini"}
SKIP_PREFIX = ("selftest_", "probe_")
MAX_BLOB = 40 * 1024 * 1024


def call(token, method, path, payload=None):
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(API + path, data=data, method=method)
    req.add_header("Authorization", "Bearer " + token)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    req.add_header("User-Agent", "cendre-et-etendard-uploader")
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=90) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read().decode("utf-8", "replace")
    except urllib.error.URLError as exc:
        return 0, "network error: %s" % (exc.reason,)


def collect(root):
    files = []
    for cur, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs
                         if d not in SKIP_DIRS
                         and not d.startswith(SKIP_DIR_PREFIX))
        for name in sorted(names):
            if name.lower().endswith(SKIP_SUFFIX):
                continue
            if name in SKIP_NAMES or name.startswith(SKIP_PREFIX):
                continue
            full = os.path.join(cur, name)
            if not os.path.isfile(full):
                continue
            rel = os.path.relpath(full, root).replace("\\", "/")
            files.append((rel, full))
    return files


def repo_root():
    return os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    token_file = sys.argv[1]
    owner = sys.argv[2] if len(sys.argv) > 2 else DEFAULT_OWNER
    repo = sys.argv[3] if len(sys.argv) > 3 else DEFAULT_REPO
    branch = sys.argv[4] if len(sys.argv) > 4 else DEFAULT_BRANCH
    root = sys.argv[5] if len(sys.argv) > 5 else repo_root()

    with open(token_file, "r", encoding="utf-8-sig") as fh:
        token = fh.read().strip()
    if not token:
        print("FAIL: token 文件是空的")
        return 1

    status, info = call(token, "GET", "/repos/%s/%s" % (owner, repo))
    if status != 200:
        print("FAIL: 读不到仓库 %s/%s -> %s %s" % (owner, repo, status, info))
        print("      检查 token 的 Repository access 里有没有勾上这个仓库")
        return 1
    print("repo ok: %s  private=%s  default_branch=%s"
          % (info.get("full_name"), info.get("private"), info.get("default_branch")))
    if info.get("private"):
        print("WARN: 仓库是私有的，免费账号的私有仓库开不了 GitHub Pages")

    files = collect(root)
    total = sum(os.path.getsize(full) for _, full in files)
    print("uploading %d files, %.1f KB from %s" % (len(files), total / 1024.0, root))

    # 空仓库里 /git/blobs 会直接回 409 "Git Repository is empty."，
    # 所以先用 Contents API 落一个文件把分支造出来，再走 tree/commit。
    status, ref = call(token, "GET", "/repos/%s/%s/git/ref/heads/%s" % (owner, repo, branch))
    if status != 200:
        rel, full = next((f for f in files if f[0] == "index.html"), files[0])
        with open(full, "rb") as fh:
            blob = fh.read()
        payload = {"message": "Initial commit",
                   "content": base64.b64encode(blob).decode("ascii"),
                   "branch": branch}
        st, res = call(token, "PUT", "/repos/%s/%s/contents/%s" % (owner, repo, rel), payload)
        if st not in (200, 201):
            payload.pop("branch", None)
            st, res = call(token, "PUT", "/repos/%s/%s/contents/%s" % (owner, repo, rel), payload)
        if st not in (200, 201):
            print("FAIL: bootstrap %s -> %s %s" % (rel, st, res))
            return 1
        print("bootstrapped empty repo with %s (branch %s)" % (rel, branch))
        status, ref = call(token, "GET", "/repos/%s/%s/git/ref/heads/%s" % (owner, repo, branch))
    parents = [ref["object"]["sha"]] if status == 200 else []

    tree = []
    for idx, (rel, full) in enumerate(files, 1):
        with open(full, "rb") as fh:
            blob = fh.read()
        if len(blob) > MAX_BLOB:
            print("FAIL: %s 超过 API 单文件上限" % rel)
            return 1
        payload = {"content": base64.b64encode(blob).decode("ascii"), "encoding": "base64"}
        status, res = call(token, "POST", "/repos/%s/%s/git/blobs" % (owner, repo), payload)
        if status not in (200, 201):
            print("FAIL: blob %s -> %s %s" % (rel, status, res))
            return 1
        tree.append({"path": rel, "mode": "100644", "type": "blob", "sha": res["sha"]})
        print("  [%2d/%2d] %-42s %7d B" % (idx, len(files), rel, len(blob)))

    status, res = call(token, "POST", "/repos/%s/%s/git/trees" % (owner, repo), {"tree": tree})
    if status not in (200, 201):
        print("FAIL: tree -> %s %s" % (status, res))
        return 1
    tree_sha = res["sha"]

    print("parent commit: %s" % (parents[0] if parents else "(none, first commit)"))

    message = "Publish Cendre et etendard (%d files)\n\nUploaded via GitHub REST API." % len(files)
    status, res = call(token, "POST", "/repos/%s/%s/git/commits" % (owner, repo),
                       {"message": message, "tree": tree_sha, "parents": parents})
    if status not in (200, 201):
        print("FAIL: commit -> %s %s" % (status, res))
        return 1
    commit_sha = res["sha"]
    print("commit: %s" % commit_sha)

    if parents:
        status, res = call(token, "PATCH", "/repos/%s/%s/git/refs/heads/%s" % (owner, repo, branch),
                           {"sha": commit_sha, "force": False})
    else:
        status, res = call(token, "POST", "/repos/%s/%s/git/refs" % (owner, repo),
                           {"ref": "refs/heads/" + branch, "sha": commit_sha})
    if status not in (200, 201):
        print("FAIL: ref %s -> %s %s" % (branch, status, res))
        return 1

    print("branch %s now at %s" % (branch, res.get("object", {}).get("sha", commit_sha)))
    time.sleep(2)
    status, res = call(token, "GET", "/repos/%s/%s/git/trees/%s?recursive=1" % (owner, repo, branch))
    if status == 200:
        print("remote tree: %d entries, truncated=%s" % (len(res.get("tree", [])), res.get("truncated")))
    print("OK: https://github.com/%s/%s" % (owner, repo))
    return 0


if __name__ == "__main__":
    # GH_UPLOAD_LOG 可选：让脚本自己写日志文件，
    # 因为 PowerShell 的 `2>&1 | Out-File` 对原生程序并不可靠。
    _logpath = os.environ.get("GH_UPLOAD_LOG")
    if _logpath:
        _fh = open(_logpath, "w", encoding="utf-8", buffering=1)
        sys.stdout = _fh
        sys.stderr = _fh
    _code = main()
    try:
        print("EXIT %d" % _code)
        sys.stdout.flush()
    except Exception:
        pass
    sys.exit(_code)
