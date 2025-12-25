(function () {
  // 編集状態（同時に1件のみ）
  let editState = null;

  function isImeComposing(event) {
    if (!event) {
      return false;
    }
    // 日本語IME変換中のEnter/Escapeなどで誤動作しないようにする
    return event.isComposing === true || event.keyCode === 229;
  }

  function findTaskLocation(taskId) {
    const columns = Store.getColumns();
    for (let i = 0; i < columns.length; i += 1) {
      const column = columns[i];
      const task = column.tasks.find(function (item) {
        return item.id === taskId;
      });
      if (task) {
        return { columnId: column.id, task: task };
      }
    }
    return null;
  }

  function isEditUIAlive() {
    if (!editState) {
      return false;
    }

    const input = document.querySelector(
      '.task-card.editing[data-task-id="' +
        editState.taskId +
        '"] .task-edit-input'
    );
    return !!input;
  }

  function captureEditDraft() {
    if (!editState) {
      return;
    }

    const input = document.querySelector(
      '.task-card[data-task-id="' + editState.taskId + '"] .task-edit-input'
    );
    if (input instanceof HTMLTextAreaElement) {
      editState.draftContent = input.value;
    }
  }

  function restoreEditAfterRender() {
    if (!editState) {
      return;
    }

    const location = findTaskLocation(editState.taskId);
    if (!location) {
      editState = null;
      return;
    }

    editState.columnId = location.columnId;

    const cardElement = document.querySelector(
      '.task-card[data-task-id="' + editState.taskId + '"]'
    );
    if (!cardElement) {
      editState = null;
      return;
    }

    const draft =
      typeof editState.draftContent === "string"
        ? editState.draftContent
        : location.task.content;
    View.switchToEditMode(cardElement, { id: location.task.id, content: draft });
  }

  function renderBoard() {
    captureEditDraft();
    View.renderBoard(Store.getColumns());
    restoreEditAfterRender();
  }

  function getTaskById(columnId, taskId) {
    const columns = Store.getColumns();
    const column = columns.find(function (item) {
      return item.id === columnId;
    });
    if (!column) {
      return null;
    }
    return column.tasks.find(function (task) {
      return task.id === taskId;
    });
  }

  function startEdit(columnId, taskId) {
    // 既に編集中の場合は警告して抑止
    if (editState) {
      // UIが既に破棄されている場合（再描画など）は状態をクリアして続行
      if (!isEditUIAlive()) {
        editState = null;
      } else {
      const currentCard = document.querySelector(
        '.task-card[data-task-id="' + editState.taskId + '"]'
      );
      if (currentCard) {
        View.showEditError(currentCard, "保存またはキャンセルしてください");
      }
      return false;
      }
    }

    const task = getTaskById(columnId, taskId);
    if (!task) {
      return false;
    }

    const cardElement = document.querySelector(
      '.task-card[data-task-id="' + taskId + '"]'
    );
    if (!cardElement) {
      return false;
    }

    editState = {
      columnId: columnId,
      taskId: taskId,
      originalContent: task.content,
    };

    View.switchToEditMode(cardElement, task);
    return true;
  }

  function cancelEdit() {
    if (!editState) {
      return;
    }

    const task = getTaskById(editState.columnId, editState.taskId);
    const cardElement = document.querySelector(
      '.task-card[data-task-id="' + editState.taskId + '"]'
    );

    if (cardElement && task) {
      // 元の内容に戻す
      task.content = editState.originalContent;
      View.switchToNormalMode(cardElement, task);
    }

    editState = null;
  }

  function saveEdit() {
    if (!editState) {
      return;
    }

    const cardElement = document.querySelector(
      '.task-card[data-task-id="' + editState.taskId + '"]'
    );
    if (!cardElement) {
      editState = null;
      return;
    }

    const input = cardElement.querySelector(".task-edit-input");
    if (!input) {
      editState = null;
      return;
    }

    const newContent = input.value;
    const result = Store.updateTask(
      editState.columnId,
      editState.taskId,
      newContent
    );

    if (!result.success) {
      View.showEditError(cardElement, result.reason);
      return;
    }

    // 成功時は通常モードに戻す
    View.switchToNormalMode(cardElement, result.task);
    editState = null;
  }

  function handleAddTask(columnElement) {
    const input = columnElement.querySelector(".task-input");
    if (!input) {
      return;
    }

    const result = Store.addTask(columnElement.dataset.columnId, input.value);
    if (!result.success) {
      View.showInputError(columnElement, result.reason);
      return;
    }

    View.clearInputError(columnElement);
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
        return;
      }

      // 編集UI: 保存ボタン
      if (target.classList.contains("task-edit-save")) {
        saveEdit();
        return;
      }

      // 編集UI: キャンセルボタン
      if (target.classList.contains("task-edit-cancel")) {
        cancelEdit();
        return;
      }
    });

    // ダブルクリックで編集開始
    board.addEventListener("dblclick", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      // 削除ボタンやボタン類は対象外
      if (
        target.classList.contains("delete-btn") ||
        target.tagName === "BUTTON"
      ) {
        return;
      }

      // 編集UI内での操作は対象外
      if (
        target.classList.contains("task-edit-input") ||
        target.closest(".task-edit-container")
      ) {
        return;
      }

      const taskCard = target.closest(".task-card");
      if (!taskCard) {
        return;
      }

      // 既に編集中なら何もしない
      if (taskCard.classList.contains("editing")) {
        return;
      }

      const columnElement = taskCard.closest(".column");
      if (!columnElement) {
        return;
      }

      const columnId = columnElement.dataset.columnId;
      const taskId = taskCard.dataset.taskId;
      if (!columnId || !taskId) {
        return;
      }

      startEdit(columnId, taskId);
    });

    board.addEventListener("keydown", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      // タスク追加入力欄: Enterで追加
      if (target.classList.contains("task-input") && event.key === "Enter") {
        if (isImeComposing(event)) {
          return;
        }
        const columnElement = target.closest(".column");
        if (columnElement) {
          event.preventDefault();
          handleAddTask(columnElement);
        }
        return;
      }

      // 編集UI: Enterで保存、Escapeでキャンセル
      if (target.classList.contains("task-edit-input")) {
        if (event.key === "Enter" && !event.shiftKey) {
          if (isImeComposing(event)) {
            return;
          }
          event.preventDefault();
          saveEdit();
          return;
        }
        if (event.key === "Escape") {
          if (isImeComposing(event)) {
            return;
          }
          event.preventDefault();
          cancelEdit();
          return;
        }
      }
    });

    // 入力中にエラー表示を回復
    board.addEventListener("input", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      // タスク追加入力欄: 入力時にエラークリア
      if (target.classList.contains("task-input")) {
        const columnElement = target.closest(".column");
        if (columnElement) {
          View.clearInputError(columnElement);
        }
        return;
      }

      // 編集UI: 入力時にエラークリア
      if (target.classList.contains("task-edit-input")) {
        const cardElement = target.closest(".task-card");
        if (cardElement) {
          View.clearEditError(cardElement);
        }
      }
    });
  });
})();
