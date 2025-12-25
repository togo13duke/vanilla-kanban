const View = (function () {
  function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-card";
    card.dataset.taskId = task.id;
    card.textContent = task.content;
    return card;
  }

  function createColumn(column) {
    const columnEl = document.createElement("div");
    columnEl.className = "column";
    columnEl.dataset.columnId = column.id;

    const title = document.createElement("h2");
    title.className = "column-title";
    title.textContent = column.title;

    const tasks = document.createElement("div");
    tasks.className = "column-tasks";

    column.tasks.forEach(function (task) {
      const card = createTaskCard(task);
      tasks.appendChild(card);
    });

    columnEl.appendChild(title);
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
