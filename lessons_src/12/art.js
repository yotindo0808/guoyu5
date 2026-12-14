/* 第十二課情境圖：核心詞三格、生字成語一格（原創簡筆畫，圖說見 lesson.py 的 comic 欄位） */
module.exports = K => {
  const { T, fig, bub, think, P, floor, flower, heart, mark, sweat, ball } = K;
  const sky = c => `<rect width="220" height="180" fill="${c}"/>`;
  const sea = (y = 120, c = "#3f7fb5") => `<path d="M0,${y} q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V180 H0z" fill="${c}"/>`;
  const storm = (y = 120) => `<path d="M0,${y} q20,-40 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V180 H0z" fill="#2f5f8a"/>`;
  const sand = () => `<path d="M0,140 q110,-20 220,0 V180 H0z" fill="#f0d9a0"/>`;
  const rain = () => [15, 45, 75, 105, 135, 165, 195].map((x, i) => `<path d="M${x},${20 + (i % 2) * 18} l-5,14 M${x + 14},${60 + (i % 3) * 12} l-5,14" stroke="#bcd7ee" stroke-width="2"/>`).join("");
  const bolt = (x, y) => `<path d="M${x},${y} l-12,28 h10 l-8,26 l24,-36 h-10 l10,-18z" fill="#ffd84d" stroke="#c99a1a" stroke-width="1.5"/>`;
  const ship = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-40,0 h80 l-12,16 h-56z" fill="#a0703f" stroke="#5c3d26" stroke-width="2"/><rect x="-2" y="-46" width="4" height="46" fill="#5c3d26"/><path d="M2,-44 l28,30 h-28z" fill="#fff" stroke="#8a6a4a"/></g>`;
  const canoe = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-34,0 q34,14 68,0 l-6,-6 h-56z" fill="#8a5a33" stroke="#5c3d26" stroke-width="2"/></g>`;
  const swim = (x, y, c = "#7e9ccf") => `<g stroke="#4a3a2e" stroke-width="1.5"><circle cx="${x}" cy="${y}" r="11" fill="#f8dcc2"/><path d="M${x - 11},${y - 2} a11,11 0 0 1 22,0 q-6,-5 -11,-3 q-5,-2 -11,3z" fill="#3b2c22" stroke="none"/><path d="M${x - 12},${y + 10} l-14,-14 M${x + 12},${y + 10} l14,-14" stroke="${c}" stroke-width="4"/></g>`;
  const lie = (x, y = 150) => `<g transform="translate(${x},${y})" stroke="#4a3a2e" stroke-width="1.5"><rect x="-30" y="-14" width="44" height="14" rx="6" fill="#7e9ccf"/><circle cx="24" cy="-10" r="11" fill="#f8dcc2"/><path d="M20,-12 h3 M27,-12 h3" stroke="#3a2a20"/></g>`;
  const sun = (x, y, c = "#f39a4a") => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/>`;
  const field = () => `<rect x="0" y="130" width="220" height="50" fill="#c8e6a0"/>`;
  const wheat = x => `<g transform="translate(${x},140)"><path d="M0,0 v-26" stroke="#b08a2e" stroke-width="2"/><ellipse cx="0" cy="-30" rx="4" ry="8" fill="#e6c25a"/></g>`;
  const oven = (x, y = 150) => `<path d="M${x - 30},${y} v-30 q30,-30 60,0 v30z" fill="#9a9a9a" stroke="#5a5a5a" stroke-width="2"/><path d="M${x - 12},${y} v-16 q12,-12 24,0 v16z" fill="#3b2a1e"/><path d="M${x - 6},${y - 4} q6,-10 12,0" fill="#f39a4a"/>`;
  const bread = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="#d9a35a" stroke="#8a5a33" stroke-width="1.5"/><path d="M${x - 6},${y - 3} l4,4 M${x},${y - 4} l4,4" stroke="#8a5a33"/>`;
  const wall = () => `<rect x="140" y="30" width="70" height="120" rx="6" fill="#f3e3c0" stroke="#a0703f" stroke-width="2"/>` + [0, 1, 2, 3].map(i => `<path d="M${150 + (i % 2) * 20},${40 + i * 26} v18" stroke="#8a5a33" stroke-width="3"/><path d="M${160 + (i % 2) * 20},${40 + i * 26} h10 v18 h-10z" fill="#e2574c"/>`).join("");
  const paper = (x, y, t, c = "#e2574c") => `<rect x="${x}" y="${y}" width="40" height="48" fill="#fff" stroke="#8a6a4a" stroke-width="1.5"/><text x="${x + 20}" y="${y + 32}" font-size="22" font-weight="800" text-anchor="middle" fill="${c}">${t}</text>`;
  const plane = () => `<g transform="translate(110,70)"><ellipse rx="70" ry="22" fill="#e9eef2" stroke="#5a6a76" stroke-width="2"/>${[-40, -20, 0, 20, 40].map(x => `<circle cx="${x}" cy="-4" r="6" fill="#9fd3f0" stroke="#5a6a76"/>`).join("")}</g>`;
  const comics = {
    "死裡逃生": [
      P(sky("#5d6b78") + rain() + bolt(170, 8) + storm(110) + ship(90, 112, -25)),
      P(sky("#7f8d99") + storm(100) + swim(110, 112) + T(110, 30, ["用力游向陸地"], { fs: 13, fill: "#fff" })),
      P(sky("#e9f6ff") + sun(180, 30) + sea(110) + sand() + lie(110, 158) + mark(60, 90, "！", "#e9a23b") + bub(10, 10, 110, 30, ["我還活著……"], 90, 120, { fs: 12 }))
    ],
    "喪氣": [
      P(sky("#fff6dd") + floor() + paper(140, 40, "40") + fig(70, { c: "#5aa1d6", mood: "wow" })),
      P(sky("#eef0f2") + floor() + `<g transform="translate(110,150) rotate(8)">` + fig(0, { c: "#5aa1d6", mood: "sad", y: 0 }) + `</g>` + `<path d="M150,50 q6,10 0,16" stroke="#7ec8f0" stroke-width="2" fill="none"/>` + T(110, 22, ["唉……"], { fs: 16 })),
      P(sky("#fff6dd") + floor() + fig(70, { c: "#5aa1d6", mood: "sad" }) + fig(150, { c: "#f0a04b", mood: "happy", arm: "point", flip: true }) + bub(120, 8, 90, 28, ["別灰心，加油！"], 150, 56, { fs: 11 }))
    ],
    "自給自足": [
      P(sky("#e9f6ff") + field() + wheat(40) + wheat(60) + wheat(80) + fig(140, { c: "#a0703f", mood: "happy", arm: "hold" })),
      P(sky("#fff6dd") + floor("#e8d2a8") + oven(130) + fig(60, { c: "#a0703f", mood: "think", arm: "point" })),
      P(sky("#fff6dd") + floor("#e8d2a8") + `<rect x="80" y="116" width="70" height="6" fill="#a06a3f"/>` + bread(100, 110) + bread(130, 110) + fig(60, { c: "#a0703f", mood: "happy" }) + heart(170, 60))
    ],
    "躍躍欲試": [
      P(sky("#e9f6ff") + floor() + wall() + fig(70, { c: "#5aa1d6", mood: "wow" })),
      P(sky("#e9f6ff") + floor() + wall() + fig(70, { c: "#5aa1d6", mood: "happy", arm: "up" }) + mark(100, 50, "！", "#e9a23b") + heart(40, 50)),
      P(sky("#e9f6ff") + floor() + wall() + fig(120, { c: "#5aa1d6", mood: "happy", arm: "up", y: 120 }) + T(60, 30, ["我要試試看！"], { fs: 13 }))
    ],
    "驚恐萬分": [
      P(sky("#e9f6ff") + sea(110) + `<path d="M60,110 q40,-20 80,0" stroke="#fff" stroke-width="3" fill="none"/>` + canoe(110, 108, 20) + swim(118, 96) + mark(170, 60, "！")),
      P(sky("#9aa8b4") + storm(105) + canoe(110, 110, -10) + fig(110, { c: "#7e9ccf", mood: "angry", arm: "hold", s: .6, y: 106 }) + sweat(140, 60)),
      P(sky("#e9f6ff") + sea(110) + sand() + fig(110, { c: "#7e9ccf", mood: "wow", s: .9, y: 160 }) + sweat(130, 60) + sweat(86, 66) + T(110, 22, ["好可怕……"], { fs: 14 }))
    ],
  };
  const cy = {
    "老馬識途": P(sky("#e9f6ff") + `<rect x="0" y="130" width="220" height="50" fill="#a8d99f"/><path d="M0,160 q80,-30 220,-20" stroke="#d8c39a" stroke-width="14" fill="none"/>` + `<g transform="translate(110,128)" stroke="#4a3a2e" stroke-width="1.5"><ellipse rx="30" ry="14" fill="#b07a4f"/><path d="M24,-6 l14,-24 l8,4 l-8,22z" fill="#b07a4f"/><path d="M-20,10 v18 M-6,12 v16 M10,12 v16 M22,10 v18" stroke-width="4"/></g>` + fig(50, { c: "#5aa1d6", s: .7, arm: "point" })),
    "捲土重來": P(sky("#f4fbff") + floor() + fig(80, { c: "#e2574c", mood: "angry", arm: "up" }) + `<path d="M130,150 q20,-40 50,-30 q-20,10 -10,30" fill="#d8c39a" opacity=".8"/>` + mark(170, 60, "！")),
    "垂頭喪氣": P(sky("#eef0f2") + floor() + `<g transform="translate(110,150) rotate(10)">` + fig(0, { c: "#7e9ccf", mood: "sad", y: 0 }) + `</g>` + T(110, 24, ["唉……"], { fs: 16 })),
    "困獸猶鬥": P(sky("#f4fbff") + floor() + `<g transform="translate(110,120)" stroke="#4a3a2e" stroke-width="2"><ellipse rx="22" ry="14" fill="#e2574c"/><path d="M-20,-6 l-14,-16 l-6,8 l12,10 M20,-6 l14,-16 l6,8 l-12,10" fill="#e2574c"/></g><path d="M60,70 v80 M80,70 v80 M140,70 v80 M160,70 v80 M60,70 h100" stroke="#5a5a5a" stroke-width="3" fill="none"/>`),
    "死心塌地": P(sky("#fff6dd") + floor() + fig(80, { c: "#5aa1d6", mood: "happy" }) + `<g transform="translate(140,150)" stroke="#4a3a2e" stroke-width="1.5"><ellipse cx="0" cy="-14" rx="18" ry="11" fill="#f0c48a"/><circle cx="16" cy="-24" r="9" fill="#f0c48a"/><path d="M-12,-4 v8 M10,-4 v8" stroke-width="3"/></g>` + heart(140, 60)),
    "另起爐灶": P(sky("#fff6dd") + floor() + `<rect x="30" y="100" width="50" height="50" fill="#bbb" stroke="#777"/><path d="M30,100 l50,50 M80,100 l-50,50" stroke="#e2574c" stroke-width="4"/>` + oven(160) + fig(110, { c: "#f0a04b", mood: "happy", arm: "point", flip: true })),
  };
  return { comics, cy };
};
