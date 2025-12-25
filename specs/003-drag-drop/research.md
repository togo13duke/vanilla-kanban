# Research: ドラッグ＆ドロップ (DnD) の実装

**Date**: 2025-12-25
**Feature**: 003-drag-drop

## 調査項目

### 1. HTML5 Drag and Drop API の使用方法

**Decision**: HTML5 Drag and Drop API（ネイティブブラウザAPI）を使用する

**Rationale**:
- プロジェクトの憲法で外部ライブラリは禁止されている
- ブラウザネイティブのAPIで十分な機能が提供される
- 学習目的のプロジェクトであり、APIの理解が目標の一つ

**Alternatives Considered**:
| 代替案 | 却下理由 |
|--------|----------|
| SortableJS | 外部ライブラリ禁止 |
| interact.js | 外部ライブラリ禁止 |
| PointerEvents + カスタム実装 | 過度に複雑、DnD APIで十分 |

### 2. ドラッグ対象の設定方法

**Decision**: `draggable="true"` 属性をタスクカードに設定する

**Rationale**:
- HTML5標準の方法
- シンプルで明確
- 全モダンブラウザでサポート

**Implementation**:
```javascript
// view.js の createTaskCard() で
card.draggable = true;
```

### 3. イベント委譲の実装パターン

**Decision**: ボード要素 (`#board`) でdragstart/dragend、カラム要素 (`.column-tasks`) でdragover/dragleave/dropをハンドリング

**Rationale**:
- 憲法のイベント委譲原則に準拠
- 動的に追加されるタスクにも自動対応
- メモリ効率が良い

**Event Breakdown**:
| イベント | 対象要素 | 理由 |
|----------|----------|------|
| dragstart | #board | 全タスクのドラッグ開始をキャッチ |
| dragend | #board | 全タスクのドラッグ終了をキャッチ |
| dragover | .column-tasks | ドロップ領域の判定と位置計算 |
| dragleave | .column-tasks | ハイライト解除 |
| drop | .column-tasks | ドロップ処理の実行 |

### 4. ドラッグデータの転送方法

**Decision**: `dataTransfer.setData()` でタスクIDとカラムIDを転送

**Rationale**:
- 標準的なDnD APIの使い方
- 文字列として単純なデータを転送
- JSONでまとめて転送も可能

**Implementation**:
```javascript
event.dataTransfer.setData('text/plain', JSON.stringify({
  taskId: taskElement.dataset.taskId,
  fromColumnId: columnElement.dataset.columnId
}));
event.dataTransfer.effectAllowed = 'move';
```

### 5. ドロップ位置の計算アルゴリズム

**Decision**: マウスY座標とタスクカードの中心Y座標を比較する

**Rationale**:
- 直感的な操作感を実現
- シンプルなアルゴリズム
- パフォーマンスへの影響が最小限

**Algorithm**:
```
1. ドロップ先カラム内の全タスクカードを取得
2. 各カードのboundingClientRectを取得
3. マウスY座標と各カード中心Yを比較
4. マウスYより下にある最初のカードの前に挿入
5. 全カードより下なら末尾に追加
```

**Implementation**:
```javascript
function getDropIndex(columnTasksElement, clientY) {
  const cards = columnTasksElement.querySelectorAll('.task-card:not(.dragging)');

  for (let i = 0; i < cards.length; i++) {
    const rect = cards[i].getBoundingClientRect();
    const cardCenterY = rect.top + rect.height / 2;

    if (clientY < cardCenterY) {
      return i;
    }
  }

  return cards.length; // 末尾
}
```

### 6. データ配列の並び替えロジック

**Decision**: `splice()` を使用して元の位置から削除し、新しい位置に挿入

**Rationale**:
- JavaScript配列の標準メソッド
- 外部ライブラリ不要
- 読みやすいコード

**Implementation**:
```javascript
function moveTask(taskId, fromColumnId, toColumnId, newIndex) {
  // 1. 元のカラムからタスクを削除
  const fromColumn = columns.find(c => c.id === fromColumnId);
  const taskIndex = fromColumn.tasks.findIndex(t => t.id === taskId);
  const [task] = fromColumn.tasks.splice(taskIndex, 1);

  // 2. 新しいカラムにタスクを挿入
  const toColumn = columns.find(c => c.id === toColumnId);
  toColumn.tasks.splice(newIndex, 0, task);

  // 3. LocalStorageに保存
  _save();
}
```

### 7. 視覚的フィードバックの実装方法

**Decision**: CSSクラスの追加/削除で視覚的フィードバックを制御

**Rationale**:
- CSSとJSの関心分離を維持
- パフォーマンスが良い
- スタイルの変更が容易

**CSS Classes**:
| クラス名 | 用途 | スタイル |
|----------|------|----------|
| `.dragging` | ドラッグ中のタスク | opacity: 0.5 |
| `.drag-over` | ドロップ可能なカラム | 背景色ハイライト |

### 8. 同一位置へのドロップの処理

**Decision**: 移動前後で位置が変わらない場合は何もしない

**Rationale**:
- 無駄な再描画を防止
- LocalStorageへの無駄な書き込みを防止

**Implementation**:
```javascript
// 同じカラム内で同じ位置への移動をスキップ
if (fromColumnId === toColumnId) {
  const currentIndex = fromColumn.tasks.findIndex(t => t.id === taskId);
  if (currentIndex === newIndex || currentIndex === newIndex - 1) {
    return; // 位置変更なし
  }
}
```

### 9. ブラウザ互換性

**Decision**: モダンブラウザのみをサポート（IE非対応）

**Rationale**:
- HTML5 Drag and Drop APIは全モダンブラウザでサポート
- 学習プロジェクトのためレガシーブラウザ対応は不要

**Browser Support**:
| ブラウザ | バージョン | サポート状況 |
|----------|-----------|--------------|
| Chrome | 4+ | ✅ |
| Firefox | 3.5+ | ✅ |
| Safari | 3.1+ | ✅ |
| Edge | 12+ | ✅ |
| IE | 9+ | ⚠️ 対象外 |

### 10. エッジケースの処理

**Decision**: 各エッジケースに対して個別に対処

| エッジケース | 対処方法 |
|--------------|----------|
| 空のカラムへのドロップ | column-tasksコンテナがドロップ領域 |
| 削除ボタンのドラッグ | 削除ボタンにdraggable="false"を設定 |
| ドラッグ中のブラウザフォーカス喪失 | dragendで状態をリセット |
| 高速な連続ドラッグ | 各操作は独立して処理 |

## 結論

Technical Contextに「NEEDS CLARIFICATION」項目はなく、全ての技術的決定が完了した。HTML5 Drag and Drop APIを使用し、イベント委譲パターンに従った実装を行う。
