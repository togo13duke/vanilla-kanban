const Store = (function () {
  const STORAGE_KEY = "vanilla-kanban";
  const TASK_CONTENT_MIN_LENGTH = 1;
  const TASK_CONTENT_MAX_LENGTH = 200;
  const DEFAULT_COLUMNS = [
    { id: "col_default_todo", title: "To Do", tasks: [] },
    { id: "col_default_doing", title: "Doing", tasks: [] },
    { id: "col_default_done", title: "Done", tasks: [] },
  ];

  let columns = [];

  function _cloneDefaultColumns() {
    return DEFAULT_COLUMNS.map(function (column) {
      return { id: column.id, title: column.title, tasks: [] };
    });
  }

  function _load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      columns = _cloneDefaultColumns();
      _save();
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        columns = _cloneDefaultColumns();
        _save();
        return;
      }
      columns = parsed;
    } catch (error) {
      columns = _cloneDefaultColumns();
      _save();
    }
  }

  function _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    } catch (error) {
      if (
        error &&
        (error.name === "QuotaExceededError" ||
          error.name === "NS_ERROR_DOM_QUOTA_REACHED")
      ) {
        console.error("LocalStorage quota exceeded");
      } else {
        console.error("LocalStorage save failed", error);
      }
    }
  }

  function generateId(prefix) {
    return prefix + "_" + Date.now() + Math.random().toString(36).slice(2, 9);
  }

  function validateTaskContent(content) {
    if (typeof content !== "string") {
      return { valid: false, reason: "内容を入力してください" };
    }

    const trimmed = content.trim();

    if (trimmed.length < TASK_CONTENT_MIN_LENGTH) {
      return { valid: false, reason: "内容を入力してください" };
    }

    if (trimmed.length > TASK_CONTENT_MAX_LENGTH) {
      return {
        valid: false,
        reason: "内容は" + TASK_CONTENT_MAX_LENGTH + "文字以内で入力してください",
      };
    }

    return { valid: true, trimmed: trimmed };
  }

  function getColumns() {
    return columns;
  }

  function addTask(columnId, content) {
    const validation = validateTaskContent(content);
    if (!validation.valid) {
      return { success: false, reason: validation.reason };
    }

    const column = columns.find(function (item) {
      return item.id === columnId;
    });

    if (!column) {
      return { success: false, reason: "カラムが見つかりません" };
    }

    const task = {
      id: generateId("task"),
      content: validation.trimmed,
    };

    column.tasks.push(task);
    _save();
    return { success: true, task: task };
  }

  function updateTask(columnId, taskId, content) {
    const validation = validateTaskContent(content);
    if (!validation.valid) {
      return { success: false, reason: validation.reason };
    }

    const column = columns.find(function (item) {
      return item.id === columnId;
    });

    if (!column) {
      return { success: false, reason: "カラムが見つかりません" };
    }

    const task = column.tasks.find(function (item) {
      return item.id === taskId;
    });

    if (!task) {
      return { success: false, reason: "タスクが見つかりません" };
    }

    task.content = validation.trimmed;
    _save();
    return { success: true, task: task };
  }

  function deleteTask(columnId, taskId) {
    const column = columns.find(function (item) {
      return item.id === columnId;
    });

    if (!column) {
      return false;
    }

    const index = column.tasks.findIndex(function (task) {
      return task.id === taskId;
    });

    if (index === -1) {
      return false;
    }

    column.tasks.splice(index, 1);
    _save();
    return true;
  }

  function moveTask(taskId, fromColumnId, toColumnId, newIndex) {
    if (!taskId || !fromColumnId || !toColumnId) {
      return false;
    }

    if (typeof newIndex !== "number" || Number.isNaN(newIndex)) {
      return false;
    }

    const fromColumn = columns.find(function (item) {
      return item.id === fromColumnId;
    });

    if (!fromColumn) {
      return false;
    }

    const taskIndex = fromColumn.tasks.findIndex(function (task) {
      return task.id === taskId;
    });

    if (taskIndex === -1) {
      return false;
    }

    const toColumn = columns.find(function (item) {
      return item.id === toColumnId;
    });

    if (!toColumn) {
      return false;
    }

    let insertionIndex = newIndex;
    if (insertionIndex < 0) {
      insertionIndex = 0;
    }
    if (insertionIndex > toColumn.tasks.length) {
      insertionIndex = toColumn.tasks.length;
    }

    if (fromColumnId === toColumnId && insertionIndex === taskIndex) {
      return false;
    }

    const movedTask = fromColumn.tasks.splice(taskIndex, 1)[0];
    if (!movedTask) {
      return false;
    }

    toColumn.tasks.splice(insertionIndex, 0, movedTask);
    _save();
    return true;
  }

  _load();

  return {
    getColumns: getColumns,
    addTask: addTask,
    updateTask: updateTask,
    deleteTask: deleteTask,
    moveTask: moveTask,
  };
})();
