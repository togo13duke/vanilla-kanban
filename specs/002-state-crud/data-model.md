# Data Model: 状態管理とCRUD操作の実装

**Feature**: 002-state-crud
**Date**: 2025-12-25

## エンティティ定義

### Column（カラム）

タスクをグループ化するコンテナ。

| フィールド | 型 | 必須 | 説明 |
|-----------|------|------|------|
| id | string | ✓ | 一意識別子（形式: `col_[timestamp][random]`） |
| title | string | ✓ | カラムのタイトル（例: "To Do", "Doing", "Done"） |
| tasks | Task[] | ✓ | カラムに属するタスクの配列（順序が表示順序を決定） |

**バリデーションルール**:
- idは空文字列不可
- titleは空文字列不可
- tasksは空配列可（タスクが0件のカラム）

### Task（タスク）

個別の作業項目。

| フィールド | 型 | 必須 | 説明 |
|-----------|------|------|------|
| id | string | ✓ | 一意識別子（形式: `task_[timestamp][random]`） |
| content | string | ✓ | タスクの内容（テキスト） |

**バリデーションルール**:
- idは空文字列不可
- contentはtrim()後に空文字列不可
- contentの最大長は制限なし（LocalStorage容量が実質的な上限）

## リレーションシップ

```
Board (1) ─── (N) Column (1) ─── (N) Task
```

- Boardは複数のColumnを持つ（配列順序が表示順序）
- Columnは複数のTaskを持つ（配列順序が表示順序）
- Taskは1つのColumnにのみ属する

## データスキーマ（LocalStorage）

**キー**: `vanilla-kanban`

**値の形式**:
```json
[
  {
    "id": "col_1735123456789abc",
    "title": "To Do",
    "tasks": [
      { "id": "task_1735123456789def", "content": "タスク内容" }
    ]
  },
  {
    "id": "col_1735123456791jkl",
    "title": "Doing",
    "tasks": []
  },
  {
    "id": "col_1735123456793pqr",
    "title": "Done",
    "tasks": [
      { "id": "task_1735123456794stu", "content": "完了したタスク" }
    ]
  }
]
```

## デフォルトデータ

LocalStorageにデータがない場合（初回アクセス時）に使用するデフォルトカラム構成:

```javascript
const DEFAULT_COLUMNS = [
  { id: 'col_default_todo', title: 'To Do', tasks: [] },
  { id: 'col_default_doing', title: 'Doing', tasks: [] },
  { id: 'col_default_done', title: 'Done', tasks: [] }
];
```

## Store モジュール インターフェース

### 公開メソッド

| メソッド | 引数 | 戻り値 | 説明 |
|---------|------|--------|------|
| getColumns() | なし | Column[] | 全カラムを取得 |
| addTask(columnId, content) | columnId: string, content: string | Task \| null | タスクを追加（バリデーション失敗時はnull） |
| deleteTask(columnId, taskId) | columnId: string, taskId: string | boolean | タスクを削除（成功時true） |

### 内部メソッド

| メソッド | 説明 |
|---------|------|
| _load() | LocalStorageからデータを読み込み |
| _save() | LocalStorageにデータを保存 |
| _generateId(prefix) | 一意IDを生成 |

## 状態遷移

### タスク追加フロー

```
[ユーザー入力] → [バリデーション] → [ID生成] → [配列にpush] → [DOM更新] → [LocalStorage保存]
                      ↓ (失敗)
                 [何もしない]
```

### タスク削除フロー

```
[削除ボタンクリック] → [対象タスク検索] → [配列からsplice] → [DOM更新] → [LocalStorage保存]
                              ↓ (見つからない)
                         [何もしない]
```
