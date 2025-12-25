# Data Model: ドラッグ＆ドロップ (DnD) の実装

**Date**: 2025-12-25
**Feature**: 003-drag-drop

## 既存データモデル（変更なし）

### Column（カラム）

LocalStorageに保存されるカラムデータ。Sprint 1, 2で定義済み。

```javascript
{
  "id": "col_[timestamp][random]",  // 例: "col_default_todo"
  "title": "To Do",                  // カラム名
  "tasks": [Task]                    // タスク配列（順序が表示順序）
}
```

### Task（タスク）

カラムに所属するタスクデータ。Sprint 1, 2で定義済み。

```javascript
{
  "id": "task_[timestamp][random]",  // 例: "task_1735099200000abc123"
  "content": "タスクの内容"           // タスクテキスト
}
```

## 新規データモデル

### DragState（ドラッグ状態）

ドラッグ操作中の一時的な状態を保持するオブジェクト。メモリ上のみで管理し、LocalStorageには保存しない。

```javascript
{
  "taskId": "task_...",       // ドラッグ中のタスクID
  "fromColumnId": "col_...",  // ドラッグ元のカラムID
  "fromIndex": 0              // ドラッグ元の配列インデックス
}
```

**ライフサイクル**:
- `dragstart`: DragStateを作成
- `drop`: DragStateを使用してデータ移動
- `dragend`: DragStateをクリア（null）

**保存場所**: `dnd.js`モジュール内のプライベート変数

## Store API拡張

### moveTask(taskId, fromColumnId, toColumnId, newIndex)

タスクを別のカラムまたは同じカラム内の別の位置に移動する。

**Parameters**:
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| taskId | string | 移動するタスクのID |
| fromColumnId | string | 移動元カラムのID |
| toColumnId | string | 移動先カラムのID |
| newIndex | number | 移動先の配列インデックス |

**Returns**: `boolean` - 移動が成功したかどうか

**Behavior**:
1. fromColumnIdのカラムを検索
2. taskIdのタスクを検索して削除
3. toColumnIdのカラムを検索
4. newIndexの位置にタスクを挿入
5. LocalStorageに保存
6. 成功時true、失敗時falseを返却

**Edge Cases**:
- 同一カラム内で同じ位置への移動 → 何もしない（false）
- 存在しないカラムID → false
- 存在しないタスクID → false

## DOM属性

### タスクカード要素

```html
<div class="task-card"
     data-task-id="task_..."
     draggable="true">
  ...
</div>
```

| 属性 | 値 | 用途 |
|------|-----|------|
| data-task-id | タスクID | DnDイベントでタスクを識別 |
| draggable | "true" | ドラッグ可能にする |

### カラム要素

```html
<div class="column"
     data-column-id="col_...">
  ...
  <div class="column-tasks">
    <!-- タスクカードのコンテナ、ドロップ領域 -->
  </div>
</div>
```

| 属性 | 値 | 用途 |
|------|-----|------|
| data-column-id | カラムID | DnDイベントでカラムを識別 |

## CSSクラス（視覚的フィードバック用）

| クラス名 | 対象要素 | 付与タイミング | スタイル |
|----------|----------|----------------|----------|
| .dragging | .task-card | dragstart → dragend | opacity: 0.5 |
| .drag-over | .column-tasks | dragenter → dragleave/drop | 背景色ハイライト |

## 状態遷移図

```
                    ┌─────────────────────────────────┐
                    │           Idle State            │
                    │   DragState: null               │
                    │   CSSクラス: なし               │
                    └───────────────┬─────────────────┘
                                    │
                              dragstart
                                    │
                                    ▼
                    ┌─────────────────────────────────┐
                    │         Dragging State          │
                    │   DragState: { taskId, ... }    │
                    │   CSSクラス: .dragging          │
                    └───────────────┬─────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
              dragenter        dragover          drop
                    │               │               │
                    ▼               ▼               ▼
              ┌─────────┐    ┌─────────┐    ┌─────────────┐
              │ 追加:   │    │ 位置   │    │ Store.move │
              │.drag-over│    │ 計算   │    │ Task()     │
              └─────────┘    └─────────┘    └──────┬──────┘
                    │               │              │
              dragleave             │       renderBoard()
                    │               │              │
                    ▼               │              ▼
              ┌─────────┐           │      ┌─────────────┐
              │ 削除:   │           │      │ DOM更新   │
              │.drag-over│           │      └─────────────┘
              └─────────┘           │              │
                    │               │              │
                    └───────────────┴──────────────┘
                                    │
                                dragend
                                    │
                                    ▼
                    ┌─────────────────────────────────┐
                    │           Idle State            │
                    │   DragState: null               │
                    │   CSSクラス: なし（クリア済み） │
                    └─────────────────────────────────┘
```
