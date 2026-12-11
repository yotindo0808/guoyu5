/* ── 古詩課文（第十課起）：詩句對照、四格畫面、事景情、讀出心情、五言絕句、提示階梯 ──
   資料：L.poems（每首詩的句子切成「詩詞塊｜白話」）、L.xpoem（自己讀一首）、L.art.poem（一句一張情境圖）。
   提示階梯：答錯一次出現提示一（看哪一句、哪個字），答錯兩次出現提示二（白話或情境圖）；作答紀錄記下用到第幾層提示。 */
const KINDS = ["事", "景", "情"];
const KIND_TIP = { "事": "當下發生的事", "景": "看到、聽到、想到的景物", "情": "心裡的想念" };
function gsplit(s) { const a = []; for (const ch of s) { const c = ch.codePointAt(0); if (c >= 0xE0100 && c <= 0xE01EF && a.length) a[a.length - 1] += ch; else a.push(ch); } return a; }
function poemPic(k, cls) { const s = L.art && L.art.poem && L.art.poem[k]; return s ? el("div", { class: "ppic " + (cls || "") }, s) : null; }
const CIRC = "⓪①②③④⑤⑥⑦⑧⑨";
function ntBtn(n) { return `<button type="button" class="ntn" data-n="${n}">${CIRC[n] || n}</button>`; }
function poemHead(P, o = {}) { return el("div", { class: "phead" }, `<span class="ptitle">${P.title}${o.notes && P.tnote ? ntBtn(P.tnote) : ""}</span><span class="pauth">${P.dyn}　${P.author}</span>`); }
/* 課本內容（作者簡介、注釋、語譯、賞析）跟課文一起加密，老師解鎖後才出現 */
function txOpen() { return !!L._open; }
function txPara(k) { return el("div", { class: "txp" }, L.text[k] || ""); }
function txLock(what) { return el("div", { class: "txlock" }, `🔒 課本的${what}，老師解鎖後才會出現。<button type="button" class="btn unlockbtn">🔑 老師解鎖</button>`); }
function poemPunct(P, i) { return (P.pu && P.pu[i]) || (i % 2 ? (i === 3 && P.title === "送別" ? "？" : "。") : "，"); }
/* 整首詩：pause 顯示「二／三」停頓；rhyme 標出押韻的字 */
function poemBox(P, o = {}) {
  const box = el("div", { class: "poem" });
  P.lines.forEach((x, i) => {
    const ln = el("div", { class: "pline" });
    const ends = {}; let pos = 0; (x.ch || []).forEach(c => { pos += [...c.t].length; if (c.n) ends[pos - 1] = c.n; });
    gsplit(x.h).forEach((c, k, a) => {
      const s = el("span", { class: "pch" }, c);
      if (o.rhyme && P.rhyme && P.rhyme.lines.includes(i) && k === a.length - 1) s.classList.add("rhy");
      if (o.count) s.dataset.n = i * 5 + k + 1;
      ln.append(s); if (o.notes && ends[k]) ln.insertAdjacentHTML("beforeend", ntBtn(ends[k]));
      if (o.pause && k === 1) ln.append(el("span", { class: "pz" }, "／"));
    });
    ln.append(el("span", { class: "pp" }, poemPunct(P, i)));
    box.append(ln);
  });
  return box;
}
function logHint(q, lv) { if (proj()) return; const r = REC[recKey()] || (REC[recKey()] = {}); const e = r[q.id] || (r[q.id] = { label: q.label, tries: 0, first: null, last: "", sec: curSec() }); e.hint = Math.max(e.hint || 0, lv); }

/* 提示階梯選擇題 */
function ladderQ(x, label, lo = {}) {
  const id = qid(label); const LET = "ABCD";
  const q = el("div", { class: "q qs lq" });
  const stem = el("div", { class: "stem" }, x.q); q.append(stem);
  const box = el("div", { class: "opts" }); const btns = [];
  const hint = el("div", { class: "lhint" });
  const face = (i, mark) => `<span class="olab">${LET[i]}</span><span class="otx">${x.opts[i]}</span>${mark ? '<span class="ock">✓</span>' : ""}`;
  let wrong = 0, done = false;
  const show = lv => {
    hint.innerHTML = ""; if (lo.onLevel) lo.onLevel(lv);
    if (lv >= 1) hint.append(el("div", { class: "lh lh1" }, `<span class="lhk">提示一</span>${x.h1}`));
    if (lv >= 2) { const d = el("div", { class: "lh lh2" }, `<span class="lhk">提示二</span><span>${x.h2}</span>`); const p = !lo.noPic && x.pic && poemPic(x.pic, "small"); if (p) d.append(p); hint.append(d); }
    if (lv >= 3) hint.append(el("div", { class: "lh lh3" }, `<span class="lhk">說明</span>${x.why}`));
  };
  const finish = () => {
    done = true; q.classList.add("answered"); if (lo.onDone) lo.onDone();
    hint.append(el("div", { class: "lh lh3" }, `<span class="lhk">說明</span>${x.why}`));
    if (x.alt && wrong > 0 && !proj()) {
      const b = el("button", { type: "button", class: "btn lalt" }, "再試一題類似的");
      b.onclick = () => { if (lo.onAlt) return lo.onAlt(x.alt, label + "（換題）"); const n = ladderQ(x.alt, label + "（換題）"); n.classList.add("altq"); q.replaceWith(n); };
      q.append(b);
    }
  };
  x.opts.forEach((o, i) => {
    const row = el("div", { class: "optrow" });
    const b = el("button", { type: "button", class: "opt" }, face(i)); btns.push(b);
    row.append(b, sayBtn(() => `${LET[i]}，${plainText(o)}`, `唸選項 ${LET[i]}`)); row.lastChild.classList.add("optsay");
    b.onclick = () => {
      if (proj()) { btns.forEach(y => y.classList.remove("sel")); b.classList.add("sel"); return; }
      if (done || b.disabled) return;
      logAns(id, i === x.ans, LET[i]);
      if (i === x.ans) { b.classList.add("ok"); b.innerHTML = face(i, true); finish(); return; }
      wrong++; logHint(id, wrong); b.classList.add("no", "shake"); b.disabled = true; setTimeout(() => b.classList.remove("shake"), 400); show(wrong);
    };
    box.append(row);
  });
  q.append(sayRow(stem), box, hint);
  if (proj()) {
    const t = el("div", { class: "row2 ltools" });
    [["提示一", 1], ["提示二", 2], ["答案與說明", 3]].forEach(([n, lv]) => { const b = el("button", { type: "button", class: "btn" }, n); b.onclick = () => { show(lv); if (lv === 3) { btns[x.ans].classList.add("ok"); btns[x.ans].innerHTML = face(x.ans, true); } }; t.append(b); });
    q.append(t);
  }
  q.reveal = () => { btns[x.ans].classList.add("ok"); btns[x.ans].innerHTML = face(x.ans, true); show(3); if (lo.onDone) lo.onDone(); };
  return q;
}

