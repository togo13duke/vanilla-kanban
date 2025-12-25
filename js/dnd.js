const DnD = (function () {
  let dragState = null;
  let renderCallback = null;
  let boardElement = null;
  let initialized = false;

  function getColumnTasksElement(target) {
    if (!(target instanceof HTMLElement)) {
      return null;
    }
    return target.closest(".column-tasks");
  }

  function getDragData(event) {
    if (dragState && dragState.taskId && dragState.fromColumnId) {
      return {
        taskId: dragState.taskId,
        fromColumnId: dragState.fromColumnId,
      };
    }

    if (!event.dataTransfer) {
      return null;
    }

    const raw = event.dataTransfer.getData("text/plain");
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.taskId || !parsed.fromColumnId) {
        return null;
      }
      return {
        taskId: parsed.taskId,
        fromColumnId: parsed.fromColumnId,
      };
    } catch (error) {
      return null;
    }
  }

  function getDropIndex(columnTasksElement, clientY) {
    const cards = columnTasksElement.querySelectorAll(
      ".task-card:not(.dragging)"
    );

    for (let i = 0; i < cards.length; i += 1) {
      const rect = cards[i].getBoundingClientRect();
      const cardCenterY = rect.top + rect.height / 2;
      if (clientY < cardCenterY) {
        return i;
      }
    }

    return cards.length;
  }

  function clearDragOver() {
    if (!boardElement) {
      return;
    }

    const highlighted = boardElement.querySelectorAll(
      ".column-tasks.drag-over"
    );
    highlighted.forEach(function (element) {
      element.classList.remove("drag-over");
    });
  }

  function clearDragging() {
    if (!boardElement) {
      return;
    }

    const draggingCards = boardElement.querySelectorAll(".task-card.dragging");
    draggingCards.forEach(function (element) {
      element.classList.remove("dragging");
    });
  }

  function resetDragState() {
    dragState = null;
    clearDragOver();
    clearDragging();
  }

  function handleDragStart(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const card = target.closest(".task-card");
    if (!card) {
      return;
    }

    // 編集中のカードはドラッグ抑止
    if (card.classList.contains("editing")) {
      event.preventDefault();
      return;
    }

    // 編集UI内の要素（input/textarea/button）からのドラッグ抑止
    if (
      target.classList.contains("task-edit-input") ||
      target.classList.contains("task-edit-save") ||
      target.classList.contains("task-edit-cancel")
    ) {
      event.preventDefault();
      return;
    }

    const column = card.closest(".column");
    if (!column) {
      return;
    }

    const taskId = card.dataset.taskId;
    const fromColumnId = column.dataset.columnId;
    if (!taskId || !fromColumnId) {
      return;
    }

    const fromColumn = Store.getColumns().find(function (item) {
      return item.id === fromColumnId;
    });
    const fromIndex = fromColumn
      ? fromColumn.tasks.findIndex(function (task) {
          return task.id === taskId;
        })
      : -1;

    dragState = {
      taskId: taskId,
      fromColumnId: fromColumnId,
      fromIndex: fromIndex,
    };

    card.classList.add("dragging");

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData(
        "text/plain",
        JSON.stringify({ taskId: taskId, fromColumnId: fromColumnId })
      );
    }
  }

  function handleDragEnd(event) {
    const target = event.target;
    if (target instanceof HTMLElement) {
      const card = target.closest(".task-card");
      if (card) {
        card.classList.remove("dragging");
      }
    }

    resetDragState();
  }

  function handleDragOver(event) {
    const columnTasks = getColumnTasksElement(event.target);
    if (!columnTasks) {
      return;
    }

    event.preventDefault();

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = "move";
    }
  }

  function handleDragEnter(event) {
    const columnTasks = getColumnTasksElement(event.target);
    if (!columnTasks) {
      return;
    }

    columnTasks.classList.add("drag-over");
  }

  function handleDragLeave(event) {
    const columnTasks = getColumnTasksElement(event.target);
    if (!columnTasks) {
      return;
    }

    const related = event.relatedTarget;
    if (related instanceof HTMLElement && columnTasks.contains(related)) {
      return;
    }

    columnTasks.classList.remove("drag-over");
  }

  function handleDrop(event) {
    const columnTasks = getColumnTasksElement(event.target);
    if (!columnTasks) {
      return;
    }

    event.preventDefault();

    const column = columnTasks.closest(".column");
    if (!column) {
      resetDragState();
      return;
    }

    const toColumnId = column.dataset.columnId;
    if (!toColumnId) {
      resetDragState();
      return;
    }

    const dragData = getDragData(event);
    if (!dragData) {
      resetDragState();
      return;
    }

    const dropIndex = getDropIndex(columnTasks, event.clientY);
    const moved = Store.moveTask(
      dragData.taskId,
      dragData.fromColumnId,
      toColumnId,
      dropIndex
    );

    resetDragState();

    if (moved && typeof renderCallback === "function") {
      renderCallback();
    }
  }

  function init(callback) {
    renderCallback = callback;
    if (initialized) {
      return;
    }

    boardElement = document.getElementById("board");
    if (!boardElement) {
      return;
    }

    boardElement.addEventListener("dragstart", handleDragStart);
    boardElement.addEventListener("dragend", handleDragEnd);
    boardElement.addEventListener("dragover", handleDragOver);
    boardElement.addEventListener("dragenter", handleDragEnter);
    boardElement.addEventListener("dragleave", handleDragLeave);
    boardElement.addEventListener("drop", handleDrop);
    window.addEventListener("blur", resetDragState);

    initialized = true;
  }

  return {
    init: init,
  };
})();
