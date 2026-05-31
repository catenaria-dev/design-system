# Catenaria Design System

> 無駄を削ぎ落とし、本質を磨きあげる。

CATENARIA プロダクトの視覚言語を、ひとつの真実として束ねたリポジトリです。
色・タイポグラフィ・余白・UI パターンを **デザイントークン** として定義し、
Web で即座に使える形（CSS カスタムプロパティ / Tailwind プリセット）まで含めて提供します。

**CATENARIA — Innovative IT Solutions** / _Vibe Coding を、Production-Ready 水準へ。_

---

## 出自（Source of Truth）

このデザインシステムは、**公式ハンドオフバンドル「CATENARIA Design System」（Claude Design / claude.ai/design）** を正本とし、
その `project/colors_and_type.css` のトークンをそのまま採用しています。値は実プロダクト
[CATENARIA LP](https://catenaria.yjn279.workers.dev) の運用 CSS とも一致することを確認済みです。

| | |
|---|---|
| 正本 | 公式バンドル `colors_and_type.css`（トークン）/ `README.md`（ブランドガイド）/ `preview/brand-logo.html`（ロゴ） |
| 検証 | CATENARIA LP の computed style と一致 |
| 本リポジトリの真実 | [`tokens.json`](./tokens.json)（W3C 形式）/ [`styles/tokens.css`](./styles/tokens.css)（実 CSS 変数・LP と同名） |

> バンドルの `project/ui_kits/marketing-site/` と `project/assets/` は「更新されていない」ため参照対象外（ロゴのみ `preview/brand-logo.html` を正として採用）。
> 当初の Anthropic design-spec URL は **HTTP 404** で取得不可だったため、上記バンドルを正本としています。

---

## ブランドの個性

1. **Dark canvas.** 背景は `#0A0A0A`。面は `#131313` → `#181818` で持ち上げる。
2. **One accent: gold.** アクセントは `#E8B537`（hover `#F6D569`）ただ一色。
3. **Montserrat × Noto Sans JP.** 単一のサンセリフ体系。欧文は Montserrat、和文は Noto Sans JP。
4. **Sharp corners.** 角丸は `2px` のみ。technical で premium な輪郭。
5. **Wide tracking.** 見出しと欧文ラベルは字間を広げる（`0.045em`〜`0.42em`）。
6. **Light, not shadow.** 立体感は影ではなく、面の明るさと白の半透明ボーダーで。

---

## 構成

```
design-system/
├── tokens.json              # 正本：デザイントークン（W3C DTCG 形式）
├── styles/
│   ├── tokens.css           # CSS 変数（LP と同一の変数名）+ 最小ベース
│   └── tailwind.preset.js   # Tailwind プリセット（tokens.css を参照）
├── brand/                   # ブランド資産（公式バンドルより）
│   ├── logo.html            # ロゴ正規仕様（ロックアップ）
│   ├── logo-mark.svg        # 懸垂曲線マーク（オフホワイト）
│   ├── logo-mark-accent.svg # 〃（アンバー）
│   ├── logo-mark-dark.svg   # 〃（ダーク）
│   └── fonts/               # Montserrat（自己ホスト・可変フォント）
└── docs/
    ├── foundations/         # brand / color / typography / spacing / ui-patterns
    └── components/          # button / card / input / navigation
```

---

## 使い方

### 1. CSS カスタムプロパティ（フレームワーク非依存）

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap" />
<link rel="stylesheet" href="design-system/styles/tokens.css" />
```

```css
.cta {
  background: var(--accent);
  color: var(--on-accent);
  padding: 11px 22px;
  border-radius: var(--radius);
  font: 500 13px var(--font-sans);
  transition: background var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
}
.cta:hover { background: var(--accent-hi); box-shadow: var(--shadow-glow); }
```

### 2. Tailwind CSS（プリセット）

```js
// tailwind.config.js
const catenaria = require("./design-system/styles/tailwind.preset");
module.exports = { presets: [catenaria], content: ["./src/**/*.{html,js,jsx,ts,tsx,vue}"] };
```

```html
<button class="bg-accent text-on-accent font-medium text-[13px] rounded px-[22px] py-[11px]
               hover:bg-accent-hi hover:shadow-glow transition">
  無料で相談する
</button>
```

---

## トークン早見表

| カテゴリ | Token | 値 |
|---|---|---|
| 背景 | `--bg` / `--surface` / `--surface-2` | `#0A0A0A` / `#131313` / `#181818` |
| テキスト | `--text` / `--text-2` / `--text-3` | `#FFFFFF` / `#C4C4C4` / `#A8A8A8` |
| 境界線 | `--line` / `--line-2` | `#ffffff12` / `#ffffff24` |
| アクセント | `--accent` / `--accent-hi` | `#E8B537` / `#F6D569` |
| 書体 | `--font-sans` | Montserrat → Noto Sans JP |
| 本文 | `--fs-body` / `--lh-body` | `15px` / `1.8` |
| 余白 | `--space-1`…`--space-8` | `4 / 8 / 12 / 16 / 24 / 40 / 66 / 130 px` |
| 角丸 | `--radius` | `2px` |
| イージング | `--ease` | `cubic-bezier(.2,.7,.2,1)` |

詳細は [`docs/`](./docs) を参照してください。

---

_Catenaria Design System · derived from the live CATENARIA product_
