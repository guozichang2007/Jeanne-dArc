# 灰与旗 · Cendre et étendard

一部纯静态的 HTML / CSS / JS 视觉小说。视角是吉尔·德·雷（Gilles de Rais）：
从 1429 年希农的烛光，到 1431 年鲁昂旧市场的火，再到 1440 年南特的审判席。
贞德之死是固定事件，两条路线都无法改写它；能改写的只有「他在那之后成为什么人」。

没有任何构建步骤、依赖或打包工具，双击或起一个静态服务器即可运行。

## 在线版

<https://guozichang2007.github.io/Jeanne-dArc/>

同一份文件既是本地版也是线上版：没有构建步骤，GitHub Pages 只是把 `index.html` / `css/` / `js/`
原样发出去。存档、结局解锁与语言偏好都存在访客自己的浏览器里（`localStorage`），不上传任何数据，
也不会跨设备同步。发布方式见下文「部署到 GitHub Pages」。

## 运行

```powershell
python -m http.server 8080
# 浏览器打开 http://127.0.0.1:8080/
```

`file://` 直接打开也能玩，但 `localStorage`（存档 / 结局解锁 / 选项记忆）在部分浏览器
对本地文件会被禁用，所以推荐用上面的本地服务器。

## 操作

| 键 / 位置 | 作用 |
| --- | --- |
| 点击画面、空格、回车 | 推进一句；打字中则立刻显示整句 |
| `H` | 回溯（最近 160 句） |
| `ESC` | 关闭打开着的面板（回溯 / 菜单 / 注记）；没有面板时打开菜单 |
| 快捷栏「自动」 | 自动播放，间隔可在菜单里调 |
| 快捷栏「存档」/ 菜单「保存进度」 | 存入 `localStorage` |
| 「注记」 | 打开史实与虚构说明（`HISTORICAL_NOTES`） |
| 「结局一览」 | 查看已解锁的四个结局 |
| 「回到标题」 | 完整拆掉当前一局，回到标题画面 |

## 目录

```
index.html              页面骨架（画布、对话框、选项、面板、结局屏）
css/vn.css              全部样式与动画（呼吸、说话高亮、章节卡、闪白）
js/art.js               程序化绘制的 24 个背景（canvas 2D，无图片资源）
js/battle.js            三场棋局战斗（迷你国象内核 + 九道一步杀名局 + 界面）
js/engine.js            执行器：剧本解释、打字机、选项、存档、回溯、结局
js/boot.js              启动自检：缺失的场景 id / 结局 id 会在控制台报出来
js/story/common.js      角色表 CHARS 与剧本 DSL（N / P / G / J / CH / IF / END …）
js/story/act0.js        第一幕 · 希农（prologue, chinon_1~3）
js/story/act1.js        第二幕 · 奥尔良与兰斯（orleans_1~3, reims_1~2）
js/story/act2.js        第三幕 · 贡比涅与鲁昂（compiegne_1~2, rouen_1~2）
js/story/act3.js        第四幕 · 马什库勒的九年（void_1~3, ferron）
js/story/act4.js        第五幕 · 审判与最后一夜（trial_1~2, chapel_last）
js/story/route_clear.js 「未定罪」路线（route_clear_pre → coda）
js/story/route_damned.js「蓝胡子」路线（route_damned_pre → coda）
js/story/endings.js     四个结局文本 + 史实注记 HISTORICAL_NOTES
.nojekyll               跳过 Jekyll 构建（GitHub Pages 用）
.gitignore              忽略验收脚本的临时产物
tools/                  静态检查、发布脚本与无头自动试玩（见下）
tools/push_api.py       没有 git 时用 REST API 整份发布（见「部署到 GitHub Pages」）
```

## 分支结构

选项累积「光 / 暗」两个计数。路线只在 `chapel_last` 分岔一次：

```
chapel_last --(flag: did_it)--> route_damned_pre   或   route_clear_pre
```

每条路线内部再按分数选收尾：

| 路线 | 条件 | 结局 id |
| --- | --- | --- |
| route_clear | 光 − 暗 ≥ 6 | `end_vindicated` |
| route_clear | 光 − 暗 < 6 | `end_ash` |
| route_damned | `full_confession` 且 光 − 暗 ≥ −2 | `end_confession` |
| route_damned | 其它（沉默或扮演怪物） | `end_bluebeard` |

四个结局都单独存放在 `window.ENDINGS` 里（与场景表分开），`END('end_x')` 查的是它。

## 棋局战斗

三处剧情节点插入一场棋局（`BAT('blois')` / `BAT('compiegne')` / `BAT('rouen')`），
每场三道「一步将杀」题，全部取自真实对局或古谱，FEN 与答案由 `tools/check_chess.py` 复核为**唯一解**。