/* 詩句對照卡：投影按詩詞塊顯示白話；學生自己配對（答錯一次出現情境圖，兩次出現整句白話，三次自動配好） */
function lineCard(P, i) {
  const x = P.lines[i]; const key = `${P.key}_${i + 1}`;
  const left = el("div", { class: "lcard" });
  left.append(el("div", { class: "rowh" }, `<span class="kicker">${P.title}　第 ${i + 1} 句</span>`));
  const row = el("div", { class: "chunks" });
  const pic = poemPic(key);
  const whole = el("div", { class: "lwhole" }, `<span class="lhk">白話</span>${x.bh}`);
  const COL = ["c1", "c2", "c3", "c4"];
  if (proj()) {
    x.ch.forEach((c, k) => {
      const col = el("div", { class: "chcol " + COL[k] });
      const b = el("button", { type: "button", class: "chunk" }, c.h); const m = el("div", { class: "chb" }, c.b + (c.o ? `<small class="cho">📖 ${c.o}</small>` : ""));
      b.onclick = () => col.classList.toggle("open"); col.append(b, m); row.append(col);
    });
    const all = el("button", { type: "button", class: "btn" }, "全部顯示"); all.onclick = () => { row.querySelectorAll(".chcol").forEach(c => c.classList.add("open")); whole.classList.add("open"); };
    left.firstChild.append(all, sayBtn(() => plainText(x.h) + "。" + x.bh, "唸詩句和白話"));
    whole.classList.add("pk"); whole.onclick = () => whole.classList.toggle("open");
    left.append(row, whole);
    const s = slide("", splitBox([left], [pic])); s.reveal = () => all.onclick(); return s;
  }
  /* 學生：先按詩詞塊，再按它的白話 */
  const id = qid(`${P.title}第${i + 1}句：詩句對照`);
  const mean = el("div", { class: "means" });
  let sel = null, wrong = 0, left_ = x.ch.length;
  const cols = x.ch.map((c, k) => { const col = el("div", { class: "chcol " + COL[k] }); const b = el("button", { type: "button", class: "chunk" }, c.h); const m = el("div", { class: "chb" }, "？"); col.append(b, m); row.append(col);
    b.onclick = () => { if (col.classList.contains("open")) return; cols.forEach(z => z.classList.remove("sel")); col.classList.add("sel"); sel = k; }; return col; });
  const pair = (k, mb) => { const col = cols[k]; col.classList.remove("sel"); col.classList.add("open"); col.querySelector(".chb").innerHTML = x.ch[k].b + (x.ch[k].o ? `<small class="cho">📖 ${x.ch[k].o}</small>` : ""); mb.classList.add("used", COL[k]); mb.disabled = true; sel = null;
    if (--left_ === 0) { logAns(id, true, "完成"); row.classList.add("done"); whole.classList.add("open"); } };
  x.ch.map((c, k) => k).sort(() => Math.random() - .5).forEach(k => {
    const mb = el("button", { type: "button", class: "mchip" }, x.ch[k].b);
    mb.onclick = () => {
      if (sel === null) { mean.classList.add("shake"); setTimeout(() => mean.classList.remove("shake"), 400); return; }
      if (sel === k) { pair(k, mb); return; }
      wrong++; logAns(id, false, mb.textContent); logHint(id, Math.min(wrong, 3)); mb.classList.add("no", "shake"); setTimeout(() => mb.classList.remove("no", "shake"), 500);
      if (wrong >= 1 && pic) pic.classList.remove("hid");
      if (wrong >= 2) whole.classList.add("open");
      if (wrong >= 3) { const right = [...mean.children].find(z => z.textContent === x.ch[sel].b && !z.disabled); if (right) pair(sel, right); }
    };
    mean.append(mb);
  });
  if (pic) pic.classList.add("hid");
  left.append(el("div", { class: "hint" }, "先按上面的詩句，再按下面它的意思。"), row, mean, whole);
  const s = slide("", splitBox([left], [pic, el("div", { class: "hint pich" }, "答錯一次，圖會出現；答錯兩次，會出現整句白話。")]));
  return s;
}

