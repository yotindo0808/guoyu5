/* 用法：node tools/art_render.js lessons_src/7/art.js → 輸出 JSON {comics:{詞:[svg,svg,svg]}, cy:{成語:svg}} */
const K = require("./art_kit.js");
const f = require(require("path").resolve(process.argv[2]));
process.stdout.write(JSON.stringify(f(K)));