| 场次 | 位置 | 题面 |
| --- | --- | --- |
| `blois` | 第二幕 · 奥尔良（拉伊尔摆棋的夜晚） | 波莱里奥 1590、达米亚诺 1512、莱加尔 1750 |
| `compiegne` | 第三幕 · 贡比涅（出城前守东岸） | 菲利多尔 1749、阿拉伯杀法、莫菲 1858 |
| `rouen` | 第三幕 · 鲁昂（劫狱前夜） | 雷蒂 1910、安德森 1851、安德森 1852 |

玩家只走一步，引擎判合法性与将杀，**任一条一步杀都算对**（不与 SAN 字符串比对）；
每场按对题数记 0–3 分，结算时写入 `flags.chess_<id>` 并累加到 `flags.chess_total`（满 9）。
剧本用 `IF(st => (st.flags.chess_blois || 0) === 3, [...], [...])` 取用：
高分多出几句拉伊尔的评语，并解锁该场剧情的额外选项（`show: st => ...`）。
三处已接入的分支：贡比涅「只带十人守浅滩」的选项要 `chess_compiegne === 3`；
鲁昂「第三条解法：他们安置她的那所房子」要 `chess_blois + chess_compiegne >= 5`；
清白的尾声（`route_clear_coda`）按 `chess_total` 分高低两段收束棋局这条线（`>= 7` / `<= 2`）。

`js/battle.js` 里是自带的迷你内核（`parseFen` / `gen` / `attacked` / `inCheck` / `legal` / `isMate`），
题面的易位权全为 `-`，所以内核故意不实现易位与吃过路兵。`BATTLE.selfCheck(id)` 会在控制台
报出任何「不是唯一一步杀」或「标注答案不在解集里」的题面；自测时通过 `window.__BATTLE_AUTO`
（`'best'` / `'worst'`）跳过界面直接给分，`#battle` 策略则走真实界面并检查盘面是否画出来。

## 校验工具

```powershell
python tools/check_story.py      # 括号/字符串词法、场景重复定义、跳转目标、说话人 id、死胡同场景
python tools/check_chess.py      # 九道棋题的 FEN 是否都只有一个「一步杀」，且与标注答案一致
python tools/check_bg.py         # 剧本用到的 bg 是否都在 art.js 里画了
python tools/check_chars.py      # 剧本用到的角色 id、CHARS 里的 sprite 是否都在 art.js 的 PAL/SPEC 里
powershell -ExecutionPolicy Bypass -File tools\run_selftest.ps1
```

`run_selftest.ps1` 用无头 Edge 打开 `tools/selftest.html`，把整局游戏自动点完，
再从导出的 DOM 里抓 `RESULT {json}`，逐条比对期望结局与运行时报错：

| 策略 | 走的路线 | 期望结局 |
| --- | --- | --- |
| `#first` | 每处选项都选第一项（偏「光」） | `end_vindicated` |
| `#last` | 每处都选最后一项（偏「暗」） | `end_bluebeard` |
| `#confession` | 直接跳到审判，选「是我做的」 | `end_confession` |
| `#ash` | 直接跳到清白的尾声，分数为 0 | `end_ash` |
| `#battle` | 跳到奥尔良，点到棋盘出现，检查盘面/棋子/题面/自检 | `BATTLE_UI_OK` |
| `#ui` | 推进 50 句后测存档/读档/回溯/菜单/注记/重开 | `UI_OK` |

除 `#battle` 外的策略都会把 `window.__BATTLE_AUTO` 设为 `'best'`，三场战斗不弹界面、直接满分，
这样路线与结局的验收不依赖下棋；`#battle` 才真的走一遍界面。

退出码 0 表示全部通过。也可以手动在浏览器打开 `tools/selftest.html`，
结果会写在页面底部 `#result` 里。

### 跑不动的时候

`run_selftest.ps1` 每次都自己起一个干净的 `python -m http.server`：先清掉上一次残留的服务器进程
和本脚本留下的无头 Edge（配置目录建在 `%TEMP%\tmp_selftest_*`，不往仓库里丢上千个小文件），
把服务器日志写到 `selftest_server.log` / `selftest_server.err.txt`。无头 Edge 的启动最容易卡在
「第一次运行的联网杂事」上（组件更新、变体种子、同步…），所以启动参数里把这批后台任务全关了
（`--no-first-run`、`--disable-background-networking`、`--disable-component-update` …）；
即便如此它还是偶尔不产出 DOM 或干脆卡住，所以每一例最多试 3 次，单次渲染 150 秒不退出会被
看门狗杀掉换一个干净配置目录重来，报告里会多出一行 `watchdog: 150s 未退出，已杀掉重试`。

排查时看根目录的 `selftest_<策略>.html`（那一次的 DOM 快照）和 `selftest_<策略>.err.txt`；
它们和 `selftest_report.txt`、`selftest_server.*` 都在 `.gitignore` 里，`tools/push_api.py`
发布时也会跳过同一批文件与 `tmp_selftest_*` 目录，不会被发布到 Pages。

## 部署到 GitHub Pages