/* 四格畫面（投影）：一句一格，按一下看是「事、景、情」哪一種 */
function fourPanel(P) {
  const g = el("div", { class: "four" });
  P.lines.forEach((x, i) => { const c = el("div", { class: "fp" }); const p = poemPic(`${P.key}_${i + 1}`); if (p) c.append(p);
    c.append(el("div", { class: "fpl" }, `${x.h}${poemPunct(P, i)}`), peekBox(`<b>${x.kind}</b>　${KIND_TIP[x.kind]}`)); g.append(c); });
  const leg = el("div", { class: "kleg" }, KINDS.map(k => `<span class="kchip k${KINDS.indexOf(k)}"><b>${k}</b>${KIND_TIP[k]}</span>`).join(""));
  const head = el("div", { class: "rowh" }); const all = el("button", { type: "button", class: "btn" }, "全部顯示"); all.onclick = () => g.querySelectorAll(".fpk").forEach(z => z.classList.add("open")); head.append(kick(P.title), all);
  const s = slide("", head, leg, g, el("div", { class: "hint" }, "先寫當下發生的事，再寫景物，最後寫出想念：這叫「由景入情」。")); s.reveal = all.onclick; return s;
}
/* 事景情分類（學生）：答錯一次出現白話，兩次出現分類說明 */
function kindSlide(P) {
  const list = el("div", { class: "klist" });
  P.lines.forEach((x, i) => {
    const id = qid(`${P.title}第${i + 1}句：事景情`);
    const r = el("div", { class: "krow" }); const tip = el("div", { class: "ktip" });
    const p = poemPic(`${P.key}_${i + 1}`, "tiny");
    let wrong = 0, done = false;
    const bs = KINDS.map(k => { const b = el("button", { type: "button", class: "ab kb" }, k); b.onclick = () => {
      if (done || b.disabled) return; const ok = k === x.kind; logAns(id, ok, k);
      if (ok) { b.classList.add("ok"); done = true; tip.innerHTML = `${KIND_TIP[k]}：${x.bh}`; return; }
      wrong++; logHint(id, wrong); b.classList.add("no"); b.disabled = true;
      tip.innerHTML = wrong === 1 ? `白話：${x.bh}` : `白話：${x.bh}<br>事＝${KIND_TIP["事"]}；景＝${KIND_TIP["景"]}；情＝${KIND_TIP["情"]}`;
    }; return b; });
    const bx = el("div", { class: "row2" }); bs.forEach(b => bx.append(b));
    r.append(p || "", el("div", { class: "kl" }, `${x.h}${poemPunct(P, i)}`), bx, tip); list.append(r);
  });
  return slide("", el("div", { class: "rowh" }, `<span class="kicker">${P.title}</span>`), el("div", { class: "kleg" }, KINDS.map((k, n) => `<span class="kchip k${n}"><b>${k}</b>${KIND_TIP[k]}</span>`).join("")), list);
}
/* 讀出心情 */
const MOODS = [["😢", "孤單"], ["🥺", "捨不得"], ["💭", "想念"], ["🙏", "期待"], ["😊", "開心"], ["😠", "生氣"]];
/* 讀出心情：左邊是詩（提示一把關鍵句、關鍵字亮起來；提示二出現那一句的畫面和白話），右邊選心情，再用句框詞卡說一說 */
function poemPanel(P) {
  const box = el("div", { class: "ppanel" });
  P.lines.forEach((x, i) => box.append(el("div", { class: "prow", "data-i": i }, `<span class="pno">${i + 1}</span><span class="ptx">${x.h}${poemPunct(P, i)}</span>`)));
  return box;
}
/* 依純文字位置標色：略過注音的 IVS 選字符，詞語按鈕、生字標示裡的字也算得到。ranges：[[class, 第幾個字起, 幾個字]] */
const IVS_G = /[\u{E0100}-\u{E01EF}]/gu;
function plainOf(node) { return node.textContent.replace(IVS_G, ""); }
function markRanges(root, ranges) {
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
  let pos = 0;
  nodes.forEach(n => {
    const g = gsplit(n.data); const cls = g.map((_, i) => { const p = pos + i; const r = ranges.find(r => p >= r[1] && p < r[1] + r[2]); return r ? r[0] : ""; });
    pos += g.length; if (!cls.some(Boolean)) return;
    const frag = document.createDocumentFragment(); let i = 0;
    while (i < g.length) { let j = i; while (j < g.length && cls[j] === cls[i]) j++; const t = g.slice(i, j).join(""); if (cls[i]) { const sp = el("span", { class: cls[i] }); sp.textContent = t; frag.append(sp); } else frag.append(document.createTextNode(t)); i = j; }
    n.replaceWith(frag);
  });
}
function markKey(row, key) { const t = row.querySelector(".ptx"); if (!t || !key || t.dataset.marked) return; const i = plainOf(t).indexOf(key); if (i < 0) return; t.dataset.marked = 1; markRanges(t, [["mk", i, [...key].length]]); }
function framePicker(P, lines, moods, label) {
  /* 句框：按空格，再按下面的詞卡填進去 */
  const parts = P.frame.split(/＿+/); const slots = [];
  const fr = el("div", { class: "frame fpick" }); fr.append(el("span", { class: "lhk" }, "🧩 說說看"));
  parts.forEach((t, k) => { fr.append(document.createTextNode(t)); if (k < parts.length - 1) { const b = el("button", { type: "button", class: "slot" }, "？"); b.dataset.k = k; slots.push(b); fr.append(b); } });
  let cur = 0; const focus = k => { cur = k; slots.forEach((b, j) => b.classList.toggle("cur", j === k)); };
  slots.forEach((b, k) => b.onclick = () => focus(k)); focus(0);
  const bank = (arr, k, cls) => { const d = el("div", { class: "fbank " + cls }); arr.forEach(t => { const c = el("button", { type: "button", class: "fchip" }, t); c.onclick = () => { if (cur !== k) focus(k); slots[k].innerHTML = t; slots[k].classList.add("filled"); if (k + 1 < slots.length) focus(k + 1); }; d.append(c); }); return d; };
  const wrap = el("div", { class: "fwrap" }); wrap.append(fr, el("div", { class: "fbl" }, "① 選一句詩"), bank(lines, 0, "b0"), el("div", { class: "fbl" }, "② 選心情"), bank(moods, 1, "b1"));
  if (!proj()) { const say = el("button", { type: "button", class: "btn" }, "說好了"); say.onclick = () => { const v = slots.map(b => b.textContent).join("／"); if (slots.some(b => !b.classList.contains("filled"))) { say.textContent = "還有空格喔"; setTimeout(() => say.textContent = "說好了", 1200); return; } logText(qid(label), v); say.textContent = "✓ 完成"; say.disabled = true; }; wrap.append(say); }
  else { const r = el("button", { type: "button", class: "btn" }, "看參考說法"); r.onclick = () => r.replaceWith(el("div", { class: "lh lh3" }, `<span class="lhk">參考</span>${P.moodRef}`)); wrap.append(r); }
  return wrap;
}
function moodSlide(P) {
  const M = P.mood; const ki = P.moodLine, key = P.moodKey;
  const panel = poemPanel(P); const row = panel.querySelector(`.prow[data-i="${ki}"]`);
  const extra = el("div", { class: "pextra" });
  const level = lv => {
    if (lv >= 1) { row.classList.add("hot"); markKey(row, key); }
    if (lv >= 2 && !extra.childElementCount) { const p = poemPic(`${P.key}_${ki + 1}`, "small"); if (p) extra.append(p); extra.append(el("div", { class: "lwhole open" }, `<span class="lhk">白話</span>${P.lines[ki].bh}`)); }
  };
  const steps = el("div", { class: "steps" }, ["讀詩句", "找關鍵字", "選心情", "說一說"].map((t, i) => `<span><b>${i + 1}</b>${t}</span>`).join(""));
  const q = ladderQ(M, `${P.title}：讀出心情`, { onLevel: level, noPic: true, onDone: () => level(2) });
  const left = el("div", { class: "mleft" }); left.append(poemHead(P), panel, extra);
  const fp = framePicker(P, P.lines.map(x => plainText(x.h)), MOODS.map(m => m[1]), `${P.title}：用句框說心情`);
  const right = el("div", { class: "mright" }); right.append(q, fp);
  const grid = el("div", { class: "mgrid" }); grid.append(left, right);
  const s = slide("", el("div", { class: "rowh" }, `<span class="kicker">${P.title}　讀出心情</span>`), steps, grid); s.reveal = q.reveal; return s;
}
/* 五言絕句：左邊一格一個字，按一下數一個；右邊唸句尾的字，選出聲音一樣的兩個（注音後面的聲音先用顏色標好） */
function formPoemSlide(P) {
  const head = el("div", { class: "rowh" }); head.append(kick(`${P.title}　五言絕句`));
  const steps = el("div", { class: "steps" }, ["數一數：一句幾個字？一共幾句？", "唸一唸：哪兩個字聲音一樣？"].map((t, i) => `<span><b>${i + 1}</b>${t}</span>`).join(""));
  /* ① 數字數 */
  const grid = el("div", { class: "fgrid" }); let n = 0; const rows = [];
  const total = el("div", { class: "fsum" }, "按一個字，數一個。");
  const done1 = () => { total.className = "fsum ok"; total.innerHTML = `一句 <b>5</b> 個字 × <b>4</b> 句 ＝ <b>20</b> 個字<br>五「言」：一句五個字　絕句：一共四句`; };
  P.lines.forEach((x, i) => {
    const r = el("div", { class: "frow", "data-i": i }); r.append(el("span", { class: "pno" }, i + 1));
    const cells = gsplit(x.h).map(c => { const b = el("button", { type: "button", class: "fcell" }, c); b.onclick = () => { if (b.dataset.n) return; b.dataset.n = ++n; b.classList.add("on");
      if (cells.every(y => y.dataset.n)) { r.classList.add("full"); r.querySelector(".fcnt").textContent = "5 個字"; }
      total.textContent = `已經數了 ${n} 個字`; if (n === 20) done1(); }; return b; });
    r.append(...cells, el("span", { class: "pp" }, poemPunct(P, i)), el("span", { class: "fcnt" })); rows.push(r); grid.append(r);
  });
  const left = el("div", { class: "mleft" }); left.append(poemHead(P), grid, total);
  /* ② 押韻 */
  const right = el("div", { class: "mright" });
  right.append(el("div", { class: "fask" }, "📢 唸唸看句子最後一個字，選出<b>後面的聲音一樣</b>的兩個字。"));
  const zyh = e => `<span class="ezy">${e[1]}<b class="rime">${e[2]}</b>${e[3]}</span>`;
  const cards = el("div", { class: "ends" }); const pick = [];
  const hint = el("div", { class: "lhint" }); const id = qid(`${P.title}：押韻`); let wrong = 0, ok = false;
  const ans = P.rhyme.lines;
  const finish = () => { ok = true; ans.forEach(i => { cards.children[i].classList.add("ok"); rows[i].querySelector(".fcell:last-of-type").classList.add("rhy"); });
    hint.innerHTML = ""; hint.append(el("div", { class: "lh lh3" }, `<span class="lhk">說明</span>${P.rhyme.chars.map((c, k) => `${c}（${P.rhyme.zy[k]}）`).join("、")}後面的聲音都是「${P.rhyme.yun}」，這就叫做<b>押韻</b>。押韻的字常在第二句和第四句的最後。`)); };
  const level = lv => {
    hint.innerHTML = "";
    if (lv >= 1) { hint.append(el("div", { class: "lh lh1" }, `<span class="lhk">提示一</span>押韻的字，常在<b>第二句</b>和<b>第四句</b>的最後。`)); [1, 3].forEach(i => rows[i].classList.add("hot")); }
    if (lv >= 2) { hint.append(el("div", { class: "lh lh2" }, `<span class="lhk">提示二</span>只看<b class="rime">有顏色</b>的注音，找出一模一樣的兩個。`)); cards.classList.add("loud"); }
  };
  (P.ends || []).forEach((e, i) => {
    const b = el("button", { type: "button", class: "endc" }, `<span class="ech">${e[0]}</span>${zyh(e)}<small>第 ${i + 1} 句</small>`);
    b.onclick = () => {
      if (ok) return;
      if (proj()) { b.classList.toggle("sel"); return; }
      if (b.classList.contains("sel")) { b.classList.remove("sel"); pick.splice(pick.indexOf(i), 1); return; }
      b.classList.add("sel"); pick.push(i); if (pick.length < 2) return;
      const right2 = pick.every(k => ans.includes(k)); logAns(id, right2, pick.map(k => P.ends[k][0]).join(""));
      if (right2) return finish();
      wrong++; logHint(id, wrong); pick.forEach(k => { const c = cards.children[k]; c.classList.add("no", "shake"); setTimeout(() => c.classList.remove("no", "shake", "sel"), 700); }); pick.length = 0;
      if (wrong >= 3) { logHint(id, 3); finish(); } else level(wrong);
    };
    cards.append(b);
  });
  right.append(cards, hint);
  if (proj()) {
    const t = el("div", { class: "row2 ltools" });
    const auto = el("button", { type: "button", class: "btn" }, "一起數"); auto.onclick = () => grid.querySelectorAll(".fcell:not(.on)").forEach(b => b.click());
    [["提示一", 1], ["提示二", 2]].forEach(([nm, lv]) => { const b = el("button", { type: "button", class: "btn" }, nm); b.onclick = () => level(lv); t.append(b); });
    const a = el("button", { type: "button", class: "btn" }, "答案與說明"); a.onclick = finish; t.append(a); head.append(auto); right.append(t);
  }
  const g = el("div", { class: "mgrid fgridwrap" }); g.append(left, right);
  const s = slide("", head, steps, g); s.reveal = () => { grid.querySelectorAll(".fcell:not(.on)").forEach(b => b.click()); finish(); }; return s;
}
/* 比一比：左邊第一欄只放表頭（窄），右邊兩首詩一欄一首、等寬，每欄上方附原詩。
   投影：按格子顯示答案，那首詩的句子會亮起來。學生：先按下面的詞卡，再按要放的格子；放錯一次，那張卡在詩裡的句子亮起來；放錯兩次，正確的格子會閃。 */
