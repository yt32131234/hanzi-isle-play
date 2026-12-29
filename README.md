# 字芽岛 · Hanzi Isle

**和墨点一起，种出会读字的小岛。**

![字芽岛中文封面](assets/cover.webp)

> **在线试玩：** <https://yt32131234.github.io/hanzi-isle-play/>
>
> 给 2–6 岁孩子的中文识字启蒙小游戏；建议家长陪孩子一起玩。

## 怎么玩

- **15 字 · 启蒙版**：3 座小岛 × 5 字，共 15 字（天地人日月 / 山水火木石 / 口手足目耳）。
- **150 字 · 完整版**：15 座小岛 × 10 字，从天空、身体、数字到四季和家人，共 150 个常用字。
- **每个字：听一听 → 找一找 → 看笔顺 → 田字格写一写**
  1. 看插画、听普通话读音，点图片可以听词语，点大字可以再听单字。
  2. 听读音，从 4 张图片中找出对应的字；连续两次答错会给出温和的图片提示。
  3. 看分笔笔顺演示，可重播、慢速播放。
  4. 在田字格里照着淡淡的字影写一写：可开关淡字提示、撤销、清空；也可以“先跳过书写”，不把写字作为认字的门槛。
- 每完成一个字，就在小岛上种下一颗“字芽”；完整版每认识 25 个字，墨点会从嫩芽一路成长、开花；认完一座岛，获得一枚小岛印章。
- 界面支持中文 / English 切换；学习内容始终聚焦中文汉字与普通话。无广告、无内购、无账号、无聊天；进度只保存在当前浏览器中。

## 操作与适合年龄

- 鼠标、触屏点按均可；键盘可用 `Tab` 移动焦点、`Enter` / 空格触发按钮。
- 2–4 岁建议从“15 字 · 启蒙版”开始，以听、看、找为主；书写板可用“先跳过书写”直接种下字芽。
- 5–6 岁可逐步使用笔顺演示与田字格描写板，每次 5–10 分钟即可。
- 本游戏是识字启蒙和描写练习工具，**不提供书写自动评分或识字测评**；对孩子来说，家长的陪伴和鼓励最重要。

## 本地运行

这是纯静态网页，不需要构建或后端：

```powershell
python -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

首次打开默认中文界面；`?lang=en` 可临时以英文界面打开，`?lang=zh-CN` 切回中文。

## 技术、验证与边界

- 原生 HTML / CSS / JavaScript，无框架依赖；笔顺演示使用 MIT 许可的 **Hanzi Writer 3.7.3**，笔顺数据来自 **hanzi-writer-data 2.0.1**（Make Me a Hanzi，Arphic Public License）。
- 已通过 Game-Anything `--profile portfolio --level basic` 验证（Package / assets / player 均 PASS，桌面与手机真实输入可重复通过）；另完成 62/62 项功能自动回归、15 张 390×844 触屏界面检查与中英界面检查。
- 150 字的汉字、拼音、词语与分岛顺序为原创教学内容；150 张插画 = 116 张 Fluent Emoji（Microsoft，MIT）+ 34 张原创 SVG；300 段普通话读音由本机 Windows SAPI 合成（普通话女声 Huihui），不含第三方音乐或录音。
- 关于发音：读音由语音合成生成，口音和发音偏好因家庭而异；如与家庭习惯不同，可关闭声音，以家长朗读为主。

## 许可与署名

- 原创代码、文字、34 幅 SVG、界面与生成的音频：MIT，见 `LICENSE`。
- Fluent Emoji（MIT）、Hanzi Writer（MIT）、hanzi-writer-data（Arphic Public License）及字体（SIL OFL 1.1）的完整许可与版权信息见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) 与 `licenses/`。
- 字体包括 Sprout Pinyin（由 Andika 子集改名，SIL International）、Fredoka、Noto Sans SC（Adobe）、ZCOOL KuaiLe；运行时文件为 WOFF2 子集，放在 `assets/fonts/`。

---

**English:** Hanzi Isle is a warm, play-first Chinese character garden for ages 2–6. Pick the 15-character starter path or the 150-character journey, then listen, find the matching picture, watch stroke order, and trace or free-write in a tian-grid pad. Progress is saved only in the browser. No ads, accounts, chat or analytics. Original work is MIT-licensed; third-party credits and licenses are in `THIRD_PARTY_NOTICES.md`.
