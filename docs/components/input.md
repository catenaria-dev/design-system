# Input

テキスト入力（`input` / `textarea` / `select`）。dark の面に、白の半透明ボーダーで控えめに。フォーカスで gold を灯す。

## 仕様（CATENARIA LP で検証）

| プロパティ | 値 |
|---|---|
| 背景 | `--surface`（`#131313`） |
| 境界線 | `1px solid --line`（`#ffffff12`） |
| 角丸 | `--radius`（2px） |
| パディング | `14px 16px` |
| フォント | `--font-sans` / `15px` |
| 文字色 | `--text`（白） |
| プレースホルダ | `--text-3`（`#A8A8A8`） |

## 状態

| 状態 | 表現 |
|---|---|
| hover | ボーダー → `--line-2` |
| focus | ボーダー → `--accent` ＋ フォーカスリング |
| disabled | 文字 `--text-3`、`cursor: not-allowed` |
| error | ボーダー → `--danger` |

ラベルは `--text-2`、入力欄との間隔は `--space-2`（8px）。

## 実装

### CSS

```css
.field { display: flex; flex-direction: column; gap: var(--space-2); }
.field__label { font-size: 13px; color: var(--text-2); }

.input {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 14px 16px;
  font-family: var(--font-sans);
  font-size: 15px;
  transition: border-color var(--dur) var(--ease);
}
.input::placeholder { color: var(--text-3); }
.input:hover { border-color: var(--line-2); }
.input:focus { border-color: var(--accent); outline: none; }
.input[aria-invalid="true"] { border-color: var(--danger); }
.input:disabled { color: var(--text-3); cursor: not-allowed; }
```

### Tailwind

```html
<label class="flex flex-col gap-2">
  <span class="text-[13px] text-2">メールアドレス</span>
  <input type="email" placeholder="you@example.com"
         class="bg-surface text border border-line rounded px-4 py-[14px]
                placeholder:text-3 focus:border-accent focus:outline-none transition" />
</label>
```

## やること / やらないこと

- ✅ 背景は `--surface`、ボーダーは `--line` で控えめに。フォーカスは gold で明確に。
- ❌ プレースホルダを本文色にしない（必ず `--text-3`）。大きな角丸を使わない（2px）。
