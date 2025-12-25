# Tasks: 状態管理とCRUD操作の実装

**Input**: Design documents from `/specs/002-state-crud/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: ブラウザでの手動テスト（npm禁止のためテストフレームワークなし）

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

本プロジェクトはSingle project構成:
- `js/` - JavaScript モジュール
- `index.html` - メインHTML
- `style.css` - スタイル

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Store モジュールの作成と基盤整備

- [X] T001 Create Store module skeleton with IIFE pattern in js/store.js
- [X] T002 Add script tag for store.js in index.html (before view.js)
- [X] T003 Implement generateId(prefix) helper function in js/store.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: LocalStorage永続化とデフォルトデータの実装（全ユーザーストーリーの前提）

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Implement DEFAULT_COLUMNS constant with To Do, Doing, Done in js/store.js
- [X] T005 Implement _load() internal method for LocalStorage reading in js/store.js
- [X] T006 Implement _save() internal method for LocalStorage writing in js/store.js
- [X] T007 Implement getColumns() public method in js/store.js
- [X] T008 Update app.js to use Store.getColumns() instead of dummyData
- [X] T009 Verify initial load from LocalStorage works (manual browser test)

**Checkpoint**: Foundation ready - LocalStorageからデータが読み込まれ、デフォルトカラムが表示される

---

## Phase 3: User Story 1 - タスクの追加 (Priority: P1) 🎯 MVP

**Goal**: ユーザーが任意のカラムに新しいタスクを追加できる

**Independent Test**: カラムの入力欄にテキストを入力し、追加ボタンを押して、タスクカードが表示され、リロード後も保持されれば成功

### Implementation for User Story 1

- [X] T010 [US1] Implement addTask(columnId, content) method in js/store.js
- [X] T011 [P] [US1] Add task input form styles (.task-input, .add-btn) in style.css
- [X] T012 [US1] Update createColumn() to include input form in js/view.js
- [X] T013 [US1] Add click event handler for add button using event delegation in js/app.js
- [X] T014 [US1] Add keypress event handler for Enter key on input in js/app.js
- [X] T015 [US1] Clear input field after successful task addition in js/app.js
- [X] T016 [US1] Verify task addition persists after page reload (manual browser test)

**Checkpoint**: タスク追加機能が完全に動作し、独立してテスト可能

---

## Phase 4: User Story 2 - タスクの削除 (Priority: P2)

**Goal**: ユーザーが不要になったタスクを削除できる

**Independent Test**: タスクカードの削除ボタンを押して、タスクが消え、リロード後も削除されたままであれば成功

### Implementation for User Story 2

- [X] T017 [US2] Implement deleteTask(columnId, taskId) method in js/store.js
- [X] T018 [P] [US2] Add delete button styles (.delete-btn) in style.css
- [X] T019 [US2] Update createTaskCard() to include delete button in js/view.js
- [X] T020 [US2] Add click event handler for delete button using event delegation in js/app.js
- [X] T021 [US2] Verify task deletion persists after page reload (manual browser test)

**Checkpoint**: タスク削除機能が完全に動作し、独立してテスト可能

---

## Phase 5: User Story 3 - データの永続化 (Priority: P1)

**Goal**: すべての変更がブラウザを閉じても保持される

**Independent Test**: タスクを追加・削除後、ブラウザを閉じて再度開いても同じ状態が表示されれば成功

**Note**: この機能は Phase 2 (Foundational) で既に実装済み。このフェーズでは統合確認のみ。

### Implementation for User Story 3

- [X] T022 [US3] Verify addTask calls _save() after data modification in js/store.js
- [X] T023 [US3] Verify deleteTask calls _save() after data modification in js/store.js
- [X] T024 [US3] Verify initial load shows default columns when LocalStorage is empty (manual test)
- [X] T025 [US3] Verify data persistence across browser sessions (manual test: add task → close browser → reopen)

**Checkpoint**: 永続化機能が全操作で正しく動作

---

## Phase 6: User Story 4 - 入力バリデーション (Priority: P3)

**Goal**: 空のタスクを追加できないようにする

**Independent Test**: 空の入力欄で追加ボタンを押しても、タスクが追加されなければ成功

### Implementation for User Story 4

- [X] T026 [US4] Add content validation (trim + empty check) in addTask() in js/store.js
- [X] T027 [US4] Return null from addTask() when validation fails in js/store.js
- [X] T028 [US4] Handle null return in app.js add handler (don't re-render) in js/app.js
- [X] T029 [US4] Verify empty input is rejected (manual browser test)
- [X] T030 [US4] Verify whitespace-only input is rejected (manual browser test)

**Checkpoint**: 入力バリデーションが正しく動作

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: セキュリティ、エラーハンドリング、最終確認

- [X] T031 [P] Verify XSS prevention: add task with `<script>alert('XSS')</script>` content (manual test)
- [X] T032 [P] Verify special characters display correctly: `& < > " '` (manual test)
- [X] T033 Add try-catch for LocalStorage quota exceeded error in _save() in js/store.js
- [X] T034 [P] Verify long text (1000+ chars) is handled correctly (manual test)
- [X] T035 Run all quickstart.md validation steps
- [X] T036 Update progress.md with completion status in docs/progress.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 (タスク追加) → US2 (タスク削除) → US3 (永続化確認) → US4 (バリデーション)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - Core MVP functionality
- **User Story 2 (P2)**: Can start after Phase 2, uses same event delegation pattern as US1
- **User Story 3 (P1)**: Verification only - depends on US1/US2 being functional
- **User Story 4 (P3)**: Modifies addTask() from US1 - should be done after US1 is verified

### Within Each User Story

- Store methods before View updates
- View updates before App event handlers
- Manual verification after each story

### Parallel Opportunities

- T011 (CSS) can run in parallel with T010 (JS)
- T018 (CSS) can run in parallel with T017 (JS)
- T031, T032, T034 (manual tests) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch CSS and Store implementation together:
Task: "Add task input form styles (.task-input, .add-btn) in style.css" [T011]
Task: "Implement addTask(columnId, content) method in js/store.js" [T010]

# Then sequentially:
Task: "Update createColumn() to include input form in js/view.js" [T012]
Task: "Add click event handler for add button in js/app.js" [T013]
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 2: Foundational (T004-T009)
3. Complete Phase 3: User Story 1 (T010-T016)
4. **STOP and VALIDATE**: Test task addition independently
5. User can add tasks and see them persisted

### Incremental Delivery

1. Setup + Foundational → データ読み込み動作
2. Add User Story 1 → タスク追加可能 (MVP!)
3. Add User Story 2 → タスク削除可能
4. Add User Story 3 → 永続化確認
5. Add User Story 4 → 入力バリデーション
6. Polish → セキュリティ・エラー処理

---

## Summary

| Phase | タスク数 | 並列可能 |
|-------|---------|---------|
| Setup | 3 | - |
| Foundational | 6 | - |
| US1 (タスク追加) | 7 | 1 |
| US2 (タスク削除) | 5 | 1 |
| US3 (永続化) | 4 | - |
| US4 (バリデーション) | 5 | - |
| Polish | 6 | 3 |
| **Total** | **36** | **5** |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- 憲章準拠: innerHTML禁止、イベント委譲、Single Source of Truth
