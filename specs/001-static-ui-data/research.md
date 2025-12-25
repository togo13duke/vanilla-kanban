# Research: 静的UIの構築とデータ構造の定義

**Feature**: 001-static-ui-data
**Date**: 2025-12-25

## 概要

Sprint 1の実装に必要な技術的決定事項とベストプラクティスを調査・決定する。

---

## 1. カラムレイアウト方式

### Decision: CSS Flexbox

### Rationale
- 横並びレイアウトに最適
- レスポンシブ対応が容易（`flex-wrap`で折り返し可能）
- モダンブラウザで完全サポート
- CSS Gridより学習コストが低い

### Alternatives Considered
| 選択肢 | 却下理由 |
|--------|---------|
| CSS Grid | 2次元レイアウトは不要、オーバースペック |
| Float | 古い手法、clearfix等の複雑さ |
| Inline-block | ホワイトスペース問題、均等配置が困難 |

---

## 2. CSS変数（テーマ管理）

### Decision: CSS Custom Properties (--var)

### Rationale
- ネイティブCSS機能でビルド不要
- ダークモード等の将来拡張に備える
- `:root`で一元管理可能

### Implementation Pattern
```css
:root {
  --color-bg-board: #f4f5f7;
  --color-bg-column: #ebecf0;
  --color-bg-card: #ffffff;
  --color-text-primary: #172b4d;
  --color-border: #dfe1e6;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --border-radius: 4px;
}
```

---

## 3. DOM生成パターン

### Decision: createElement + appendChild（ファクトリ関数パターン）

### Rationale
- 憲章要件（innerHTML禁止）に準拠
- XSS脆弱性の防止
- テキストは`textContent`で安全に設定

### Implementation Pattern
```javascript
function createTaskCard(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.dataset.taskId = task.id;
  card.textContent = task.content;
  return card;
}
```

### Alternatives Considered
| 選択肢 | 却下理由 |
|--------|---------|
| innerHTML | 憲章で禁止、XSSリスク |
| template要素 + cloneNode | シンプルな構造には過剰 |
| DocumentFragment | 単一追加には不要（複数追加時に検討） |

---

## 4. データ構造設計

### Decision: 配列ベースのネスト構造

### Rationale
- 表示順序 = 配列順序（直感的）
- JSON.stringify/parseでLocalStorage保存が容易
- spliceで順序変更が可能（Sprint 3準備）

### Schema
```javascript
const columns = [
  {
    id: "col_1735123456789abc",
    title: "To Do",
    tasks: [
      { id: "task_1735123456789xyz", content: "要件定義を書く" }
    ]
  }
];
```

---

## 5. ID生成方式

### Decision: タイムスタンプ + ランダム文字列

### Rationale
- 外部ライブラリ（uuid）不要
- 衝突確率は実用上無視可能
- デバッグ時に時系列が分かる

### Implementation
```javascript
function generateId(prefix) {
  return `${prefix}_${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
}
```

---

## 6. モジュール構成（Sprint 1）

### Decision: グローバルスコープ + IIFE

### Rationale
- ES Modulesはローカルファイル(file://)でCORS制限
- ビルドツール禁止のためバンドル不可
- 開発サーバーなしで動作する必要あり

### Implementation Pattern
```javascript
// view.js
const View = (function() {
  function renderBoard(columns) { /* ... */ }
  function renderColumn(column) { /* ... */ }
  return { renderBoard };
})();

// app.js - エントリーポイント
(function() {
  const dummyData = [ /* ... */ ];
  View.renderBoard(dummyData);
})();
```

### Script Load Order
```html
<script src="js/view.js"></script>
<script src="js/app.js"></script>
```

---

## 7. レスポンシブ戦略

### Decision: モバイルファースト + メディアクエリ

### Rationale
- シンプルなブレークポイント設計
- Flexboxのwrapで自然な折り返し
- 追加のJavaScriptロジック不要

### Breakpoints
| 画面サイズ | 幅 | レイアウト |
|-----------|-----|----------|
| モバイル | < 768px | カラム縦並び |
| タブレット | 768px - 1023px | 横スクロール or 2列折り返し |
| デスクトップ | >= 1024px | 3カラム横並び |

---

## 8. セマンティックHTML構造

### Decision: div + ARIA属性（必要に応じて）

### Rationale
- カンバンボード固有のセマンティック要素は存在しない
- div + class + data属性でシンプルに構築
- アクセシビリティは将来のSprint 4で強化

### HTML Structure
```html
<div id="board" class="board">
  <div class="column" data-column-id="col_xxx">
    <h2 class="column-title">To Do</h2>
    <div class="column-tasks">
      <div class="task-card" data-task-id="task_xxx">
        タスク内容
      </div>
    </div>
  </div>
</div>
```

---

## 未解決事項

なし - すべての技術的決定が完了

---

## 次のステップ

1. data-model.mdでエンティティ詳細を定義
2. quickstart.mdで開発手順を文書化
3. `/speckit.tasks`でタスクリストを生成
