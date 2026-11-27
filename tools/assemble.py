"""組合五年級網站：把 data/ 的課次資料放進 src/template.html，輸出未加密的 index。

用法：
    python3 tools/assemble.py                     # 輸出 build/index_unlocked.html
    python3 tools/assemble.py --fonts 字型資料夾   # 同時依實際用到的字重新製作內嵌字型

課次資料：data/l<課次>.json，內容是一課的物件（例如 data/l7.json → LESSONS["7"]），
課次代號與 src/template.html 的 LIST 相同：7、8、9、m3、10、11、12、m4、r2。

--fonts 資料夾要放三個完整字型（檔名可自訂，依字型名稱辨認）：
    Iansui（芫荽）、Bpmf Iansui（注音芫荽）、Zihi Kai Std（範字用楷體）
範本裡內嵌的是六年級時依六年級用字裁切的字型，五年級的字一定要重新製作。

輸出的 build/index_unlocked.html 不可推送；要再用 tools/build_lock.py 加工。
"""
import argparse, base64, glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAMILY = {"Huninn": "Iansui", "ZYHuninn": "Bpmf Iansui", "Kai": "Zihi Kai Std"}  # CSS 名稱 → 字型名稱


def load_lessons():
    lessons = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "data", "l*.json"))):
        lid = os.path.basename(p)[1:-5]
        obj = json.load(open(p, encoding="utf-8"))
        obj.setdefault("id", lid)
        lessons[lid] = obj
    return lessons


def resubset(s, font_dir):
    from fontTools.ttLib import TTFont
    from fontTools import subset
    found = {}
    for p in glob.glob(os.path.join(font_dir, "*.[ot]tf")):
        f = TTFont(p, fontNumber=0)
        found[f["name"].getDebugName(4) or ""] = p
    text = re.sub(r"url\(data:[^)]+\)", "", s)
    chars = {c for c in text if ord(c) > 0x7F}
    chars |= {chr(c) for c in range(0x20, 0x7F)}
    chars |= {chr(c) for c in range(0x3100, 0x3130)} | set("ˊˇˋ˙")
    for css, want in FAMILY.items():
        src = next((p for n, p in found.items() if n.startswith(want)), None)
        if not src:
            sys.exit(f"找不到字型「{want}」，請放進 {font_dir}")
        opt = subset.Options(); opt.flavor = "woff2"; opt.layout_features = ["*"]; opt.name_IDs = ["*"]
        f = TTFont(src); sub = subset.Subsetter(opt)
        # 注音字型的讀音切換靠異體選擇器，要一併保留
        sub.populate(unicodes=[ord(c) for c in chars] + list(range(0xE0100, 0xE01F0)))
        sub.subset(f)
        buf = io.BytesIO(); f.flavor = "woff2"; f.save(buf)
        b64 = base64.b64encode(buf.getvalue()).decode()
        pat = re.compile(r'(font-family: "' + re.escape(css) + r'"; src: url\(data:font/woff2;base64,)[A-Za-z0-9+/=]+')
        s, n = pat.subn(lambda m: m.group(1) + b64, s, count=1)
        assert n == 1, css
        print(f"{css}：{os.path.basename(src)} → {len(buf.getvalue()) // 1024} KB")
    return s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts")
    ap.add_argument("--out", default=os.path.join(ROOT, "build", "index_unlocked.html"))
    a = ap.parse_args()
    s = open(os.path.join(ROOT, "src", "template.html"), encoding="utf-8").read()
    key = "const LESSONS = "
    i = s.index(key) + len(key)
    _, end = json.JSONDecoder().raw_decode(s, i)
    lessons = load_lessons()
    s = s[:i] + json.dumps(lessons, ensure_ascii=False) + s[end:]
    if a.fonts:
        s = resubset(s, a.fonts)
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    open(a.out, "w", encoding="utf-8").write(s)
    print("ok", a.out, "課次：", list(lessons) or "（尚無）")


if __name__ == "__main__":
    main()
