# Sprint 4: リファクタリングとUX改善

## 🎯 このスプリントのゴール

- 入力バリデーションを実装する
- タスク編集機能を追加する
- エラー表示のUXを改善する
- IME対応（日本語入力）を行う

---

## Step 1: 入力バリデーション

### 1.1 バリデーション関数

```javascript
function validateTaskContent(content) {
  if (typeof content !== "string") {
    return { valid: false, reason: "内容を入力してください" };
  }

  const trimmed = content.trim();

  if (trimmed.length < 1) {
    return { valid: false, reason: "内容を入力してください" };
  }

  if (trimmed.length > 200) {
    return { valid: false, reason: "200文字以内で入力してください" };
  }

  return { valid: true, trimmed: trimmed };
}
```

### 1.2 エラー表示のスタイル

```css
.task-input.has-error {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
  animation: shake 0.4s cubic-bezier(.36, .07, .19, .97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.error-message {
  color: var(--color-danger);
  font-size: 12px;
  margin-top: 4px;
}
```

---

## Step 2: タスク編集機能

### 2.1 編集モードの切り替え

ダブルクリックで編集モードに切り替え：

```javascript
board.addEventListener("dblclick", function (event) {
  const taskCard = event.target.closest(".task-card");
  if (!taskCard) return;

  // 既に編集中なら何もしない
  if (taskCard.classList.contains("editing")) return;

  startEdit(columnId, taskId);
});
```

### 2.2 編集UIの生成

```javascript
function createEditUI(task) {
  const container = document.createElement("div");
  container.className = "task-edit-container";

  const input = document.createElement("textarea");
  input.className = "task-edit-input";
  input.value = task.content;

  const buttons = document.createElement("div");
  buttons.className = "task-edit-buttons";

  const saveBtn = document.createElement("button");
  saveBtn.className = "task-edit-save";
  saveBtn.textContent = "保存";

  const cancelBtn = document.createElement("button");
  cancelBtn.className = "task-edit-cancel";
  cancelBtn.textContent = "キャンセル";

  buttons.appendChild(saveBtn);
  buttons.appendChild(cancelBtn);
  container.appendChild(input);
  container.appendChild(buttons);

  return container;
}
```

### 2.3 編集モードのスタイル

```css
.task-card.editing {
  padding: 0;
  box-shadow: none;
  background: transparent;
  cursor: default;
}

.task-edit-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: 12px;
  background: #fff;
  border-radius: var(--border-radius-sm);
  box-shadow: 0 0 0 2px var(--color-accent);
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.task-edit-input {
  width: 100%;
  padding: 8px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  min-height: 80px;
  resize: vertical;
}
```

---

## Step 3: IME対応（日本語入力）

日本語入力中のEnterキーで誤って確定しないようにする：

```javascript
function isImeComposing(event) {
  // 日本語IME変換中はtrueを返す
  return event.isComposing === true || event.keyCode === 229;
}

board.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    // IME変換中は処理しない
    if (isImeComposing(event)) {
      return;
    }
    // Enter処理
  }
});
```

### 📚 学習ポイント

| プロパティ | 説明 |
|------------|------|
| `event.isComposing` | IME変換中かどうか |
| `event.keyCode === 229` | 古いブラウザ対応 |

---

## Step 4: 編集状態の管理

同時に複数のタスクを編集できないようにする：

```javascript
let editState = null; // 編集中のタスク情報

function startEdit(columnId, taskId) {
  // 既に編集中なら警告
  if (editState) {
    View.showEditError(currentCard, "保存またはキャンセルしてください");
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
  if (!editState) return;

  // 元の内容に戻す
  View.switchToNormalMode(cardElement, { content: editState.originalContent });
  editState = null;
}

function saveEdit() {
  if (!editState) return;

  const result = Store.updateTask(editState.columnId, editState.taskId, newContent);

  if (!result.success) {
    View.showEditError(cardElement, result.reason);
    return;
  }

  View.switchToNormalMode(cardElement, result.task);
  editState = null;
}
```

---

## Step 5: キーボードショートカット

```javascript
board.addEventListener("keydown", function (event) {
  if (event.target.classList.contains("task-edit-input")) {
    // Enter: 保存
    if (event.key === "Enter" && !event.shiftKey) {
      if (isImeComposing(event)) return;
      event.preventDefault();
      saveEdit();
      return;
    }

    // Escape: キャンセル
    if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
      return;
    }
  }
});
```

---

## ✅ Sprint 4 チェックリスト

- [ ] 入力バリデーションを実装した
- [ ] エラー表示を実装した
- [ ] タスク編集機能を実装した
- [ ] IME対応を行った
- [ ] キーボードショートカットを実装した

---

## 🎉 チュートリアル完了！

おめでとうございます！Vanilla JavaScript（フレームワーク不使用）でカンバンボードを完成させました。

### 学んだこと

1. **HTML5** - セマンティックなマークアップ
2. **CSS3** - Flexbox、CSS Variables、アニメーション
3. **JavaScript** - モジュールパターン、DOM操作、イベント処理
4. **設計パターン** - 関心の分離、Single Source of Truth

### 次のステップ

- カラムの追加・削除機能
- タスクの優先度/ラベル機能
- ダークモード対応
- Service Workerによるオフライン対応

[トップに戻る](./00-introduction.md)
