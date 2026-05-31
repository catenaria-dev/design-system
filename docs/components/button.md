# Button

アクションを起動する基本コントロール。**Primary（gold）は画面あたり原則ひとつ**——アクセントは最も重要なアクションのために取っておく。

## バリアント

| Variant | 背景 | 文字色 | 境界線 | 用途 |
|---|---|---|---|---|
| **Primary** | `--ds-accent`（`#E8B537`） | `--ds-text-on-accent`（`#0A0A0A`） | なし | 主要アクション（例：無料で相談する） |
| **Secondary** | 透明 | `--ds-text`（白） | `1px solid --ds-border-strong` | 副次アクション |
| **Ghost** | 透明 | `--ds-text-secondary` | なし | 補助・ナビ内アクション |
| **Danger** | `--ds-color-danger` | 白 | なし | 破壊的アクション（控えめに） |

## サイズ

| Size | パディング | フォント | 角丸 |
|---|---|---|---|
| `sm` | `space-2` `space-4`（8 / 16） | `text-sm`（14） medium | `radius-sm`（2px） |
| `md`（既定） | ~11 / 22 | `text-base`（16） medium | `radius-sm`（2px） |
| `lg` | ~13 / 26 | `text-lg`（18） medium | `radius-sm`（2px） |

> CATENARIA LP の CTA「無料で相談する」は gold 塗り・radius 2px・padding 11×22（md）/ 13×26（lg）。

## 状態

| 状態 | Primary | Secondary / Ghost |
|---|---|---|
| hover | 背景 → `--ds-accent-hover`（明るく）。任意で `--ds-shadow-glow` | 面 → `--ds-color-fill-subtle` / ボーダー → strong |
| active | 背景 → `--ds-accent-active` | |
| focus-visible | フォーカスリング（`--ds-focus-ring`） | 同左 |
| disabled | 文字 `--ds-color-ink-500`、`cursor: not-allowed` | 同左 |

## 実装

### CSS

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ds-space-2);
  font-family: var(--ds-font-sans);
  font-weight: var(--ds-weight-medium);
  font-size: var(--ds-text-base);
  padding: 0.6875rem 1.375rem;            /* 11px 22px */
  border-radius: var(--ds-radius-sm);     /* 2px */
  border: 1px solid transparent;
  cursor: pointer;
  transition: background var(--ds-duration-base) var(--ds-ease-standard),
              border-color var(--ds-duration-base) var(--ds-ease-standard),
              box-shadow var(--ds-duration-base) var(--ds-ease-standard);
}

.btn--primary {
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
}
.btn--primary:hover  { background: var(--ds-accent-hover); box-shadow: var(--ds-shadow-glow); }
.btn--primary:active { background: var(--ds-accent-active); box-shadow: none; }

.btn--secondary {
  background: transparent;
  color: var(--ds-text);
  border-color: var(--ds-border-strong);
}
.btn--secondary:hover { background: var(--ds-color-fill-subtle); }

.btn--ghost {
  background: transparent;
  color: var(--ds-text-secondary);
}
.btn--ghost:hover { color: var(--ds-text); background: var(--ds-color-fill-subtle); }

.btn:disabled {
  color: var(--ds-color-ink-500);
  cursor: not-allowed;
  background: transparent;
  box-shadow: none;
}
```

### Tailwind

```html
<!-- Primary -->
<button class="inline-flex items-center justify-center gap-2 font-sans font-medium
               text-base px-[22px] py-[11px] rounded-sm bg-accent text-on-accent
               hover:bg-accent-hover hover:shadow-glow active:bg-accent-active transition">
  無料で相談する
</button>

<!-- Secondary -->
<button class="inline-flex items-center justify-center gap-2 font-sans font-medium
               text-base px-[22px] py-[11px] rounded-sm border border-strong text-DEFAULT
               hover:bg-[var(--ds-color-fill-subtle)] transition">
  機能を見る
</button>
```

## やること / やらないこと

- ✅ Primary（gold）は画面で最も重要なアクション 1 つに。
- ✅ 並列するアクションは Primary + Secondary の組み合わせで。
- ❌ gold の Primary を複数並べない。
- ❌ 大きな角丸を使わない（2px を維持）。
