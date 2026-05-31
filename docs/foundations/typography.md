# Typography

> CATENARIA のタイポグラフィは、単一のサンセリフ体系で統一する。欧文と数字は Montserrat、和文は Noto Sans JP。見出しは字間を広げ、引き締まった premium な印象をつくる。

## 書体

| 役割 | スタック | 担当 |
|---|---|---|
| 本文・UI（sans） | `Montserrat`, `Noto Sans JP`, system-ui, sans-serif | Montserrat=欧文/数字、Noto Sans JP=和文 |
| 表示（display） | `Montserrat`, `Noto Sans JP`, system-ui, sans-serif | 大見出し（Montserrat、wide tracking） |
| 等幅（mono） | `ui-monospace`, SFMono-Regular, Menlo, Consolas, monospace | コード・等幅数字 |

```html
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap" />
```

> 表示と本文は同じファミリー（Montserrat / Noto Sans JP）。役割の差は **サイズ・ウェイト・字間** でつくる。

## 原則

- **One family, two scripts.** 欧文 Montserrat と和文 Noto Sans JP を一体で運用する。混植時の重さ・高さが揃うよう、ウェイトを対応させる。
- **Wide tracking on display.** 見出しと欧文ラベルは字間を広げる（見出し `0.045em`、英大文字ラベル `0.15em`）。
- **Relaxed body leading.** 本文は行間 `1.8` でゆったりと。和文の可読性を最優先する。
- **Limited weights.** light(300) / regular(400) / medium(500) / semibold(600) / bold(700)。見出しは semibold(600) を基準に、過剰に太らせない。
- **Uppercase for Latin labels.** ナビやオーバーラインの欧文は大文字＋ wide tracking で。和文は大文字化しない。

## タイプスケール

`rem`（ルート 16px 基準）。

| Token | size | px | 推奨 line-height | 用途 |
|---|---|---|---|---|
| `xs` | 0.75rem | 12 | 1.5 | 注釈・キャプション |
| `sm` | 0.875rem | 14 | 1.5 | ラベル・ナビ・補助テキスト |
| `base` | 1rem | 16 | 1.8 | **本文**（LP は約 15px 運用） |
| `lg` | 1.125rem | 18 | 1.8 | リード文 |
| `xl` | 1.25rem | 20 | 1.5 | 小見出し |
| `2xl` | 1.5rem | 24 | 1.4 | h4 |
| `3xl` | 1.875rem | 30 | 1.35 | h3 |
| `4xl` | 2.4rem | ~38 | 1.32 | h2 |
| `5xl` | 3rem | 48 | 1.2 | h1（中） |
| `6xl` | 4rem | 64 | 1.2 | ヒーロー見出し |

## ウェイト・行間・字間

| 種類 | Token | 値 |
|---|---|---|
| weight | `light` / `regular` / `medium` / `semibold` / `bold` | 300 / 400 / 500 / 600 / 700 |
| line-height | `none` / `tight` / `snug` / `normal` / `relaxed` | 1.0 / 1.2 / 1.32 / 1.5 / 1.8 |
| letter-spacing | `tight` / `normal` / `wide` / `wider` | -0.01em / 0 / 0.045em / 0.15em |

## 実装値（CATENARIA LP で検証）

ヒーロー見出し `<h1>`:

```css
h1 {
  font-family: var(--ds-font-display);   /* Montserrat, Noto Sans JP, … */
  font-size: var(--ds-text-6xl);         /* 64px */
  font-weight: var(--ds-weight-semibold);/* 600 */
  line-height: var(--ds-leading-snug);   /* 1.32 → ~84px */
  letter-spacing: var(--ds-tracking-wide); /* 0.045em ≒ +2.88px @64px */
  color: var(--ds-text);                 /* #FFFFFF */
}
```

本文 `<body>`:

```css
body {
  font-family: var(--ds-font-sans);      /* Montserrat, Noto Sans JP, … */
  font-size: var(--ds-text-base);        /* 16px（LP は ~15px） */
  line-height: var(--ds-leading-relaxed);/* 1.8 */
  color: var(--ds-text);                 /* #FFFFFF on #0A0A0A */
}
```

欧文ラベル（ナビ・オーバーライン）:

```css
.ds-overline {            /* tokens.css に同梱 */
  text-transform: uppercase;
  letter-spacing: var(--ds-tracking-wider); /* 0.15em */
  font-size: var(--ds-text-sm);
  color: var(--ds-text-secondary);
}
```

## やること / やらないこと

- ✅ 見出しは Montserrat、字間を広げて（`wide`）。
- ✅ 欧文ナビ・ラベルは大文字＋ `wider` tracking。
- ✅ 本文は行間 `1.8` で和文を読みやすく。
- ❌ 見出しを過剰に太らせない（semibold 600 を基準）。
- ❌ 和文を大文字化・字間過剰にしない（`wider` は欧文専用）。
