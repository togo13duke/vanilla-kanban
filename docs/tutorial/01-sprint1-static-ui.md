# Sprint 1: 静的UIの構築

## 🎯 このスプリントのゴール

- HTML5の基本構造を理解する
- CSSのFlexboxレイアウトをマスターする
- CSS Variablesでテーマ管理を行う
- モダンなUIデザインを実装する

---

## Step 1: HTMLの基本構造

### 1.1 ファイルの作成

まず、プロジェクトフォルダに `index.html` を作成します。

```html
<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vanilla Kanban</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <div id="board" class="board"></div>
  </body>
</html>
```

### 📚 学習ポイント

| 要素 | 説明 |
|------|------|
| `<!DOCTYPE html>` | HTML5の文書型宣言 |
| `<html lang="ja">` | 言語設定（日本語） |
| `<meta charset="UTF-8">` | 文字エンコーディング |
| `<meta name="viewport">` | レスポンシブ対応のための設定 |

### 1.2 セマンティックなマークアップ

カンバンボードの構造を考えてみましょう：

```
Board（ボード）
├── Column（カラム: To Do）
│   ├── Title（タイトル）
│   ├── Input Row（入力エリア）
│   └── Tasks Container（タスクリスト）
│       ├── Task Card（タスクカード）
│       └── Task Card
├── Column（カラム: Doing）
└── Column（カラム: Done）
```

---

## Step 2: Google Fontsの導入

