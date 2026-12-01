"""生成 tools/selftest.html：把 index.html 的 DOM 原样复制，只改脚本路径。
这样自测页与真实页面结构一致，避免维护两份标记。
"""
import io

src = io.open("index.html", encoding="utf-8").read()
src = src.replace('href="css/vn.css"', 'href="../css/vn.css"')
src = src.replace('src="js/', 'src="../js/')
src = src.replace("</body>", '<div id="result">PENDING</div>\n<script src="selftest.js"></script>\n</body>')
io.open("tools/selftest.html", "w", encoding="utf-8").write(src)
print("written tools/selftest.html")
