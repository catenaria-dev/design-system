# Color

> CATENARIA の画面は dark canvas を土台にする。near-black の上に、一段明るい面と白いテキスト、そして引き締まったグレー。彩度のある色は gold ただ一色に集約し、最も重要な瞬間にだけ灯す。

## 原則

- **Dark-first.** 背景は near-black（`#0A0A0A`）。コンテンツの面（カード・入力欄）は `#131313` で一段持ち上げる。
- **One accent: gold.** amber / gold（`#E8B537`）が唯一のブランドアクセント。主要アクション・重要な強調にのみ使い、広い面積には塗らない。
- **Contrast through light, not shadow.** 暗い画面では、立体感は影より「面の明るさ」と「白の半透明ボーダー」で表す。
- **Accessible contrast.** WCAG AA を最低基準とする。白文字 on `#0A0A0A` は約 19:1。gold の上には必ず near-black（`#0A0A0A`）の文字を載せる。

## ニュートラル（ink ramp）

canvas からテキストへ、暗→明のグレースケール。`#0A0A0A` / `#131313` / `#C4C4C4` は live 実装値。

| Token | Hex | 役割 |
|---|---|---|
| `ink.950` | `#0A0A0A` | canvas（ページ背景） |
| `ink.900` | `#131313` | 面（カード・入力欄） |
| `ink.800` | `#1F1F1F` | 一段上の面・hover fill |
| `ink.700` | `#2E2E2E` | 強い区切り |
| `ink.600` | `#4D4D4D` | |
| `ink.500` | `#707070` | |
| `ink.400` | `#9A9A9A` | ミュートテキスト・プレースホルダ |
| `ink.300` | `#C4C4C4` | セカンダリテキスト・ナビ |
| `ink.200` | `#D4D4D4` | |
| `ink.100` | `#EBEBEB` | |
| `ink.50` | `#FAFAFA` | |
| `white` | `#FFFFFF` | 本文・主要テキスト |

## アクセント（gold）

| Token | Hex | 役割 |
|---|---|---|
| `gold.300` | `#F2CF6E` | ライトゴールド |
| `gold.400` | `#EDC14A` | |
| `gold.500` | `#E8B537` | **ブランドアクセント**（主要アクション） |
| `gold.hover` | `#F2C456` | hover（やや明るく・派生値） |
| `gold.600` | `#D4A32C` | active / pressed（派生値） |

> `gold.hover` / `gold.600` は `#E8B537` から派生させたインタラクション用の明度変化です。

## 白の半透明（borders / overlays）

暗い面の上の境界線・微弱な面は、白の低い不透明度で重ねる。

| Token | 値 | 役割 |
|---|---|---|
| `--ds-color-border-subtle` | `rgba(255,255,255,.07)` | 既定の境界線（live 実装値） |
| `--ds-color-border` | `rgba(255,255,255,.10)` | 標準の境界線 |
| `--ds-color-border-strong` | `rgba(255,255,255,.16)` | コントラストの高い境界線 |
| `--ds-color-fill-subtle` | `rgba(255,255,255,.04)` | hover / quiet surface |
| `--ds-color-gold-subtle` | `rgba(232,181,55,.12)` | アクセント面の地色 |

## セマンティック・ロール

実装では原則として **役割（semantic）トークン** を参照してください。

| Role | 参照 | 用途 |
|---|---|---|
| `--ds-bg` | `ink.950` | ページ背景 |
| `--ds-surface` | `ink.900` | カード・入力欄 |
| `--ds-raised` | `ink.800` | 一段上の面 |
| `--ds-border-c` | white .07 | 既定の境界線 |
| `--ds-border-strong` | white .16 | 強い境界線 |
| `--ds-text` | `white` | 本文 |
| `--ds-text-secondary` | `ink.300` | 補足テキスト・ナビ |
| `--ds-text-muted` | `ink.400` | ミュート・プレースホルダ |
| `--ds-text-accent` | `gold.500` | リンク・強調テキスト |
| `--ds-text-on-accent` | `ink.950` | アクセント塗り上の文字（ink on gold） |
| `--ds-accent` | `gold.500` | 主要アクション |
| `--ds-accent-hover` | `gold.hover` | hover |
| `--ds-accent-active` | `gold.600` | active |
| `--ds-focus-ring` | `gold.500` | フォーカスリング |

## ステータス色（拡張・任意）

dark テーマ向けに調整した拡張パレット。**ステータスを伝える必要がある箇所にのみ**控えめに。

| Role | Hex | Subtle |
|---|---|---|
| danger | `#E5564B` | white 上に `rgba(229,86,75,.14)` |
| success | `#5BBF8A` | `rgba(91,191,138,.14)` |
| warning | `#E8B537` | `rgba(232,181,55,.14)` |
| info | `#5AA9E6` | `rgba(90,169,230,.14)` |

## やること / やらないこと

- ✅ 背景は canvas（`#0A0A0A`）、面は `#131313` で一段持ち上げる。
- ✅ gold は「主要アクション 1 つ」を目安に、画面あたり最小限に。
- ✅ gold の上の文字は必ず near-black（`#0A0A0A`）。
- ❌ gold を広い面積の塗りや複数の同等ボタンに使わない。
- ❌ 純黒の影で立体感を盛らない。面の明るさと白ボーダーで表す。
