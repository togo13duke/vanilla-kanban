const View = (function () {
  function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-card";
    card.dataset.taskId = task.id;
    card.draggable = true;

    const content = document.createElement("p");
    content.className = "task-content";
    content.textContent = task.content;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.setAttribute("aria-label", "タスクを削除");
    deleteButton.textContent = "×";
    deleteButton.draggable = false;

    card.appendChild(content);
    card.appendChild(deleteButton);
    return card;
  }

  function createColumn(column) {
    const columnEl = document.createElement("div");
    columnEl.className = "column";
    columnEl.dataset.columnId = column.id;

    const title = document.createElement("h2");
    title.className = "column-title";
    title.textContent = column.title;

    const inputRow = document.createElement("div");
    inputRow.className = "task-input-row";

    const input = document.createElement("input");
    input.className = "task-input";
    input.type = "text";
    input.placeholder = "タスクを追加";

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-btn";
    addButton.textContent = "追加";

    inputRow.appendChild(input);
    inputRow.appendChild(addButton);

    const tasks = document.createElement("div");
    tasks.className = "column-tasks";

    column.tasks.forEach(function (task) {
      const card = createTaskCard(task);
      tasks.appendChild(card);
    });

    columnEl.appendChild(title);
    columnEl.appendChild(inputRow);
    columnEl.appendChild(tasks);

    return columnEl;
  }

  function renderBoard(columns) {
    const board = document.getElementById("board");
    if (!board) {
      return;
    }

    while (board.firstChild) {
      board.removeChild(board.firstChild);
    }

    columns.forEach(function (column) {
      const columnEl = createColumn(column);
      board.appendChild(columnEl);
    });
  }

  return {
    renderBoard: renderBoard,
  };
})();
