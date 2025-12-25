# Tasks: 静的UIの構築とデータ構造の定義

**Input**: Design documents from `/specs/001-static-ui-data/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: テストはspec.mdで明示的に要求されていないため、手動テストのみ

**Organization**: タスクはユーザーストーリーごとにグループ化され、独立した実装とテストが可能

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並列実行可能（異なるファイル、依存関係なし）
- **[Story]**: 所属するユーザーストーリー（US1, US2, US3）
- ファイルパスは絶対パス形式で記載

## Path Conventions

本プロジェクトの構造:
```
/
├── index.html
├── style.css
└── js/
    ├── app.js
    └── view.js
```

---

## Phase 1: Setup（プロジェクト初期化）

**Purpose**: プロジェクトの基本構造を作成

- [x] T001 Create js/ directory at repository root
- [x] T002 [P] Create index.html with basic HTML5 structure including meta viewport, title, CSS/JS links at /index.html
- [x] T003 [P] Create style.css with CSS Variables (:root) for colors and spacing at /style.css

**Checkpoint**: 基本ファイル構造が完成

---

## Phase 2: Foundational（ブロッキング前提条件）

**Purpose**: すべてのユーザーストーリーに必要な共通基盤

**⚠️ CRITICAL**: このフェーズが完了するまでユーザーストーリーの実装は開始できない

- [x] T004 Create view.js with IIFE pattern exposing View object at /js/view.js
- [x] T005 Create app.js with IIFE pattern as entry point at /js/app.js

**Checkpoint**: 基盤完成 - ユーザーストーリーの実装を開始可能

---

## Phase 3: User Story 1 - カンバンボードの表示 (Priority: P1) 🎯 MVP

**Goal**: 3つのカラム（To Do、Doing、Done）を横並びで表示する

**Independent Test**: ブラウザでindex.htmlを開き、3つのカラムが横並びで表示され、それぞれのタイトルが確認できれば成功

### Implementation for User Story 1

- [x] T006 [US1] Add #board container element to index.html body at /index.html
- [x] T007 [US1] Add .board styles with display:flex, gap, background-color at /style.css
- [x] T008 [P] [US1] Add .column styles with width, background-color, border-radius, padding at /style.css
- [x] T009 [P] [US1] Add .column-title styles (h2) with font-size, color, margin at /style.css
- [x] T010 [US1] Implement createColumn(column) function in View that creates column div with data-column-id, h2.column-title, div.column-tasks at /js/view.js
- [x] T011 [US1] Implement renderBoard(columns) function in View that clears #board and appends columns at /js/view.js
- [x] T012 [US1] Define dummyData array with 3 columns (To Do, Doing, Done) with empty tasks arrays at /js/app.js
- [x] T013 [US1] Call View.renderBoard(dummyData) on DOMContentLoaded at /js/app.js

**Checkpoint**: User Story 1完了 - 3カラムが横並びで表示される

---

## Phase 4: User Story 2 - ダミータスクの動的表示 (Priority: P2)

**Goal**: 各カラムにダミータスクをカード形式で表示する

**Independent Test**: ページを開いた際に、各カラムに1つ以上のタスクカードが表示され、テキストが読めれば成功

### Implementation for User Story 2

- [x] T014 [P] [US2] Add .task-card styles with background-color, padding, margin-bottom, border-radius, box-shadow at /style.css
- [x] T015 [P] [US2] Add .column-tasks styles with min-height for empty state visibility at /style.css
- [x] T016 [US2] Implement createTaskCard(task) function in View that creates div.task-card with data-task-id and textContent at /js/view.js
- [x] T017 [US2] Update createColumn() to iterate column.tasks and call createTaskCard() for each task at /js/view.js
- [x] T018 [US2] Add sample tasks to dummyData: 2 tasks in To Do, 1 in Doing, 2 in Done at /js/app.js

**Checkpoint**: User Story 2完了 - タスクカードが各カラムに表示される

---

## Phase 5: User Story 3 - レスポンシブ対応 (Priority: P3)

**Goal**: 画面サイズに応じてレイアウトを調整する

**Independent Test**: ブラウザウィンドウの幅を変更した際に、レイアウトが崩れずに表示されれば成功

### Implementation for User Story 3

- [x] T019 [US3] Add media query for mobile (<768px) with flex-direction:column for .board at /style.css
- [x] T020 [US3] Add media query for tablet (768px-1023px) with flex-wrap:wrap or overflow-x:auto for .board at /style.css
- [x] T021 [US3] Add .column responsive width adjustments (100% on mobile, min-width on tablet/desktop) at /style.css
- [x] T022 [US3] Add word-wrap:break-word to .task-card for long text handling at /style.css

**Checkpoint**: User Story 3完了 - レスポンシブレイアウトが機能する

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: 全ユーザーストーリーに影響する改善

- [x] T023 Add hover effect to .task-card (subtle shadow or background change) at /style.css
- [x] T024 Verify all CSS Variables are used consistently across all styles at /style.css
- [x] T025 Test edge case: empty column displays correctly (verify min-height) at /js/app.js（手動ブラウザ確認待ち）
- [x] T026 Test edge case: long task text (100+ chars) wraps correctly at /js/app.js
- [x] T027 Run quickstart.md validation - open index.html in browser and verify all acceptance scenarios（手動ブラウザ確認待ち）

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 依存関係なし - 即座に開始可能
- **Foundational (Phase 2)**: Phase 1完了後 - すべてのユーザーストーリーをブロック
- **User Stories (Phase 3-5)**: Phase 2完了後
  - US1 → US2 → US3の順序で実行（US2はUS1のcreateColumn関数を拡張）
- **Polish (Phase 6)**: すべてのユーザーストーリー完了後

### User Story Dependencies

- **User Story 1 (P1)**: Phase 2完了後に開始可能 - 他ストーリーへの依存なし
- **User Story 2 (P2)**: US1のcreateColumn()を拡張するため、US1完了後に実装
- **User Story 3 (P3)**: CSSのみの変更のため、US1完了後に並列実行可能

### Within Each User Story

- スタイル定義（CSS）→ DOM生成関数（JS）→ データ定義の順序
- [P]マークのタスクは並列実行可能

### Parallel Opportunities

- T002, T003: 並列実行可能（異なるファイル）
- T008, T009: 並列実行可能（同一ファイルだがセレクタが独立）
- T014, T015: 並列実行可能（異なるセレクタ）
- US2とUS3は部分的に並列実行可能（US3はCSS変更のみ）

---

## Parallel Example: User Story 1

```bash
# Phase 1の並列タスク:
Task: "Create index.html with basic HTML5 structure at /index.html"
Task: "Create style.css with CSS Variables at /style.css"

# US1内の並列タスク:
Task: "Add .column styles at /style.css"
Task: "Add .column-title styles at /style.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1: Setup完了
2. Phase 2: Foundational完了
3. Phase 3: User Story 1完了
4. **STOP and VALIDATE**: 3カラムが横並びで表示されることを確認
5. 必要に応じてデモ可能

### Incremental Delivery

1. Setup + Foundational → 基盤完成
2. User Story 1 → 独立テスト → カンバンボードの骨格完成（MVP!）
3. User Story 2 → 独立テスト → タスクカードが表示される
4. User Story 3 → 独立テスト → レスポンシブ対応完了
5. Polish → 最終検証

---

## Notes

- [P] タスク = 異なるファイル、依存関係なし
- [Story] ラベル = 特定のユーザーストーリーへのマッピング
- 各ユーザーストーリーは独立して完成・テスト可能
- タスクまたは論理グループごとにコミット推奨
- チェックポイントで停止して独立検証可能
- innerHTML禁止: すべてのDOM生成はcreateElement/appendChild使用
