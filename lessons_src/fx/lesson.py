# 期末複習：國字注音闖關（第七～十二課）。題目取自康軒期末考範圍題本：看注音寫國字、看國字選注音
import os, sys, random, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import zy
NO = {"7": "七", "8": "八", "9": "九", "10": "十", "11": "十一", "12": "十二"}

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

# 題目來源：康軒〈五年級期末考範圍題本〉的國字注音題（詞語式、句子式、短文式），整理在 private/fx_tb.json
# （由 guoyu5-src/sheets_src/fx/parse_tb.py 從題本 docm 轉出：題本用「空白加框」字型的考寫國字，「注音填空」或「」裡一般字型的考寫注音）
PRIV = os.environ.get("GUOYU_PRIVATE", os.path.join(HERE, "..", "..", "..", "private"))
TB = json.load(open(os.path.join(PRIV, "fx_tb.json"), encoding="utf-8"))
SEC = {"國字注音-詞語式": "w", "國字注音-句子式": "s", "國字注音-短文式": "p"}
def sentence(t, pos):
    """短文、長句只留下空格所在的那一句（到句號、問號、驚嘆號為止）"""
    a = max([t.rfind(x, 0, pos) for x in "。！？；"] + [-1]) + 1
    ends = [t.find(x, pos) for x in "。！？；"]; ends = [e for e in ends if e >= 0]
    b = (min(ends) + 1) if ends else len(t)
    while a < pos and t[a] in "」』 　": a += 1
    if b - a > 30:   # 句子太長：只留空格前後的分句
        a2 = max(a, t.rfind("，", a, pos) + 1); ends = [x for x in (t.find("，", pos), t.find("。", pos)) if x >= 0]; b2 = min(min(ends) + 1, b) if ends else b
        while b2 - a2 < 12 and (a2 > a or b2 < b):
            if a2 > a: a2 = max(a, t.rfind("，", a, a2 - 1) + 1)
            if b2 - a2 < 12 and b2 < b: nx = [x for x in (t.find("，", b2), t.find("。", b2)) if x >= 0]; b2 = min(min(nx) + 1, b) if nx else b
        a, b = a2, b2
    return a, b
ITEMS = []
for u in TB:
    for k, b in enumerate(u["blanks"]):
        a, e = sentence(u["text"], b["pos"]) if SEC[u["sec"]] != "w" else (0, len(u["text"]))
        seg = u["text"][a:e]
        # 同一句的其他空格：寫國字的換回正確的字
        chars = list(seg)
        for o in u["blanks"]:
            if a <= o["pos"] < e and o is not b: chars[o["pos"] - a] = o["ans"]
        chars[b["pos"] - a] = b["ans"]
        kk = b["pos"] - a; keep = [i for i, ch in enumerate(chars) if ch not in "「」"]   # 「」拿掉，畫面上只標出要考的字
        it = {"l": u["l"], "t": SEC[u["sec"]], "s": "".join(chars[i] for i in keep).rstrip("，"), "k": keep.index(kk), "c": b["ans"], "z": b["z"], "kind": b["kind"], "id": f'{u["id"]}-{k}'}
        if b["kind"] == "zy": it["opts"], it["ans"] = options(b["ans"], b["z"], it["id"])
        ITEMS.append(it)

SHEETS = [{"name": f"卷{n}", "pdf": f"sheets/fx/fx{i + 1}.pdf", "tpdf": f"sheets/fx/fx{i + 1}_teacher.pdf"} for i, n in enumerate("一二三")]

LESSON = {
    "id": "fx", "no": "期末複習", "title": "國字注音闖關（第七～十二課）", "author": "", "authorh": "",
    "ready": ["review"],
    "cards": [], "words": [], "zi": "",
    "kai": "".join(sorted({it["c"] for it in ITEMS})),
    "final": {"items": ITEMS, "lessons": [[l, f"第{NO[l]}課"] for l in NO], "sheets": SHEETS},
}
