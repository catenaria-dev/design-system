# UI Patterns

> CATENARIA の UI は共通の言語を持つ。引き締まった角（既定 2px）、面の明るさで表す立体感、抑制されたインタラクション。dark canvas の上で、tactile かつ premium に、決して派手ではなく。

## 角丸（radius）

| Token | 値 | 用途 |
|---|---|---|
| `radius-none` | 0 | 全幅の区切り、罫線 |
| `radius-sm` | 2px | **既定**：ボタン・入力欄・カード（live 実装値） |
| `radius-md` | 4px | わずかに柔らかくしたい要素 |
| `radius-lg` | 8px | 大きめのパネル・メディア |
| `radius-full` | 9999px | アバター・ピル・ドット |

> ブランドの個性は **sharp corners**。既定は 2px。大きな角丸（16px 以上）は使わない。

## 立体感（elevation）

dark canvas では、立体感は **影ではなく「面の明るさ」と「白の半透明ボーダー」** で表す。

1. **既定は面 + ボーダー。** カードは `--ds-surface`（`#131313`）に `1px solid var(--ds-border-c)`（white .07）。影は付けない。
2. **持ち上げる場合は明度。** hover や強調は `--ds-raised`（`#1F1F1F`）へ。さらにボーダーを `--ds-border-strong` に。
3. **浮遊レイヤーのみ影。** ドロップダウン・モーダルなど本当に浮くものにのみ、暗い影（`shadow-md` / `shadow-lg`）を使う。
4. **gold glow は特別な強調に。** 主要 CTA の hover などに `shadow-glow`（`0 0 24px rgba(232,181,55,.35)`）をごく控えめに。

| Token | 用途 |
|---|---|
| `shadow-none` | 既定（カード等） |
| `shadow-sm` | ごく軽い浮き |
| `shadow-md` | ドロップダウン・ポップオーバー |
| `shadow-lg` | モーダル・ダイアログ |
| `shadow-glow` | 主要アクセントの強調（限定的に） |

## インタラクション状態

- **Restrained.** hover / focus は明快だが控えめに。面の明るさ・ボーダー・アクセントのわずかな変化にとどめる。
- **遷移は穏やかに。** `--ds-duration-base`（250ms）× `--ds-ease-standard` を基本に、変化させるプロパティを明示する。

| 状態 | 塗り（gold） | 面・ゴースト |
|---|---|---|
| hover | 背景 → `--ds-accent-hover`（明るく） | 面 → `--ds-raised` / ボーダー → strong |
| active | 背景 → `--ds-accent-active` | 面をさらに調整 |
| focus-visible | フォーカスリング（`--ds-focus-ring`） | 同左 |
| selected | ボーダー・テキストを `--ds-accent` に | |
| disabled | 前景 `--ds-color-ink-500`、`cursor: not-allowed` | |

## フォーカス（accessibility）

キーボード操作には**常に可視のフォーカスインジケータ**を。`tokens.css` のベースで既定実装済み。

```css
:where(a, button, input, textarea, select, [tabindex]):focus-visible {
  outline: 2px solid var(--ds-focus-ring); /* gold.500 */
  outline-offset: 2px;
}
```

- マウス操作で出さず、キーボード操作で出す（`:focus-visible`）。
- gold のリングは dark canvas 上で明瞭に視認できる。

## やること / やらないこと

- ✅ 角丸は既定 2px で統一する。
- ✅ 立体感は面の明るさ（`#131313` → `#1F1F1F`）と白ボーダーで。
- ✅ gold glow は主要アクションの強調に限定する。
- ❌ 大きな角丸・濃く広い影を使わない。
- ❌ フォーカスリングを `outline: none` で消さない（代替を必ず用意する）。
