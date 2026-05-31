# Card

関連する情報をひとまとめにする面。dark canvas から **一段明るい面 + 白の半透明ボーダー** で持ち上げる。影は使わない。

## 仕様

| プロパティ | 値 |
|---|---|
| 背景 | `--ds-surface`（`#131313`） |
| 境界線 | `1px solid --ds-border-c`（white .07） |
| 角丸 | `--ds-radius-sm`（2px） |
| パディング | `--ds-space-8`（32px。コンパクトは `space-6` = 24px） |
| 影 | なし（既定） |

## 状態

| 状態 | 表現 |
|---|---|
| hover（操作可能なカード） | 背景 → `--ds-raised`（`#1F1F1F`）／ボーダー → `--ds-border-strong` |
| selected | ボーダー → `--ds-accent`（gold） |

> インタラクティブなカード（クリックで遷移など）にのみ hover を付ける。静的なカードは状態変化なし。

## 実装

### CSS

```css
.card {
  background: var(--ds-surface);
  border: 1px solid var(--ds-border-c);
  border-radius: var(--ds-radius-sm);
  padding: var(--ds-space-8);
  transition: background var(--ds-duration-base) var(--ds-ease-standard),
              border-color var(--ds-duration-base) var(--ds-ease-standard);
}

.card--interactive:hover {
  background: var(--ds-raised);
  border-color: var(--ds-border-strong);
}

.card--selected {
  border-color: var(--ds-accent);
}
```

### Tailwind

```html
<article class="bg-surface border border-DEFAULT rounded-sm p-8
                hover:bg-raised hover:border-strong transition-colors">
  <h3 class="font-display text-xl tracking-wide">サービス</h3>
  <p class="text-secondary mt-3">…</p>
</article>
```

## やること / やらないこと

- ✅ カードは面の明るさ + 白ボーダーで持ち上げる。
- ✅ パディングは広め（24–32px）に取り、呼吸させる。
- ❌ 影でカードを浮かせない。
- ❌ 大きな角丸を使わない（2px を維持）。
