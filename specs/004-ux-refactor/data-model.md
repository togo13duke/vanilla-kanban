# Data Model: Sprint 4 リファクタリングとUX改善（入力バリデーション／タスク編集）

**Date**: 2025-12-25  
**Feature**: 004-ux-refactor

## 既存データモデル（永続化）

LocalStorage（キー: `vanilla-kanban`）にはカラム配列をJSONで保存する。配列の順序が表示順序となる。

### Column（カラム）

```javascript
{
  "id": "col_...",
  "title": "To Do",
  "tasks": [Task]
}
```

### Task（タスク）

```javascript
{
  "id": "task_...",
  "content": "タスク内容"
}
```

## 追加ルール（検証）

タスク内容（`content`）は追加・編集共通で以下を満たす必要がある：

- `trim()` 後に空でない（最小1文字）
- `trim()` 後の長さが 200 文字以下

## 新規（非永続）UI状態

### EditState（編集状態）

編集モード中のみ使用する一時的な状態。LocalStorageには保存しない。

```javascript
{
  "isEditing": true,
  "columnId": "col_...",
  "taskId": "task_...",
  "originalContent": "元の内容",
  "draftContent": "入力中の内容",
  "errorMessage": "バリデーションエラー（任意）"
}
```

**ライフサイクル**:
- 編集開始（dblclick）: EditState作成
- 保存成功: EditState破棄（再描画で通常表示へ）
- キャンセル: EditState破棄（通常表示へ）

## Store API（拡張方針）

既存: `addTask`, `deleteTask`, `moveTask` に加え、編集更新のためのAPIを追加する。

### updateTask(columnId, taskId, content)

**Purpose**: 指定したタスクの内容を更新して永続化する

**Parameters**:
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| columnId | string | タスクが所属するカラムID |
| taskId | string | 対象タスクID |
| content | string | 更新後の内容（ユーザー入力） |

**Returns（例）**:
- 成功時: 更新が行われたことが分かる値
- 失敗時: バリデーション失敗／対象不在が分かる値（理由がUIに返せることが望ましい）

**Behavior**:
1. contentを正規化（trim）
2. バリデーション（空／長すぎる）を判定
3. columnIdとtaskIdから対象を特定
4. `task.content` を更新
5. LocalStorageへ保存

## DOM属性（識別）

既存の識別は継続する：

- `.task-card` に `data-task-id`
- `.column` に `data-column-id`

編集時のUI要素はクラス名で識別できるようにする（例: `.task-edit-input`, `.task-edit-save`, `.task-edit-cancel` など）。

