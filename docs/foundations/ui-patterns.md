# UI Patterns

> CATENARIA の UI は共通の言語を持つ。引き締まった角（`--radius` = 2px）、面の明るさで表す立体感、抑制されたインタラクション。dark canvas の上で、premium に、決して派手ではなく。

## 角丸（radius）

| Token | 値 | 用途 |
|---|---|---|
| `--radius-0` | 0 | 罫線・全幅の区切り |
| `--radius` | 2px | **既定**：ボタン・入力欄・カード（live 実装値） |

> ブランドの個性は **sharp corners**。既定は 2px のみ。大きな角丸は使わない（円形が必要なドット等は `border-radius: 50%`）。

## 立体感（elevation）

dark canvas では、立体感は **影ではなく「面の明るさ」と「白の半透明ボーダー」** で表す。

1. **既定は面 + ボーダー。** カードは `--surface` に `1px solid var(--line)`。影は付けない。
2. **持ち上げは明度で。** hover / 強調は `--surface-2`、ボーダーを `--line-2` へ。
3. **glow は CTA の特別な強調に。** 主要 CTA の hover に `--shadow-glow`（`0 8px 34px -8px var(--accent-glow)`）。
4. **浮遊レイヤーのみ影。** ドロップダウン・モーダルに `--shadow-pop`。

## インタラクション状態

遷移は `--ease`（`cubic-bezier(.2,.7,.2,1)`）× `--dur`（0.4s）を基本に。素早い変化は `--dur-fast`（0.3s）。

| 状態 | gold 塗り | 面・ゴースト |
|---|---|---|
| hover | 背景 → `--accent-hi`、`--shadow-glow` | 面 → `--surface-2` / ボーダー → `--line-2` |
| active | わずかに沈める | |
| focus-visible | フォーカスリング（`--accent`） | 同左 |
| selected | ボーダー・テキストを `--accent` に | |
| disabled | 前景 `--text-3`、`cursor: not-allowed` | |

## フォーカス（accessibility）

`tokens.css` のベースで実装済み。

```css
:where(a, button, input, textarea, select, [tabindex]):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

## やること / やらないこと

- ✅ 角丸は 2px で統一。
- ✅ 立体感は面の明るさ（`--surface` → `--surface-2`）と白ボーダーで。
- ✅ glow は主要アクションの強調に限定。
- ❌ 大きな角丸・濃く広い影を使わない。
- ❌ フォーカスリングを `outline: none` で消さない。
