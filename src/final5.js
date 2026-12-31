/* ── 期末複習：國字注音闖關（L.final）──
   看注音寫國字（手寫辨識）、看國字選注音；可限時，答錯和超時的字最後再出一次，結束時列出還要再練的字。
   題目跨課打散、不附課文句子，學生沒辦法直接翻課本找答案。 */
let FX_T = null;
function fxStop() { if (FX_T) { clearInterval(FX_T); FX_T = null; } }
window.addEventListener("hashchange", fxStop);
const FX = { set: null };
function fxShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function fxWord(w, mode) {
  /* 寫國字：要考的字換成注音空格；選注音：要考的字畫底線，整個詞都不標注音 */
  return [...w.w].map((c, k) => k !== w.k ? `<span>${c}</span>` : mode === "write" ? `<span class="fxbox">${zbHTML(w.z, true)}</span>` : `<u class="tgt">${c}</u>`).join("");
}
function finalView() {
  fxStop();
  const F = L.final; const box = el("div", { class: "fx" });
  const st = FX.set || (FX.set = { ls: F.lessons.map(x => x[0]), mode: "mix", n: 20, timed: true });
  const lname = l => (F.lessons.find(x => x[0] === l) || [, ""])[1];

  /* 開始畫面：選範圍、題型、題數、限時 */
  function setup() {
    fxStop(); box.innerHTML = "";
    const c = card("期末複習：國字注音闖關", "", "第七課到第十二課的生字，每一題都換成沒看過的組合。先選好範圍和題型，再開始闖關。答錯或時間到的字，最後會再出一次。");
    const chips = (label, list, isOn, onTap) => {
      const row = el("div", { class: "fxrow" }); row.append(el("div", { class: "fxlab" }, label));
      const g = el("div", { class: "fxchips" });
      list.forEach(([v, t]) => { const b = el("button", { type: "button", class: "chip" + (isOn(v) ? " on" : ""), "aria-pressed": String(isOn(v)) }, t); b.onclick = () => { onTap(v); setup(); }; g.append(b); });
      row.append(g); return row;
    };
    c.append(
      chips("範圍", F.lessons, v => st.ls.includes(v), v => { st.ls = st.ls.includes(v) ? st.ls.filter(x => x !== v) : [...st.ls, v]; if (!st.ls.length) st.ls = [v]; }),
      chips("題型", [["write", "看注音寫國字"], ["pick", "看國字選注音"], ["mix", "兩種混合"]], v => st.mode === v, v => { st.mode = v; }),
      chips("題數", [[10, "10 題"], [20, "20 題"], [30, "30 題"]], v => st.n === v, v => { st.n = v; }),
      chips("限時", [[true, "限時（寫國字 45 秒、選注音 15 秒）"], [false, "不限時"]], v => st.timed === v, v => { st.timed = v; }));
    const pool = F.items.filter(it => st.ls.includes(it.l));
    c.append(el("p", { class: "hint" }, `目前範圍有 ${pool.length} 個生字。`));
    const go = el("button", { type: "button", class: "btn solid big" }, "開始闖關"); go.onclick = () => play(pool);
    c.append(tools(go)); box.append(c);
    if (F.sheets && F.sheets.length) {
      const p = card("紙本作業（B4）", "", "回家寫的國字注音練習，三份題目不一樣，都不附課文句子。先不看課本寫完，再用紅筆訂正。");
      const t = el("div", { class: "fxsheets" });
      F.sheets.forEach(s => { const r = el("div", { class: "fxsh" }); r.append(el("b", {}, s.name), el("a", { class: "btn", href: s.pdf, target: "_blank", rel: "noopener" }, "學生版 PDF"), el("a", { class: "btn", href: s.tpdf, target: "_blank", rel: "noopener" }, "教師版（解答）")); t.append(r); });
      p.append(t); box.append(p);
    }
  }

  /* 闖關：一次一題 */
  function play(pool, retryOf) {
    const picked = retryOf || fxShuffle(pool).slice(0, Math.min(st.n, pool.length)).map(it => {
      const w = it.ws[Math.floor(Math.random() * it.ws.length)];
      const mode = st.mode === "mix" ? (Math.random() < .5 ? "write" : "pick") : st.mode;
      return { it, w, mode };
    });
    const queue = picked.slice(); const total = queue.length; const again = []; const missed = []; let stars = 0, done = 0, firstTry = 0;
    function next() {
      fxStop(); box.innerHTML = "";
      if (!queue.length && again.length) { queue.push(...again.splice(0)); }
      if (!queue.length) return finish();
      const q = queue.shift(); const isRetry = !!q.retry;
      const head = el("div", { class: "fxhead" });
      head.append(el("span", { class: "fxno" }, isRetry ? "再試一次" : `第 ${done + 1} 題／共 ${total} 題`), el("span", { class: "fxstar" }, `★ ${stars}`), el("span", { class: "fxles" }, lname(q.it.l)));
      const bar = el("div", { class: "fxbar" }); const fill = el("div", { class: "fxfill" }); bar.append(fill);
      const res = el("div", { class: "fxres", "aria-live": "polite" });
      const nextBtn = el("button", { type: "button", class: "btn solid", hidden: "" }, "下一題"); nextBtn.onclick = next;
      let over = false, wrong = 0;
      const end = (ok, val) => {
        if (over) return; over = true; fxStop();
        if (!proj()) logAns(qid(`期末｜${q.mode === "write" ? "寫國字" : "選注音"}：${q.w.w}（${q.it.c}）`), ok, val || "");
        if (!isRetry) done++;
        if (ok) { stars++; if (!isRetry) firstTry++; res.innerHTML = `<span class="okmsg">√ 答對了！</span>　${q.w.w}的「${q.it.c}」讀${q.w.z}`; }
        else {
          res.innerHTML = `<span class="nomsg">${val === "⏰" ? "時間到。" : "還不對。"}</span>　答案：${q.w.w}的「<b>${q.it.c}</b>」讀<b>${q.w.z}</b>`;
          if (!isRetry) { again.push({ ...q, retry: true }); missed.push(q); }
        }
        word.innerHTML = [...q.w.w].map((c, k) => k === q.w.k ? `<b class="fxans">${c}</b>` : c).join("") + `<span class="fxzshow">${q.w.z}</span>`;
        nextBtn.hidden = false; head.querySelector(".fxstar").textContent = `★ ${stars}`;
        if (ok) setTimeout(() => { if (box.contains(nextBtn) && !nextBtn.hidden) nextBtn.focus(); }, 50);
      };
      const word = el("div", { class: "fxword pl" }, fxWord(q.w, q.mode));
      let ans;
      if (q.mode === "write") {
        const stem = el("div", { class: "stem" }, "看注音，在格子裡寫出國字。寫完按下面出現的字。");
        const pad = handwritePad(c => {
          if (over) return;
          if (c === q.it.c) end(true, c);
          else if (++wrong >= 2) end(false, c);
          else { res.innerHTML = `<span class="nomsg">「${c}」不對，</span>再想想看，還有一次機會。`; pad.reset(); }
        });
        ans = [stem, pad];
      } else {
        const stem = el("div", { class: "stem" }, "畫底線的字，注音是哪一個？");
        const g = el("div", { class: "fxopts" });
        q.w.opts.forEach((o, k) => { const b = el("button", { type: "button", class: "fxopt" }, o); b.onclick = () => { if (over) return; const ok = k === q.w.ans; b.classList.add(ok ? "ok" : "no"); if (!ok) g.children[q.w.ans].classList.add("ok"); end(ok, o); }; g.append(b); });
        ans = [stem, g];
      }
      const left = [word, el("div", { class: "hint" }, q.mode === "write" ? "格子裡的注音，就是要寫的字" : "")];
      box.append(head, st.timed && !isRetry ? bar : "", splitBox(left, [...ans, res, tools(nextBtn)]));
      if (st.timed && !isRetry) {
        const lim = q.mode === "write" ? 45 : 15; const t0 = Date.now();
        FX_T = setInterval(() => { const r = 1 - (Date.now() - t0) / 1000 / lim; fill.style.width = Math.max(0, r * 100) + "%"; fill.classList.toggle("low", r < .3); if (r <= 0) end(false, "⏰"); }, 200);
      }
    }
    function finish() {
      fxStop(); box.innerHTML = "";
      const pct = total ? Math.round(firstTry / total * 100) : 0;
      const c = card(`闖關完成！一次答對 ${firstTry} 題／共 ${total} 題（${pct}%）`, "", firstTry === total ? "全部一次就答對，太厲害了！" : "下面這些字還要再練習，記得寫的時候先想注音，再想字的樣子。");
      c.append(el("div", { class: "fxbig" }, "★".repeat(Math.min(stars, 30)) || "☆"));
      if (missed.length) {
        const t = el("div", { class: "fxmiss" });
        missed.forEach(q => t.append(el("div", { class: "fxm" }, `<span class="pl">${[...q.w.w].map((c, k) => k === q.w.k ? `<b>${c}</b>` : c).join("")}</span><span class="fxmz">${q.it.c}：${q.w.z}</span><small>${lname(q.it.l)}</small>`)));
        c.append(t);
      }
      const re = el("button", { type: "button", class: "btn solid" }, "錯的字再練一次"); re.onclick = () => play(pool, fxShuffle(missed).map(q => ({ ...q })));
      const again2 = el("button", { type: "button", class: "btn" }, "換一組再闖關"); again2.onclick = () => play(pool);
      const back = el("button", { type: "button", class: "btn" }, "回到選擇範圍"); back.onclick = setup;
      c.append(tools(...(missed.length ? [re] : []), again2, back)); box.append(c);
    }
    next();
  }
  setup();
  return { page: [box] };
}
