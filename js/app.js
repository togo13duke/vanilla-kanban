(function () {
  function renderBoard() {
    View.renderBoard(Store.getColumns());
  }

  function handleAddTask(columnElement) {
    const input = columnElement.querySelector(".task-input");
    if (!input) {
      return;
    }

    const task = Store.addTask(columnElement.dataset.columnId, input.value);
    if (!task) {
      return;
    }

    input.value = "";
    renderBoard();
  }

  function handleDeleteTask(columnElement, taskElement) {
    const columnId = columnElement.dataset.columnId;
    const taskId = taskElement.dataset.taskId;
    if (!columnId || !taskId) {
      return;
    }

    const deleted = Store.deleteTask(columnId, taskId);
    if (deleted) {
      renderBoard();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderBoard();

    const board = document.getElementById("board");
    if (!board) {
      return;
    }

    if (typeof DnD !== "undefined" && typeof DnD.init === "function") {
      DnD.init(renderBoard);
    }

    board.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target.classList.contains("add-btn")) {
        const columnElement = target.closest(".column");
        if (columnElement) {
          handleAddTask(columnElement);
        }
        return;
      }

      if (target.classList.contains("delete-btn")) {
        const columnElement = target.closest(".column");
        const taskElement = target.closest(".task-card");
        if (columnElement && taskElement) {
          handleDeleteTask(columnElement, taskElement);
        }
      }
    });

    board.addEventListener("keydown", function (event) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.classList.contains("task-input") &&
        event.key === "Enter"
      ) {
        const columnElement = target.closest(".column");
        if (columnElement) {
          event.preventDefault();
          handleAddTask(columnElement);
        }
      }
    });
  });
})();
