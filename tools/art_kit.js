/* 情境圖工具（原創簡筆畫，由六年級 guoyu6 的 CM 搬出）。
   建置時由 tools/build.py 呼叫 node tools/art_render.js，畫出各課情境圖 SVG。 */
  const T = (cx, cy, lines, o = {}) => { const fs = o.fs || 15, lh = fs + 3, y0 = cy - (lines.length - 1) * lh / 2 + fs * .35;
    return `<text class="cmt" x="${cx}" y="${y0}" font-size="${fs}" text-anchor="middle" fill="${o.fill || "#26302e"}" font-weight="${o.bold ? 700 : 500}">${lines.map((l, i) => `<tspan x="${cx}" dy="${i ? lh : 0}">${l}</tspan>`).join("")}</text>`; };
  const fig = (x, o = {}) => {
    const s = o.s || 1, c = o.c || "#5aa1d6", h = o.h || "#3b2c22", fl = o.flip ? -1 : 1, m = o.mood || "neutral", lk = (o.look || 0);
    const arms = { down: "M-13,-62 L-20,-36 M13,-62 L20,-36", up: "M-13,-62 L-20,-36 M13,-62 L25,-88", point: "M-13,-62 L-20,-36 M13,-62 L34,-64", hold: "M-13,-62 L-20,-36 M13,-62 L24,-46", hips: "M-13,-62 L-24,-48 L-14,-40 M13,-62 L24,-48 L14,-40", wave: "M-13,-62 L-20,-36 M13,-62 L22,-80 L30,-92" }[o.arm || "down"];
    const ex = lk * 1.6;
    let eyes = `<circle cx="${-5 + ex}" cy="-85" r="1.9"/><circle cx="${5 + ex}" cy="-85" r="1.9"/>`, brow = "", mouth = "M-4,-77 h8";
    if (m === "happy") mouth = "M-6,-79 q6,6 12,0";
    if (m === "sad") { mouth = "M-5,-75 q5,-4 10,0"; brow = "M-8,-90 l5,2 M8,-90 l-5,2"; }
    if (m === "angry") { mouth = "M-5,-75 q5,-4 10,0"; brow = "M-8,-92 l6,3 M8,-92 l-6,3"; }
    if (m === "smug") { eyes = `<path d="M${-8 + ex},-85 h6 M${2 + ex},-85 h6"/>`; mouth = "M-3,-78 q5,1 9,-3"; brow = "M-9,-91 l6,-1 M3,-92 l6,1"; }
    if (m === "think") { eyes = `<circle cx="${-4 + ex}" cy="-87" r="1.9"/><circle cx="${6 + ex}" cy="-87" r="1.9"/>`; mouth = "M-2,-77 h5"; }
    if (m === "wow") mouth = "M0,-76 m-2.5,0 a2.5,3 0 1 0 5,0 a2.5,3 0 1 0 -5,0";
    return `<g transform="translate(${x},${o.y || 150}) scale(${fl * s},${s})" stroke="#4a3a2e" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-6,-28 L-8,0 M6,-28 L8,0" stroke-width="5" fill="none" stroke="#4a5a66"/>
      <path d="${arms}" stroke-width="4.5" fill="none" stroke="${c}"/>
      <rect x="-13" y="-70" width="26" height="44" rx="10" fill="${c}" stroke-width="1.5"/>
      <circle cx="0" cy="-85" r="15" fill="#f8dcc2" stroke-width="1.5"/>
      <path d="M-15,-86 a15,15 0 0 1 30,0 q-8,-7 -15,-5 q-7,-2 -15,5z" fill="${h}" stroke="none"/>
      ${o.pony ? `<path d="M13,-90 q10,4 6,18" stroke="${h}" stroke-width="5" fill="none"/>` : ""}
      <g fill="#3a2a20" stroke="#3a2a20" stroke-width="1.6">${eyes}</g>
      <path d="${mouth}" fill="${m === "wow" ? "#3a2a20" : "none"}" stroke-width="1.8"/>
      ${brow ? `<path d="${brow}" stroke-width="1.8" fill="none"/>` : ""}
    </g>`;
  };
  const bub = (x, y, w, hh, lines, tx, ty, o = {}) => `<g><path d="M${x + w * .3},${y + hh - 1} L${tx},${ty} L${x + w * .5},${y + hh - 1}" fill="#fff" stroke="#4a3a2e" stroke-width="1.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10" fill="#fff" stroke="#4a3a2e" stroke-width="1.5"/>
    <path d="M${x + w * .3 + 1},${y + hh - 1.5} L${x + w * .5 - 1},${y + hh - 1.5}" stroke="#fff" stroke-width="2.5"/>${T(x + w / 2, y + hh / 2, lines, o)}</g>`;
  const think = (x, y, w, hh, lines, tx, ty) => `<g fill="#fff" stroke="#4a3a2e" stroke-width="1.5"><circle cx="${tx}" cy="${ty}" r="2.5"/><circle cx="${(tx + x + w / 3) / 2}" cy="${(ty + y + hh) / 2 + 2}" r="4"/>
    <ellipse cx="${x + w / 2}" cy="${y + hh / 2}" rx="${w / 2}" ry="${hh / 2}"/></g>${T(x + w / 2, y + hh / 2, lines)}`;
  const grass = (x0 = 0, x1 = 220) => `<rect x="${x0}" y="150" width="${x1 - x0}" height="30" fill="#a8d99f"/>` + [20, 60, 100, 140, 180].filter(v => v > x0 && v < x1).map(v => `<path d="M${v},150 l3,-7 l3,7 l3,-6 l3,6" fill="none" stroke="#5e9c57" stroke-width="1.5"/>`).join("");
  const floor = (col = "#e9e2d2") => `<rect x="0" y="150" width="220" height="30" fill="${col}"/>`;
  const flower = (x, col = "#f2788f", y = 150) => `<path d="M${x},${y} v-22" stroke="#4f8f49" stroke-width="2.5"/><g fill="${col}"><circle cx="${x - 4}" cy="${y - 26}" r="4"/><circle cx="${x + 4}" cy="${y - 26}" r="4"/><circle cx="${x}" cy="${y - 30}" r="4"/><circle cx="${x}" cy="${y - 22}" r="4"/></g><circle cx="${x}" cy="${y - 26}" r="2.6" fill="#ffd34d"/>`;
  const sign = (x, lines, col = "#fff4c9") => `<rect x="${x - 2}" y="104" width="4" height="46" fill="#8a6a4a"/><rect x="${x - 38}" y="70" width="76" height="38" rx="5" fill="${col}" stroke="#8a6a4a" stroke-width="2"/>${T(x, 89, lines, { fs: 12, bold: true })}`;
  const tv = (x, y, w, hh, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" fill="#3b4a55"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" rx="4" fill="#dff3ff"/><path d="M${x + w / 2 - 14},${y + hh + 12} l14,-12 l14,12" stroke="#3b4a55" stroke-width="3" fill="none"/>${T(x + w / 2, y + hh / 2, lines, { bold: true })}`;
  const bottle = (x, y) => `<rect x="${x - 6}" y="${y}" width="12" height="24" rx="4" fill="#ff9f43" stroke="#4a3a2e" stroke-width="1.2"/><rect x="${x - 3}" y="${y - 6}" width="6" height="7" fill="#4a3a2e"/>`;
  const shop = (lab) => `<rect x="150" y="62" width="64" height="88" fill="#fff" stroke="#8a6a4a" stroke-width="2"/><path d="M146,62 h72 l-6,-16 h-60z" fill="#ef8b7b" stroke="#8a6a4a" stroke-width="2"/>${T(182, 82, [lab], { fs: 12, bold: true })}<rect x="160" y="96" width="44" height="22" fill="#cfe9f2"/>`;
  const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd84d" stroke="#4a3a2e" stroke-width="1.3"/><rect x="${x - 4}" y="${y + 8}" width="8" height="5" fill="#9aa"/><path d="M${x - 15},${y - 6} l-5,-3 M${x + 15},${y - 6} l5,-3 M${x},${y - 15} v-6" stroke="#e0a800" stroke-width="2"/>`;
  const road = () => `<rect x="0" y="132" width="220" height="48" fill="#8d959b"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${70 + k * 14}" y="136" width="8" height="40" fill="#fff"/>`).join("")}`;
  const car = (x, y) => `<rect x="${x}" y="${y}" width="46" height="18" rx="6" fill="#e2574c" stroke="#4a3a2e" stroke-width="1.3"/><rect x="${x + 9}" y="${y - 11}" width="26" height="13" rx="4" fill="#e2574c" stroke="#4a3a2e" stroke-width="1.3"/><circle cx="${x + 11}" cy="${y + 18}" r="5" fill="#333"/><circle cx="${x + 35}" cy="${y + 18}" r="5" fill="#333"/>`;
  const heart = (x, y, sz = 1) => `<path transform="translate(${x},${y}) scale(${sz})" d="M0,6 C-14,-4 -8,-16 0,-8 C8,-16 14,-4 0,6z" fill="#f26d7d" stroke="#4a3a2e" stroke-width="1"/>`;
  const mark = (x, y, t, col = "#e2574c") => `<text x="${x}" y="${y}" font-size="22" font-weight="800" fill="${col}" text-anchor="middle">${t}</text>`;
  const W = 220, H = 180;
  const P = (inner, bg = "#f4fbff") => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true"><rect width="${W}" height="${H}" rx="10" fill="${bg}"/>${inner}</svg>`;
  /* 小圖件（六年級製作，可沿用） */
  const dog = (x, y = 150) => `<g transform="translate(${x},${y})" stroke="#4a3a2e" stroke-width="1.5"><path d="M-18,-15 v15 M18,-15 v15 M-8,-15 v15 M8,-15 v15" stroke-width="4"/><ellipse cx="0" cy="-28" rx="26" ry="15" fill="#c98b4f"/><path d="M24,-34 q14,-8 8,-22" fill="none" stroke-width="3"/><circle cx="-28" cy="-46" r="14" fill="#c98b4f"/><path d="M-34,-58 l-4,-14 l12,8z" fill="#8a5a2a"/><circle cx="-33" cy="-50" r="2" fill="#222"/><path d="M-42,-44 l-6,6 l9,0z" fill="#fff"/></g>`;
  const drop = (x, y) => `<path d="M${x},${y} q4,8 0,12 q-4,-4 0,-12z" fill="#7ec8f0"/>`;
  const ball = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0a04b" stroke="#4a3a2e" stroke-width="1.3"/><path d="M${x - r},${y} h${2 * r} M${x},${y - r} q-6,${r} 0,${2 * r}" stroke="#4a3a2e" stroke-width="1" fill="none"/>`;
  const robot = (x, y = 150, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" stroke="#4a3a2e" stroke-width="1.3"><rect x="-14" y="-30" width="28" height="30" rx="4" fill="#9ec6e8"/><rect x="-11" y="-50" width="22" height="18" rx="4" fill="#9ec6e8"/><circle cx="-5" cy="-42" r="2.5" fill="#222"/><circle cx="5" cy="-42" r="2.5" fill="#222"/><path d="M0,-50 v-6"/><circle cx="0" cy="-58" r="2.5" fill="#e2574c"/></g>`;
  const clock = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#4a3a2e" stroke-width="2"/><path d="M${x},${y} v${-r * .7} M${x},${y} l${r * .45},${r * .2}" stroke="#4a3a2e" stroke-width="2.2"/>`;

  /* 生字成語：每個成語一格情境圖 */
  const leaf = (x, y, col = "#e9a23b", r = 0) => `<path transform="translate(${x},${y}) rotate(${r})" d="M0,0 q8,-10 16,0 q-8,10 -16,0z" fill="${col}" stroke="#8a5a2a" stroke-width="1"/>`;
  const sweat = (x, y) => `<path d="M${x},${y} q4,8 0,12 q-4,-4 0,-12z" fill="#7ec8f0"/>`;
  
module.exports = { T, fig, bub, think, grass, floor, flower, sign, tv, bottle, shop, bulb, road, car, heart, mark, W, P, dog, drop, ball, robot, clock, leaf, sweat };
