# Tasks: ドラッグ＆ドロップ (DnD) の実装

**Input**: Design documents from `/specs/003-drag-drop/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: 手動テスト（ブラウザでの動作確認）のみ。自動テストは含まない。

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

本プロジェクトはVanilla JSの単一プロジェクト構成：
- `js/` - JavaScriptモジュール
- `style.css` - スタイルシート
- `index.html` - エントリポイント

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: DnD機能実装のための基盤準備

- [ ] T001 Store.moveTask()関数を追加する in js/store.js
- [ ] T002 [P] タスクカードにdraggable属性を追加する in js/view.js
- [ ] T003 [P] DnD用CSSクラス(.dragging, .drag-over)を追加する in style.css

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: DnDモジュールの骨格作成（全User Storyで必要）

**⚠️ CRITICAL**: User Story実装前にこのフェーズを完了する必要がある

- [ ] T004 DnDモジュールの基本構造を作成する in js/dnd.js
- [ ] T005 index.htmlにdnd.jsのscriptタグを追加する in index.html
- [ ] T006 app.jsにDnD.init()呼び出しを追加する in js/app.js

**Checkpoint**: DnDモジュールが読み込まれ、初期化が呼び出される状態

---

## Phase 3: User Story 1 - タスクを別のカラムに移動する (Priority: P1) 🎯 MVP

**Goal**: タスクをドラッグして別のカラムに移動できるようにする

**Independent Test**:
1. タスクを「To Do」から「In Progress」にドラッグ＆ドロップ
2. タスクが新しいカラムの末尾に表示される
3. ブラウザリロード後も状態が保持される

### Implementation for User Story 1

- [ ] T007 [US1] dragstartイベントハンドラを実装する in js/dnd.js
- [ ] T008 [US1] dragoverイベントハンドラを実装する（ドロップ許可） in js/dnd.js
- [ ] T009 [US1] dropイベントハンドラを実装する（カラム末尾に追加） in js/dnd.js
- [ ] T010 [US1] dragendイベントハンドラを実装する in js/dnd.js
- [ ] T011 [US1] イベントリスナーをボード要素に登録する in js/dnd.js

**Checkpoint**: タスクを別のカラムにドラッグ＆ドロップで移動できる（末尾に追加）

---

## Phase 4: User Story 2 - タスクの表示順序を変更する (Priority: P2)

**Goal**: ドロップ位置に基づいてタスクを正確な位置に挿入できるようにする

**Independent Test**:
1. タスクを同じカラム内の別の位置にドラッグ＆ドロップ
2. タスクが指定した位置に挿入される
3. 別カラムの特定位置にドロップしても正しく挿入される

### Implementation for User Story 2

- [ ] T012 [US2] ドロップ位置計算関数(getDropIndex)を実装する in js/dnd.js
- [ ] T013 [US2] dropイベントハンドラを拡張して正確な位置に挿入する in js/dnd.js
- [ ] T014 [US2] 同一カラム内での順序変更ロジックを実装する in js/dnd.js
- [ ] T015 [US2] 同じ位置へのドロップ時は何もしない最適化を追加する in js/dnd.js

**Checkpoint**: タスクを任意の位置に正確にドロップできる

---

## Phase 5: User Story 3 - ドラッグ中の視覚的フィードバック (Priority: P3)

**Goal**: ドラッグ操作中に視覚的なフィードバックを提供する

**Independent Test**:
1. タスクをドラッグ開始すると半透明になる
2. ドロップ可能なカラムがハイライトされる
3. ドロップまたはキャンセル後に元の状態に戻る

### Implementation for User Story 3

- [ ] T016 [US3] dragstart時に.draggingクラスを付与する in js/dnd.js
- [ ] T017 [US3] dragend時に.draggingクラスを削除する in js/dnd.js
- [ ] T018 [US3] dragenter時に.drag-overクラスを付与する in js/dnd.js
- [ ] T019 [US3] dragleave時に.drag-overクラスを削除する in js/dnd.js
- [ ] T020 [US3] drop時に.drag-overクラスを削除する in js/dnd.js

**Checkpoint**: ドラッグ中に視覚的フィードバックが表示される

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: エッジケース対応と最終確認

- [ ] T021 空のカラムへのドロップが正常に動作することを確認・修正する in js/dnd.js
- [ ] T022 削除ボタンのdraggable="false"設定を追加する in js/view.js
- [ ] T023 ブラウザフォーカス喪失時の状態リセット処理を確認する in js/dnd.js
- [ ] T024 quickstart.mdの手動テストチェックリストを実行して動作確認する

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1 → US2 → US3 の順序で実装（機能的な依存関係あり）
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundational完了後に開始可能 - 基本的なDnD機能
- **User Story 2 (P2)**: US1の基本実装を拡張 - 位置計算ロジック追加
- **User Story 3 (P3)**: US1/US2と並行可能だが、視覚的フィードバックはDnD動作確認後に実装推奨

### Within Each User Story

- イベントハンドラは順番に実装
- 各ストーリー完了後に手動テストで動作確認
- コミットは論理的なグループごと

### Parallel Opportunities

- T002とT003は並行実行可能（異なるファイル）
- 各フェーズ内のタスクは基本的に順次実行

---

## Parallel Example: Phase 1 Setup

```bash
# T002とT003は並行実行可能:
Task: "タスクカードにdraggable属性を追加する in js/view.js"
Task: "DnD用CSSクラス(.dragging, .drag-over)を追加する in style.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup（Store.moveTask, draggable属性, CSS）
2. Complete Phase 2: Foundational（DnDモジュール骨格）
3. Complete Phase 3: User Story 1（カラム間移動）
4. **STOP and VALIDATE**: ブラウザでタスク移動が動作することを確認
5. この時点でMVPとして動作可能

### Incremental Delivery

1. Setup + Foundational → 基盤完成
2. User Story 1 → カラム間移動が動作 → MVP完成!
3. User Story 2 → 正確な位置挿入が動作 → 機能強化
4. User Story 3 → 視覚的フィードバック追加 → UX向上
5. Polish → エッジケース対応 → 完成

---

## Notes

- [P] tasks = 異なるファイル、依存関係なし
- [Story] label = 特定のUser Storyに紐づくタスク
- 各User Storyは独立してテスト可能
- 手動テストで動作確認後に次のストーリーへ
- 各タスクまたは論理グループごとにコミット推奨
