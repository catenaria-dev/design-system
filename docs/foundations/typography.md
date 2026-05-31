# Typography

> CATENARIA のタイポグラフィは、単一のサンセリフ体系で統一する。欧文と数字は Montserrat、和文は Noto Sans JP。見出しと欧文ラベルは字間を広げ、引き締まった premium な印象をつくる。

## 書体

| 役割 | Token | スタック |
|---|---|---|
| 基本（欧文先頭） | `--font-sans` | `"Montserrat", "Noto Sans JP", sans-serif` |
| 和文先頭 | `--font-jp` | `"Noto Sans JP", "Montserrat", sans-serif` |
| 等幅 | `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |

```html
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap" />
```

> 見出しも本文も同じファミリー。差は **サイズ・ウェイト・字間** でつくる。和文が主役のブロックでは `--font-jp` を使い、Noto のメトリクスを優先する。

## 本文

| Token | 値 |
|---|---|
| `--fs-body` | `15px` |
| `--lh-body` | `1.8` |
| `--ls-body` | `0.01em` |
| `--fw-body` | `400` |

## 見出し（fluid / clamp）

| 要素 | Token | 値 | 上限 |
|---|---|---|---|
| h1 | `--fs-h1` | `clamp(2rem, 5.4vw, 4rem)` | 64px |
| h2 | `--fs-h2` | `clamp(1.6rem, 3.4vw, 2.4rem)` | ~38px |
| h3 | `--fs-h3` | `clamp(1.5rem, 3vw, 2rem)` | 32px |
| lead | `--fs-lead` | `clamp(0.95rem, 1.5vw, 1.0625rem)` | リード文 |

見出し共通：`--fw-display` = 600、`--lh-display` = 1.32、`--ls-display` = 0.045em。

## 字間スケール（欧文大文字ラベル）

欧文のラベルは大文字 + 広い字間で「premium / technical」な質感をつくる。和文には使わない。

| Token | 値 | 用途 |
|---|---|---|
| `--ls-nav` | `0.18em` | ナビ項目 |
| `--ls-label` | `0.3em` | ラベル |
| `--ls-kicker` | `0.34em` | セクションキッカー・オーバーライン |
| `--ls-brand` | `0.42em` | ワードマーク |

## タイプロール（クラス）

正本のタイプクラス。実装の出発点として使う。

| ロール | 書体 / weight | サイズ | 行間 | 字間 | 用途 |
|---|---|---|---|---|---|
| `.h-hero` | Montserrat 600 | `clamp(2rem,5.4vw,4rem)` | 1.32 | 0.045em | ヒーロー見出し（一部に weight 200 の thin span を混ぜる） |
| `h1` | Montserrat 600 | `clamp(1.6rem,3.4vw,2.4rem)` | 1.4 | 0.04em | セクション見出し |
| `h2` | Montserrat 600 | `clamp(1.5rem,3vw,2rem)` | 1.5 | 0.03em | サブ見出し |
| `h3` | Montserrat 600 | 17px | 1.6 | 0.03em | カード見出し |
| `.eyebrow` | Montserrat 500 | 11px | — | 0.30em（`--ls-label`） | 大文字ラベル |
| `.lead` | 400 | 16px | 2.0 | — | リード文 |
| `p` / `.body` | 400 | 15px | 1.8 | 0.01em | 本文 |
| `.caption` | Montserrat | 11px | — | 0.2em | メタ・キャプション（大文字） |
| `.wordmark` | Montserrat 400 | 16px | — | 0.42em（`--ls-brand`） | ワードマーク |
| `.index-mark` | Montserrat 300 _italic_ | — | — | — | サービス番号など |

## 実装値（CATENARIA LP で検証）

```css
h1 {
  font-family: var(--font-sans);   /* Montserrat, Noto Sans JP */
  font-size: var(--fs-h1);         /* clamp → 64px */
  font-weight: var(--fw-display);  /* 600 */
  line-height: var(--lh-display);  /* 1.32 → ~84px */
  letter-spacing: var(--ls-display); /* 0.045em ≒ +2.88px @64px */
}

body {
  font-family: var(--font-sans);
  font-size: var(--fs-body);       /* 15px */
  line-height: var(--lh-body);     /* 1.8 */
  letter-spacing: var(--ls-body);  /* 0.01em */
}

.brand { text-transform: uppercase; letter-spacing: var(--ls-brand); }  /* CATENARIA */
.kicker { text-transform: uppercase; letter-spacing: var(--ls-kicker); font-size: 12px; color: var(--text-2); }
```

## やること / やらないこと

- ✅ 見出しは 600 + `--ls-display`。欧文ラベルは大文字 + `--ls-nav`〜`--ls-brand`。
- ✅ 本文は 15px / 行間 1.8 で和文を読みやすく。
- ❌ 見出しを過剰に太らせない（600 を基準）。
- ❌ 和文を大文字化・字間過剰にしない（広い字間は欧文専用）。
