# Sprint 3: ドラッグ＆ドロップ

## 🎯 このスプリントのゴール

- HTML Drag and Drop APIを理解する
- ドラッグ状態の管理方法を学ぶ
- タスクをカラム間で移動できるようにする

---

## Step 1: Drag and Drop APIの基本

### 1.1 ドラッグ関連イベント

| イベント | 発火タイミング |
|----------|----------------|
| `dragstart` | ドラッグ開始時 |
| `drag` | ドラッグ中（連続発火） |
| `dragend` | ドラッグ終了時 |
| `dragenter` | ドロップ可能エリアに入った時 |
| `dragover` | ドロップ可能エリア上にいる時 |
| `dragleave` | ドロップ可能エリアから出た時 |
| `drop` | ドロップした時 |

### 1.2 基本的な使い方

```html
<!-- draggable属性でドラッグ可能にする -->
<div draggable="true">ドラッグできる要素</div>
```

```javascript
element.addEventListener("dragstart", function(e) {
  // ドラッグするデータを設定
  e.dataTransfer.setData("text/plain", JSON.stringify(data));
});

dropZone.addEventListener("dragover", function(e) {
  // ドロップを許可するにはデフォルト動作を無効化
  e.preventDefault();
});

dropZone.addEventListener("drop", function(e) {
  e.preventDefault();
  const data = JSON.parse(e.dataTransfer.getData("text/plain"));
  // ドロップ処理
});
```

---

## Step 2: DnDモジュールの作成

`js/dnd.js` を作成：

```javascript
const DnD = (function () {
  let dragState = null;
  let boardElement = null;

  // ドラッグ開始
  function handleDragStart(event) {
    const card = event.target.closest(".task-card");
    if (!card) return;

    // 編集中はドラッグ禁止
    if (card.classList.contains("editing")) {
      event.preventDefault();
      return;
    }

    const column = card.closest(".column");
    const taskId = card.dataset.taskId;
    const fromColumnId = column.dataset.columnId;

    // ドラッグ状態を保存
    dragState = {
      taskId: taskId,
      fromColumnId: fromColumnId,
    };

    card.classList.add("dragging");

    // データを設定
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain",
      JSON.stringify({ taskId, fromColumnId })
    );
  }

  // ドラッグ終了
  function handleDragEnd(event) {
    const card = event.target.closest(".task-card");
    if (card) {
      card.classList.remove("dragging");
    }
    resetDragState();
  }

  // ドロップを許可
  function handleDragOver(event) {
    const columnTasks = event.target.closest(".column-tasks");
    if (!columnTasks) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }

  // ドロップ位置のハイライト
  function handleDragEnter(event) {
    const columnTasks = event.target.closest(".column-tasks");
    if (columnTasks) {
      columnTasks.classList.add("drag-over");
    }
  }

  function handleDragLeave(event) {
    const columnTasks = event.target.closest(".column-tasks");
    if (!columnTasks) return;

    // 子要素への移動では解除しない
    if (columnTasks.contains(event.relatedTarget)) return;

    columnTasks.classList.remove("drag-over");
  }

  // ドロップ処理
  function handleDrop(event) {
    event.preventDefault();

    const columnTasks = event.target.closest(".column-tasks");
    const column = columnTasks.closest(".column");
    const toColumnId = column.dataset.columnId;

    // ドロップ位置を計算
    const dropIndex = getDropIndex(columnTasks, event.clientY);

    // データを移動
    Store.moveTask(dragState.taskId, dragState.fromColumnId,
                   toColumnId, dropIndex);

    resetDragState();
    renderCallback();
  }

  // ドロップ位置の計算
  function getDropIndex(container, clientY) {
    const cards = container.querySelectorAll(".task-card:not(.dragging)");

    for (let i = 0; i < cards.length; i++) {
      const rect = cards[i].getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      if (clientY < centerY) {
        return i;
      }
    }
    return cards.length;
  }

  function resetDragState() {
    dragState = null;
    document.querySelectorAll(".drag-over")
      .forEach(el => el.classList.remove("drag-over"));
  }

  let renderCallback = null;

  function init(callback) {
    renderCallback = callback;
    boardElement = document.getElementById("board");

    boardElement.addEventListener("dragstart", handleDragStart);
    boardElement.addEventListener("dragend", handleDragEnd);
    boardElement.addEventListener("dragover", handleDragOver);
    boardElement.addEventListener("dragenter", handleDragEnter);
    boardElement.addEventListener("dragleave", handleDragLeave);
    boardElement.addEventListener("drop", handleDrop);
  }

  return { init: init };
})();
```

---

## Step 3: Storeにmoveタスク関数を追加

```javascript
function moveTask(taskId, fromColumnId, toColumnId, newIndex) {
  const fromColumn = columns.find(c => c.id === fromColumnId);
  const toColumn = columns.find(c => c.id === toColumnId);

  // 元のカラムからタスクを削除
  const taskIndex = fromColumn.tasks.findIndex(t => t.id === taskId);
  const [task] = fromColumn.tasks.splice(taskIndex, 1);

  // 新しいカラムにタスクを挿入
  toColumn.tasks.splice(newIndex, 0, task);

  _save();
  return true;
}
```

---

## Step 4: ドラッグ中のスタイル

```css
.task-card.dragging {
  opacity: 0.6;
  cursor: grabbing;
  transform: scale(1.02);
  box-shadow: var(--shadow-lg);
}

.column-tasks.drag-over {
  background-color: rgba(99, 102, 241, 0.05);
  border-radius: var(--border-radius-sm);
  outline: 2px dashed rgba(99, 102, 241, 0.3);
}
```

---

## ✅ Sprint 3 チェックリスト

- [ ] Drag and Drop APIを理解した
- [ ] ドラッグ状態の管理ができた
- [ ] タスクをカラム間で移動できた

[Sprint 4へ進む](./04-sprint4-refactoring.md)
