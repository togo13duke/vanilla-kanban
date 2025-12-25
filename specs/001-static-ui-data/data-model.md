# Data Model: 静的UIの構築とデータ構造の定義

**Feature**: 001-static-ui-data
**Date**: 2025-12-25

## エンティティ一覧

| エンティティ | 説明 | 関連 |
|-------------|------|------|
| Column | タスクをグループ化するカラム | 複数のTaskを所有 |
| Task | 個別の作業項目 | 1つのColumnに所属 |

---

## Column（カラム）

### 概要
カンバンボードの縦列。タスクをステータスや作業フェーズごとにグループ化する。

### フィールド

| フィールド | 型 | 必須 | 説明 |
|-----------|-----|------|------|
| id | string | ✓ | 一意識別子（形式: `col_[timestamp][random]`） |
| title | string | ✓ | カラムの表示タイトル |
| tasks | Task[] | ✓ | 所属するタスクの配列（順序付き） |

### バリデーションルール

| ルール | 条件 |
|-------|------|
| ID形式 | `col_`プレフィックス + 数字 + 英数字 |
| タイトル | 空文字不可、1〜50文字 |
| タスク配列 | 空配列許可（カラムにタスクがない状態） |

### 状態遷移

Sprint 1では状態遷移なし（読み取り専用のダミーデータ表示）

---

## Task（タスク）

### 概要
ユーザーが作成・管理する個別の作業項目。

### フィールド

| フィールド | 型 | 必須 | 説明 |
|-----------|-----|------|------|
| id | string | ✓ | 一意識別子（形式: `task_[timestamp][random]`） |
| content | string | ✓ | タスクの内容テキスト |

### バリデーションルール

| ルール | 条件 |
|-------|------|
| ID形式 | `task_`プレフィックス + 数字 + 英数字 |
| コンテンツ | 空文字不可、1〜500文字 |

### 状態遷移

Sprint 1では状態遷移なし（読み取り専用のダミーデータ表示）

---

## データ構造（JavaScript）

### 型定義（参考用）

```javascript
/**
 * @typedef {Object} Task
 * @property {string} id - 一意識別子
 * @property {string} content - タスク内容
 */

/**
 * @typedef {Object} Column
 * @property {string} id - 一意識別子
 * @property {string} title - カラムタイトル
 * @property {Task[]} tasks - タスク配列
 */

/**
 * @typedef {Column[]} Board
 */
```

### サンプルデータ

```javascript
const dummyData = [
  {
    id: "col_1735123456789abc",
    title: "To Do",
    tasks: [
      { id: "task_1735123456789def", content: "要件定義を書く" },
      { id: "task_1735123456790ghi", content: "画面設計を作成する" }
    ]
  },
  {
    id: "col_1735123456791jkl",
    title: "Doing",
    tasks: [
      { id: "task_1735123456792mno", content: "HTMLの基本構造を作成" }
    ]
  },
  {
    id: "col_1735123456793pqr",
    title: "Done",
    tasks: [
      { id: "task_1735123456794stu", content: "プロジェクトの初期設定" },
      { id: "task_1735123456795vwx", content: "READMEを作成" }
    ]
  }
];
```

---

## LocalStorageスキーマ（Sprint 2で使用）

### キー名
`vanilla-kanban`

### 形式
```json
{
  "version": 1,
  "columns": [
    {
      "id": "col_xxx",
      "title": "To Do",
      "tasks": [
        { "id": "task_xxx", "content": "タスク内容" }
      ]
    }
  ]
}
```

### マイグレーション
Sprint 1ではLocalStorageを使用しないため、マイグレーションは不要。

---

## DOM構造との対応

| データ | DOM要素 | data属性 |
|--------|---------|---------|
| Column.id | div.column | data-column-id |
| Column.title | h2.column-title | - |
| Column.tasks | div.column-tasks | - |
| Task.id | div.task-card | data-task-id |
| Task.content | div.task-card (textContent) | - |

---

## 将来の拡張（参考）

Sprint 2以降で追加予定のフィールド：

| エンティティ | フィールド | Sprint |
|-------------|-----------|--------|
| Task | createdAt | 2 |
| Task | updatedAt | 2 |
| Column | color | 4 |
| Task | dueDate | 4 |
| Task | priority | 4 |

※Sprint 1では実装しない
