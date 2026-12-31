# 期末複習：國字注音闖關（第七～十二課）。題目由 data.py 產生：看注音寫國字、看國字選注音
import os, sys, random
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import zy, data

SYL = {r for rs in zy.READ.values() for r in rs}          # 讀音表裡出現過的讀音（含聲調），干擾選項只用真的讀音
TONES = ["", "ˊ", "ˇ", "ˋ"]
def split_tone(z):
    if z.startswith("˙"): return z[1:], "˙"
    if z and z[-1] in "ˊˇˋ": return z[:-1], z[-1]
    return z, ""
def with_tone(b, t): return "˙" + b if t == "˙" else b + t
SWAP = [("ㄓ", "ㄗ"), ("ㄔ", "ㄘ"), ("ㄕ", "ㄙ"), ("ㄣ", "ㄥ"), ("ㄢ", "ㄤ"), ("ㄢ", "ㄣ"), ("ㄤ", "ㄥ"), ("ㄟ", "ㄞ"), ("ㄠ", "ㄡ"), ("ㄋ", "ㄌ"), ("ㄈ", "ㄏ"), ("ㄛ", "ㄡ"),
        ("ㄜ", "ㄝ"), ("ㄧ", "ㄩ"), ("ㄉ", "ㄊ"), ("ㄅ", "ㄆ"), ("ㄍ", "ㄎ"), ("ㄐ", "ㄓ"), ("ㄑ", "ㄔ"), ("ㄒ", "ㄕ"), ("ㄖ", "ㄌ"), ("ㄇ", "ㄋ"), ("ㄏ", "ㄎ")]
def look_alike(b):
    out = []
    for a, c in SWAP:
        for x, y in ((a, c), (c, a)):
            if x in b: out.append(b.replace(x, y, 1))
    return out

def options(c, z, seed):
    """正確讀音＋三個干擾：先用這個字的其他讀音，再用容易混淆的音（捲舌／不捲舌、ㄣㄥ、ㄢㄤ……），最後換聲調"""
    rnd = random.Random(seed); b, t = split_tone(z); picks = []
    def add(x):
        if x and x != z and x not in picks and x in SYL: picks.append(x)
    for r in zy.READ.get(c, [])[1:4] if zy.READ.get(c, [""])[0] == z else zy.READ.get(c, []): add(r)
    sw = [x for x in look_alike(b) if with_tone(x, t) in SYL]; rnd.shuffle(sw)
    for s in sw[:2]: add(with_tone(s, t))
    tn = [x for x in TONES if x != t]; rnd.shuffle(tn)
    for x in tn: add(with_tone(b, x))
    for s in look_alike(b):
        for x in TONES: add(with_tone(s, x))
    opts = [z] + picks[:3]; rnd.shuffle(opts)
    return opts, opts.index(z)

ITEMS = []
for l, s in data.RAW.items():
    for k, x in enumerate(s.split()):
        c, ws = x.split(":")
        it = {"c": c, "l": l, "ws": []}
        for j, w in enumerate(ws.split(",")):
            z = data.OVERRIDE.get((w, c), zy.default(c))
            o, a = options(c, z, f"{l}{c}{w}")
            it["ws"].append({"w": w, "k": w.index(c), "z": z, "opts": o, "ans": a})
        ITEMS.append(it)

SHEETS = [{"name": f"卷{n}", "pdf": f"sheets/fx/fx{i + 1}.pdf", "tpdf": f"sheets/fx/fx{i + 1}_teacher.pdf"} for i, n in enumerate("一二三")]

LESSON = {
    "id": "fx", "no": "期末複習", "title": "國字注音闖關（第七～十二課）", "author": "", "authorh": "",
    "ready": ["review"],
    "cards": [], "words": [], "zi": "",
    "kai": "".join(it["c"] for it in ITEMS),
    "final": {"items": ITEMS, "lessons": [[l, f"第{data.NO[l]}課"] for l in data.RAW], "sheets": SHEETS},
}
