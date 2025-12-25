const Store = (function () {
  const STORAGE_KEY = "vanilla-kanban";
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

  function getColumns() {
    return columns;
  }

  function addTask(columnId, content) {
    const trimmedContent = content.trim();
    if (!trimmedContent) {
      return null;
    }

    const column = columns.find(function (item) {
      return item.id === columnId;
    });

    if (!column) {
      return null;
    }

    const task = {
      id: generateId("task"),
      content: trimmedContent,
    };

    column.tasks.push(task);
    _save();
    return task;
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

  _load();

  return {
    getColumns: getColumns,
    addTask: addTask,
    deleteTask: deleteTask,
  };
})();