プロフェッショナルな見た目のために、Google Fontsの「Inter」フォントを使用します。

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vanilla Kanban</title>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
```

### 📚 学習ポイント

- `preconnect` でフォントの読み込みを高速化
- `display=swap` でフォント読み込み中もテキストを表示

---

## Step 3: CSS Variablesでテーマを定義

### 3.1 CSS Variablesとは？

CSS Variables（カスタムプロパティ）を使うと、色やサイズなどの値を一箇所で管理できます。

`style.css` を作成し、以下のコードを記述します：

```css
:root {
  /* カラーパレット */
  --color-bg-body: #f0f4f8;
  --color-bg-column: rgba(255, 255, 255, 0.65);
  --color-bg-card: #ffffff;
  --color-text-primary: #1e293b;
  --color-text-secondary: #64748b;

  /* アクセントカラー */
  --color-accent: #6366f1;        /* Indigo 500 */
  --color-accent-hover: #4f46e5;  /* Indigo 600 */
  --color-danger: #ef4444;

  /* シャドウ */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

  /* スペーシング */
  --spacing-xs: 6px;
  --spacing-sm: 10px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* ボーダー半径 */
  --border-radius: 12px;
  --border-radius-sm: 8px;

  /* フォント */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* トランジション */
  --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 📚 学習ポイント

| 概念 | 説明 |
|------|------|
| `:root` | ドキュメントのルート要素（HTML全体に適用） |
| `--variable-name` | CSS変数の定義（`--`で始まる） |
| `var(--variable-name)` | CSS変数の参照（後で使用） |

### 3.2 CSS変数を使う利点

1. **保守性** - 色を変更したい場合、一箇所を変えるだけでOK
2. **一貫性** - 同じ値を再利用することでデザインが統一される
3. **読みやすさ** - 意味のある名前で値の意図が明確になる

---

## Step 4: ベーススタイルの設定

### 4.1 ボックスサイジングの統一

```css
* {
  box-sizing: border-box;
}
```

>`box-sizing: border-box` を指定すると、`padding`と`border`が要素のサイズに含まれます。
> これにより、レイアウト計算が直感的になります。

### 4.2 ボディスタイル

```css
body {
  margin: 0;
  font-family: var(--font-family);
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  background-attachment: fixed;
  color: var(--color-text-primary);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}
```

### 📚 学習ポイント

| プロパティ | 説明 |
|------------|------|
| `margin: 0` | ブラウザのデフォルトマージンをリセット |
| `linear-gradient` | グラデーション背景 |
| `background-attachment: fixed` | スクロールしても背景が固定 |
| `min-height: 100vh` | 最低でも画面の高さ分を確保 |
| `-webkit-font-smoothing` | macOSでのフォントレンダリングを改善 |

---

## Step 5: Flexboxでボードレイアウトを作る

### 5.1 Flexboxの基本

Flexboxは、要素を柔軟に配置するためのCSSレイアウト手法です。

```css
.board {
  display: flex;
  gap: 20px;
  padding: 30px;
  min-height: 100vh;
  align-items: flex-start;
  overflow-x: auto;
}
```

### 📚 学習ポイント

| プロパティ | 説明 |
|------------|------|
| `display: flex` | Flexコンテナにする |
| `gap: 20px` | 子要素間のスペース |
| `align-items: flex-start` | 子要素を上揃え |
| `overflow-x: auto` | 横スクロールを有効化 |

### 5.2 カラムのスタイル

```css
.column {
  flex: 1 1 320px;      /* 伸縮比率 1:1、基本幅320px */
  min-width: 300px;
  max-width: 400px;
  background-color: var(--color-bg-column);
  backdrop-filter: blur(12px);               /* 背景ぼかし（ガラス効果）*/
  -webkit-backdrop-filter: blur(12px);       /* Safari対応 */
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: var(--border-radius);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  transition: transform var(--transition-fast);
}
```

### 📚 Flexプロパティの詳細

`flex: 1 1 320px` は以下のショートハンド：

| プロパティ | 値 | 意味 |
|------------|-----|------|
| `flex-grow` | 1 | 余白があれば伸びる |
| `flex-shrink` | 1 | 空間が足りなければ縮む |
| `flex-basis` | 320px | 基本の幅 |

---

## Step 6: カラムタイトルのスタイル

```css
.column-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 4px;
}

/* カラム別のアクセントカラー */
.column:nth-child(1) {
  --column-accent: #6366f1;  /* Indigo - TODO */
}

.column:nth-child(2) {
  --column-accent: #f59e0b;  /* Amber - DOING */
}

.column:nth-child(3) {
  --column-accent: #10b981;  /* Emerald - DONE */
}

/* タイトルの左側にカラーバー */
.column-title::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 16px;
  background-color: var(--column-accent, var(--color-accent));
  margin-right: 8px;
  border-radius: 2px;
}
```

### 📚 学習ポイント

| セレクタ/プロパティ | 説明 |
|---------------------|------|
| `:nth-child(n)` | n番目の子要素を選択 |
| `::before` | 擬似要素（要素の前にコンテンツを追加） |
| `content: ''` | 擬似要素には必須 |
| `var(--var, fallback)` | 変数が未定義の場合のフォールバック値 |

---

## Step 7: タスク入力エリアのスタイル

```css
.task-input-row {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
}

.task-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid transparent;
  background: rgba(255, 255, 255, 0.8);
  border-radius: var(--border-radius-sm);
  font-size: 14px;
  font-family: inherit;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-inner);
}

.task-input:focus {
  outline: none;
  background: #fff;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}
```

### 📚 学習ポイント

| プロパティ | 説明 |
|------------|------|
| `flex: 1` | 利用可能な空間を埋める |
| `font-family: inherit` | 親要素のフォントを継承 |
| `:focus` | フォーカス時のスタイル |
| `outline: none` | デフォルトのアウトラインを削除 |
| `box-shadow` で3px | フォーカスリングのカスタム実装 |

---

## Step 8: ボタンのスタイル

```css
.add-btn {
  padding: 0 16px;
  border: none;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-accent);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.add-btn:hover {
  background-color: var(--color-accent-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.add-btn:active {
  transform: translateY(0);
}
```

### 📚 学習ポイント

| 状態 | 説明 |
|------|------|
| `:hover` | マウスが乗った時 |
| `:active` | クリック中 |
| `transform: translateY(-1px)` | わずかに上に浮かせるエフェクト |

---

## Step 9: タスクカードのスタイル

```css
.task-card {
  background-color: var(--color-bg-card);
  display: flex;
  gap: var(--spacing-sm);
  align-items: flex-start;
  padding: 12px;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  border: 1px solid transparent;
  cursor: grab;
  transition: all var(--transition-fast);
}

.task-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
  border-color: var(--color-border-hover);
}

.task-content {
  margin: 0;
  flex: 1;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-primary);
  word-break: break-word;
}
```

---

## Step 10: 削除ボタンのスタイル

ホバー時のみ表示される削除ボタンを実装します：

```css
.delete-btn {
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 18px;
  line-height: 1;
  padding: 2px;
  cursor: pointer;
  opacity: 0;  /* 通常時は非表示 */
  transition: opacity var(--transition-fast), color var(--transition-fast);
  border-radius: 4px;
}

.task-card:hover .delete-btn {
  opacity: 1;  /* カードホバー時に表示 */
}

.delete-btn:hover {
  color: var(--color-danger);
  background-color: var(--color-danger-bg);
}
```

### 📚 学習ポイント

- 親要素のホバーで子要素のスタイルを変更（`.task-card:hover .delete-btn`）
- `opacity: 0` で非表示にすることで、スムーズなフェードイン効果を実現

---

## Step 11: レスポンシブデザイン

モバイル対応のためのメディアクエリを追加：

```css
@media (max-width: 767px) {
  .board {
    flex-direction: column;
    padding: 16px;
  }

  .column {
    width: 100%;
    max-width: none;
  }
}
```

### 📚 学習ポイント

| 概念 | 説明 |
|------|------|
| `@media` | メディアクエリ（条件付きスタイル） |
| `max-width: 767px` | 768px未満の画面幅で適用 |
| `flex-direction: column` | 横並びから縦並びに変更 |

---

## ✅ Sprint 1 チェックリスト

このスプリントで学んだことを確認しましょう：

- [ ] HTML5の基本構造を作成できた
- [ ] Google Fontsを導入できた
- [ ] CSS Variablesでテーマを定義できた
- [ ] Flexboxでレイアウトを作成できた
- [ ] ホバーエフェクトを実装できた
- [ ] レスポンシブデザインを実装できた

---

## 🚀 次のステップ

静的なUIが完成しました！次は JavaScript でこのUIに命を吹き込みましょう。

[Sprint 2: 状態管理とCRUD操作](./02-sprint2-state-crud.md)へ進む
