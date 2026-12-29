# Third-party notices / 第三方素材说明

Hanzi Isle (字芽岛) is released under the MIT License (see `LICENSE`). The
following third-party works are included or adapted in this package. Their
licenses continue to apply to those works.

## 1. Original work

The game code, UI, brand illustrations, 墨点 (Momo) mascot, lettering system,
Chinese word/pinyin/meaning data, the selection and ordering of the 150
characters, the 34 original illustrations in `assets/images/*.svg`, and
the project-specific generated audio are original work by yt32131234 and are
released under the MIT License unless noted below. The full mapping of every
asset to its source is recorded in `assets/manifest.json`.

## 2. Microsoft Fluent Emoji (116 illustration files)

- Files: the 116 WebP illustrations in `assets/images/*.webp` corresponding
  to `"kind": "reuse"` entries in `assets/manifest.json`.
- Source: <https://github.com/microsoft/fluentui-emoji>
- Author / copyright: Microsoft Corporation and the Fluent UI Emoji
  contributors.
- License: MIT (full text: `licenses/FluentEmoji-LICENSE.txt`).
- Adaptations: selected 3D PNG artwork was downscaled to 512 px and encoded as
  WebP (quality 92). Individual source paths and SHA-256 digests are recorded
  per file in `assets/manifest.json`.

## 3. Hanzi Writer (stroke-order renderer)

- Files: `vendor/hanzi-writer.min.js` (HanziWriter 3.7.3) and its
  documentation.
- Source: <https://github.com/chanind/hanzi-writer>
- Copyright: 2014 David Chanin.
- License: MIT (full text: `licenses/HanziWriter-LICENSE.txt`).

## 4. Hanzi Writer stroke data (Make Me a Hanzi)

- Files: the 150 character JSON files in `data/hanzi/`, copied from
  `hanzi-writer-data` 2.0.1.
- Source: <https://github.com/chanind/hanzi-writer-data> and
  <https://github.com/skishore/makemeahanzi>
- Stroke data derives from Make Me a Hanzi / Arphic fonts.
- License: Arphic Public License (full text:
  `licenses/HanziWriter-ARPHICPL.txt`). Redistribution of the data is
  governed by that license; attribution to Arphic Technology Co., Ltd. is
  retained.

## 5. Fonts (SIL Open Font License 1.1)

All fonts are redistributed under the SIL Open Font License, Version 1.1;
full license texts and copyright lines are in `licenses/`.

| File | Family | Copyright holder | License text |
| --- | --- | --- | --- |
| `assets/fonts/SproutPinyin-Regular.woff2`, `SproutPinyin-Bold.woff2` | Sprout Pinyin (renamed subset of Andika) | SIL International | `Andika-OFL.txt` |
| `assets/fonts/Fredoka-wght.woff2` | Fredoka | The Fredoka Project Authors | `Fredoka-OFL.txt` |
| `assets/fonts/NotoSansSC-wght.woff2` | Noto Sans SC | Adobe | `NotoSansSC-OFL.txt` |
| `assets/fonts/ZCOOLKuaiLe-Regular.woff2` | ZCOOL KuaiLe | The ZCOOL KuaiLe Project Authors | `ZCOOLKuaiLe-OFL.txt` |

Sources: the Google Fonts repository at
<https://github.com/google/fonts> (paths and digests in
`assets/manifest.json`). The fonts are not sold separately and are used
only as embedded/display typefaces in this game.

All five runtime font files are glyph subsets converted to WOFF2 to keep the
browser build small. The Andika subset was renamed to "Sprout Pinyin" in its
internal font names, CSS and file name, as required by the "Andika" and "SIL"
Reserved Font Names; it is a modified subset, not the original Andika font.
The other subsets retain their original names and are not the original,
unmodified font files.

## 6. Speech audio (300 WAV clips)

- Files: `assets/audio/*.wav`.
- Generated for this project with the locally installed Windows SAPI
  `Microsoft Huihui Desktop` zh-CN voice via a project-specific script
  (`.ga-tmp/hanzi-tools/make-audio.ps1`, kept outside the runtime package).
- Author / license: project-specific synthesized output, released under the
  MIT License together with the game. No third-party music, recordings or
  sound effects are bundled.
- The speech engine itself is not redistributed; only its generated audio is
  included.

## 7. Original illustrations (34 SVG files)

The SVG illustrations for 天, 地, 头, 一二三四五六七八九十, 多少, 上下左右中里, 河, 果, 林, 森, 竹, 米, 豆, 喝, 听, 园, 回, 大, 小 are original
programmatic artwork created for Hanzi Isle (generator:
`.ga-tmp/hanzi-tools/make-custom-svg.py`, kept outside the runtime package) and
are released under the MIT License.
