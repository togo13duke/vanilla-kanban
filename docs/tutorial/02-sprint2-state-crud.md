# Sprint 2: 状態管理とCRUD操作

## 🎯 このスプリントのゴール

- JavaScriptのモジュールパターンを理解する
- DOM操作の基本をマスターする
- LocalStorageでデータを永続化する
- CRUD操作を実装する

---

## Step 1: モジュールパターン

### 1.1 IIFE（即時実行関数式）

```javascript
const Store = (function () {
  // プライベート変数
  let privateData = [];

  // パブリックAPI
  return {
    publicMethod: function() {
      return privateData;
    }
  };
})();
```

---

## Step 2: Store（データ管理）モジュール

`js/store.js` を作成：

```javascript
const Store = (function () {
  const STORAGE_KEY = "vanilla-kanban";
  const DEFAULT_COLUMNS = [
    { id: "col_default_todo", title: "To Do", tasks: [] },
    { id: "col_default_doing", title: "Doing", tasks: [] },
    { id: "col_default_done", title: "Done", tasks: [] },
  ];

  let columns = [];

  function _load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      columns = DEFAULT_COLUMNS.map(c => ({...c, tasks: []}));
      _save();
      return;
    }
    columns = JSON.parse(raw);
  }

  function _save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }

  function generateId(prefix) {
    return prefix + "_" + Date.now() + Math.random().toString(36).slice(2, 9);
  }

  function addTask(columnId, content) {
    const column = columns.find(c => c.id === columnId);
    if (!column) return { success: false };

    const task = { id: generateId("task"), content: content.trim() };
    column.tasks.push(task);
    _save();
    return { success: true, task: task };
  }

  function deleteTask(columnId, taskId) {
    const column = columns.find(c => c.id === columnId);
    const idx = column.tasks.findIndex(t => t.id === taskId);
    column.tasks.splice(idx, 1);
    _save();
    return true;
  }

  _load();

  return {
    getColumns: () => columns,
    addTask: addTask,
    deleteTask: deleteTask,
  };
})();
```

---

## Step 3: View（DOM操作）モジュール

`js/view.js` を作成：

```javascript
const View = (function () {
  function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-card";
    card.dataset.taskId = task.id;

    const content = document.createElement("p");
    content.className = "task-content";
    content.textContent = task.content; // XSS対策

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";

    card.appendChild(content);
    card.appendChild(deleteBtn);
    return card;
  }

  function renderBoard(columns) {
    const board = document.getElementById("board");
    board.innerHTML = "";

    columns.forEach(col => {
      const columnEl = createColumn(col);
      board.appendChild(columnEl);
    });
  }

  return { renderBoard: renderBoard };
})();
```

---

## Step 4: App（イベント処理）

`js/app.js` でイベントデリゲーション：

```javascript
document.addEventListener("DOMContentLoaded", function () {
  View.renderBoard(Store.getColumns());

  document.getElementById("board").addEventListener("click", function(e) {
    if (e.target.classList.contains("add-btn")) {
      // タスク追加処理
    }
    if (e.target.classList.contains("delete-btn")) {
      // タスク削除処理
    }
  });
});
```

---

## ✅ Sprint 2 チェックリスト

- [ ] Storeモジュールを作成した
- [ ] LocalStorageで永続化できた
- [ ] イベントデリゲーションを理解した

[Sprint 3へ進む](./03-sprint3-drag-drop.md)
