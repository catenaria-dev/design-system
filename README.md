# Catenaria Design System

> 無駄を削ぎ落とし、本質を磨きあげる。

CATENARIA プロダクトの視覚言語を、ひとつの真実として束ねたリポジトリです。
色・タイポグラフィ・余白・UI パターンを **デザイントークン** として定義し、
Web で即座に使える形（CSS カスタムプロパティ / Tailwind プリセット）まで含めて提供します。

**CATENARIA — Innovative IT Solutions** / _Vibe Coding を、Production-Ready 水準へ。_

---

## 出自（Source of Truth）

このデザインシステムは、実プロダクトである [CATENARIA LP](https://catenaria.yjn279.workers.dev) の
実装値を直接検証して構築しています（LP は別リポジトリで管理。本リポジトリの管理対象外）。

| | |
|---|---|
| 検証対象 | CATENARIA LP（live・computed styles を抽出） |
| 真実の所在 | [`tokens.json`](./tokens.json) — ツール非依存の正本（W3C Design Tokens 形式） |

> 補足：当初提示された Anthropic design spec の URL（`api.anthropic.com/v1/design/...`）は
> 取得時に **HTTP 404** を返したため参照できませんでした。代わりに、実 LP の computed style を
> 唯一の根拠としています。仕様 URL が復旧した場合は、本システムと突き合わせて差分を反映してください。

---

## ブランドの個性

1. **Dark canvas.** 背景は near-black（`#0A0A0A`）。面は一段明るい `#131313` で持ち上げる。
2. **One accent: gold.** ブランドアクセントは amber / gold（`#E8B537`）ただ一色。主要アクションと重要な強調にのみ。
3. **Montserrat × Noto Sans JP.** 単一のサンセリフ体系。Montserrat が欧文・数字、Noto Sans JP が和文を担う。
4. **Sharp corners.** 角丸は最小限（既定 `2px`）。technical で premium な、引き締まった輪郭。
5. **Wide tracking on display.** 見出しと欧文ラベルは字間を広げる（うっすらと、しかし明確に）。
6. **Generous, quiet space.** 余白は静けさをつくる。密度より明快さ。

---

## 構成

```
design-system/
├── tokens.json              # 正本：デザイントークン（W3C DTCG 形式）
├── styles/
│   ├── tokens.css           # トークンの CSS 表現（:root カスタムプロパティ + 最小ベース）
│   └── tailwind.preset.js   # Tailwind プリセット（tokens.css を参照）
├── brand/
│   └── favicon.svg          # ロゴ / ファビコン（LP より）
└── docs/
    ├── foundations/         # 基礎：色・タイポグラフィ・余白・UI パターン
    │   ├── color.md
    │   ├── typography.md
    │   ├── spacing.md
    │   └── ui-patterns.md
    └── components/          # コンポーネント：実装値つき仕様
        ├── button.md
        ├── card.md
        ├── input.md
        └── navigation.md
```

---

## 使い方

### 1. CSS カスタムプロパティ（フレームワーク非依存）

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap" />
<link rel="stylesheet" href="design-system/styles/tokens.css" />
```

```css
.cta {
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
  padding: var(--ds-space-3) var(--ds-space-6);
  border-radius: var(--ds-radius-sm);
  font-family: var(--ds-font-sans);
  font-weight: var(--ds-weight-medium);
  transition: background var(--ds-duration-base) var(--ds-ease-standard);
}
.cta:hover { background: var(--ds-accent-hover); }
```

### 2. Tailwind CSS（プリセット）

```js
// tailwind.config.js
const catenaria = require("./design-system/styles/tailwind.preset");

module.exports = {
  presets: [catenaria],
  content: ["./src/**/*.{html,js,jsx,ts,tsx,vue}"],
};
```

```html
<!-- tokens.css を一度読み込めば var() が解決されます -->
<button class="bg-accent text-on-accent font-sans font-medium rounded-sm px-6 py-3
               hover:bg-accent-hover transition-colors">
  無料で相談する
</button>
```

---

## トークン早見表

| カテゴリ | 代表トークン | 値 |
|---|---|---|
| 背景（canvas） | `--ds-bg` | `#0A0A0A` |
| 面（surface） | `--ds-surface` | `#131313` |
| 本文 | `--ds-text` | `#FFFFFF` |
| 補助テキスト | `--ds-text-secondary` | `#C4C4C4` |
| 境界線 | `--ds-border-c` | `rgba(255,255,255,.07)` |
| アクセント | `--ds-accent` | `#E8B537` |
| 書体 | `--ds-font-sans` | Montserrat → Noto Sans JP |
| 基準余白 | `--ds-space-2` | `8px`（8px グリッド） |
| 角丸 | `--ds-radius-sm` | `2px`（既定） |

詳細は [`docs/`](./docs) を参照してください。

---

_Catenaria Design System · derived from the live CATENARIA product_