仓库本身就是可直接发布的作品：`index.html` 在根目录，没有构建步骤，也没有外部依赖
（背景由 `js/art.js` 用 canvas 现画）。Pages 只要把仓库内容原样对外即可。

### 首次发布

1. 仓库：<https://github.com/guozichang2007/Jeanne-dArc>（免费账号的**私有仓库不能开 Pages**，
   必须是 Public）。换个名字也行，只要把下面命令里的 `-Repo` 一起改掉。
2. 把文件推上去，四选一：
   - **网页上传**（零安装）：仓库页 `Add file` → `Upload files`，把 `index.html`、`css/`、`js/`、
     `README.md`、`tools/` 与隐藏文件 `.nojekyll`、`.gitignore` 一起拖进浏览器，提交到 `main`
     （拖文件夹会保留目录结构；`.nojekyll` / `.gitignore` 在资源管理器里默认隐藏，需要先勾上
     「查看 → 显示 → 隐藏的项目」，或者上完后再用 `Add file` → `Create new file` 手建一个
     `.nojekyll`（内容留一个空行即可））；
   - **命令行**：先 `winget install --id Git.Git -e --source winget`，再
     `powershell -ExecutionPolicy Bypass -File tools\deploy.ps1`（首次 push 会弹窗，
     在浏览器里授权一次 GitHub 即可，不用手动建 token）；
   - **不装 git（纯 API）**：`python tools/push_api.py D:\ghtoken.txt`。需要一个
     fine-grained token，`Repository access` 只勾本仓库、`Repository permissions` 只给
     `Contents: Read and write`；token 写在文件里、由脚本自己读，不要放进命令行参数
     （会留在 shell 历史里）。这是「整份覆盖」式发布，不依赖 git 二进制；
   - **GitHub Desktop**：`Add local repository` 选本目录 → `Publish repository`（取消勾选 private）。
3. 仓库 `Settings` → `Pages`：Source 选 `Deploy from a branch`，Branch `main`，Folder `/ (root)`，Save。
4. 等 1–2 分钟，打开 <https://guozichang2007.github.io/Jeanne-dArc/>。

### 之后更新

改完本地文件再发布一次：装了 git 就跑 `tools\deploy.ps1`，没装就
`python tools\push_api.py D:\ghtoken.txt`（也可以网页端重新上传改动过的文件）。Pages 会自动重建。
页面会被浏览器缓存约 10 分钟（`Cache-Control: max-age=600`），看不到新内容时强制刷新一次
（剧情大改时可以给入口链接加个 `?v=2` 绕开缓存）。

### 容易踩的点

- `.nojekyll`：跳过 Jekyll。没有它，以 `_` 开头的文件（`tools/_zh.py`、`tools/_undo.py`、
  `tools/__pycache__`）不会上线，而且每次推送都要多跑一遍 Jekyll 构建。
- **免费账号必须用公开仓库**才能开 Pages；公开意味着剧本源码人人可读——纯静态发布的固有代价。
- 存档 / 解锁 / 语言偏好都在访客自己的浏览器里（`localStorage`），换设备不同步；所有读写都用
  `try/catch` 包住，隐私模式下禁用存储也不会报错。
- 大陆直连 `*.github.io` 常常很慢或不通。需要稳定访问时，把同一仓库再接一个
  Cloudflare Pages / Netlify / Vercel（都支持连 GitHub 自动部署），或绑定自定义域名走 Cloudflare 代理。
- Pages 的软限制：站点 1 GB、带宽 100 GB/月、每小时 10 次构建、单文件 100 MB；本作约 0.4 MB。

## 史实与虚构

游戏内「注记」面板（`js/story/endings.js` 的 `HISTORICAL_NOTES`）逐条说明了：
贞德之死的日期与地点、未被烧毁的心脏传说、1440 年审判的两种史学读法
（有罪供述 vs. 政治构陷）、蓝胡子传说与 1697 年佩罗童话的关系，
并明确列出本作虚构的部分（普雷拉蒂的作用、多数对白、私人场景）。

## 已知限制

- 没有任何音频资源；菜单里的「音乐 开/关」与音量只是占位状态，不发声。
- 无 Node、无打包、无测试框架：所有自动化验证都走 Python 静态检查 + 无头浏览器试玩。
- 存档只有一个槽位（`grey_and_banner_save_v1`）。
- 画面固定 1280×720，靠 CSS 整体缩放（见 `js/engine.js` 的 `fit()`）：手机上字会偏小，竖屏时会提示横屏。
- `js/art.js` 支持 `assets/bg/<场景id>.jpg|png` 位图覆盖，默认关闭；要用就在 `js/art.js` 之前加
  `<script>window.ART_BITMAPS = true;</script>`；角色立绘 `assets/chars/<角色id>.png` 需要
  `<script>window.ART_SPRITES = true;</script>`。两个开关默认都关着，所以线上不会为不存在的
  图片发 404 请求（仓库里本来也没有 `assets/` 目录），画面全部由 `js/art.js` 现画。
