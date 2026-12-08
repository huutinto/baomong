"""Tải toàn bộ ảnh lá bài về thư mục assets/ để game không phụ thuộc link Higgsfield.

Cách dùng (cần Python 3, chạy trong thư mục gốc của game):
    python tools/download_assets.py
Sau đó commit thư mục assets/ lên GitHub. Game sẽ tự ưu tiên dùng ảnh trong assets/.
"""
import json, os, re, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, "js", "data.js"), encoding="utf-8").read()
data = json.loads(re.search(r"window\.GAME_DATA\s*=\s*(\{.*\});", src, re.S).group(1))
os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
for key, s in data["sheets"].items():
    out = os.path.join(ROOT, s["local"])
    if os.path.exists(out) and os.path.getsize(out) > 10000:
        print("Đã có:", s["local"]); continue
    print("Đang tải", key, "...")
    req = urllib.request.Request(s["remote"], headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(out, "wb") as f:
        f.write(r.read())
print("Xong! Ảnh nằm trong thư mục assets/")
