# Quickstart: 静的UIの構築とデータ構造の定義

**Feature**: 001-static-ui-data
**Date**: 2025-12-25

## 概要

このガイドでは、Vanilla Kanbanの基本UIを構築するための手順を説明します。

---

## 前提条件

- モダンブラウザ（Chrome, Firefox, Safari, Edge最新版）
- テキストエディタ（VS Code推奨）
- ローカルファイルをブラウザで開ける環境

**不要なもの**:
- Node.js / npm
- 開発サーバー
- ビルドツール

---

## プロジェクト構造

```
vanilla-kanban/
├── index.html      # エントリーポイント
├── style.css       # スタイル定義
└── js/
    ├── app.js      # アプリケーション初期化
    └── view.js     # DOMレンダリング
```

---

## セットアップ手順

### Step 1: HTMLファイルの確認

`index.html`をブラウザで開く:

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

または、ブラウザでファイルを直接開く:
- ファイルエクスプローラーから`index.html`をダブルクリック
- ブラウザのアドレスバーに`file:///path/to/vanilla-kanban/index.html`を入力

### Step 2: 動作確認

ページが読み込まれると以下が表示される:

1. **3つのカラム**: To Do、Doing、Done
2. **ダミータスク**: 各カラムに2〜3個のタスクカード
3. **レスポンシブレイアウト**: ウィンドウ幅に応じてレイアウト変更

---

## 開発ワークフロー

### コード変更の反映

1. ファイルを編集・保存
2. ブラウザをリロード（F5 または Cmd+R）
3. 変更を確認

### デバッグ

ブラウザの開発者ツールを使用:
- **Console**: `console.log`でデータ確認
- **Elements**: DOM構造の確認
- **Network**: 不要（外部リクエストなし）

```javascript
// デバッグ例: app.jsでデータを確認
console.log('Dummy data:', dummyData);
```

---

## ファイル別役割

### index.html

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
  <script src="js/view.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### style.css

CSS Variablesでテーマ管理:
```css
:root {
  --color-bg-board: #f4f5f7;
  --color-bg-column: #ebecf0;
  /* ... */
}
```

Flexboxでレイアウト:
```css
.board {
  display: flex;
  gap: var(--spacing-md);
}
```

### js/view.js

DOM生成のファクトリ関数を提供:
```javascript
const View = (function() {
  function renderBoard(columns) { /* ... */ }
  return { renderBoard };
})();
```

### js/app.js

アプリケーションのエントリーポイント:
```javascript
(function() {
  const dummyData = [ /* ... */ ];
  View.renderBoard(dummyData);
})();
```

---

## 重要な制約

### やってはいけないこと

| 禁止事項 | 理由 |
|---------|------|
| `innerHTML`の使用 | XSSリスク、憲章違反 |
| npmパッケージの追加 | 外部依存禁止 |
| DOMから状態を読み取る | Single Source of Truth違反 |
| 個別要素にイベントリスナー | イベント委譲パターン違反 |

### 代わりにやるべきこと

| 推奨方法 | 用途 |
|---------|------|
| `createElement` + `appendChild` | DOM要素の作成 |
| `textContent` | テキストの安全な設定 |
| `dataset` | 要素にデータを紐付け |

---

## トラブルシューティング

### ページが空白

1. ブラウザのコンソールでエラーを確認
2. `js/`ディレクトリ内のファイル名が正しいか確認
3. `<script>`タグの順序を確認（view.js → app.js）

### スタイルが適用されない

1. `style.css`のパスを確認
2. ブラウザキャッシュをクリア（Ctrl+Shift+R）

### レイアウトが崩れる

1. CSS Variablesがブラウザでサポートされているか確認
2. Flexboxの設定を確認

---

## 次のステップ

Sprint 1完了後:
1. `/speckit.tasks`でタスクリストを生成
2. 実装を開始
3. 完了後、Sprint 2（状態管理 + CRUD）に進む