function compareSlides() {
  const C = L.compare; const P = L.poems;
  const head = el("div", { class: "rowh" }); head.append(kick("兩首詩比一比"));
  const mkTable = () => { const t = el("div", { class: "cmpg" }); const pans = [];
    t.append(el("div", { class: "cmpk corner" }));
    P.forEach(p => { const h = el("div", { class: "cmph" }); const pn = poemPanel(p); pn.classList.add("sm"); pans.push(pn);
      h.append(el("div", { class: "cmpt" }, `〈${p.title}〉<small>${p.author}</small>`), pn); t.append(h); });
    return [t, pans]; };
  const [tb, panels] = mkTable();
  const lit = (c, ln) => { panels.forEach((pn, k) => pn.querySelectorAll(".prow").forEach(r => r.classList.toggle("hot", k === c && ln.includes(+r.dataset.i)))); };
  const cells = [];
  C.rows.forEach((r, ri) => {
    tb.append(el("div", { class: "cmpk" }, r.k));
    r.c.forEach(([txt, ln], c) => {
      const cell = el("div", { class: "cmpc", "data-r": ri, "data-c": c }); cells.push(cell);
      if (proj()) { const v = el("button", { type: "button", class: "cmpv pk" }, txt); v.onclick = () => { v.classList.add("open"); lit(c, ln); }; cell.append(v); }
      tb.append(cell);
    });
  });
  /* 一樣的地方：投影放在同一張表的最後一列；學生另一張 */
  const [tb2] = proj() ? [tb] : mkTable(); const sh = proj() ? tb : tb2;
  sh.append(el("div", { class: "cmpk" }, "一樣"));
  const same = el("div", { class: "cmps" }); same.append(el("div", { class: "cmpq" }, proj() ? "哪些說法是對的？" : "哪些說法是對的？對的都按下去。"));
  const sbank = el("div", { class: "fbank" }); let sOk = 0; const need = C.same.filter(x => x[1]).length;
  C.same.forEach(([t, ok, why], j) => { const b = el("button", { type: "button", class: "fchip" }, t); const id = proj() ? null : qid(`比一比：${plainText(t)}`);
    b.onclick = () => { if (b.disabled) return; b.disabled = true; b.classList.add(ok ? "ok" : "no"); b.insertAdjacentHTML("beforeend", `<small class="cwhy">${ok ? "✓" : "✗"} ${why}</small>`);
      if (id) { logAns(id, ok, plainText(t)); if (!ok) logHint(id, 1); } };
    sbank.append(b); });
  same.append(sbank); sh.append(same);
  const a = [head, tb];
  if (proj()) {
    const all = el("button", { type: "button", class: "btn" }, "全部顯示"); all.onclick = () => { tb.querySelectorAll(".cmpv").forEach(v => v.classList.add("open")); lit(-1, []); }; head.append(all);
  } else {
    /* 詞卡 */
    const cardsRow = el("div", { class: "cmpbank" }); cardsRow.append(el("span", { class: "fbl" }, "詞卡：先按卡片，再按格子"));
    let sel = null; const all = [];
    C.rows.forEach((r, ri) => r.c.forEach(([txt, ln], c) => all.push({ txt, ln, ri, c })));
    all.sort(() => Math.random() - .5).forEach(o => { const b = el("button", { type: "button", class: "fchip cmpcard" }, o.txt); o.b = b; o.id = qid(`比一比：${plainText(o.txt)}`); o.wrong = 0;
      b.onclick = () => { if (b.disabled) return; if (sel) sel.b.classList.remove("cur"); sel = sel === o ? null : o; if (sel) b.classList.add("cur"); };
      cardsRow.append(b); });
    cells.forEach(cell => cell.onclick = () => {
      if (!sel || cell.classList.contains("filled")) return; const o = sel; const ok = +cell.dataset.r === o.ri && +cell.dataset.c === o.c;
      logAns(o.id, ok, `${C.rows[+cell.dataset.r].k}／${P[+cell.dataset.c].title}`);
      if (ok) { cell.classList.add("filled"); cell.append(el("div", { class: "cmpv open" }, o.txt)); o.b.disabled = true; o.b.classList.remove("cur"); o.b.classList.add("used"); sel = null; lit(o.c, o.ln); tb.querySelectorAll(".cmpc.tgt").forEach(x => x.classList.remove("tgt"));
        if (cells.every(x => x.classList.contains("filled"))) cardsRow.querySelector(".fbl").textContent = "✓ 全部放好了！"; return; }
      o.wrong++; logHint(o.id, Math.min(o.wrong, 2)); cell.classList.add("shake"); setTimeout(() => cell.classList.remove("shake"), 400);
      lit(o.c, o.ln);
      if (o.wrong >= 2) cells.find(x => +x.dataset.r === o.ri && +x.dataset.c === o.c).classList.add("tgt");
    });
    a.push(cardsRow);
  }
  const s = slide("", ...a); s.reveal = () => tb.querySelectorAll(".cmpv").forEach(v => v.classList.add("open"));
  if (proj()) return [s];
  const h2 = el("div", { class: "rowh" }); h2.append(kick("兩首詩比一比：一樣的地方"));
  return [s, slide("", h2, tb2)];
}
/* 認識詩人與背景（投影） */
function introSlide(P, first) {
  const a = [poemHead(P), el("div", { class: "bub" }, `💬 ${P.who}`)];
  if (P.titleNote) a.push(el("div", { class: "pnote" }, `📖 ${P.titleNote}`));
  if (first && L.bg) a.push(el("div", { class: "pnote" }, `🏯 ${L.bg}`));
  if (P.tx) { const d = el("details", { class: "txbio" }); d.innerHTML = `<summary>📗 課本的作者簡介</summary>`; d.append(txOpen() ? txPara(P.tx.bio) : txLock("作者簡介")); a.push(d); }
  a.push(el("div", { class: "frame" }, `<span class="lhk">說說看</span>${P.warm}`));
  return slide("", el("div", { class: "rowh" }, `<span class="kicker">認識詩人</span>`), ...a);
}
function readPoemSlide(P) {
  const box = poemBox(P, { pause: true });
  const rd = el("button", { type: "button", class: "btn say-btn" }, `${SPK} 逐句朗讀`); rd.onclick = () => readAloud(box, rd);
  const head = el("div", { class: "rowh" }); head.append(kick("讀一讀"), rd);
  const a = [head, poemHead(P), box, el("div", { class: "hint" }, "「／」是停頓的地方：先唸兩個字，停一下，再唸三個字。")];
  if (!proj()) a.push(readChallenge(box, `朗讀〈${P.title}〉`));
  return slide("", ...a);
}
/* 課本注釋與語譯：一句一列，左邊詩句、右邊課本語譯的那一段。詩句裡的詞和語譯裡意思一樣的詞用同一個顏色；注釋放在那一句下面。
   一列一列按開，不會一次出現一大段字；按詩句裡有顏色的詞，語譯裡同顏色的詞會閃一下。 */
