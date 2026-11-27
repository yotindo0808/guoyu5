# 課次資料

每課一份 `l<課次>.json`，內容是一課的物件，欄位沿用六年級網站（guoyu6）的 `LESSONS` 格式。

| 檔名 | 課次 |
| --- | --- |
| l7.json | 第七課　為生命找出口 |
| l8.json | 第八課　最勇敢的女孩 |
| l9.json | 第九課　在挫折中成長 |
| lm3.json | 學習地圖三 |
| l10.json | 第十課　山中寄情 |
| l11.json | 第十一課　與達駭黑熊走入山林 |
| l12.json | 第十二課　荒島上的國王 |
| lm4.json | 學習地圖四 |
| lr2.json | 閱讀階梯二　分享的金牌 |

`ready` 清單控制開放的分頁，還沒做好的分頁顯示「製作中」。
課文全文（`text`）與彩色生字圖（`cards[].img`）在 index.html 裡會由 tools/build_lock.py 加密；資料檔本身是明文，儲存庫又是公開的，所以 `l*.json` 列在 .gitignore，不推送。
