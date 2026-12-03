/* 第七課情境圖：核心詞三格、生字成語一格（原創簡筆畫，圖說見 lesson.py 的 comic 欄位） */
module.exports = K => {
  const { T, fig, bub, think, grass, floor, flower, sign, heart, mark, P, dog, sweat, leaf } = K;
  const track = () => `<rect x="0" y="132" width="220" height="48" fill="#d9825b"/><path d="M0,146 H220 M0,164 H220" stroke="#fff" stroke-width="2" stroke-dasharray="10 6"/>`;
  const bandage = (x, y) => `<rect x="${x - 9}" y="${y - 4}" width="18" height="8" rx="3" fill="#f6d6a8" stroke="#b58a5a" stroke-width="1"/>`;
  const flag = x => `<rect x="${x}" y="70" width="3" height="80" fill="#8a6a4a"/><path d="M${x + 3},70 h26 l-6,8 l6,8 h-26z" fill="#e2574c"/>`;
  const web = (cx, cy, r, broken) => { let s = ""; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; if (broken && (k === 1 || k === 2)) continue; s += `<path d="M${cx},${cy} L${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}"/>`; }
    for (let q = 1; q <= 3; q++) { const rr = r * q / 3; s += broken ? `<path d="M${cx + rr},${cy} A${rr},${rr} 0 1 1 ${(cx + rr * Math.cos(Math.PI / 4)).toFixed(1)},${(cy + rr * Math.sin(Math.PI / 4)).toFixed(1)}" fill="none"/>` : `<circle cx="${cx}" cy="${cy}" r="${rr.toFixed(1)}" fill="none"/>`; }
    return `<g stroke="#7b8790" stroke-width="1.3">${s}</g>`; };
  const spider = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" stroke="#333" stroke-width="1.4"><path d="M-7,-3 l-7,-6 M-7,0 l-8,0 M-7,3 l-7,6 M7,-3 l7,-6 M7,0 l8,0 M7,3 l7,6"/><circle r="6" fill="#333"/></g>`;
  const wind = (x, y) => `<g stroke="#8fb7d6" stroke-width="3" fill="none" stroke-linecap="round"><path d="M${x},${y} h30 q10,0 8,-8"/><path d="M${x - 8},${y + 14} h40 q10,0 8,8"/><path d="M${x + 4},${y + 28} h26"/></g>`;
  const rain = () => [20, 55, 90, 125, 160, 195].map((x, i) => `<path d="M${x},${10 + (i % 2) * 14} l-4,10" stroke="#7ec8f0" stroke-width="2"/>`).join("");
  const cat = (x, y = 150, wet) => `<g transform="translate(${x},${y})" stroke="#4a3a2e" stroke-width="1.4"><ellipse cx="0" cy="-12" rx="16" ry="11" fill="#c9c2b8"/><circle cx="14" cy="-24" r="9" fill="#c9c2b8"/><path d="M8,-31 l2,-8 l5,6 M15,-32 l5,-7 l2,8" fill="#c9c2b8"/><circle cx="17" cy="-25" r="1.3" fill="#333"/><path d="M-16,-14 q-10,-8 -6,-18" fill="none"/>${wet ? `<path d="M-6,-26 q3,6 0,9 q-3,-3 0,-9z M4,-28 q3,6 0,9 q-3,-3 0,-9z" fill="#7ec8f0"/>` : ""}</g>`;
  const towel = (x, y) => `<rect x="${x}" y="${y}" width="34" height="22" rx="4" fill="#f2a7c3" stroke="#4a3a2e" stroke-width="1.3"/>`;
  const lion = x => `<g transform="translate(${x},150)" stroke="#4a3a2e" stroke-width="1.4"><path d="M-20,-14 v14 M16,-14 v14 M-10,-14 v14 M6,-14 v14" stroke-width="4"/><ellipse cx="-2" cy="-24" rx="26" ry="13" fill="#e0a64b"/><circle cx="26" cy="-34" r="15" fill="#b8722e"/><circle cx="28" cy="-34" r="9" fill="#e0a64b"/><circle cx="31" cy="-36" r="1.5" fill="#333"/></g>`;
  const deer = (x, o = {}) => `<g transform="translate(${x},150) scale(${o.flip ? -1 : 1},1)" stroke="#4a3a2e" stroke-width="1.3"><path d="M-12,-14 l-4,14 M10,-14 l4,14 M-6,-14 v14 M4,-14 v14" stroke-width="3"/><ellipse cx="0" cy="-20" rx="16" ry="8" fill="#d9a066"/><path d="M14,-24 l6,-14" stroke-width="5" stroke="#d9a066"/><circle cx="22" cy="-40" r="5" fill="#d9a066"/><path d="M21,-45 l-3,-9 M24,-45 l3,-9" stroke-width="1.6"/></g>`;
  const book = (x, y) => `<path d="M${x},${y} l22,-5 l22,5 v24 l-22,-5 l-22,5z" fill="#fff" stroke="#4a3a2e" stroke-width="1.3"/><path d="M${x + 22},${y - 5} v24" stroke="#4a3a2e"/>`;
  const broom = (x, y) => `<path d="M${x},${y} l14,-50" stroke="#8a6a4a" stroke-width="3"/><path d="M${x - 8},${y + 2} l8,-6 l8,6 l-2,10 h-12z" fill="#e8c16a" stroke="#4a3a2e" stroke-width="1"/>`;
  const phone = (x, y) => `<rect x="${x}" y="${y}" width="10" height="16" rx="2" fill="#333"/><rect x="${x + 1.5}" y="${y + 2}" width="7" height="11" fill="#9fd3f0"/>`;
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#f0a04b" stroke="#4a3a2e" stroke-width="1.3"/>`;
  const hoop = () => `<rect x="190" y="30" width="4" height="120" fill="#8a97a0"/><rect x="168" y="30" width="26" height="18" fill="#fff" stroke="#8a97a0" stroke-width="2"/><path d="M164,52 h22" stroke="#e2574c" stroke-width="3"/>`;
  const fish = (x, y, s = 1, c = "#7ec8f0") => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="14" ry="8" fill="${c}" stroke="#4a3a2e" stroke-width="1.2"/><path d="M12,0 l10,-7 v14z" fill="${c}" stroke="#4a3a2e" stroke-width="1.2"/><circle cx="-7" cy="-2" r="1.4" fill="#333"/></g>`;
  const sea = () => `<rect width="220" height="180" fill="#cfeaf7"/><path d="M0,160 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V180 H0z" fill="#e8d7a8"/>`;
  const gate = () => `<rect x="70" y="40" width="80" height="20" fill="#ef8b7b" stroke="#8a6a4a" stroke-width="2"/><rect x="74" y="60" width="6" height="90" fill="#8a6a4a"/><rect x="140" y="60" width="6" height="90" fill="#8a6a4a"/>${T(110, 50, ["夜市"], { fs: 12, bold: true })}`;

  return {
    comics: {
      "逆境": [
        P(track() + flag(180) + fig(80, { c: "#5aa1d6", mood: "sad", arm: "down" }) + bandage(86, 140) + mark(110, 60, "！") + bub(110, 8, 100, 32, ["好痛……"], 90, 56)),
        P(track() + fig(110, { c: "#5aa1d6", mood: "angry", arm: "hips" }) + bandage(116, 140) + sweat(128, 60) + sweat(92, 66) + bub(10, 8, 120, 32, ["再跑一次！"], 100, 52)),
        P(track() + flag(150) + fig(110, { c: "#5aa1d6", mood: "happy", arm: "up" }) + bandage(116, 140) + mark(60, 50, "♪", "#e9a23b") + mark(170, 40, "★", "#e9a23b"))
      ],
      "好逸惡勞": [
        P(floor() + `<rect x="10" y="20" width="90" height="40" rx="4" fill="#2f5d50" stroke="#8a6a4a" stroke-width="3"/>` + T(55, 40, ["打掃時間"], { fill: "#fff", bold: true }) + fig(150, { c: "#f0a04b", arm: "hold" }) + broom(165, 140)),
        P(floor() + fig(50, { c: "#7cc4a4", arm: "hold", h: "#6b4b2a" }) + broom(65, 140) + fig(160, { c: "#555", mood: "smug", arm: "hold", flip: true }) + phone(136, 100) + mark(185, 50, "♪", "#e9a23b")),
        P(floor() + fig(70, { c: "#7cc4a4", mood: "sad", arm: "hold", h: "#6b4b2a" }) + broom(85, 140) + sweat(56, 60) + fig(165, { c: "#555", mood: "smug", arm: "hips", flip: true }) + bub(100, 6, 112, 32, ["你幫我掃！"], 160, 52))
      ],
      "脆弱": [
        P(`<rect width="220" height="180" fill="#f1e6d0"/>` + `<path d="M40,30 h140" stroke="#8a6a4a" stroke-width="5"/>` + web(110, 92, 52) + spider(110, 92)),
        P(`<rect width="220" height="180" fill="#f1e6d0"/>` + `<path d="M40,30 h140" stroke="#8a6a4a" stroke-width="5"/>` + web(130, 92, 52) + spider(130, 92) + wind(14, 70)),
        P(`<rect width="220" height="180" fill="#f1e6d0"/>` + `<path d="M40,30 h140" stroke="#8a6a4a" stroke-width="5"/>` + web(130, 92, 52, true) + spider(150, 140, .9) + mark(70, 60, "！"))
      ],
      "憐惜": [
        P(grass() + rain() + cat(120, 150, true) + flower(40)),
        P(grass() + rain() + fig(80, { c: "#e57c9c", mood: "sad", pony: true, arm: "hold" }) + cat(130, 150, true) + heart(110, 40)),
        P(floor() + fig(80, { c: "#e57c9c", mood: "happy", pony: true, arm: "hold" }) + towel(96, 104) + cat(140, 150) + heart(120, 40) + heart(150, 56, .8))
      ],
      "精疲力盡": [
        P(track() + fig(60, { c: "#5aa1d6", mood: "happy", arm: "wave" }) + fig(130, { c: "#f0a04b", mood: "happy", pony: true }) + bub(80, 6, 120, 32, ["接力開始！"], 120, 52)),
        P(track() + fig(110, { c: "#5aa1d6", mood: "angry", arm: "up" }) + sweat(124, 58) + sweat(94, 64) + `<path d="M40,90 h30 M30,110 h36 M44,130 h24" stroke="#bbb" stroke-width="3"/>`),
        P(track() + `<g transform="translate(110,150) rotate(0)">` + `</g>` + fig(110, { c: "#5aa1d6", mood: "sad", arm: "down", y: 170, s: .9 }) + sweat(124, 82) + sweat(96, 90) + think(130, 6, 80, 34, ["好累……"], 118, 66))
      ],
      "物競天擇": [
        P(grass() + lion(50) + deer(150) + deer(190)),
        P(grass() + lion(100) + deer(150, { flip: true }) + mark(160, 60, "！")),
        P(grass() + deer(180) + `<path d="M120,120 h40 M110,135 h44" stroke="#bbb" stroke-width="3"/>` + lion(40) + T(60, 40, ["追不上了"], { fs: 13 }))
      ],
      "興味盎然": [
        P(floor("#f1e6d0") + fig(150, { c: "#5a7bd6", h: "#ccc", arm: "wave", mood: "happy", flip: true }) + book(30, 100) + bub(84, 8, 120, 32, ["從前從前……"], 140, 52)),
        P(floor("#f1e6d0") + fig(70, { c: "#e57c9c", mood: "wow", pony: true, s: .85 }) + fig(160, { c: "#5a7bd6", h: "#ccc", arm: "point", mood: "happy", flip: true }) + mark(50, 40, "★", "#e9a23b") + mark(95, 30, "★", "#e9a23b")),
        P(floor("#f1e6d0") + fig(70, { c: "#e57c9c", mood: "happy", pony: true, arm: "up", s: .85 }) + bub(90, 8, 120, 32, ["後來呢？"], 82, 60) + fig(170, { c: "#5a7bd6", h: "#ccc", mood: "happy", flip: true }))
      ]
    },
    cy: {
      "莫逆之交": P(grass() + fig(80, { c: "#5aa1d6", mood: "happy", arm: "wave" }) + fig(140, { c: "#7cc4a4", mood: "happy", arm: "wave", flip: true, h: "#6b4b2a" }) + heart(110, 40) + T(110, 168, ["一年級到現在"], { fs: 12 })),
      "十拿九穩": P(floor() + hoop() + fig(110, { c: "#f0a04b", mood: "smug", arm: "up" }) + ball(140, 50) + `<path d="M140,50 q14,-22 30,-4" stroke="#bbb" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`),
      "同病相憐": P(floor() + fig(70, { c: "#5aa1d6", mood: "sad" }) + fig(150, { c: "#e57c9c", mood: "sad", pony: true, flip: true }) + bub(20, 6, 180, 32, ["我們都忘了帶作業……"], 110, 50, { fs: 13 })),
      "分庭抗禮": P(floor() + `<path d="M110,40 V150" stroke="#e2574c" stroke-width="3" stroke-dasharray="6 4"/>` + `<path d="M40,104 H180" stroke="#8a6a4a" stroke-width="4"/>` + fig(50, { c: "#5aa1d6", mood: "angry", arm: "point" }) + fig(170, { c: "#f0a04b", mood: "angry", arm: "point", flip: true })),
      "絡繹不絕": P(floor("#c9ced2") + gate() + [20, 50, 80, 110, 140, 170, 200].map((x, i) => fig(x, { c: ["#5aa1d6", "#e57c9c", "#f0a04b", "#7cc4a4", "#c58ad6", "#5a7bd6", "#e2574c"][i], s: .55, y: 172, pony: i % 2 === 1 })).join("")),
      "弱肉強食": P(sea() + fish(150, 90, 2.2, "#7b8fa8") + fish(70, 96, .7) + fish(50, 70, .6) + mark(40, 140, "！"))
    }
  };
};
