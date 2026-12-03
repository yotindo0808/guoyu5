# 快樂學國語（五上，KH115-09）

特教抽離小組用的國語上課投影與學生練習網站。底座沿用四年級網站（進入哪一課才載入哪一課），版面、題型、互動方式和六年級網站相同。

- 正式網站：https://yotindo0808.github.io/guoyu5/
- 測試頁：https://yotindo0808.github.io/guoyu5/test.html

## 資料夾

| 位置 | 內容 |
| --- | --- |
| `src/core.js` | 共用程式（首頁、分頁、卡片組、作答紀錄、教師管理） |
| `src/views5.js` | 各分頁題型（與六年級網站相同） |
| `src/app.css`、`src/body.html` | 版面樣式、網頁外框 |
| `src/lock.js`、`src/tts.js` | 課文加密、雲端語音報讀 |
| `lessons_src/課次/lesson.py` | 課次資料（生字、詞語、題目） |
| `lessons_src/課次/zyrules.py` | 多音字讀音規則 |
| `lessons_src/課次/art.js` | 核心詞三格情境圖、生字成語情境圖 |
| `tools/build.py` | 組出網站與各課資料 |
| `t/`、`test.html` | 測試頁（建置產生） |

課文全文、彩色生字圖、課文密碼不放儲存庫，放在儲存庫外的 `private/`（`text課次.txt`、`img課次/字.png`）。

## 建置

需要芫荽、注音芫荽、字咍標楷字型原檔（放在儲存庫外的 `fonts_src/`），以及 Python 套件 fonttools、brotli、Pillow、cryptography 和 Node.js。

```
GUOYU_PW=課文密碼 python3 tools/build.py test   # 測試頁
GUOYU_PW=課文密碼 python3 tools/build.py prod   # 正式網站（老師看過測試頁才做）
```

課文密碼由老師保管，只在建置時用環境變數提供，不寫進任何檔案。
