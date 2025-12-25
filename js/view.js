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

  function createEditUI(task) {
    const container = document.createElement("div");
    container.className = "task-edit-container";

    const input = document.createElement("textarea");
    input.className = "task-edit-input";
    input.value = task.content;
    input.draggable = false;

    const errorMsg = document.createElement("div");
    errorMsg.className = "error-message";
    errorMsg.style.display = "none";

    const buttons = document.createElement("div");
    buttons.className = "task-edit-buttons";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "task-edit-save";
    saveBtn.textContent = "保存";
    saveBtn.draggable = false;

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "task-edit-cancel";
    cancelBtn.textContent = "キャンセル";
    cancelBtn.draggable = false;

    buttons.appendChild(saveBtn);
    buttons.appendChild(cancelBtn);

    container.appendChild(input);
    container.appendChild(errorMsg);
    container.appendChild(buttons);

    return container;
  }

  function showInputError(columnElement, message) {
    if (!columnElement) {
      return;
    }

    const input = columnElement.querySelector(".task-input");
    let errorEl = columnElement.querySelector(".task-input-error");

    if (!errorEl) {
      const inputRow = columnElement.querySelector(".task-input-row");
      if (inputRow) {
        errorEl = document.createElement("div");
        errorEl.className = "task-input-error";
        inputRow.appendChild(errorEl);
      }
    }

    if (input) {
      input.classList.add("has-error");
    }

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("visible");
    }
  }

  function clearInputError(columnElement) {
    if (!columnElement) {
      return;
    }

    const input = columnElement.querySelector(".task-input");
    const errorEl = columnElement.querySelector(".task-input-error");

    if (input) {
      input.classList.remove("has-error");
    }

    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
  }

  function switchToEditMode(cardElement, task) {
    if (!cardElement || !task) {
      return;
    }

    cardElement.classList.add("editing");
    cardElement.draggable = false;

    while (cardElement.firstChild) {
      cardElement.removeChild(cardElement.firstChild);
    }

    const editUI = createEditUI(task);
    cardElement.appendChild(editUI);

    const input = cardElement.querySelector(".task-edit-input");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  function switchToNormalMode(cardElement, task) {
    if (!cardElement || !task) {
      return;
    }

    cardElement.classList.remove("editing");
    cardElement.draggable = true;

    while (cardElement.firstChild) {
      cardElement.removeChild(cardElement.firstChild);
    }

    const content = document.createElement("p");
    content.className = "task-content";
    content.textContent = task.content;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.setAttribute("aria-label", "タスクを削除");
    deleteButton.textContent = "×";
    deleteButton.draggable = false;

    cardElement.appendChild(content);
    cardElement.appendChild(deleteButton);
  }

  function showEditError(cardElement, message) {
    if (!cardElement) {
      return;
    }

    const input = cardElement.querySelector(".task-edit-input");
    const errorEl = cardElement.querySelector(".error-message");

    if (input) {
      input.classList.add("has-error");
    }

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = "block";
    }
  }

  function clearEditError(cardElement) {
    if (!cardElement) {
      return;
    }

    const input = cardElement.querySelector(".task-edit-input");
    const errorEl = cardElement.querySelector(".error-message");

    if (input) {
      input.classList.remove("has-error");
    }

    if (errorEl) {
      errorEl.textContent = "";
      errorEl.style.display = "none";
    }
  }

  return {
    renderBoard: renderBoard,
    createEditUI: createEditUI,
    showInputError: showInputError,
    clearInputError: clearInputError,
    switchToEditMode: switchToEditMode,
    switchToNormalMode: switchToNormalMode,
    showEditError: showEditError,
    clearEditError: clearEditError,
  };
})();
