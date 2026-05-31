# Input

テキスト入力（`input` / `textarea` / `select`）。dark の面に、白の半透明ボーダーで控えめに。フォーカスで gold を灯す。

## 仕様（CATENARIA LP で検証）

| プロパティ | 値 |
|---|---|
| 背景 | `--ds-surface`（`#131313`） |
| 境界線 | `1px solid --ds-border-c`（white .07） |
| 角丸 | `--ds-radius-sm`（2px） |
| パディング | `14px 16px` |
| フォント | `--ds-font-sans` / `text-base`（16px。LP は ~15px） |
| 文字色 | `--ds-text`（白） |
| プレースホルダ | `--ds-text-muted`（`#9A9A9A`） |

## 状態

| 状態 | 表現 |
|---|---|
| hover | ボーダー → `--ds-border`（white .10） |
| focus | ボーダー → `--ds-accent`（gold）＋ フォーカスリング |
| disabled | 文字 `--ds-color-ink-500`、`cursor: not-allowed` |
| error | ボーダー → `--ds-color-danger`、補助テキストも danger |

ラベルは `text-sm`・`--ds-text-secondary`、入力欄との間隔は `space-2`（8px）。

## 実装

### CSS

```css
.field { display: flex; flex-direction: column; gap: var(--ds-space-2); }

.field__label {
  font-size: var(--ds-text-sm);
  color: var(--ds-text-secondary);
}

.input {
  background: var(--ds-surface);
  color: var(--ds-text);
  border: 1px solid var(--ds-border-c);
  border-radius: var(--ds-radius-sm);
  padding: 14px 16px;
  font-family: var(--ds-font-sans);
  font-size: var(--ds-text-base);
  transition: border-color var(--ds-duration-base) var(--ds-ease-standard);
}
.input::placeholder { color: var(--ds-text-muted); }
.input:hover  { border-color: var(--ds-border); }
.input:focus  { border-color: var(--ds-accent); outline: none; box-shadow: 0 0 0 2px var(--ds-accent-subtle); }
.input[aria-invalid="true"] { border-color: var(--ds-color-danger); }
.input:disabled { color: var(--ds-color-ink-500); cursor: not-allowed; }
```

### Tailwind

```html
<label class="flex flex-col gap-2">
  <span class="text-sm text-secondary">メールアドレス</span>
  <input type="email" placeholder="you@example.com"
         class="bg-surface text-DEFAULT border border-DEFAULT rounded-sm
                px-4 py-3.5 placeholder:text-muted
                focus:border-accent focus:outline-none transition-colors" />
</label>
```

## やること / やらないこと

- ✅ 背景は面（`#131313`）、ボーダーは白の半透明で控えめに。
- ✅ フォーカスは gold で明確に灯す。
- ❌ プレースホルダを本文色にしない（必ず muted）。
- ❌ 大きな角丸を使わない（2px を維持）。
