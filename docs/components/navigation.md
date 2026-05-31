# Navigation

ページ上部の主ナビゲーション。dark canvas に溶け込み、欧文ラベルは大文字 + wide tracking で premium に。右端に gold の CTA。

## 構成

- 左：ワードマーク（`CATENARIA` / サブ `INNOVATIVE`）。
- 中央〜右：ナビ項目（`TOP` `SERVICES` `PROCESS` `ABOUT` `FAQ` など）。欧文は**大文字 + `tracking-wider`（0.15em）**。
- 右端：主要 CTA（gold ボタン「無料で相談する」）。

## 仕様（CATENARIA LP で検証）

| プロパティ | 値 |
|---|---|
| 背景 | 透明（ページ最上部）。スクロール時は `--ds-surface` + 下ボーダー（`--ds-border-c`）を推奨 |
| リンク文字色 | `--ds-text-secondary`（`#C4C4C4`） |
| リンク hover | `--ds-text`（白） |
| リンク padding | `4px 0`（下線/インジケータは margin で） |
| 項目フォント | `text-sm`、欧文は大文字 + `tracking-wider` |
| CTA | Primary button（gold、`radius-sm`） |

## 実装

### CSS

```css
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-8);
  padding: var(--ds-space-4) var(--ds-space-6);
}

.nav__links { display: flex; gap: var(--ds-space-6); }

.nav__link {
  color: var(--ds-text-secondary);
  font-size: var(--ds-text-sm);
  text-transform: uppercase;          /* 欧文ラベルのみ */
  letter-spacing: var(--ds-tracking-wider);
  padding: var(--ds-space-1) 0;
  transition: color var(--ds-duration-base) var(--ds-ease-standard);
}
.nav__link:hover,
.nav__link[aria-current="page"] { color: var(--ds-text); }

/* スクロール後（JS で .is-scrolled を付与） */
.nav.is-scrolled {
  background: var(--ds-surface);
  border-bottom: 1px solid var(--ds-border-c);
  backdrop-filter: blur(8px);
}
```

### Tailwind

```html
<nav class="flex items-center justify-between gap-8 px-6 py-4">
  <a class="font-display tracking-wider text-DEFAULT">CATENARIA</a>
  <ul class="flex gap-6">
    <li><a class="text-sm uppercase tracking-wider text-secondary hover:text-DEFAULT transition-colors" href="#services">Services</a></li>
    <li><a class="text-sm uppercase tracking-wider text-secondary hover:text-DEFAULT transition-colors" href="#process">Process</a></li>
  </ul>
  <button class="font-sans font-medium text-sm px-[22px] py-[11px] rounded-sm bg-accent text-on-accent hover:bg-accent-hover transition">
    無料で相談する
  </button>
</nav>
```

## やること / やらないこと

- ✅ 欧文ナビは大文字 + `tracking-wider`。
- ✅ 現在地は `aria-current="page"` と白文字で示す。
- ✅ スクロール後は面 + 下ボーダーで内容と分離する。
- ❌ 和文項目を大文字化・字間過剰にしない。
- ❌ CTA を複数置かない（gold は 1 つ）。
