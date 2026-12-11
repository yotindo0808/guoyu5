/* ══════════ 五年級：高年級題型（沿用六年級 guoyu6，版面、題型、互動方式相同）══════════ */
/* 五年級不分層：core.js 的層級、報讀等級介面都只用預設值 */
function tier() { return "std"; }
function ttsLevel() { return ttsLocked() ? "none" : "all"; }
function mk(t) { return String(t); }

/* ── 核心詞情境連續圖、生字成語情境圖：各課的圖在建置時畫好，放在課次資料 L.art ── */
const CM = { get comics() { return (L && L.art && L.art.comics) || {}; }, get cy() { return (L && L.art && L.art.cy) || {}; } };


/* ── 多感官：朗讀、音效、手寫描字 ── */

function readParts() {
    const typing = load("nobank") === "1"; const ctx = { typing }; const lk = {}; L.bank.forEach(b => lk[b.t] = b.h);
    const sum = L.summary.map(r => {
      const line = fillLine(r.parts, [], ctx, "段落大意" + r.label); const stem = el("div", { class: "big-line" }); stem.append(line);
      const s = slide("", kick(r.label), sayRow(stem), stem, typing ? null : el("div", { style: "height:1em" }), typing ? null : bankBox(L.bank, ctx));
      s.onshow = () => { ctx.slideBlanks = line.blanks; const b = line.blanks.find(x => !x.classList.contains("ok")); if (b && !typing) b.click(); };
      s.reveal = () => revealBlanks(line.blanks, lk); return s;
    });
    const mode = el("span", { class: "seg2" });
    [["詞庫版", false], ["無詞庫版", true]].forEach(([t, v]) => { const b = el("button", { type: "button", "aria-pressed": String(typing === v) }, t); b.onclick = () => { store("nobank", v ? "1" : "0"); render(); }; mode.append(b); });
    const c2 = { typing: true };
    const cause = L.cause.map(r => {
      const a = fillLine(r.do, r.doAns, c2, r.place + "做法"), b = fillLine(r.why, r.whyAns, c2, r.place + "原因");
      const lab = r.lab || ["做法", "原因"];
      const d1 = el("div", { class: "blk big-line" }); d1.append(el("span", { class: "step" }, lab[0]), a);
      const d2 = el("div", { class: "blk big-line" }); d2.append(el("span", { class: "step" }, lab[1]), b);
      const s = slide("", kick(r.place), d1, d2); s.reveal = () => revealBlanks([...a.blanks, ...b.blanks]); return s;
    });
    const mq = (L.mainq || []).map((q, i) => { const c = choiceQ(q.q, q.opts, q.ans, `主要觀點${i + 1}`); const s = slide("", sayRow(c), c); s.reveal = c.reveal; return s; });
    if (L.openq) { const oq = el("div", { class: "stem" }, L.openq.q);
      mq.push(slide("", sayRow(oq), oq, el("div", { class: "hint" }, L.openq.hint), writeBox("主要觀點3（開放題）"), refBox(L.openq.ref))); }
    return { sum, mode, cause, mq, typing };
}
/* ── 課文：課名作者、文體與結構（投影上課用） ── */
function lessonHead() {
  return el("div", { class: "lhead" }, `<span class="ltitle">${L.title}</span>${L.author ? `<span class="lauth"><small>作者</small>${L.authorh || L.author}</span>` : ""}`);
}
function peekBox(html, cls) {
  const b = el("button", { type: "button", class: "fpk " + (cls || "") }, `<span class="fpk-c">${html}</span><span class="fpk-h">按一下顯示</span>`);
  b.onclick = () => b.classList.toggle("open"); return b;
}
function formSlides(F) {
  const head = t => { const r = el("div", { class: "rowh" }); const b = el("button", { type: "button", class: "btn" }, "全部顯示"); b.onclick = () => b.closest(".slide").querySelectorAll(".fpk").forEach(x => x.classList.add("open")); r.append(kick(t), b); return r; };
  /* 1 文體 */
  const g = el("div", { class: "fgenre" });
  g.append(el("div", { class: "fgname" }, F.genre),
    el("div", { class: "plainbub" }, `<span class="ico" aria-hidden="true">💬</span>${F.gplain}`),
    el("div", { class: "fgpara" }, F.paras));
  const det = el("details", { class: "tnote" }, `<summary>教師補充</summary><div>${F.gsrc}</div>`);
  const s1 = slide("", kick("文體"), g, det);
  /* 2 課文結構 */
  const st = el("div", { class: "fstruct" });
  st.append(el("div", { class: "fsroot" }, L.title));
  const row = el("div", { class: "fsrow" + (F.rows ? " rows" : "") });
  F.struct.forEach((c, k) => {
    const col = el("div", { class: "fscol fs" + k }); col.style.setProperty("--n", c.items.length);
    col.append(el("div", { class: "fshead" }, `${c.h}${c.p ? `<span class="fsp">${c.p}</span>` : ""}`));
    c.items.forEach(it => {
      const box = el("div", { class: "fsitem" });
      if (it.h) box.append(el("div", { class: "fsih" }, `${it.h}${it.p ? `<span class="fsp">${it.p}</span>` : ""}`));
      box.append(peekBox(it.t)); col.append(box);
    });
    row.append(col);
  });
  st.append(row);
  const s2 = slide("", head("課文結構"), el("div", { class: "hint" }, "先讓學生說說看每一部分寫什麼，再按格子顯示。"), st);
  s2.reveal = () => s2.querySelectorAll(".fpk").forEach(x => x.classList.add("open"));
  /* 3 找到寫作點子 */
  const fl = el("div", { class: "fidea" });
  F.idea.forEach((x, k) => {
    const c = el("div", { class: "ficard" });
    c.append(el("div", { class: "fih" }, `<span class="finum">${k + 1}</span>${x.h}`), el("div", { class: "fiq" }, x.q), peekBox(x.t));
    fl.append(c);
  });
  const s3 = slide("", head(F.ideaT || "找到寫作點子"), el("div", { class: "hint" }, F.ideaH || "作者怎麼把生活中的小事變成文章？"), fl);
  s3.reveal = () => s3.querySelectorAll(".fpk").forEach(x => x.classList.add("open"));
  /* 4 其他形式提問（例：開頭和結尾），版面同「找到寫作點子」 */
  const more = (F.more || []).map(m => {
    const fm = el("div", { class: "fidea" });
    m.items.forEach((x, k) => { const c = el("div", { class: "ficard" }); c.append(el("div", { class: "fih" }, `<span class="finum">${k + 1}</span>${x.h}`), el("div", { class: "fiq" }, x.q), peekBox(x.t)); fm.append(c); });
    const s = slide("", head(m.t), el("div", { class: "hint" }, m.h || ""), fm); s.reveal = () => s.querySelectorAll(".fpk").forEach(x => x.classList.add("open")); return s;
  });
  return [s1, s2, s3, ...more];
}


