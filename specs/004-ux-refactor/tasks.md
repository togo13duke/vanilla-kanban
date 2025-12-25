# Tasks: Sprint 4 リファクタリングとUX改善（入力バリデーション／タスク編集）

**Input**: Design documents from `/specs/004-ux-refactor/`
**Prerequisites**: plan.md（必須）, spec.md（ユーザーストーリー）, research.md, data-model.md, quickstart.md, contracts/（N/A）

**Tests**: 手動テスト（ブラウザでの動作確認）のみ。自動テストは含めない。

**構成**: タスクはUser Storyごとにグルーピングし、各ストーリーが独立して実装・検証できるようにする。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並行実行可能（別ファイル・依存なし）
- **[Story]**: User Storyに紐づくタスク（`[US1]`, `[US2]`, `[US3]`）
- すべてのタスクに正確なファイルパスを含める

## Path Conventions

本プロジェクトはVanilla JSの単一プロジェクト構成：
- `js/` - JavaScriptモジュール
- `style.css` - スタイルシート
- `index.html` - エントリポイント

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Sprint 4の共通前提（制約・UIベース）を先に用意する

- [X] T001 タスク内容の制約（trim後1〜200文字）を定数として整理する in `js/store.js`
- [X] T002 [P] 編集モード／エラー表示の基本スタイル（クラス）を追加する in `style.css`
- [X] T003 [P] 編集UIで使用するDOM要素（入力・ボタン・メッセージ）の生成関数を追加する in `js/view.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 追加・編集の共通基盤（バリデーションと更新API）を作り、全ストーリーの土台を揃える

**⚠️ CRITICAL**: 以降のUser Storyタスクは、ここが完了してから進める

- [X] T004 タスク内容バリデーション関数（例: `validateTaskContent`）を追加する in `js/store.js`（depends on T001）
- [X] T005 `Store.addTask()` をバリデーション共通化し、失敗理由を返せる形にする in `js/store.js`（depends on T004）
- [X] T006 `Store.updateTask(columnId, taskId, content)` を追加する（バリデーション・永続化込み）in `js/store.js`（depends on T004）
- [X] T007 追加入力欄のインラインメッセージ（表示/クリア）APIを追加する in `js/view.js`
- [X] T008 タスクカードを編集UIに切り替えるAPI（表示/解除）を追加する in `js/view.js`（depends on T003）
- [X] T009 編集UI内のエラーメッセージ（表示/クリア）APIを追加する in `js/view.js`（depends on T003）
- [X] T010 [P] 編集UI内要素からのドラッグ開始を抑止するガードを追加する in `js/dnd.js`

**Checkpoint**: `addTask/updateTask` が共通バリデーションで守られ、View側でエラー表示の受け皿がある

---

## Phase 3: User Story 1 - タスクを素早く編集できる (Priority: P1) 🎯 MVP

**Goal**: タスクをダブルクリックして編集し、保存・キャンセルできる

**Independent Test**:
1. 任意のタスクをダブルクリックして編集UIに入る
2. 内容を変更して保存するとカード表示が更新される
3. ページ再読み込み後も変更が維持される

### Implementation for User Story 1

- [X] T011 [US1] 編集状態（同時に1件）を管理する `editState` を追加する in `js/app.js`
- [X] T012 [US1] `#board` の `dblclick` をイベント委譲で処理し、タスクの編集開始を実装する in `js/app.js`（depends on T011, T008）
- [X] T013 [US1] 編集開始時に入力へ現在内容をセットしてフォーカスする in `js/view.js`（depends on T008）
- [X] T014 [US1] 保存ボタンで `Store.updateTask` を呼び、成功時は再描画する in `js/app.js`（depends on T006）
- [X] T015 [US1] 保存失敗時は編集UI内に理由を表示し、編集状態を維持する in `js/app.js`（depends on T009）
- [X] T016 [US1] キャンセルボタンで編集を破棄し、元表示へ戻す in `js/app.js`
- [X] T017 [US1] Enterで保存、Escapeでキャンセルを実装する in `js/app.js`
- [X] T018 [US1] 編集中は対象カードのドラッグを抑止する（例: draggable無効化）in `js/view.js`（depends on T008）

**Checkpoint**: 編集（開始→保存/キャンセル）が一通り動き、保存は永続化される

---

## Phase 4: User Story 2 - 入力ミスを防ぎながらタスクを追加・編集できる (Priority: P2)

