/* 第十一課情境圖：核心詞三格、生字成語一格（原創簡筆畫，圖說見 lesson.py 的 comic 欄位） */
module.exports = K => {
  const { T, fig, bub, think, P, floor, flower, heart, mark, sweat, leaf, ball } = K;
  const sky = c => `<rect width="220" height="180" fill="${c}"/>`;
  const night = () => sky("#22304f") + [[20, 20], [60, 35], [150, 18], [190, 40], [110, 28], [85, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("");
  const ground = (c = "#8fbf6a") => `<rect x="0" y="150" width="220" height="30" fill="${c}"/>`;
  const pine = (x, y = 150, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="-26" width="8" height="26" fill="#6b4a2f"/><path d="M0,-90 L-22,-50 H22z M0,-70 L-26,-26 H26z" fill="#2f6b4a"/></g>`;
  const log = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-55" y="-9" width="110" height="18" rx="8" fill="#8a5a33" stroke="#5c3d26" stroke-width="2"/><circle cx="55" cy="0" r="9" fill="#c79a6a" stroke="#5c3d26" stroke-width="2"/></g>`;
  const bear = (x, y = 150, s = 1, o = {}) => `<g transform="translate(${x},${y}) scale(${o.flip ? -s : s},${s})" stroke="#1d1d1d" stroke-width="1.4">${o.lie
    ? `<ellipse cx="0" cy="-12" rx="26" ry="12" fill="#2b2b2b"/><circle cx="26" cy="-16" r="11" fill="#2b2b2b"/><circle cx="20" cy="-26" r="4" fill="#2b2b2b"/><path d="M24,-16 h6" stroke="#fff" stroke-width="1.5"/><path d="M-8,-18 q8,4 16,0" stroke="#f2f2f2" stroke-width="2" fill="none"/>`
    : `<ellipse cx="0" cy="-22" rx="18" ry="22" fill="#2b2b2b"/><circle cx="0" cy="-52" r="14" fill="#2b2b2b"/><circle cx="-10" cy="-63" r="5" fill="#2b2b2b"/><circle cx="10" cy="-63" r="5" fill="#2b2b2b"/><path d="M-8,-30 q8,6 16,0" stroke="#f2f2f2" stroke-width="3" fill="none"/><circle cx="-5" cy="-54" r="1.6" fill="#fff"/><circle cx="5" cy="-54" r="1.6" fill="#fff"/><ellipse cx="0" cy="-47" rx="4" ry="3" fill="#8a6a4a"/>`}</g>`;
  const scar = (x, y) => `<path d="M${x - 5},${y - 4} l10,8 M${x - 2},${y - 6} l2,3 M${x + 2},${y - 1} l2,3" stroke="#c0392b" stroke-width="1.6"/>`;
  const fire = (x, y = 150) => `<path d="M${x - 16},${y} h32" stroke="#6b4a2f" stroke-width="5"/><path d="M${x},${y - 4} q-14,-14 -2,-34 q2,14 10,12 q-2,-12 4,-20 q10,20 -2,42z" fill="#f39a4a" stroke="#c0392b" stroke-width="1.2"/>`;
  const bolt = (x, y) => `<path d="M${x},${y} l-14,34 h12 l-10,32 l28,-42 h-12 l12,-24z" fill="#ffd84d" stroke="#c99a1a" stroke-width="1.5"/>`;
  const rain = () => [15, 45, 75, 105, 135, 165, 195].map((x, i) => `<path d="M${x},${30 + (i % 2) * 18} l-5,14 M${x + 14},${70 + (i % 3) * 12} l-5,14" stroke="#7ec8f0" stroke-width="2"/>`).join("");
  const poster = (x, y) => `<rect x="${x}" y="${y}" width="40" height="52" fill="#fff" stroke="#8a6a4a" stroke-width="2"/><circle cx="${x + 20}" cy="${y + 18}" r="8" fill="#f8dcc2" stroke="#4a3a2e"/><rect x="${x + 12}" y="${y + 26}" width="16" height="18" fill="#5aa1d6"/>`;
  const bowl = (x, y) => `<path d="M${x - 16},${y} q16,18 32,0z" fill="#fff" stroke="#4a3a2e" stroke-width="1.5"/><path d="M${x - 6},${y - 4} q2,-6 0,-10 M${x + 4},${y - 4} q2,-6 0,-10" stroke="#bbb" fill="none"/>`;
  const hut = (x, y = 150) => `<path d="M${x - 40},${y - 40} L${x},${y - 70} L${x + 40},${y - 40}z" fill="#a0703f" stroke="#5c3d26" stroke-width="2"/><rect x="${x - 32}" y="${y - 40}" width="64" height="40" fill="#d9b98a" stroke="#5c3d26" stroke-width="2"/><rect x="${x - 9}" y="${y - 26}" width="18" height="26" fill="#3b2a1e"/>`;
  const comics = {
    "傳奇": [
      P(night() + ground("#4c6b3a") + fire(110) + fig(60, { c: "#a0703f", mood: "happy", h: "#ddd" }) + scar(64, 66) + fig(165, { c: "#5aa1d6", mood: "wow", s: .75, flip: true }) + bub(4, 8, 120, 30, ["年輕的時候……"], 60, 52, { fs: 12 })),
      P(sky("#e9f6ff") + ground() + pine(30) + fig(80, { c: "#a0703f", mood: "angry", arm: "up", h: "#333" }) + bear(140, 150, 1, { flip: true }) + mark(110, 50, "！")),
      P(sky("#fff6dd") + ground() + fig(110, { c: "#a0703f", mood: "smug", h: "#ddd" }) + fig(40, { c: "#e57c9c", s: .7 }) + fig(180, { c: "#7cc4a4", s: .7, flip: true }) + T(110, 20, ["達駭黑熊！"], { fs: 15, bold: true }))
    ],
    "崇拜": [
      P(sky("#fff6dd") + floor() + `<rect x="120" y="40" width="80" height="56" rx="6" fill="#3b4a55"/><rect x="126" y="46" width="68" height="44" fill="#9fd3f0"/>` + ball(150, 70, 6) + fig(60, { c: "#5aa1d6", mood: "happy", s: .85 })),
      P(sky("#fff6dd") + floor() + fig(110, { c: "#5aa1d6", mood: "wow", arm: "up" }) + heart(80, 50) + heart(140, 44) + mark(170, 60, "！")),
      P(sky("#fff6dd") + floor() + poster(20, 30) + poster(160, 30) + poster(90, 20) + fig(110, { c: "#5aa1d6", mood: "happy", arm: "point", s: .85 }) + bub(120, 92, 96, 28, ["我要跟他一樣！"], 116, 110, { fs: 11 }))
    ],
    "奄奄一息": [
      P(night() + ground("#4c6b3a") + pine(50) + bolt(150, 10) + log(130, 120, 20) + mark(70, 70, "！", "#ffd84d")),
      P(night() + ground("#4c6b3a") + bear(120, 150, .8, { lie: true }) + log(110, 132, 0) + T(110, 40, ["……"], { fs: 22, fill: "#fff" })),
      P(night() + ground("#4c6b3a") + bear(120, 150, .8, { lie: true }) + `<path d="M150,120 q6,-6 12,0 q6,6 12,0" stroke="#bcd7ee" stroke-width="2" fill="none"/>` + fig(60, { c: "#5aa1d6", mood: "sad", s: .8 }) + T(110, 30, ["只剩下微弱的呼吸"], { fs: 13, fill: "#fff" }))
    ],
    "小心翼翼": [
      P(sky("#e9f6ff") + ground() + pine(30) + pine(190) + bear(110, 150, .7, { lie: true }) + fig(70, { c: "#5aa1d6", mood: "sad", s: .85 })),
      P(sky("#e9f6ff") + ground() + fig(110, { c: "#5aa1d6", mood: "think", arm: "hold" }) + bear(130, 110, .45, { lie: true }) + T(110, 22, ["輕輕的……"], { fs: 14 })),
      P(sky("#e9f6ff") + ground() + hut(170) + fig(80, { c: "#5aa1d6", mood: "think", arm: "hold", s: .9 }) + bear(98, 112, .4, { lie: true }) + `<path d="M40,150 l6,-4 M54,150 l6,-4" stroke="#6b8f4a" stroke-width="2"/>` + T(80, 20, ["一步一步慢慢走"], { fs: 13 }))
    ],
    "從天而降": [
      P(sky("#e9f6ff") + ground() + pine(30) + pine(195) + fig(90, { c: "#a0703f", h: "#ddd" }) + fig(130, { c: "#5aa1d6", s: .75 })),
      P(sky("#9aa8b4") + ground() + bolt(110, 6) + fig(70, { c: "#a0703f", h: "#ddd", mood: "wow" }) + fig(150, { c: "#5aa1d6", s: .75, mood: "wow", flip: true }) + mark(110, 110, "！", "#ffd84d")),
      P(sky("#7f8d99") + rain() + ground() + hut(150) + fig(70, { c: "#a0703f", h: "#ddd", arm: "point" }) + sweat(90, 60))
    ],
  };
  const cy = {
    "驚濤駭浪": P(sky("#9aa8b4") + `<path d="M0,120 q20,-40 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V180 H0z" fill="#3f7fb5"/><path d="M90,100 l40,0 l-6,14 h-28z" fill="#e2574c" stroke="#4a3a2e"/>`),
    "步步為營": P(sky("#f4fbff") + floor() + [40, 80, 120, 160].map((x, i) => `<rect x="${x}" y="${132 - i * 8}" width="30" height="${18 + i * 8}" fill="#e8d2a8" stroke="#8a6a4a"/>`).join("") + fig(55, { c: "#5aa1d6", mood: "think", s: .7, y: 132 })),
    "一笑置之": P(sky("#fff6dd") + floor() + fig(70, { c: "#e57c9c", mood: "smug", arm: "point" }) + fig(150, { c: "#5aa1d6", mood: "happy", flip: true }) + bub(110, 10, 100, 28, ["哈哈，沒關係"], 150, 54, { fs: 11 })),
    "如虎添翼": P(sky("#e9f6ff") + ground() + `<g transform="translate(110,120)"><ellipse rx="40" ry="20" fill="#f0a04b" stroke="#4a3a2e" stroke-width="2"/><circle cx="40" cy="-14" r="16" fill="#f0a04b" stroke="#4a3a2e" stroke-width="2"/><path d="M-10,-18 q-30,-40 -50,-10 q20,-4 50,10z M10,-18 q10,-46 40,-30 q-20,4 -40,30z" fill="#fff" stroke="#4a3a2e" stroke-width="2"/><path d="M-20,-6 v14 M0,-8 v16 M20,-6 v14" stroke="#4a3a2e" stroke-width="3"/></g>`),
    "不翼而飛": P(sky("#fff6dd") + floor() + `<rect x="60" y="110" width="100" height="10" fill="#a06a3f"/>` + fig(110, { c: "#5aa1d6", mood: "wow", s: .8 }) + mark(150, 60, "？", "#e9a23b") + mark(70, 70, "？", "#e9a23b")),
    "傾國傾城": P(sky("#fde9f0") + floor("#f3d6e0") + fig(110, { c: "#e57c9c", mood: "happy", pony: true }) + [50, 170, 80, 140].map((x, i) => `<text x="${x}" y="${40 + i * 12}" font-size="16" fill="#f2c94c">✦</text>`).join("")),
  };
  return { comics, cy };
};