function quizSlides() {
  return L.chfill.map((x, i) => {
    const r = pickRow(x.opts.map(o => o.h), x.ans, `語詞測驗${i + 1}（${x.c}）`, "ab");
    const line = el("div", { class: "big-line" }); let blank;
    x.parts.forEach(p => { if (typeof p === "number") { blank = el("span", { class: "blank" }, "　".repeat(Math.max(2, x.opts[x.ans].t.length))); line.append(blank); } else line.insertAdjacentHTML("beforeend", p); });
    r.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { blank.innerHTML = x.opts[k].h; blank.classList.toggle("ok", !proj() && k === x.ans); blank.classList.toggle("no", !proj() && k !== x.ans); }));
    const w = el("div", { class: "pickwrap" }); w.append(r);
    const s = slide("", sayRow(line), line, w); s.reveal = () => { r.reveal(); blank.innerHTML = x.opts[x.ans].h; blank.classList.add("ok"); };
    return s;
  });
}
function yjBuild(which) {
    const Y = L.yj; const P = proj(); const sections = [];
    const DOT = ["①", "②", "③", "④", "⑤", "⑥", "⑦"];
    const sec = (group, name, hint, slides, extra) => sections.push(Object.assign({ group, name, hint, slides, seq: true, dotChars: slides.map((x, k) => DOT[k] || String(k + 1)) }, extra || {}));
    const tnote = (...htmls) => { const d = el("details", { class: "tnote only-proj" }); d.append(el("summary", {}, "教師提示")); htmls.filter(Boolean).forEach(h => d.insertAdjacentHTML("beforeend", `<div>${h}</div>`)); return d; };
    const segLine = (sg, cls) => { const d = el("div", { class: "big-line segline " + (cls || "") }); sg.forEach(x => d.append(el("span", { class: x.r ? "sg r" + x.r : "sg" }, x.h))); return d; };
    const roleKey = rs => el("div", { class: "rolekey" }, `<span class="ra">${rs[0]}</span><span class="rb">${rs[1]}</span>`);
    const sceneBox = (onPick) => {
      const wrap = el("div", { class: "scenebox" }); const row = el("div", { class: "scenes" }); const ws = el("div", { class: "scenews" });
      Y.scenes.forEach((sc, k) => { const b = el("button", { type: "button", class: "chip" }, sc.n); b.onclick = () => { row.querySelectorAll(".chip").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); ws.innerHTML = ""; ws.append(el("span", { class: "hint" }, `在「${sc.n}」可能會遇到：`)); sc.ws.forEach(w => ws.append(el("span", { class: "wchip" }, w))); if (onPick) onPick(sc); }; row.append(b); });
      wrap.append(el("div", { class: "hint" }, "想不到要寫什麼？先選一個場景："), row, ws); return wrap;
    };
    const ownProd = (label, keys, ref) => {
      if (P) return null;
      return produce({ label, answer: plainText(ref),
        check: t => { const miss = keys.filter(k => !t.includes(k)); return miss.length ? { st: "no", msg: `句子裡要用到「${miss.join("」和「")}」` } : { st: "check", msg: "老師會再看句子通不通順" }; } });
    };
    const checkBox = (items) => { const d = el("details", { class: "selfck" }); d.append(el("summary", {}, "寫完後，檢查自己的句子"), checklist(items)); return d; };

    /* ── 造句（詞語）── */
    if (which === "zj") Y.zj.forEach((z, zi) => {
      const W = z.w;
      const s1 = slide("", kick("① 看懂"), el("div", { class: "pat" }, z.wh),
        el("div", { class: "blk dictln" }, `<span class="ico" role="img" aria-label="字典" title="字典的解釋">📖</span>${z.say}`), el("div", { class: "blk" }, `<span class="plainbub"><span class="ico" role="img" aria-label="簡單說" title="簡單說">💬</span>${z.plain}</span>`),
        el("div", { class: "blk" }, `<span class="ico" role="img" aria-label="課文句子" title="課文句子">📗</span><span class="big-line">${z.orig}</span>`),
        tnote(`<b>引導</b>${z.guide}`, `<b>例句</b><ol>${z.vex.map(x => `<li>${x}</li>`).join("")}</ol>`));
      s1.firstChild.prepend(sayRow(s1.firstChild, "唸這一張"));
      const order = zi % 2 ? [1, 0] : [0, 1];
      const q2 = choiceQ(`哪一句的「${W}」用得對？`, order.map(k => z.use[k]), order.indexOf(z.ans), `${W}：用法判斷`);
      const s2 = slide("", kick("② 選用法"), sayRow(q2), q2); s2.reveal = q2.reveal;
      const parts = el("div", { class: "big-line segline" }); z.parts.forEach(x => { const sp = el("span", { class: x.r ? "pt" + (x.t === W ? " pw" : "") : "" }); sp.insertAdjacentHTML("beforeend", x.h); if (x.r) sp.append(el("small", {}, x.r)); parts.append(sp); });
      const exs = el("ol", { class: "exlist" }); z.ex.forEach(x => exs.append(el("li", {}, x.h)));
      const s3 = slide("", kick("③ 看例句"), el("div", { class: "hint" }, "看看這個句子用了哪些材料："), parts, el("div", { class: "hint", style: "margin-top:.8em" }, "再讀兩個例句："), exs);
      s3.firstChild.prepend(sayRow(s3.firstChild, "唸例句"));
      const half = el("div", { class: "big-line" }); const line = fillLine(z.half, z.half.filter(x => typeof x === "number").map(() => ""), { typing: true }, `${W}：完成句子`); line.blanks.forEach(b => b.size = 9); half.append(line);
      const ideas = el("div", { class: "ideas" }); z.ideas.forEach(x => ideas.append(el("span", { class: "wchip" }, x)));
      const ib = el("button", { type: "button", class: "btn" }, "想不出來？看看點子"); ideas.hidden = true; ib.onclick = () => { ideas.hidden = !ideas.hidden; };
      const s4 = slide("", kick("④ 完成句子"), el("div", { class: "hint" }, P ? "請同學說說看，空格裡可以填什麼。" : allowedModes().includes("say") ? "在空格裡寫上適合的內容：可以打字，也可以按 🎤 用說的。" : "在空格裡寫上適合的內容。"), half, z.hint ? el("div", { class: "hint" }, z.hint) : null, tools(ib), ideas);
      const own = el("div", { class: "stem" }, z.own);
      const s5 = slide("", kick("⑤ 自己造句"), splitBox([sayRow(own), own, sceneBox()], [ownProd(`${W}：自己造句`, [W], z.ref), refBox(z.ref, "看參考例句"),
        checkBox([`有用到「${W}」`, "詞語的意思用對了", "有寫出誰、發生什麼事", "有完整的標點符號", "讀起來通順"])]));
      sec("造句", W, `「${W}」：看懂 → 選用法 → 看例句 → 完成句子 → 自己造句`, [s1, s2, s3, s4, s5]);
    });

    /* ── 句型 ── */
    if (which === "jx") Y.jx.forEach((p, pi) => {
      const K = p.keys, NM = p.name;
      const s1 = slide("", kick("① 看懂"), el("div", { class: "pat" }, p.nh), el("div", { class: "blk" }, `<span class="plainbub"><span class="ico" role="img" aria-label="簡單說" title="簡單說">💬</span>${p.plain}</span>`), roleKey(p.roles),
        el("div", { class: "hint" }, "課文句子："), segLine(p.orig),
        tnote(`<b>引導</b>${p.guide}`, `<b>說明</b>${p.say}`, `<b>解析</b>${p.xi}`, `<b>例句</b><ol>${p.vex.map(x => `<li>${x}</li>`).join("")}</ol>`));
      s1.firstChild.prepend(sayRow(s1.firstChild, "唸這一張"));
      const exSlides = p.ex.map((x, k) => {
        const q = qid(`${NM}：拆例句${k + 1}`); const box = el("div", { class: "big-line segline segq" }); const msg = el("div", { class: "segmsg", "aria-live": "polite" });
        const segs = x.segs.map(g => { if (!g.r) { const sp = el("span", { class: "sg" }, g.h); box.append(sp); return null; } const b = el("button", { type: "button", class: "sg segb" }, g.h); b.dataset.r = g.r; box.append(b); return b; }).filter(Boolean);
        let done = false;
        const show = () => { segs.forEach(b => b.classList.add("r" + b.dataset.r)); box.classList.add("answered"); msg.innerHTML = `<span class="okmsg">√ 對！</span> 前面是「${p.roles[0]}」，後面是「${p.roles[1]}」。` + (x.tip ? `<div class="tipch">${x.tip}</div>` : ""); };
        segs.forEach(b => b.onclick = () => { if (done) return; if (b.dataset.r === "b") { done = true; logAns(q, true, "對"); b.classList.add("ok"); show(); } else { logAns(q, false, "選了前半"); b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 600); msg.innerHTML = `<span class="nomsg">這一段是「${p.roles[0]}」。</span>再找找看，哪一段是「${p.roles[1]}」？`; } });
        const sl = slide("", kick(`② 拆例句 ${k + 1}`), el("div", { class: "hint" }, `按一下說「${p.roles[1]}」的那一段。`), roleKey(p.roles), sayRow(box, "唸句子"), box, msg);
        sl.reveal = () => { done = true; show(); }; return sl;
      });
      const combo = comboSlide(p);
      const h = p.half;
      /* 投影時右欄只有提示按鈕，改成一欄（字級會放大填滿）；學生練習左題目、右作答 */
      const halfBox = (L, R) => P ? [...L, ...R.filter(Boolean)] : splitBox(L, R);
      const hf = el("div", { class: "big-line" }, `${h.front}<span class="gap">＿＿＿＿＿＿</span>`);
      const sF = slide("", kick("④ 換一半：接後半句"), halfBox([el("div", { class: "hint" }, `前半句給你了，接著說出或寫出後半句，記得用「${K[1]}」。`), sayRow(hf), hf],
        [cardPeek(p.backs.filter(b => !b.hint), "看看組句的後半句卡"), P ? null : produce({ label: `${NM}：接後半句`, answer: plainText(h.fref), check: t => t.includes(K[1]) ? { st: "check", msg: "老師會再看句子通不通順" } : { st: "no", msg: `後半句要用到「${K[1]}」` } }), refBox(h.fref, "看參考答案")]));
      const hb = el("div", { class: "big-line" }, `<span class="gap">＿＿＿＿＿＿</span>${h.back}`);
      const sB = slide("", kick("④ 換一半：補前半句"), halfBox([el("div", { class: "hint" }, K[0] ? `後半句給你了，補上前半句，記得用「${K[0]}」。` : `後半句給你了，補上前半句：${plainText(p.roles[0])}。`), sayRow(hb), hb],
        [cardPeek(p.fronts.filter(f => !f.hint), "看看組句的前半句卡"), P ? null : produce({ label: `${NM}：補前半句`, answer: plainText(h.bref), check: t => (!K[0] || t.includes(K[0])) ? { st: "check", msg: "老師會再看句子通不通順" } : { st: "no", msg: `前半句要用到「${K[0]}」` } }), refBox(h.bref, "看參考答案")]));
      const st = el("div", { class: "stem" }, `用「${p.nh}」自己造一個句子。`);
      const s6 = slide("", kick("⑤ 自己造句"), splitBox([sayRow(st), st, sceneBox()], [ownProd(`${NM}：自己造句`, K, p.ref), refBox(p.ref, "看參考例句"),
        checkBox([K[0] ? `有用到「${K[0]}」和「${K[1]}」` : `有用到「${K[1]}」`, "前後兩句在寫同一件事", `前半是「${plainText(p.roles[0])}」，後半是「${plainText(p.roles[1])}」`, "有完整的標點符號", "讀起來通順"])]));
      sec("句型", NM, `「${NM}」：看懂 → 拆例句 → 詞卡組句 → 換一半 → 自己造句`, [s1, ...exSlides, combo, sF, sB, s6], { dotChars: ["①", ...exSlides.map(() => "②"), "③", "④", "④", "⑤"] });
    });

    if (which !== "jx") return sections;
    /* ── 句型比一比 ── */
    const names = Y.jx.map(p => p.nh);
    const cmp = el("div", { class: "cmp3" });
    Y.jx.map(p => {
      const c = el("div", { class: "c3" });
      c.append(el("div", { class: "c3n" }, p.nh), el("div", { class: "plainbub" }, `<span class="ico" aria-hidden="true">💬</span>${p.plain}`),
        el("div", { class: "rolekey" }, `<span class="ra">${p.roles[0]}</span><span class="rb">${p.roles[1]}</span>`),
        el("div", { class: "c3t" }, `<span class="ico" title="課文句子" aria-hidden="true">📗</span>` + p.orig.filter(x => x.r).map(x => `<span class="sg r${x.r}">${x.h}</span>`).join("")));
      cmp.append(c);
    });
    const tip = slide("", kick("先想一想"), el("div", { class: "pat" }, `${["一", "兩", "三", "四"][Y.jx.length - 1] || Y.jx.length}個句型怎麼分？`), cmp);
    const mix = Y.mix.map((m, k) => {
      const q = el("div", { class: "stem" }, `<span class="kicker">情境</span><br>${m.q}`);
      const r = pickRow(names, m.ans, `句型比一比${k + 1}`, "ab"); const w = el("div", { class: "pickwrap" }); w.append(r);
      const out = el("div", { class: "segmsg", hidden: "" }, `<div>${m.why}</div><div class="big-line" style="margin-top:.4em">可以這樣說：${m.model}</div>`);
      r.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => { if (P || i === m.ans) out.hidden = false; }));
      const sl = slide("", el("div", { class: "hint" }, "這個情境，用哪一個句型說最合適？"), sayRow(q), q, w, out); sl.reveal = () => { r.reveal(); out.hidden = false; }; return sl;
    });
    sec("句型", "句型比一比", "看情境，選出最合適的句型。", [tip, ...mix], { dotChars: ["想", ...mix.map((x, k) => String(k + 1))] });
    return sections;
}
function cySections() {
  if (!L.cy_cards || !L.cy_cards.length) return [];
    const defs = (L.cy_def || []).map((q, i) => { const c = choiceQ(`<span class="kicker">解釋</span><br>${q.def}`, q.opts, q.ans, `看解釋選成語${i + 1}：${q.w}`); const s = slide("", sayRow(c), c); s.reveal = c.reveal; return s; });
    const cards = !proj() ? defBankSlides((L.cy_cards || []).map(w => ({ t: w.w.replace(/\{[^}]*\}/g, ""), h: w.wh, def: w.def })), { label: "生字成語", noun: "成語" }) : (L.cy_cards || []).map(w => {
      const W = w.w.replace(/\{[^}]*\}/g, ""); const box = el("div", { class: "core1 cyc" }); const Lc = el("div", { class: "coreL" }), Rc = el("div", { class: "coreR" });
      Lc.append(el("div", { class: "t" }, w.wh), el("div", { class: "dictln" }, `<span class="ico" title="字典的解釋" aria-hidden="true">📖</span>${w.def}`));
      if (w.plain) Lc.append(el("div", { class: "plainbub" }, `<span class="ico" title="簡單說" aria-hidden="true">💬</span>${w.plain}`));
      Lc.append(sayBtn(() => `${W}。${plainText(w.def)}`, "唸成語和意思"));
      if (w.ex) Rc.append(el("div", { class: "cyex" }, `<span class="ico" title="例句" aria-hidden="true">✏️</span>${w.ex}`));
      if (CM.cy && CM.cy[W]) Rc.append(el("figure", { class: "cypic" }, CM.cy[W]));
      box.append(Lc, Rc); return slide("", kick("生字成語"), box); });
    const fills = (L.cy_fill || []).map((x, i) => {
      const r = pickRow(x.opts, x.ans, `看句子選成語${i + 1}：${x.w}`, "ab");
      const line = el("div", { class: "big-line" }); line.insertAdjacentHTML("beforeend", x.pre); const blank = el("span", { class: "blank" }, "　".repeat(x.len)); line.append(blank); line.insertAdjacentHTML("beforeend", x.post);
      r.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { blank.innerHTML = x.opts[k]; blank.classList.toggle("ok", !proj() && k === x.ans); blank.classList.toggle("no", !proj() && k !== x.ans); }));
      const w = el("div", { class: "pickwrap" }); w.append(r);
      const s = slide("", sayRow(line), line, w); s.reveal = () => { r.reveal(); blank.innerHTML = x.opts[x.ans]; blank.classList.add("ok"); }; return s;
    });
    const writes = (L.cy_write || []).map((x, i) => { const st = el("div", { class: "stem" }, x.q); const W = x.w.replace(/\{[^}]*\}/g, "");
      const pr = proj() ? null : produce({ label: `成語造句：${W}`, answer: plainText(x.ref), check: t => t.includes(W) ? { st: "check", msg: "老師會再看句子通不通順" } : { st: "no", msg: `句子裡要用到「${W}」` } });
      return slide("", sayRow(st), st, pr, refBox(x.ref, "參考例句")); });
    const G = "生字成語";
    return [
      { group: G, name: "生字成語", hint: proj() ? "這些成語都用到本課生字。先看懂意思，再看例句和圖。" : "看解釋，從成語庫選出成語。", slides: cards },
      ...(proj() ? [{ group: G, name: "看解釋選成語", hint: "讀完解釋，選出意思相符的課文成語。", slides: defs }] : []),
      { group: G, name: "看句子選成語", hint: "讀完句子，選出最合適的成語。", slides: fills },
      { group: G, name: "用成語寫句子", hint: "照情境，用指定的成語寫一句話。", slides: writes },
    ];
}
/* ── 課文：心智圖、閱讀理解、大意與主旨 ── */
const IVS_RE = /[\u{E0100}-\u{E01EF}]/u;
function markClue(root, clue) {
  const nodes = []; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { if (n.parentElement.closest(".zy,.say,rt")) continue; nodes.push(n); }
  const map = []; let plain = "";
  nodes.forEach(nd => { const t = nd.nodeValue; for (let i = 0; i < t.length; ) { const cp = t.codePointAt(i); const len = cp > 0xffff ? 2 : 1; const ch = t.slice(i, i + len); if (!IVS_RE.test(ch)) { map.push([nd, i]); plain += ch; } i += len; } });
  const at = plain.indexOf(clue); if (at < 0) return false;
  const end = at + [...clue].length; const segs = new Map();
  for (let k = at; k < end; k++) { const [nd, off] = map[k]; const r = segs.get(nd) || [off, off]; r[1] = off + 1; segs.set(nd, r); }
  segs.forEach(([s0, s1], nd) => {
    let e1 = s1; while (e1 < nd.nodeValue.length && IVS_RE.test(nd.nodeValue.slice(e1, e1 + 2))) e1 += 2;
    const mid = nd.splitText(s0); mid.splitText(e1 - s0); const mk = document.createElement("mark"); mk.className = "clue"; mid.parentNode.insertBefore(mk, mid); mk.append(mid);
  });
  return true;
}
function paraBox(p, clues) {
  const box = el("div", { class: "rpara" });
  box.append(el("div", { class: "rphead" }, `<span class="rpn">${L.tlabel ? L.tlabel[p - 1] : `第 ${p} 段`}</span>`));
  const para = el("p", { class: "para" }, L.text[p - 1]); box.append(para);
  if (clues.length) {
    const b = el("button", { type: "button", class: "btn" }, "畫出線索");
    b.onclick = () => { if (b.dataset.done) { para.querySelectorAll("mark.clue").forEach(m => m.replaceWith(...m.childNodes)); para.normalize(); delete b.dataset.done; b.textContent = "畫出線索"; return; } clues.forEach(c => markClue(para, c)); const f = para.querySelector("mark.clue"); if (f) para.scrollTop = Math.max(0, f.offsetTop - para.offsetTop - 8); b.dataset.done = "1"; b.textContent = "拿掉線索"; };
    box.firstChild.append(b);
  }
  return box;
}
function mindSlide(M) {
  const g = el("div", { class: "mind" });
  g.append(el("div", { class: "mroot" }, L.title));
  const row = el("div", { class: "mrow" });
  M.forEach((b, k) => {
    const c = el("div", { class: "mbr mb" + k });
    c.append(el("div", { class: "mbh" }, `<span class="finum">${k + 1}</span>${b.h}`), el("div", { class: "mbq" }, b.q));
    const ul = el("div", { class: "mbitems" }); b.items.forEach(x => ul.append(peekBox(x))); c.append(ul); row.append(c);
  });
  g.append(row);
  const head = el("div", { class: "rowh" }); const all = el("button", { type: "button", class: "btn" }, "全部顯示");
  all.onclick = () => g.querySelectorAll(".fpk").forEach(x => x.classList.add("open")); head.append(kick("課文心智圖"), all);
  const s = slide("", head, g); s.reveal = () => g.querySelectorAll(".fpk").forEach(x => x.classList.add("open")); return s;
}
function readQSlides(Q) {
  const P = proj(); const out = [];
  Q.forEach((x, i) => {
    if (x.kind === "oral" && !P) return;
    const no = out.length + 1;
    const head = el("div", { class: "rqhead" }, `<span class="kicker">第 ${no} 題</span>${P ? `<span class="rlv">${x.lv}</span>` : ""}${x.p ? `<span class="rgo">📍 到${L.tlabel ? `「${L.tlabel[x.p - 1]}」` : `第 ${x.p} 段`}找</span>` : ""}`);
    const stem = el("div", { class: "stem" }, x.q);
    const left = [head, sayRow(stem), stem]; let right = []; let s;
    if (x.kind === "pick") {
      const c = choiceQ("", x.opts, x.ans, `閱讀理解${no}`); c.classList.add("rqc");
      right = [c, el("div", { class: "hint" }, "選好之後，用完整的句子說一次答案。"), refBox(x.ref, "看參考答案")];
      s = slide("rq", splitBox([...left, x.p ? paraBox(x.p, x.clue) : null], right)); s.reveal = c.reveal;
    } else if (x.kind === "frame") {
      right = [el("div", { class: "rframe big-line" }, `<span class="ico" title="句框" aria-hidden="true">🧩</span>${x.frame}`), P ? null : writeBox(`閱讀理解${no}`), refBox(x.ref, "看參考答案")];
      s = slide("rq", splitBox([...left, x.p ? paraBox(x.p, x.clue) : null], right));
    } else {
      right = [el("div", { class: "hint" }, "請同學先說說看自己的想法，再聽聽別人的說法。"), refBox(x.ref, x.p ? "看參考答案" : "看參考例子")];
      s = slide("rq", splitBox([...left, x.p ? paraBox(x.p, x.clue) : null], right));
    }
    out.push(s);
  });
  return out;
}
function dayiSlides(R) {
  const g = el("div", { class: "dayi" });
  R.dayi.forEach((d, k) => { const c = el("div", { class: "dyq dq" + k }); c.append(el("div", { class: "dyh" }, `<span class="finum">${k + 1}</span>${d.q}`), peekBox(d.a)); g.append(c); });
  const head = el("div", { class: "rowh" }); const all = el("button", { type: "button", class: "btn" }, "全部顯示");
  all.onclick = () => g.querySelectorAll(".fpk").forEach(x => x.classList.add("open")); head.append(kick("想一想：三個問題"), all);
  const s1 = slide("", head, el("div", { class: "hint" }, "先回答三個問題，下一張再把答案接起來。"), g);
  s1.reveal = () => all.onclick();
  const full = el("div", { class: "dyall big-line" }, R.dayi.map((d, k) => `<span class="dys dq${k}"><span class="finum">${k + 1}</span>${d.a}</span>`).join(""));
  const s2 = slide("", kick("課文大意"), el("div", { class: "hint" }, "三個問題的答案接起來，就是課文大意。"), full);
  const s3 = slide("", kick("主旨"), el("div", { class: "big-line zz" }, R.zz),
    el("div", { class: "plainbub" }, `<span class="ico" aria-hidden="true">💬</span>${R.zzp}`));
  return [s1, s2, s3];
}

