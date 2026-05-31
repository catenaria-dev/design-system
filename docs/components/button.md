# Button

アクションを起動する基本コントロール。**Primary（gold）は画面あたり原則ひとつ**。

## バリアント

| Variant | 背景 | 文字色 | 境界線 | 用途 |
|---|---|---|---|---|
| **Primary** | `--accent`（`#E8B537`） | `--on-accent`（`#0A0A0A`） | なし | 主要アクション（例：無料で相談する） |
| **Secondary** | 透明 | `--text`（白） | `1px solid --line-2` | 副次アクション（例：サービスを見る） |
| **Ghost** | 透明 | `--text-2` | なし | ナビ内・補助アクション |

## 仕様（CATENARIA LP で検証）

| | Primary | Secondary |
|---|---|---|
| padding | `11px 22px` | `13px 26px` |
| font-size | `13px` | `13px` |
| font-weight | `500` | `500` |
| letter-spacing | `0.08em` | `0.08em` |
| border-radius | `--radius`（2px） | `--radius`（2px） |

## 状態

| 状態 | Primary | Secondary / Ghost |
|---|---|---|
| hover | 背景 → `--accent-hi` ＋ `--shadow-glow` | 面 → `--surface-2` / ボーダー → `--line-2` |
| active | わずかに沈める | |
| focus-visible | フォーカスリング（`--accent`） | 同左 |
| disabled | 文字 `--text-3`、`cursor: not-allowed` | 同左 |

## 実装

### CSS

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.08em;
  border-radius: var(--radius);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background var(--dur) var(--ease),
              border-color var(--dur) var(--ease),
              box-shadow var(--dur) var(--ease);
}

.btn--primary {
  background: var(--accent);
  color: var(--on-accent);
  padding: 11px 22px;
  box-shadow: 0 0 0 0 var(--accent-glow);   /* resting → animates to glow */
}
.btn--primary:hover { background: var(--accent-hi); box-shadow: var(--shadow-glow); }

.btn--secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--line-2);
  padding: 13px 26px;
}
.btn--secondary:hover { background: var(--surface-2); }

.btn--ghost { background: transparent; color: var(--text-2); }
.btn--ghost:hover { color: var(--text); }

.btn:disabled { color: var(--text-3); cursor: not-allowed; box-shadow: none; }
```

### Tailwind

```html
<button class="inline-flex items-center justify-center gap-2 font-sans font-medium
               text-[13px] rounded bg-accent text-on-accent px-[22px] py-[11px]
               hover:bg-accent-hi hover:shadow-glow transition">
  無料で相談する
</button>

<button class="inline-flex items-center justify-center gap-2 font-sans font-medium
               text-[13px] rounded border border-strong text px-[26px] py-[13px]
               hover:bg-surface-2 transition">
  サービスを見る
</button>
```

## やること / やらないこと

- ✅ Primary（gold）は最重要アクション 1 つに。並列は Primary + Secondary。
- ❌ gold の Primary を複数並べない。大きな角丸を使わない（2px）。