**Goal**: 追加と編集の両方で、無効入力を防ぎ、分かりやすいフィードバックを出す

**Independent Test**:
1. 空/空白のみで追加・保存しても作成/更新されず、理由が表示される
2. 201文字以上で追加・保存しても作成/更新されず、理由が表示される
3. 1〜200文字なら作成/更新できる

### Implementation for User Story 2

- [X] T019 [US2] 追加処理を `Store.addTask()` の失敗理由に対応し、入力欄近くに表示する in `js/app.js`（depends on T005, T007）
- [X] T020 [US2] 追加成功時に入力欄のエラー表示をクリアする in `js/app.js`（depends on T019）
- [X] T021 [US2] 編集保存の失敗理由（空/長すぎる）を分かりやすい文言に整備する in `js/store.js`（depends on T004）
- [X] T022 [US2] 追加入力欄/編集入力欄のエラー表示スタイル（赤枠・メッセージ）を適用する in `style.css`（depends on T002）
- [X] T023 [US2] エラー後に入力を修正した際、エラー表示が回復する導線を追加する in `js/app.js`（depends on T019, T015）

**Checkpoint**: 無効入力が保存されず、ユーザーが理由を見て修正できる

---

## Phase 5: User Story 3 - 既存機能を壊さずに改善を取り込める (Priority: P3)

**Goal**: 既存の追加・削除・移動を壊さず、責務と重複を整理して保守しやすくする

**Independent Test**:
1. 追加・削除・移動（DnD）が従来どおり動作する
2. 編集UIとDnDが干渉せず、意図しないドラッグが発生しない

### Implementation for User Story 3

- [X] T024 [US3] `handleAddTask`/`handleDeleteTask` を整理し、編集導線追加後も読みやすい構造にする in `js/app.js`
- [X] T025 [US3] Storeの戻り値（成功/失敗/理由）を統一し、app側の分岐を簡素化する in `js/store.js`
- [X] T026 [US3] Viewの「通常表示」と「編集表示」の重複DOM生成を最小限で整理する in `js/view.js`
- [X] T027 [US3] 編集UI内でDnDが誤作動しないことを確認し、必要なら最小修正する in `js/dnd.js`（depends on T010, T018）

**Checkpoint**: 主要操作の回帰がなく、コードの責務が追いやすい

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: エッジケース対応と最終確認

- [X] T028 quickstartの手動テストチェックリストを実行し、`[ ]`→`[X]` で結果を記録する in `specs/004-ux-refactor/quickstart.md`
- [X] T029 編集モードのUI微調整（フォーカス、ボタン配置、余白）を行う in `style.css`
- [X] T030 エッジケース（編集中に別タスクを編集しようとする等）を最小限で扱う in `js/app.js`（depends on T011, T012）

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 依存なし
- **Foundational (Phase 2)**: Setup完了後に開始（全User Storyをブロック）
- **User Stories (Phase 3-5)**: Foundational完了後に開始
  - 推奨順: US1（編集MVP）→ US2（バリデーションUX）→ US3（回帰確認と整理）
- **Polish (Phase 6)**: 主要実装後に実施

### User Story Dependencies

- **US1 (P1)**: Phase 2完了後に開始可能（編集のMVP）
- **US2 (P2)**: US1と独立に進められるが、編集保存のUX改善はUS1実装後が分かりやすい
- **US3 (P3)**: US1/US2の変更を受けて最後に回帰確認と最小整理を行う

### Parallel Opportunities

- Phase 1の `style.css` と `js/view.js` の作業は並行実行しやすい（T002, T003）
- Phase 2の `js/dnd.js` ガード追加は並行実行しやすい（T010）

---

## Parallel Example: User Story 1

```bash
Task: "編集状態（同時に1件）を管理する editState を追加する in js/app.js"
Task: "タスクカードを編集UIに切り替えるAPI（表示/解除）を追加する in js/view.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1（Setup）を完了
2. Phase 2（Foundational）を完了
3. Phase 3（US1）を完了
4. **STOP and VALIDATE**: `specs/004-ux-refactor/quickstart.md` の「タスク編集」項目を手動確認

### Incremental Delivery

1. US1: 編集の導線と保存（MVP）
2. US2: 無効入力の防止とフィードバック（UX向上）
3. US3: 回帰確認 + 最小の整理（保守性）
