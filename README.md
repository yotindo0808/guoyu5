# 快樂學國語（五上）

康軒版國語第 9 冊（五年級上學期），特教抽離小組用的上課投影與學生練習網站。
網址：https://yotindo0808.github.io/guoyu5/

## 資料夾

| 位置 | 內容 |
| --- | --- |
| src/template.html | 網站程式與版面（由六年級網站 guoyu6 還原，已清除六年級課次資料） |
| data/ | 每課一份課次資料 |
| tools/assemble.py | 把課次資料放進範本，輸出 build/index_unlocked.html |
| tools/build_lock.py | 課文加密、著作權說明、站內信、語音報讀等加工 |
| tools/zyzx_layout/ | 字音字形紙本學習單排版程式 |
| templates/ | 句型練習單範本（六年級第七課版型） |
| sheets/<課>/ | 紙本學習單，清單在 tools/sheets.json |

## 建置

    python3 tools/assemble.py --fonts 字型資料夾
    python3 tools/build_lock.py build/index_unlocked.html 芫荽體.ttf test.html 課文密碼 test   # 測試頁
    python3 tools/build_lock.py build/index_unlocked.html 芫荽體.ttf index.html 課文密碼 prod  # 正式頁

- build/ 裡的未加密檔案絕不能推送。
- 課文密碼由老師保管，不寫進任何檔案。
- 範本內嵌的字型是六年級用字裁切的，五年級一定要加 `--fonts` 重新製作。
