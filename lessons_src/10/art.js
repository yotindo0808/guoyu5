/* 第十課詩句情境圖：一句一格（原創簡筆畫），key 為「詩_第幾句」 */
module.exports = K => {
  const { T, fig, bub, think, P, floor, flower, sign, heart, mark, sweat, leaf, car, ball } = K;
  const sky = (c1, c2) => `<defs><linearGradient id="g${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="220" height="180" fill="url(#g${c1.slice(1)})"/>`;
  const hills = (c = "#8fbf8a", c2 = "#6fa36c") => `<path d="M0,120 Q40,70 80,110 T160,95 T220,100 V180 H0z" fill="${c}"/><path d="M0,140 Q60,110 110,135 T220,130 V180 H0z" fill="${c2}"/>`;
  const path = () => `<path d="M70,180 Q100,150 130,140 T190,110" stroke="#d8c39a" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  const hut = (x, y, door) => `<g transform="translate(${x},${y})"><path d="M-34,0 L0,-30 L34,0z" fill="#b5835a" stroke="#5c3d26" stroke-width="2"/><rect x="-28" y="0" width="56" height="40" fill="#e8d2a8" stroke="#5c3d26" stroke-width="2"/>${door === "open" ? `<rect x="-8" y="12" width="16" height="28" fill="#3b2a1e"/><path d="M8,12 l10,-4 v32 l-10,0z" fill="#a0703f" stroke="#5c3d26"/>` : `<rect x="-8" y="12" width="16" height="28" fill="#a0703f" stroke="#5c3d26" stroke-width="1.5"/><path d="M-4,14 v24 M0,14 v24 M4,14 v24" stroke="#5c3d26"/>`}</g>`;
  const sun = (x, y, c = "#f39a4a") => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/>`;
  const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#fbf1c7"/><circle cx="${x + 6}" cy="${y - 4}" r="12" fill="#22304f"/>`;
  const stars = () => [[20, 20], [60, 35], [150, 18], [190, 40], [110, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("");
  const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="0" width="8" height="26" fill="#6b4a2f"/><path d="M0,-60 L-22,-20 H22z M0,-44 L-26,0 H26z" fill="#2f6b4a"/></g>`;
  const cone = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6" fill="#8a5a33" stroke="#5c3d26"/>`;
  const grass = (c = "#7cc46a") => `<rect x="0" y="130" width="220" height="50" fill="${c}"/>` + [10, 35, 60, 85, 110, 135, 160, 185, 205].map(x => `<path d="M${x},140 l3,-12 l3,12 M${x + 8},145 l2,-10 l3,10" stroke="#3f8a3a" stroke-width="2" fill="none"/>`).join("");
  const notes = (x, y) => `<text x="${x}" y="${y}" font-size="18" fill="#e9a23b">♪</text><text x="${x + 16}" y="${y - 12}" font-size="14" fill="#e9a23b">♫</text>`;
  const wind = (x, y) => `<g stroke="#bcd7ee" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M${x},${y} h26 q8,0 6,-6"/><path d="M${x - 6},${y + 12} h34"/></g>`;
  const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd66b" opacity=".85"/><rect x="${x - 3}" y="${y + 6}" width="6" height="8" fill="#8a5a33"/>`;
  const bean = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#d63a3a" stroke="#8a1f1f"/>`;
  const tree = (x, y, leaves = 1) => `<g transform="translate(${x},${y})"><rect x="-5" y="-10" width="10" height="50" fill="#7a5233"/><circle cx="0" cy="-26" r="${26 * leaves}" fill="#5caa5a"/>${bean(-10, -24)}${bean(8, -30)}${bean(2, -14)}${bean(-4, -38)}</g>`;
  const robe = "#7e9ccf", robe2 = "#b07a4f";


  /* 核心詞三格（恬淡、閒適、空曠、簡陋、耐人尋味）*/
  const house = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L0,-34 L40,0z" fill="#b5835a" stroke="#5c3d26" stroke-width="2"/><rect x="-32" y="0" width="64" height="46" fill="#e8d2a8" stroke="#5c3d26" stroke-width="2"/><rect x="-9" y="16" width="18" height="30" fill="#8a5a33"/><path d="M-9,22 h18 M-9,30 h18 M-9,38 h18" stroke="#5c3d26"/></g>`;
  const veg = x => `<g transform="translate(${x},150)"><path d="M0,0 v-12" stroke="#3f8a3a" stroke-width="2"/><ellipse cx="-5" cy="-14" rx="6" ry="4" fill="#6cc05a"/><ellipse cx="5" cy="-16" rx="6" ry="4" fill="#6cc05a"/></g>`;
  const cup = (x, y) => `<rect x="${x - 7}" y="${y}" width="14" height="12" rx="3" fill="#fff" stroke="#4a3a2e" stroke-width="1.3"/><path d="M${x + 7},${y + 3} q6,0 0,6" stroke="#4a3a2e" fill="none"/><path d="M${x - 3},${y - 4} q2,-4 0,-7 M${x + 3},${y - 4} q2,-4 0,-7" stroke="#bbb" fill="none"/>`;
  const table = (x, y = 150) => `<rect x="${x - 26}" y="${y - 30}" width="52" height="6" fill="#a06a3f"/><path d="M${x - 22},${y - 24} v24 M${x + 22},${y - 24} v24" stroke="#a06a3f" stroke-width="4"/>`;
  const bed = (x, y = 150) => `<rect x="${x - 36}" y="${y - 22}" width="72" height="14" rx="3" fill="#f3e3c0" stroke="#8a5a33" stroke-width="2"/><rect x="${x - 36}" y="${y - 36}" width="8" height="36" fill="#8a5a33"/><rect x="${x - 26}" y="${y - 30}" width="18" height="8" rx="3" fill="#fff" stroke="#8a5a33"/>`;
  const sky2 = c => `<rect width="220" height="180" fill="${c}"/>`;
  const grass2 = () => `<rect x="0" y="150" width="220" height="30" fill="#a8d99f"/>`;
  const treeR = (x, y = 150) => `<rect x="${x - 6}" y="${y - 60}" width="12" height="60" fill="#7a5233"/><circle cx="${x}" cy="${y - 74}" r="30" fill="#5caa5a"/>`;
  const bird = (x, y) => `<path d="M${x - 8},${y} q4,-6 8,0 q4,-6 8,0" stroke="#4a3a2e" stroke-width="1.6" fill="none"/>`;
  const bookO = (x, y) => `<path d="M${x},${y} l16,-4 l16,4 v18 l-16,-4 l-16,4z" fill="#fff" stroke="#4a3a2e" stroke-width="1.3"/>`;
  const field = () => `<rect x="0" y="118" width="220" height="62" fill="#c8e6a0"/><path d="M0,118 H220" stroke="#9cc27a" stroke-width="2"/>`;
  const kite = (x, y) => `<path d="M${x},${y} l12,14 l-12,14 l-12,-14z" fill="#e2574c" stroke="#4a3a2e" stroke-width="1.2"/><path d="M${x},${y + 28} q-10,20 -30,40" stroke="#4a3a2e" fill="none"/>`;
  const page = (lines) => `<rect x="40" y="22" width="140" height="110" rx="6" fill="#fffdf6" stroke="#8a6a4a" stroke-width="2"/>${T(110, 76, lines, { fs: 15 })}`;
  const q = (x, y) => mark(x, y, "？", "#e9a23b");
  const comics = {
    "恬淡": [
      P(sky2("#e9f6ff") + grass2() + house(170, 104, .8) + veg(40) + veg(60) + veg(80) + fig(110, { c: "#7e9ccf", mood: "happy", arm: "hold", h: "#bbb" })),
      P(sky2("#e9f6ff") + grass2() + fig(60, { c: "#7e9ccf", mood: "neutral", h: "#bbb" }) + fig(150, { c: "#555", mood: "smug", arm: "point", flip: true }) + car(150, 40) + bub(100, 92 - 90, 110, 32, ["一起賺大錢吧！"], 140, 60, { fs: 12 })),
      P(sky2("#fbe6c9") + `<path d="M0,120 Q60,70 120,110 T220,100 V180 H0z" fill="#9cc27a"/>` + table(110) + cup(110, 108) + fig(70, { c: "#7e9ccf", mood: "happy", h: "#bbb" }) + bird(170, 40) + bird(150, 30) + bub(10, 8, 110, 30, ["這樣就很好。"], 60, 54, { fs: 12 }))
    ],
    "閒適": [
      P(sky2("#fff6dd") + floor() + `<rect x="150" y="30" width="50" height="40" rx="4" fill="#fff" stroke="#8a6a4a" stroke-width="2"/>` + T(175, 50, ["星期天"], { fs: 12, bold: true }) + fig(80, { c: "#f0a04b", mood: "happy", arm: "up" })),
      P(sky2("#e9f6ff") + grass2() + treeR(150) + fig(90, { c: "#7cc4a4", mood: "happy", arm: "hold" }) + bookO(98, 96)),
      P(sky2("#e9f6ff") + grass2() + flower(40) + flower(190, "#f7c948") + fig(110, { c: "#7cc4a4", mood: "happy" }) + bird(60, 40) + bird(160, 32) + mark(150, 70, "♪", "#e9a23b"))
    ],
    "空曠": [
      P(sky2("#e9f6ff") + field() + fig(110, { c: "#f0a04b", s: .7, y: 150 }) + T(110, 30, ["放學後的操場"], { fs: 13 })),
      P(sky2("#e9f6ff") + field() + `<path d="M20,100 H200" stroke="#8fb7d6" stroke-width="2" stroke-dasharray="6 6"/>` + fig(110, { c: "#f0a04b", mood: "wow", s: .8, y: 150 }) + T(110, 30, ["看得好遠好遠"], { fs: 13 })),
      P(sky2("#e9f6ff") + field() + kite(160, 30) + fig(90, { c: "#f0a04b", mood: "happy", arm: "up", y: 160 }))
    ],
    "簡陋": [
      P(sky2("#e9f6ff") + `<path d="M0,130 Q60,90 120,120 T220,110 V180 H0z" fill="#9cc27a"/>` + house(110, 96, 1)),
      P(sky2("#f1e6d0") + floor("#d9c3a0") + bed(70) + table(160) + T(110, 30, ["只有一張床、一張桌子"], { fs: 13 })),
      P(sky2("#f1e6d0") + floor("#d9c3a0") + bed(60) + table(160) + fig(120, { c: "#7cc4a4", mood: "happy", arm: "hold" }) + mark(40, 60, "✦", "#e9a23b") + mark(190, 70, "✦", "#e9a23b"))
    ],
    "耐人尋味": [
      P(sky2("#fff6dd") + page(["……", "門，慢慢的打開了……", "（完）"])),
      P(sky2("#fff6dd") + floor() + fig(110, { c: "#5aa1d6", mood: "think" }) + bookO(118, 96) + think(130, 10, 80, 34, ["後來呢？"], 120, 58, { fs: 13 })),
      P(sky2("#e9f6ff") + floor() + fig(70, { c: "#5aa1d6", mood: "think" }) + fig(150, { c: "#f2a7c3", mood: "wow", flip: true, pony: true }) + q(110, 50) + bub(120, 6, 96, 30, ["是誰開門？"], 150, 52, { fs: 12 }))
    ]
  };
  return {
    comics,
    poem: {
      p1_1: P(sky("#cfe8f5", "#eef7fb") + hills() + path() + fig(80, { c: robe, arm: "wave", y: 165 }) + fig(160, { c: robe2, arm: "wave", flip: true, s: .7, y: 125 }) + T(110, 22, ["在山裡送朋友"], { fs: 13 })),
      p1_2: P(sky("#f7c48a", "#fbe3c4") + sun(180, 70) + hills("#c9a46e", "#a8865a") + hut(110, 100) + fig(60, { c: robe, arm: "point", y: 165 }) + T(110, 22, ["傍晚，關上木門"], { fs: 13 })),
      p1_3: P(sky("#d8f0ff", "#f2fbff") + grass() + [40, 90, 150, 190].map(x => `<circle cx="${x}" cy="150" r="5" fill="#f7a3c0"/>`).join("") + T(110, 40, ["明年春天", "草又變綠了"], { fs: 15 })),
      p1_4: P(sky("#f7c48a", "#fbe3c4") + hut(70, 100) + fig(150, { c: robe, mood: "think", y: 165 }) + think(98, 8, 104, 42, ["朋友會不會", "回來呢？"], 150, 72, { fs: 12 })),
      p2_1: P(sky("#22304f", "#3d4f78") + stars() + moon(185, 34) + pine(30, 128, .9) + `<rect y="150" width="220" height="30" fill="#3e5a46"/>` + fig(110, { c: robe, mood: "think", y: 168 }) + think(130, 40, 80, 32, ["好想你"], 120, 72, { fs: 13 })),
      p2_2: P(sky("#22304f", "#3d4f78") + stars() + moon(185, 34) + `<rect y="150" width="220" height="30" fill="#3e5a46"/>` + fig(90, { c: robe, mood: "happy", arm: "wave", y: 168 }) + notes(118, 70) + wind(150, 100) + wind(20, 110)),
      p2_3: P(sky("#22304f", "#3d4f78") + stars() + `<path d="M0,150 Q60,60 120,120 T220,110 V180 H0z" fill="#2c4636"/>` + pine(70, 128) + pine(150, 122, .9) + cone(80, 140) + cone(150, 150) + `<path d="M78,128 v8 M148,138 v8" stroke="#fff" stroke-dasharray="2 3"/>` + T(110, 165, ["咚……咚……"], { fs: 13, fill: "#fff" })),
      p2_4: P(sky("#22304f", "#3d4f78") + stars() + `<path d="M120,180 Q160,80 220,120 V180z" fill="#2c4636"/>` + hut(170, 120, "open") + lamp(170, 142) + fig(50, { c: robe, mood: "think", y: 168 }) + think(40, 18, 124, 36, ["你也還沒睡吧？"], 60, 70, { fs: 12 })),
      p3_1: P(sky("#fde6b0", "#fff6dd") + `<rect y="150" width="220" height="30" fill="#b9d98a"/>` + tree(110, 120) + T(110, 22, ["南方的紅豆樹"], { fs: 13 })),
      p3_2: P(sky("#d8f0ff", "#f2fbff") + `<rect y="150" width="220" height="30" fill="#b9d98a"/>` + tree(110, 120, 1.15) + `<path d="M140,80 q20,-16 30,-6 M80,78 q-20,-14 -28,-2" stroke="#3f8a3a" stroke-width="3" fill="none"/>` + T(110, 22, ["春天，長出新枝條"], { fs: 13 })),
      p3_3: P(sky("#d8f0ff", "#f2fbff") + `<rect y="150" width="220" height="30" fill="#b9d98a"/>` + tree(70, 120) + fig(150, { c: robe2, arm: "hold", mood: "happy", y: 168 }) + bean(176, 120) + bean(170, 126)),
      p3_4: P(sky("#fde6b0", "#fff6dd") + `<rect y="150" width="220" height="30" fill="#e8d2a8"/>` + [90, 105, 120, 100, 115].map((x, i) => bean(x, 120 + (i % 2) * 8)).join("") + `<path d="M110,92 c-10,-14 -30,-2 0,20 c30,-22 10,-34 0,-20z" fill="#e2574c"/>` + T(110, 30, ["紅豆＝想念"], { fs: 15, bold: true }))
    }
  };
};
