# Navigation

ページ上部の主ナビゲーション。dark canvas に溶け込み、欧文ラベルは大文字 + wide tracking で premium に。右端に gold の CTA。

## 構成

- 左：ワードマーク `CATENARIA`（大文字 + `--ls-brand` = 0.42em）。
- 中央〜右：ナビ項目（`TOP` `SERVICES` `PROCESS` `ABOUT` `FAQ`）。大文字 + `--ls-nav`（0.18em）。
- 右端：主要 CTA（gold ボタン「無料で相談する」）。

## 仕様（CATENARIA LP で検証）

| プロパティ | 値 |
|---|---|
| 高さ | 約 79px |
| 背景 | 透明（最上部）。スクロール時は `--surface` + 下ボーダー（`--line`）を推奨 |
| リンク色 | `--text-2`（`#C4C4C4`）、hover → `--text`（白） |
| リンク padding | `4px 0` |
| 項目フォント | 約 12–13px、大文字 + `--ls-nav` |
| CTA | Primary button（gold、`--radius`） |

## 実装

### CSS

```css
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  height: 79px;
}

.nav__brand { text-transform: uppercase; letter-spacing: var(--ls-brand); color: var(--text); }

.nav__link {
  color: var(--text-2);
  font-size: 12px;
  text-transform: uppercase;          /* 欧文ラベルのみ */
  letter-spacing: var(--ls-nav);
  padding: var(--space-1) 0;
  transition: color var(--dur-fast) var(--ease);
}
.nav__link:hover,
.nav__link[aria-current="page"] { color: var(--text); }

.nav.is-scrolled {                    /* JS で付与 */
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}
```

### Tailwind

```html
<nav class="flex items-center justify-between gap-6 h-[79px]">
  <a class="uppercase tracking-brand text">CATENARIA</a>
  <ul class="flex gap-6">
    <li><a class="text-xs uppercase tracking-nav text-2 hover:text transition" href="#services">Services</a></li>
    <li><a class="text-xs uppercase tracking-nav text-2 hover:text transition" href="#process">Process</a></li>
  </ul>
  <button class="font-sans font-medium text-[13px] rounded bg-accent text-on-accent px-[22px] py-[11px]
                 hover:bg-accent-hi hover:shadow-glow transition">無料で相談する</button>
</nav>
```

## やること / やらないこと

- ✅ 欧文ナビは大文字 + `--ls-nav`、ワードマークは `--ls-brand`。
- ✅ 現在地は `aria-current="page"` ＋ 白文字で示す。
- ✅ スクロール後は `--surface` + 下ボーダーで内容と分離。
- ❌ 和文項目を大文字化しない。CTA を複数置かない（gold は 1 つ）。