/* ── 各分頁 ── */
const VIEWS = {
  text() {
    if (L.poems) return poemText();   /* 古詩課文（poem5.js） */
    const mk = (p, i, all) => {
      const left = el("div");
      const para = el("div", { class: "paras" });
      const TL = L.tlabel || [];
      (all ? L.text : [p]).forEach((x, k) => { if (all && TL[k] && TL[k] !== TL[k - 1] && TL[k].replace(/ \d+$/, "") !== (TL[k - 1] || "").replace(/ \d+$/, "")) para.append(el("div", { class: "kicker tsec" }, TL[k].replace(/ \d+$/, ""))); para.append(el("p", { class: "para" }, (all ? `<span class="pn">${k + 1}</span>` : "") + x)); });
      if (!all && L.trans && L.trans[i] !== undefined) { const tb = el("details", { class: "trans" }); tb.innerHTML = `<summary>看語譯</summary><p class="para">${L.text[L.trans[i]]}</p>`; para.append(tb); }
      const rd = el("button", { type: "button", class: "btn say-btn" }, `${SPK} 逐句朗讀`); rd.onclick = () => readAloud(para, rd);
      left.append(el("div", { class: "rowh" }, ""), para);
      if (!all && !proj()) left.append(readChallenge(para, `朗讀第${i + 1}段`));
      left.firstChild.append(lessonHead(), kick(all ? "全文" : ((L.tlabel && L.tlabel[i]) || `第 ${i + 1} 段`)), rd);
      if (all) { const fs = slide("top", left); fs.dataset.nofit = "1"; return fs; }
      const ws = [...new Set([...para.querySelectorAll(".w")].map(b => b.dataset.w))];
      const side = el("aside", { class: "side" });
      const isNote = ws.length && ws.every(w => (wordLookup()[w] || {}).ctx);
      side.append(el("h3", {}, !ws.length ? "這一段沒有新詞語" : isNote ? "注釋：按一下看解釋" : "詞語：按一下看意思"));
      const wl = el("div", { class: "wordlist" }); ws.forEach(w => { const m = wordLookup()[w]; wl.append(el("button", { type: "button", class: "w", "data-w": w, "aria-pressed": "false" }, m ? m.wh : w)); });
      side.append(wl);
      side.append(el("div", { class: "panel" }, '<span class="hint">按詞語，意思會出現在這裡。</span>'));
      const g = el("div", { class: "sl2 narrow-r" }); g.append(left, side);
      return slide("", g);
    };
    const mark = toggleBtn("", "隱藏標示", "顯示標示", st => document.documentElement.classList.toggle("plaintext", st));
    const secs = [
      { name: "分段讀", hint: "畫底線的是詞語，按一下看意思；黃色底的字是本課生字。", slides: L.text.map((p, i) => mk(p, i)), extra: mark },
      { name: "全文", hint: "讀完整篇課文。", slides: [mk(null, 0, true)] }
    ];
    const R = readParts();
    const sumSec = { name: "段落大意", hint: R.typing ? (!proj() && allowedModes().includes("say") ? "回想課文內容，在空格裡打字，或按 🎤 用說的。" : "回想課文內容，直接在空格裡打字。") : "聽完課文，先按空格，再按詞語。", slides: R.sum, extra: R.mode };
    if (proj()) {
      if (L.form) secs.push({ name: "文體與結構", hint: `認識文體、課文結構和${L.form.ideaT ? "「" + L.form.ideaT + "」" : "作者找寫作點子的方法"}。`, slides: formSlides(L.form) });
      secs.push(sumSec);
      if (L.readx) secs.push({ name: "閱讀理解", hint: "先找到第幾段，再畫出線索，最後用完整的句子回答。", slides: readQSlides(L.readx.qs) },
        { name: "大意與主旨", hint: "用三個問題串出課文大意，再看主旨。", slides: dayiSlides(L.readx) });
      return deck(secs);
    }
    secs.push(sumSec, { name: (L.causeT || {}).name || "找出原因", hint: (L.causeT || {}).hint || "當地人為什麼這樣做？可以翻課本找答案。", slides: R.cause });
    if (L.readx && L.readx.stu) secs.push({ name: "閱讀理解", hint: "想一想課文內容，選出正確的答案。", slides: L.readx.stu.map((x, i) => { const c = choiceQ(x.q, x.opts, x.ans, `閱讀理解${i + 1}`); const sl = slide("", sayRow(c), c); sl.reveal = c.reveal; return sl; }) });
    secs.push({ name: "完成", slides: [finishSlide()] });
    return deck(secs, { submit: true });
  },
  chars() {
    if (!proj()) {
      const ps = L.cards.map((c, i) => charPractice(c, i));
      return deck([{ group: "生字", name: "生字練習", hint: "每個生字要完成三件事：寫國字、拼注音、選部首。", slides: ps }, ...cySections(), { name: "完成", slides: [finishSlide()] }], { submit: true });
    }
    const slides = L.cards.map((c, i) => {
      const left = el("div", { class: "cimg" });
      const r1 = el("div", { class: "row" }); r1.append(c.img ? el("img", { src: c.img, alt: c.c + "（彩色部件）" }) : el("span", { class: "cglyph nozy" }, c.c), zyBox(c.cz));   /* 彩色生字圖跟課文一起加密，老師解鎖前先顯示楷書 */ left.append(r1);
      const rb = el("div", { class: "radb" }); const rbtn = el("button", { type: "button", "aria-label": "部首框，按一下顯示部首", "data-r": c.radb }); rbtn.onclick = () => rbtn.textContent = rbtn.textContent ? "" : c.radb; rb.append(rbtn, "部");
      left.append(rb, el("div", { class: "think" }, c.link));
      const acts = el("div", { class: "row2" });
      const tr = el("button", { type: "button", class: "btn" }, "寫寫看"); tr.onclick = () => traceDialog(c);
      acts.append(sayBtn(() => `${c.c}，${c.words.map(w => w.t).join("，")}`, "唸生字和詞語"), tr); left.append(acts);
      const right = el("div");
      const chips = el("div", { class: "wchips" });
      /* 投影上課：詞卡直接用注音字體顯示（老師 11/16 要求，不再用注音框），字放大給最後一排看 */
      const coreW = new Set((L.core || []).map(x => x.w));
      c.words.forEach(w => { const d = el("div", { class: "wchip zyw" }); d.append(el("span", { class: "zyt" }, w.h || w.t), sayBtn(w.t, "唸這個詞"));
        if (coreW.has(w.t)) { const g = el("button", { type: "button", class: "btn tocore", title: "到詞語頁的核心詞教學" }, "⭐"); g.onclick = e => { e.stopPropagation(); jumpTo("words", w.t, 0); }; d.append(g); }
        chips.append(d); });
      const box = el("div", { class: "sents" }); const blanks = [];
      c.sents.forEach((x, k) => {
        const q = el("div", { class: "q" }); q.append(el("span", { class: "qno" }, `${k + 1}`));
        const id = qid(`生字${c.c}例句${k + 1}`);
        x.parts.forEach(p => { if (typeof p === "number") { const b = el("button", { type: "button", class: "blank", "aria-label": "空格，按一下選詞" }, "　".repeat(Math.max(3, x.ans.length + 1))); b.dataset.ans = x.ans; b.onclick = () => wordMenu(b, c.words, id); blanks.push(b); q.append(b); } else q.insertAdjacentHTML("beforeend", p); });
        q.append(sayBtn(() => speechOf(q), "唸這一句")); box.append(q);
      });
      right.append(chips, box);
      if (c.extra && c.extra.length) {
        const xs = el("div", { class: "xchips" }); xs.append(el("span", { class: "xlab" }, "補充造詞"));
        c.extra.forEach(x => { const b = el("button", { type: "button", class: "xchip" }, x.h); b.onclick = () => showInfo(`<div class="xinfo"><b>${x.h}</b><div>「${c.c}」在這裡的意思：${x.m}</div></div>`, `${x.t}。${c.c}在這裡的意思是：${x.mt}`, b); xs.append(b); });
        right.append(xs);
      }
      const more = el("details", { class: "more" });
      more.innerHTML = `<summary>字義</summary><ol>${c.means.map(m => `<li>${m}</li>`).join("")}</ol>`; right.append(more);
      const g = el("div", { class: "cslide" }); g.append(left, right);
      const s = slide("", g); s.reveal = () => blanks.forEach(b => { b.textContent = b.dataset.ans; b.classList.add("ok"); });
      return s;
    });
    return deck([{ group: "生字", name: "生字", hint: "按注音框顯示注音，按部首框顯示部首；按例句空格選詞。", slides, dotChars: L.cards.map(c => c.c) }, ...cySections()], { submit: true });
  },
  words() {
    const flash = !proj() ? defBankSlides(L.words.map(w => ({ t: w.w.replace(/\{[^}]*\}/g, ""), h: w.wh, def: w.def })), { label: "依解釋填詞" }) : L.words.map(w => {
      const d = el("div", { class: "flash" });
      d.append(el("span", { class: "tag" }, w.kind), el("div", { class: "t" }, w.wh), el("div", { class: "def" }, w.def));
      if (w.ex) d.append(el("div", { class: "ex" }, "例：" + w.ex));
      d.append(sayBtn(() => document.documentElement.classList.contains("quizmask") ? w.w : `${w.w}。${plainText(w.def)}${w.ex ? "。例如：" + plainText(w.ex) : ""}`, "唸詞語和意思"));
      /* 抽問模式：解釋和例句先遮住，按一下才打開（先看例句當提示，再看解釋） */
      d.querySelectorAll(".def, .ex").forEach(x => { x.dataset.mask = x.classList.contains("ex") ? "👀 按這裡看例句（提示）" : "📖 按這裡看解釋"; x.addEventListener("click", () => x.classList.add("shown")); });
      return slide("", d);
    });
    const maskBtn = proj() ? toggleBtn("", "🙈 抽問：遮住解釋和例句", "👀 取消遮住", st => { document.documentElement.classList.toggle("quizmask", st); document.querySelectorAll(".flash .shown").forEach(x => x.classList.remove("shown")); }) : null;
    const scenes = L.scenes.map((q, i) => { const c = choiceQ(q.q, q.opts, q.ans, `情境判斷${i + 1}：${q.w}`); const s = slide("", sayRow(c), c); s.reveal = c.reveal; return s; });
    const fills = L.fills.map((f, fi) => {
      const ctx = {}; const lk = {}; f.bank.forEach(b => lk[b.t] = b.h);
      return f.items.map((it, i) => {
        const line = fillLine(it.parts, it.ans, ctx, `詞庫${"AB"[fi]}第${i + 1}題`);
        const stem = el("div", { class: "big-line" }); stem.append(line);
        const s = slide("", sayRow(stem), stem, el("div", { style: "height:1em" }), bankBox(f.bank, ctx));
        s.onshow = () => { const b = line.blanks.find(x => !x.classList.contains("ok")) || line.blanks[0]; ctx.slideBlanks = line.blanks; if (b) b.click(); };
        s.reveal = () => revealBlanks(line.blanks, lk);
        return s;
      });
    });
    const collo = L.collo.map((c, i) => {
      const q = el("div", { class: "q" }); const stem = el("div", { class: "big-line" }, c.t);
      const r = pickRow(["○ 合理", "╳ 不合理"], c.ok ? 0 : 1, `詞語搭配${i + 1}：${plainText(c.t)}`, "yn ui");
      const why = el("div", { class: "why" }, c.why);
      r.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { if (!proj() && b.classList.contains("ok")) q.classList.add("answered"); }));
      q.append(sayRow(stem), stem, el("div", { class: "pickwrap" }), why); q.children[2].append(r);
      const s = slide("", q); s.reveal = () => { r.reveal(); q.classList.add("revealed"); }; return s;
    });
    /* 核心詞：簡單說＋生活經驗 → 情境比較 → 放回課文 → 換個情境（依〈詞語學習策略〉）*/
    const core = L.core || []; const rot = (arr, k) => { const n = arr.length, r = k % n; const idx = arr.map((x, i) => (i + r) % n); return { opts: idx.map(i => arr[i]), ans: idx.indexOf(0) }; };
    const coreQ = (c, ci) => {
      const a = rot(c.sopts, ci + 1), b = rot(c.topts, ci + 2);
      const q1 = choiceQ(c.sq, a.opts, a.ans, `核心詞情境：${c.w}`); const s1 = slide("", kick(proj() ? "③ 情境比較" : "⭐"), sayRow(q1), q1); s1.reveal = q1.reveal;
      const q2 = choiceQ(`<span class="ico" role="img" aria-label="課文句子" title="課文句子">📗</span><span class="ctxt">${c.txt}</span><div class="tq">${c.tq}</div>`, b.opts, b.ans, `核心詞放回課文：${c.w}`);
      const s2 = slide("", kick(proj() ? "④ 放回課文" : "⭐"), sayRow(q2), q2); s2.reveal = q2.reveal;
      return [s1, s2];
    };
    const coreSecs = proj() ? core.map((c, ci) => {
      /* ① 認識詞義（老師 11/16 定稿版面）：左邊詞語（固定顯示注音）與例句按鈕；右邊字典、簡單說、三格情境圖，左邊界切齊 */
      const word = el("div", { class: "cw" }); word.append(el("div", { class: "t" }, c.wh), sayBtn(() => `${c.w}。${plainText(c.plain)}`, "唸詞語和意思"));
      const dict = el("div", { class: "def dictln" }, `<span class="ico" role="img" aria-label="字典" title="字典的解釋">📖</span>${c.def}`);
      const bub = el("div", { class: "def" }, `<span class="plainbub notail"><span class="ico" role="img" aria-label="簡單說" title="簡單說">💬</span>${c.plain}</span>`);
      const exs = (c.exs && c.exs.length) ? c.exs : (c.ex ? [c.ex] : []);
      const exb = el("div", { class: "exbtns" }); exs.forEach((x, k) => exb.append(exPop(`例 ${k + 1}`, x, c.w)));
      const cm = (CM.comics[c.w] || []); const strip = el("div", { class: "cstrip" });
      cm.forEach((svg, k) => { const f = el("figure", { class: "cpanel" }); f.innerHTML = svg; f.append(el("figcaption", {}, `<b>${k + 1}</b>${c.comic[k] || ""}`)); strip.append(f); });
      const d = el("div", { class: "coreL" }), R = el("div", { class: "coreR" }), wrap = el("div", { class: "core1 lay3" });
      d.append(word, exb); R.append(dict, bub, strip);
      wrap.append(d, R);
      const s0 = slide("", kick("① 認識詞義"), wrap);
      const s1 = slide("", kick("② 連結經驗"), el("div", { class: "pat" }, c.wh), el("div", { class: "big-line" }, c.exp), el("div", { class: "tnote only-proj", style: "display:block" }, `<div><b>詞語類型</b>${c.type}</div>`));
      const [s2, s3] = coreQ(c, ci);
      const s4 = slide("", kick("⑤ 換個情境"), el("div", { class: "pat" }, c.wh), el("div", { class: "big-line" }, c.oral), el("div", { class: "hint" }, "請同學先用說的；說得出來，再試著寫成一句話。"));
      const ci0 = L.cards.findIndex(cd => cd.words.some(w => w.t === c.w));
      const back = ci0 >= 0 ? (() => { const b = el("button", { type: "button", class: "btn" }, `↩ 回到生字「${L.cards[ci0].c}」`); b.onclick = () => jumpTo("chars", 0, ci0); return b; })() : null;
      return { group: "核心詞", name: c.w, extra: back, tip: "認識詞義 → 連結經驗 → 情境比較 → 放回課文 → 換個情境", slides: [s0, s1, s2, s3, s4], dotChars: ["①", "②", "③", "④", "⑤"] };
    }) : [];
    /* 學生練習不另設核心詞小節（老師 11/16 決定）：核心詞題目併進情境判斷，題目上標 ⭐ 核心詞 */
    const coreStu = proj() ? [] : core.map((c, ci) => coreQ(c, ci)); const scenesAll = proj() ? scenes : [...scenes, ...coreStu.map(x => x[0]), ...coreStu.map(x => x[1])];
    const g = proj() && core.length ? "全部詞語" : undefined;
    return deck([
      ...coreSecs,
      ...(proj() ? [{ group: g, name: "看懂詞義", hint: "先看懂每個詞語的意思。抽問時可以先遮住解釋和例句。", slides: flash, extra: maskBtn }] : []),
      { group: g, name: "情境判斷", hint: proj() ? "哪一個情境最符合這個詞語？" : "哪一個情境最符合這個詞語？", slides: scenesAll },
      ...(fills.length ? [{ group: g, name: "選詞", hint: "先按空格，再按下面的詞語。", slides: fills.flat() }] : []),
      ...(proj() ? [] : [{ group: g, name: "依解釋填詞", hint: "考卷題型：看解釋，從詞庫選出詞語。", slides: flash }]),
      ...(L.yj ? yjBuild("zj") : []),
      ...(L.chfill && L.chfill.length ? [{ group: "測驗", name: "語詞測驗", hint: "先讀完整個句子，再選出最合適的詞語。", slides: quizSlides() }] : []),
      { name: "完成", slides: [finishSlide()] }
    ], { submit: true });
  },
  zx() {
    const gpick = L.groups.map(g => g[Math.floor(Math.random() * g.length)]);   /* 學生練習：每組形近字抽一個字 */
    const groups = !proj() ? L.groups.flatMap((g, gi) => [gpick[gi]].map(x => {
      const row = el("div", { class: "simrow" }); g.forEach(y => row.append(el("span", { class: "simc" + (y.c === x.c ? " cur" : "") }, y.c)));
      const list = (L.zaoci || {})[x.c] || [];
      const vend = w => plainText(w.w).split("、").filter(v => v.includes(w.c));
      const mine = vend(x);
      const p = produce({ label: `形近字造詞：${x.c}`, answer: plainText(x.w), hint: `例如「${mine[0] || list[0]}」，再想一個不一樣的詞`,
        check: (t, how) => { const n = [...t].length;
          if (n > 6) return { st: "no", msg: "只要說一個詞就好" };
          if ([...list, ...mine].some(w => t.includes(w)) && t.includes(x.c)) return { st: "ok", msg: "造詞正確！" };
          if (!t.includes(x.c)) return how === "say" ? { st: "check", msg: "老師會再確認你說的詞" } : { st: "no", msg: `要用到「${x.c}」這個字` };
          return { st: "check", msg: "這個詞老師會再確認" }; },
        choices: mine.length ? () => {
          const w = mine[Math.floor(Math.random() * mine.length)]; const sib = g.filter(y => y.c !== x.c);
          const opts = [w, ...sib.map(y => w.split(x.c).join(y.c))];
          const sw = sib.flatMap(vend).filter(v => !v.includes(x.c)); if (sw.length) opts.push(sw[Math.floor(Math.random() * sw.length)]);
          return shuffle([...new Set(opts)].slice(0, 4));
        } : null });
      const s = slide("", row, el("div", { class: "pat", style: "text-align:center" }, `用「${x.c}」造一個詞`), p); s.reveal = p.reveal; return s;
    })) : L.groups.map(g => { const d = el("div", { class: "sim" }); g.forEach(x => { const b = el("div"); b.append(el("b", {}, x.h), el("div", {}, x.w), sayBtn(`${x.c}，${x.w.replace(/、/g, "，")}`, "唸")); d.append(b); }); return slide("", d); });
    /* 多音字：L.polys 可放好幾個字（第十課：間、傍），每個字先教兩個讀音，再判斷句子；舊格式 poly_teach＋poly 照用 */
    const PL = L.polys || (L.poly_teach ? [{ teach: L.poly_teach, items: L.poly, opts: L.poly_opts }] : []);
    const polySecs = PL.map(P => {
      const pt = P.teach;
      const head = el("div", { class: "polyhead" }); head.append(el("div", { class: "polybig" }, pt.c));
      const cols = el("div", { class: "polycols" });
      pt.rs.forEach(r => { const d = el("div", { class: "polycol" }); d.append(el("div", { class: "polyz" }, r.z), el("div", { class: "polyuse" }, r.use));
        const wl = el("div", { class: "polyws" }); r.ws.forEach(w => { const x = el("div", { class: "wchip" }); x.insertAdjacentHTML("beforeend", w.h); x.append(sayBtn(w.t, "唸")); wl.append(x); }); d.append(wl); cols.append(d); });
      head.append(cols);
      const teach = slide("", head, el("div", { class: "blk polytip" }, `<b>怎麼分辨？</b>${pt.tip}`));
      /* 判斷題：選錯時，把兩個讀音的用法放在題目下方當提示 */
      const qs = (P.items || []).map((p, i) => {
        const stem = el("div", { class: "big-line polyq" }, p.s); const r = pickRow(P.opts || pt.rs.map(x => x.z), p.ans, `多音字「${pt.c}」${i + 1}`, "ab pl");
        const tip = el("div", { class: "polyhint", hidden: "" }, pt.rs.map(x => `<div><b class="ui">${x.z}</b>${x.use}</div>`).join(""));
        r.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { if (!proj() && k !== p.ans) tip.hidden = false; }));
        const w = el("div", { class: "pickwrap" }); w.append(r); const s = slide("", stem, w, tip); s.reveal = r.reveal; return s;
      });
      return { name: `多音字「${pt.c}」`, hint: `先認識「${pt.c}」的兩個讀音，再判斷句子裡的「${pt.c}」要讀哪一個音。`, slides: [teach, ...qs] };
    });
    const zx = L.zx.map((z, i) => {
      const r = pickRow(z.opts.map(o => o.h), z.opts.findIndex(o => o.t === z.ans), `字形${i + 1}：${z.ans}`);
      const stem = el("div", { class: "big-line" }); stem.insertAdjacentHTML("beforeend", z.pre); stem.append("（", r, "）"); stem.insertAdjacentHTML("beforeend", z.post);
      const s = slide("", stem); s.reveal = r.reveal; return s;
    });
    const gc = (L.gaicuo || []).map((g, i) => {
      const idFind = qid(`改錯字${i + 1}：找出錯字`), idFix = qid(`改錯字${i + 1}：寫出「${g.ans}」`);
      const line = el("div", { class: "big-line gcline" }); const btns = [];
      g.chars.forEach((c, k) => { if (/^[，。、！？；：「」（）]$/.test(c)) { line.insertAdjacentHTML("beforeend", c); return; } const b = el("button", { type: "button", class: "gc" }, c); b.onclick = () => pickChar(k, b); btns[k] = b; line.append(b); });
      const st1 = el("div", { class: "blk" }, '<span class="step">1</span>句子裡有一個錯字，把它找出來，按一下。');
      const st2 = el("div", { class: "blk gc2" }, '<span class="step">2</span>把正確的字寫在格子裡，再按候選字。');
      const res = el("div", { class: "gcres", "aria-live": "polite" });
      let found = false, fixed = false;
      const pad = handwritePad(c => {
        if (fixed) return; const ok = c === g.ans;
        if (!proj()) logAns(idFix, ok, c);
        if (ok) { fixed = true; btns[g.pos].innerHTML = g.ans; btns[g.pos].classList.remove("no"); btns[g.pos].classList.add("fixed"); res.innerHTML = `<span class="okmsg">√ 改對了！</span>`; s.querySelector(".gcarea").classList.add("answered"); }
        else {
          res.innerHTML = `<span class="nomsg">「${c}」不對，再想想看。</span>`;
          if (++wrongFix >= 2 && !proj()) {
            const grp = (L.groups || []).find(gr => gr.some(x => x.c === g.ans)) || [];
            const pool = [...new Set([g.ans, ...grp.map(x => x.c).filter(x => x !== g.wrong)])].slice(0, 3);
            const tip = el("div", { class: "tipch" }, "提示：答案是下面其中一個字　"); pool.sort(() => Math.random() - .5).forEach(x => { const b = el("button", { type: "button", class: "chip" }, x); b.onclick = () => padPick(x); tip.append(b); }); res.append(tip);
          }
        }
      });
      let wrongFix = 0; function padPick(x) { pad.pick(x); }
      const area = el("div", { class: "gcarea" }); area.append(st2, pad, res); area.hidden = true;
      function pickChar(k, b) {
        if (found) return;
        if (!proj()) logAns(idFind, k === g.pos, b.textContent);
        if (k === g.pos) { found = true; b.classList.add("found"); btns.forEach(x => x && x !== b && x.classList.remove("no2")); area.hidden = false; requestAnimationFrame(() => shrinkIfNeeded(s)); /* 寫字格出現後字縮小，不用捲動 */ }
        else { b.classList.add("no2", "shake"); setTimeout(() => b.classList.remove("shake"), 400); }
      }
      const s = slide("", sayRow(line), st1, line, area);
      s.reveal = () => { found = fixed = true; const b = btns[g.pos]; b.innerHTML = `<s>${g.wrong}</s>${g.ans}`; b.classList.add("fixed"); area.hidden = true; };
      return s;
    });
    const ziyi = (L.ziyi || []).map((z, i) => {
      const NUM = ["①", "②", "③", "④", "⑤", "⑥"];
      const lg = el("div", { class: "legend" }, z.means.map((m, k) => `<div><b class="ui">${NUM[k]}</b>${m}</div>`).join(""));
      const rows = el("div", { class: "zyrows" }); const rs = [];
      z.words.forEach(w => { const r = pickRow(z.means.map((m, k) => NUM[k]), w.ans, `字義「${z.c}」：${w.t}`, "ab ui"); const d = el("div", { class: "zyrow" }); d.append(el("span", { class: "zw" }, w.w), r); rows.append(d); rs.push(r); });
      const s = slide("", el("div", { class: "pat" }, `「${z.c}」的意思`), splitBox([lg], [rows])); s.reveal = () => rs.forEach(r => r.reveal()); return s;
    });
    return deck([
      { name: "字義判斷", hint: "同一個字有不同意思。看詞語，選出這個字在詞裡的意思。", slides: ziyi },
      { name: proj() ? "形近字" : "形近字造詞", hint: proj() ? "比一比，這些字哪裡不一樣？" : "看清楚是哪一個字，再用它造一個詞。可以說、寫或打字。", slides: groups, dotChars: proj() ? null : gpick.map(x => x.c) },
      ...polySecs,
      { name: "選字", hint: "看句子，選出正確的字。", slides: zx },
      { name: "改錯字", hint: "先找出句子裡的錯字，再把正確的字寫出來。", slides: gc },
      { name: "完成", slides: [finishSlide()] }
    ], { submit: true });
  },
  jx() {
    return deck([...yjBuild("jx"), { name: "完成", slides: [finishSlide()] }], { submit: true });
  },
  xc() {
    const NAMES = (L.xc || []).map(x => x.name);
    const KEY = { "設問": ["呢", "怎麼", "？"], "類疊": ["答答"], "引用": ["放之四海而皆準"] }; (L.xc || []).forEach(x => { if (x.keys) KEY[x.name] = x.keys; });
    const learn = (L.xc || []).map(x => {
      const ex = el("div", { class: "exbox big-line" }, proj() ? x.ex : x.ex.replace(/<\/?b>/g, ""));
      const s = slide("", el("div", { class: "pat" }, x.name), el("div", { class: "blk" }, x.def), el("div", { class: "kicker" }, x.exlab || "課文例句"), ex, proj() ? el("div", { class: "hint" }, x.why) : null, sayBtn(() => `${x.name}。${plainText(x.def)}。課文例句：${plainText(x.ex)}`, "唸修辭說明"));
      if (!proj()) { const ks = KEY[x.name] || []; const p = produce({ label: `找修辭：${x.name}`, answer: plainText(x.ex.match(/<b>(.*?)<\/b>/)?.[1] || ""), hint: plainText(x.why),
        check: t => ks.some(k => t.includes(k)) ? { st: "ok", msg: "找到了！" } : { st: "check", msg: "老師會再確認" } });
        s.firstChild.append(el("div", { class: "stem", style: "margin-top:.6em" }, `例句裡哪幾個字用了「${x.name}」？說出來或寫下來。`), p); s.reveal = p.reveal; }
      return s;
    });
    const legend = () => el("div", { class: "legend" }, (L.xc || []).map(x => `<div><b class="ui">${x.name}</b>${x.def}</div>`).join(""));
    const judge = (L.xc_judge || []).map((j, i) => { const st = el("div", { class: "big-line" }, j.s); const r = pickRow(NAMES, j.ans, `判斷修辭${i + 1}`, "ab ui"); const w = el("div", { class: "pickwrap" }); w.append(r); const s = slide("", sayRow(st), st, w, el("details", { class: "more" }, `<summary>忘記了？看三種修辭的說明</summary>${legend().outerHTML}`)); s.reveal = r.reveal; return s; });
    const use = (L.xc_use || []).map((u, i) => {
      if (u.type === "pick") {
        const r = pickRow(u.opts, u.ans, `修辭運用${i + 1}（${u.kind}）`, "ab");
        const line = el("div", { class: "big-line" }); line.insertAdjacentHTML("beforeend", u.pre); const blank = el("span", { class: "blank" }, "　".repeat(u.len)); line.append(blank); line.insertAdjacentHTML("beforeend", u.post);
        r.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { blank.innerHTML = u.opts[k]; blank.classList.toggle("ok", !proj() && k === u.ans); blank.classList.toggle("no", !proj() && k !== u.ans); }));
        const w = el("div", { class: "pickwrap" }); w.append(r);
        const s = slide("", kick(u.kind), sayRow(line), line, w); s.reveal = () => { r.reveal(); blank.innerHTML = u.opts[u.ans]; blank.classList.add("ok"); }; return s;
      }
      const st = el("div", { class: "stem" }, u.q); return slide("", kick(u.kind), sayRow(st), st, writeBox(`修辭運用${i + 1}（${u.kind}）`), refBox(u.ref, "參考答案"));
    });
    return deck([
      ...(proj() ? [{ name: "認識修辭", hint: L.xc_hint || "本課用到三種修辭：設問、類疊、引用。", slides: learn }] : []),
      { name: "判斷修辭", hint: "這個句子用了哪一種修辭？", slides: judge },
      { name: "用用看", hint: "選出合適的詞語，或自己改寫句子。", slides: use },
      { name: "完成", slides: [finishSlide()] }
    ], { submit: true });
  },
  review() {
    const R = L.review; if (!R) return { page: [card("這一課還沒有綜合練習", "", "")] };
    const pickLine = (pre, post, opts, ans, len, label, cls) => {
      const r = pickRow(opts, ans, label, cls || "ab");
      const line = el("div", { class: "big-line" }); line.insertAdjacentHTML("beforeend", pre); const blank = el("span", { class: "blank" }, "　".repeat(len)); line.append(blank); line.insertAdjacentHTML("beforeend", post);
      r.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { blank.innerHTML = opts[k]; blank.classList.toggle("ok", !proj() && k === ans); blank.classList.toggle("no", !proj() && k !== ans); }));
      const w = el("div", { class: "pickwrap" }); w.append(r);
      return { line, w, reveal: () => { r.reveal(); blank.innerHTML = opts[ans]; blank.classList.add("ok"); } };
    };
    /* 看注音寫國字：手寫或打字 */
    const write = R.write.map((x, i) => {
      const id = qid(`看注音寫國字${i + 1}（${x.ans}）`);
      const line = el("div", { class: "big-line" }); line.insertAdjacentHTML("beforeend", x.pre);
      const blank = el("span", { class: "blank wz" }, `<span class="zyq pl">${x.zy}</span>`); line.append(blank); line.insertAdjacentHTML("beforeend", x.post);
      const res = el("div", { class: "gcres", "aria-live": "polite" }); let done = false, wrong = 0;
      const pad = handwritePad(c => {
        if (done) return; const ok = c === x.ans; if (!proj()) logAns(id, ok, c);
        if (ok) { done = true; blank.innerHTML = x.ans; blank.classList.add("ok"); res.innerHTML = '<span class="okmsg">√ 寫對了！</span>'; s.classList.add("answered"); }
        else { res.innerHTML = `<span class="nomsg">「${c}」不對，再想想看。</span>`; if (++wrong >= 2 && !proj()) res.insertAdjacentHTML("beforeend", `<div class="tipch">提示：這個字在本課生字裡，部首是「${(L.cards.find(k => k.c === x.ans) || {}).radb || ""}」</div>`); }
      });
      const s = slide("", splitBox([line, el("div", { class: "hint" }, "看括號裡的注音，在格子裡寫出國字。")], [pad, res]));
      s.reveal = () => { done = true; blank.innerHTML = x.ans; blank.classList.add("ok"); };
      return s;
    });
    const zyq = R.zy.map((x, i) => {
      const w = [...x.w].map((c, k) => k === x.k ? `<u class="tgt">${c}</u>` : c).join("");
      const t = zhuyinTask({ c: x.w[x.k], cz: x.opts[x.ans] }, () => s.classList.add("answered"), { head: "", q: `寫注音${i + 1}（${x.w}）` });
      const s = slide("", splitBox([el("div", { class: "pat pl bigpat" }, w), el("div", { class: "stem" }, "畫底線的字要怎麼讀？用下面的注音符號拼出來，再選聲調。")], [t])); s.reveal = t.reveal; return s;
    });
    const rad = R.rad.map((x, i) => {
      const r = pickRow(x.opts, x.ans, `部首${i + 1}（${x.t}）`, "ab");
      const p = el("div", { class: "pickwrap" }); p.append(r);
      const s = slide("", splitBox([el("div", { class: "pat bigpat" }, x.c)], [el("div", { class: "stem" }, "這個字的部首是哪一個？"), p])); s.reveal = r.reveal; return s;
    });
    /* 改錯字短文：找出三個錯字，選出正確的字 */
    const fix = (() => {
      const box = el("div", { class: "big-line gcline" }); const errAt = {}; R.fix.errs.forEach((e, k) => errAt[e.pos] = { ...e, k });
      let fixed = 0, miss = 0; const res = el("div", { class: "gcres", "aria-live": "polite" });
      const btns = [];
      R.fix.chars.forEach((c, k) => {
        if (/^[，。、！？；：「」]$/.test(c)) { box.insertAdjacentHTML("beforeend", c); return; }
        const b = el("button", { type: "button", class: "gc" }, c); btns[k] = b; box.append(b);
        b.onclick = () => {
          const e = errAt[k];
          if (!e) { if (b.classList.contains("fixed")) return; b.classList.add("no2", "shake"); setTimeout(() => b.classList.remove("shake"), 400); if (++miss >= 3 && !proj()) res.innerHTML = `<div class="tipch">${R.fix.tip || "提示：錯字都在第二句和第三句。"}</div>`; return; }
          if (b.classList.contains("fixed")) return;
          b.classList.add("found");
          document.querySelectorAll(".menu").forEach(m => m.remove());
          const m = el("div", { class: "menu" }); e.opts.forEach(o => { const ob = el("button", { type: "button", class: "chip" }, o); ob.onclick = () => {
            const ok = o === e.ans; if (!proj()) logAns(qid(`改錯字短文：${e.wrong}→${e.ans}`), ok, o);
            if (ok) { b.innerHTML = `<s>${e.wrong}</s>${e.ans}`; b.classList.remove("found"); b.classList.add("fixed"); fixed++; m.remove(); res.innerHTML = fixed === R.fix.errs.length ? '<span class="okmsg">√ 三個錯字都改好了！</span>' : `<span class="okmsg">改對 ${fixed} 個，還有 ${R.fix.errs.length - fixed} 個。</span>`; if (fixed === R.fix.errs.length) s.classList.add("answered"); }
            else { ob.classList.add("no", "shake"); }
          }; m.append(ob); });
          const r = b.getBoundingClientRect(); m.style.left = (r.left + scrollX) + "px"; m.style.top = (r.bottom + scrollY + 4) + "px"; document.body.append(m);
          setTimeout(() => document.addEventListener("click", function h(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener("click", h); } }), 0);
        };
      });
      const s = slide("", el("div", { class: "hint" }, `這段話裡有 ${R.fix.errs.length} 個錯字。按一下錯字，再選出正確的字。`), box, res);
      s.reveal = () => R.fix.errs.forEach(e => { const b = btns[e.pos]; b.innerHTML = `<s>${e.wrong}</s>${e.ans}`; b.classList.add("fixed"); });
      return [s];
    })();
    const defs = R.def.map((x, i) => { const c = choiceQ(x.s, x.opts, x.ans, `詞語解釋${i + 1}：${x.w}`); const s = slide("", sayRow(c), el("div", { class: "hint" }, "「　」裡的詞語是什麼意思？"), c); s.reveal = c.reveal; return s; });
    const ctx = {}; const lk = {}; R.bank.forEach(b => lk[b.t] = b.h);
    const fills = R.fill.map((f, i) => {
      const line = fillLine(f.parts, f.ans, ctx, `填入詞語${i + 1}`); const stem = el("div", { class: "big-line" }); stem.append(line);
      const s = slide("", sayRow(stem), stem, el("div", { style: "height:1em" }), bankBox(R.bank, ctx));
      s.onshow = () => { ctx.slideBlanks = line.blanks; const b = line.blanks.find(x => !x.classList.contains("ok")) || line.blanks[0]; if (b) b.click(); };
      s.reveal = () => revealBlanks(line.blanks, lk); return s;
    });
    const jx = R.jx.map((x, i) => { const c = choiceQ(x.s, x.opts, x.ans, `句型選擇${i + 1}`); const s = slide("", sayRow(c), el("div", { class: "hint" }, "括號裡要填哪一組關聯詞？"), c); s.reveal = c.reveal; return s; });
    const read = R.read.map((x, i) => { if (x.h1 && typeof readSlide === "function") return readSlide(x, `課文閱讀${i + 1}`); const c = choiceQ(x.q, x.opts, x.ans, `課文閱讀${i + 1}`); const s = slide("", sayRow(c), c); s.reveal = c.reveal; return s; });
    const form = (R.form || []).map((x, i) => { const c = choiceQ(x.q, x.opts, x.ans, `文體與結構${i + 1}`); const s = slide("", sayRow(c), c); s.reveal = c.reveal; return s; });
    const ans = R.ans.map((x, i) => { const st = el("div", { class: "stem" }, x.q); return slide("", sayRow(st), st, writeBox(`根據課文回答${i + 1}`), refBox(x.ref, "參考答案")); });
    return deck([
      { name: "寫國字", hint: "看注音，寫出本課生字。", slides: write },
      { name: "寫注音", hint: "拼出畫底線的字的注音。", slides: zyq },
      { name: "部首", hint: "選出正確的部首。", slides: rad },
      { name: "改錯字", hint: "找出短文裡的錯字並改正。", slides: fix },
      { name: "詞語解釋", hint: "選出詞語在句子裡的意思。", slides: defs },
      { name: "填入詞語", hint: "先按空格，再按詞語。", slides: fills },
      { name: "句型", hint: "選出合適的關聯詞。", slides: jx },
      { name: "閱讀理解", hint: "根據課文內容回答。", slides: read },
      ...(form.length ? [{ name: "文體與結構", hint: "想一想課文是怎麼寫的。", slides: form }] : []),
      { name: "回答問題", hint: "根據課文，用完整的句子回答。", slides: ans },
      { name: "完成", slides: [finishSlide("整課複習完成！下方圓點是每一題的結果，紅色的題目可以回去再做一次。")] }
    ], { submit: true });
  },
  sheets() {
    const s = card("學習單與生字講義", "", "紙本學習單從網站的練習延伸而來，題目順序與網站相同。");
    const tb = el("table", { class: "t" });
    tb.innerHTML = `<tr><th scope="col">學習單</th><th scope="col">對應的網站分頁</th><th scope="col">紙本上多做的部分</th></tr>
      <tr><td>生字講義（B5）</td><td>生字</td><td>注音框、部首框、例句空格，帶回家複習</td></tr>
      <tr><td>一、詞語理解與情境運用</td><td>詞語</td><td>詞義配對（16個詞分三組）</td></tr>
      <tr><td>二、課文段落大意</td><td>課文</td><td>詞庫版、無詞庫版各一頁；延伸頁</td></tr>
      <tr><td>三、字音字形</td><td>字音字形</td><td>無</td></tr>
      <tr><td>四、造句練習</td><td>造句</td><td>書寫格線、自我檢查</td></tr>
      <tr><td>五、句型練習</td><td>句型</td><td>書寫格線、自我檢查</td></tr>
      <tr><td>教師版</td><td>各分頁「公布答案」</td><td>判斷原則、提示撤除建議</td></tr>`;
    s.append(tb, tools(Object.assign(el("button", { type: "button", class: "btn solid" }, "下載生字講義（B5）"), { onclick: openPrint })));
    const t = card("老師後臺", "", "查看學生按「交給老師」送出的作答紀錄。"); t.append(tools(el("a", { class: "btn", href: "#teacher" }, "進入老師後臺")));
    return { page: [s, t] };
  }
};

