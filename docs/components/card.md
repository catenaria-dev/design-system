# Card

関連する情報をひとまとめにする面。dark canvas から **面の明るさ + 白の半透明ボーダー** で持ち上げる。影は使わない。

## 仕様

| プロパティ | 値 |
|---|---|
| 背景 | `--surface`（`#131313`） |
| 境界線 | `1px solid --line`（`#ffffff12`） |
| 角丸 | `--radius`（2px） |
| パディング | `--space-6`（40px。コンパクトは `--space-5` = 24px） |
| 影 | なし（既定） |

## 状態

| 状態 | 表現 |
|---|---|
| hover（操作可能なカード） | 背景 → `--surface-2`／ボーダー → `--line-2` |
| selected | ボーダー → `--accent` |

> 静的なカードは状態変化なし。クリックで遷移するカードにのみ hover を付ける。

## 実装

### CSS

```css
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: var(--space-6);
  transition: background var(--dur) var(--ease),
              border-color var(--dur) var(--ease);
}
.card--interactive:hover { background: var(--surface-2); border-color: var(--line-2); }
.card--selected { border-color: var(--accent); }
```

### Tailwind

```html
<article class="bg-surface border border-line rounded p-6
                hover:bg-surface-2 hover:border-strong transition">
  <p class="kicker">SERVICE</p>
  <h3 class="text-h3 mt-3">…</h3>
  <p class="text-2 mt-3">…</p>
</article>
```

## やること / やらないこと

- ✅ 面の明るさ + 白ボーダーで持ち上げる。パディングは広めに。
- ❌ 影でカードを浮かせない。大きな角丸を使わない（2px）。