function noteSlide(P) {
  const head = el("div", { class: "rowh" }); head.append(kick("課本注釋與語譯"));
  if (!txOpen()) return slide("", head, poemHead(P, { notes: true }), poemBox(P, { notes: true }), txLock("注釋、語譯"));
  const noteOf = n => { const k = P.tx.notes[n - 1]; return k == null ? "" : `<span class="ntk">${CIRC[n]}</span>${L.text[k]}`; };
  const list = el("div", { class: "tlist" }); const rows = [];
  if (P.tnote) list.append(el("div", { class: "tltitle" }, `<span class="ntk">${CIRC[P.tnote]}</span>題目：${noteOf(P.tnote).replace(/^<span class="ntk">.<\/span>/, "")}`));
  P.lines.forEach((x, i) => {
    const marks = (P.tl && P.tl[i]) || []; const has = new Set(marks.map(m => m[0]));
    const r = el("div", { class: "tlrow", "data-i": i });
    const pl = el("div", { class: "tlpoem" }); pl.append(el("span", { class: "pno" }, i + 1));
    const tx = el("span", { class: "ptx" }); tx.innerHTML = x.ch.map((c, k) => `${has.has(k) ? `<span class="hk hc${k + 1}" data-k="${k}">${c.h}</span>` : c.h}${c.n ? ntBtn(c.n) : ""}`).join("") + poemPunct(P, i);
    pl.append(tx);
    const tr = el("div", { class: "tltr" });
    const seg = el("div", { class: "tlseg" }); seg.innerHTML = L.text[P.tx.lines[i]] || ""; seg.querySelectorAll("button.w").forEach(b => b.replaceWith(...b.childNodes)); markRanges(seg, marks.map(([k, a, n]) => [`hk hc${k + 1}`, a, n]));
    seg.querySelectorAll(".hk").forEach(sp => { const k = [...sp.classList].find(c => /^hc\d/.test(c)); sp.dataset.k = +k.slice(2) - 1; });
    const nts = x.ch.filter(c => c.n).map(c => el("div", { class: "tlnote", "data-n": c.n }, noteOf(c.n)));
    tr.append(el("span", { class: "shlab" }, "📗 課本語譯"), seg, ...nts);
    const cover = el("button", { type: "button", class: "tlcover" }, "按一下，看這一句的語譯");
    r.append(pl, tr, cover); rows.push(r);
    const open = () => r.classList.add("open");
    cover.onclick = open;
    pl.addEventListener("click", e => { const b = e.target.closest(".ntn"); open(); const k = e.target.closest(".hk");
      if (k) seg.querySelectorAll(`.hk[data-k="${k.dataset.k}"]`).forEach(z => { z.classList.remove("tlblink"); void z.offsetWidth; z.classList.add("tlblink"); });
      if (b) { const t = tr.querySelector(`.tlnote[data-n="${b.dataset.n}"]`); if (t) { t.classList.remove("tlblink"); void t.offsetWidth; t.classList.add("tlblink"); } } });
    list.append(r);
  });
  const all = el("button", { type: "button", class: "btn" }, "全部顯示"); all.onclick = () => rows.forEach(r => r.classList.add("open"));
  head.append(all, sayBtn(() => plainText(L.text[P.tx.trans]), "唸語譯"));
  const whole = el("details", { class: "txbio" }); whole.innerHTML = "<summary>📗 課本語譯整段</summary>"; whole.append(txPara(P.tx.trans));
  const ph = poemHead(P); ph.classList.add("inl"); head.prepend(ph);
  const s = slide("", head, list, whole); s.reveal = all.onclick; return s;
}
/* 閱讀理解：題目旁邊放那首詩；提示一把相關的句子亮起來、標出關鍵字 */
function readSlide(x, label) {
  const holder = el("div");
  const build = (x, label) => {
    const ps = x.p === 2 ? L.poems : x.p === "x" ? [L.rpoem] : [L.poems[x.p || 0]]; const panels = ps.map(p => { const pn = poemPanel(p); if (ps.length > 1) pn.classList.add("sm"); return pn; });
    const left = el("div", { class: "mleft" }); ps.forEach((p, k) => left.append(poemHead(p), panels[k]));
    if (x.p === "x" && L.rpoem.notes) { /* 課外古詩：附注釋，語譯按開才看 */
      left.append(el("div", { class: "rnotes" }, L.rpoem.notes.map((n, i) => `<div><span class="ntk">${CIRC[i + 1]}</span><b>${n[0]}</b>：${n[1]}</div>`).join("")));
      const d = el("details", { class: "txbio" }); d.innerHTML = `<summary>看語譯</summary><div class="txp">${L.rpoem.trans}</div>`; left.append(d); }
    const extra = el("div", { class: "pextra" }); left.append(extra);
    const level = lv => { if (lv < 1) return; panels.forEach(pn => (x.ln || []).forEach(i => { const r = pn.querySelector(`.prow[data-i="${i}"]`); if (r) { r.classList.add("hot"); markKey(r, x.key); } }));
      if (lv >= 2 && x.pic && !extra.childElementCount) { const pc = poemPic(x.pic, "small"); if (pc) extra.append(pc); } };
    const q = ladderQ(x, label, { onLevel: level, noPic: true, onAlt: (ax, al) => { const g = build(ax, al); holder.firstChild.replaceWith(g); g.classList.add("altq"); } });
    const right = el("div", { class: "mright" }); right.append(q);
    const g = el("div", { class: "mgrid rgrid" }); g.append(left, right); g.reveal = q.reveal; return g;
  };
  const g = build(x, label); holder.append(g);
  const s = slide("", el("div", { class: "rowh" }, `<span class="kicker">${x.p === "x" ? "課外古詩閱讀" : "閱讀理解"}</span>`), holder); s.reveal = () => holder.firstChild.reveal && holder.firstChild.reveal(); return s;
}
/* 賞析：用「畫面 → 心情」組織圖讀懂課本賞析。投影按一下出現心情；學生從詞卡選（選錯一次，詩裡的句子亮起來；選錯兩次，出現課本的關鍵句） */
function shangSlide(P) {
  const head = el("div", { class: "rowh" }); head.append(kick(`${P.title}　賞析：畫面 → 心情`));
  const panel = poemPanel(P);
  const feels = P.shangCards.map(c => c.feel);
  const rows = el("div", { class: "shrows" });
  const lit = idx => { panel.querySelectorAll(".prow").forEach(r => r.classList.toggle("hot", idx.includes(+r.dataset.i))); };
  P.shangCards.forEach((c, j) => {
    const r = el("div", { class: "shrow" });
    const pics = el("div", { class: "shpics" }); (c.pics || []).forEach(k => { const p = poemPic(k, "tiny"); if (p) pics.append(p); });
    const scene = el("div", { class: "shscene" }); scene.append(el("div", { class: "shlab" }, `🖼️ 畫面（第 ${c.lines.map(i => i + 1).join("、")} 句）`), el("div", {}, c.scene));
    const feel = el("div", { class: "shfeel" }); feel.append(el("div", { class: "shlab" }, "➜ 💗 心情"));
    const src = el("div", { class: "shsrc" }); if (txOpen() && L.text[c.srcI]) src.append(el("span", {}, "📗 課本："), txPara(c.srcI));
    scene.onmouseenter = () => lit(c.lines); r.onclick = () => lit(c.lines);
    if (proj()) { const v = el("div", { class: "shval pk" }, c.feel); v.onclick = e => { e.stopPropagation(); v.classList.add("open"); src.classList.add("open"); }; feel.append(v); }
    else {
      const id = qid(`${P.title}賞析${j + 1}`); let wrong = 0, done = false;
      const ch = el("div", { class: "fbank" });
      [...feels].sort(() => Math.random() - .5).forEach(t => { const b = el("button", { type: "button", class: "fchip" }, t); b.onclick = () => {
        if (done || b.disabled) return; const ok = t === c.feel; logAns(id, ok, t);
        if (ok) { done = true; b.classList.add("ok"); src.classList.add("open"); return; }
        wrong++; logHint(id, wrong); b.classList.add("no"); b.disabled = true; if (wrong >= 1) lit(c.lines); if (wrong >= 2) src.classList.add("open");
      }; ch.append(b); });
      feel.append(ch);
    }
    r.append(pics, scene, feel, src); rows.append(r);
  });
  const left = el("div", { class: "mleft" }); left.append(poemHead(P), panel);
  const grid = el("div", { class: "shgrid" }); grid.append(left, rows);
  const a = [head, grid];
  if (txOpen()) { const d = el("details", { class: "txbio" }); d.innerHTML = "<summary>📗 課本賞析全文（老師參考）</summary>"; P.tx.shang.forEach(k => d.append(txPara(k))); a.push(d); }
  const s = slide("", ...a); s.reveal = () => { rows.querySelectorAll(".shval").forEach(v => v.classList.add("open")); rows.querySelectorAll(".shsrc").forEach(v => v.classList.add("open")); }; return s;
}
/* 自己讀一首：先看注釋和情境圖配對，再回答問題 */
function xpoemSlides(X) {
  const notes = el("div", { class: "pnotes" }, X.notes.map(([a, b]) => `<span><b>${a}</b>：${b}</span>`).join(""));
  const first = slide("", el("div", { class: "rowh" }, `<span class="kicker">自己讀一首</span>`), poemHead(X), el("div", { class: "bub" }, `💬 ${X.who}`), poemBox(X, { pause: true }), el("div", { class: "kicker" }, "注釋"), notes,
    el("div", { class: "hint" }, "用學過的方法讀：先看注釋，再一句一句對照白話，最後想一想詩人的心情。"));
  return [first, ...X.lines.map((x, i) => lineCard(X, i)), ...X.qs.map((x, i) => { const q = ladderQ(x, `相思${i + 1}`); const s = slide("", q); s.reveal = q.reveal; return s; })];
}
function poemText() {
  const P = L.poems; const qs = (arr, tag) => arr.map((x, i) => { const q = ladderQ(x, `${tag}${i + 1}`); const s = slide("", q); s.reveal = q.reveal; return s; });
  const lines = P.flatMap(p => p.lines.map((x, i) => lineCard(p, i)));
  if (proj()) return deck([
    { name: "認識詩人", hint: "認識兩位詩人，想一想自己送別、想念的經驗。", slides: P.map((p, i) => introSlide(p, i === 0)) },
    { name: "讀一讀", hint: "跟著停頓唸：兩個字，停一下，三個字。", slides: P.map(readPoemSlide) },
    { name: "詩句對照", hint: "按詩句，下面出現白話；📖 是這個詞原本的意思。右邊是這一句的畫面。", slides: lines },
    { name: "注釋與語譯", hint: "一句一句看課本語譯。同顏色＝意思一樣；按詩句裡有顏色的詞，語譯裡也會亮。", slides: P.map(noteSlide) },
    { name: "四格畫面", hint: "一句一個畫面。按一下看是「事、景、情」哪一種。", slides: P.map(fourPanel) },
    { name: "讀出心情", hint: "從詩句裡的字，推想詩人的心情。答不出來時，依序按提示一、提示二。", slides: P.map(moodSlide) },
    { name: "賞析", hint: "看每個畫面，想一想詩人的心情；最後對照課本怎麼說。", slides: P.map(shangSlide) },
    { name: "五言絕句", hint: "按字數一數；再唸句尾的字，找出押韻。", slides: P.map(formPoemSlide) },
    { name: "比一比", hint: "按格子看答案，那首詩相關的句子會亮起來。", slides: compareSlides() },
    { name: "閱讀理解", hint: "左邊是詩。答錯時先給提示一（句子亮起來），再給提示二。", slides: L.readq.map((x, i) => readSlide(x, `閱讀理解${i + 1}`)) },
    { name: "自己讀一首", hint: "用學過的方法，自己讀一首新的五言絕句。", slides: xpoemSlides(L.xpoem) },
  ]);
  return deck([
    { name: "讀一讀", hint: "跟著停頓唸，再按 🎤 自己唸一次。", slides: P.map(readPoemSlide) },
    { name: "詩句對照", hint: "先按詩句，再按它的意思。答錯會出現圖和白話幫你。", slides: lines },
    { name: "注釋與語譯", hint: "一句一句按開看語譯。同顏色＝意思一樣；按詩句裡有顏色的詞試試看。", slides: P.map(noteSlide) },
    { name: "事景情", hint: "每一句是在寫當下的事、景物，還是想念？", slides: P.map(kindSlide) },
    { name: "讀出心情", hint: "選出詩人的心情，再用句框說一說。", slides: P.map(moodSlide) },
    { name: "賞析", hint: "看每個畫面，想一想詩人的心情；最後對照課本怎麼說。", slides: P.map(shangSlide) },
    { name: "五言絕句", hint: "按字數一數；再唸句尾的字，找出押韻。", slides: P.map(formPoemSlide) },
    { name: "比一比", hint: "先按詞卡，再按它該放的格子。", slides: compareSlides() },
    { name: "閱讀理解", hint: "看左邊的詩回答。答錯會出現提示，句子會亮起來。", slides: L.readq.map((x, i) => readSlide(x, `閱讀理解${i + 1}`)) },
    { name: "自己讀一首", hint: "用學過的方法，自己讀一首新的詩。", slides: xpoemSlides(L.xpoem) },
    { name: "完成", slides: [finishSlide()] },
  ], { submit: true });
}
