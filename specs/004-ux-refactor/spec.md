# Feature Specification: Sprint 4 リファクタリングとUX改善（入力バリデーション／タスク編集）

**Feature Branch**: `004-ux-refactor`  
**Created**: 2025-12-25  
**Status**: Draft  
**Input**: User description: "[sprint.md](docs/sprint.md) Sprint4"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - タスクを素早く編集できる (Priority: P1)

ユーザーは、ボード上のタスクをダブルクリックして編集モードに入り、内容を更新して保存できる。編集結果は即座に表示され、再読み込み後も維持される。

**Why this priority**: 既存のタスクを修正する頻度は高く、編集導線が短いほど日常利用のストレスが減るため。

**Independent Test**: 任意のタスクをダブルクリック→内容変更→保存→表示更新→ページ再読み込みでも変更が残ることを確認できる。

**Acceptance Scenarios**:

1. **Given** ボード上にタスクが表示されている, **When** タスクをダブルクリックする, **Then** そのタスクが編集可能な状態になる
2. **Given** タスクが編集可能な状態になっている, **When** 内容を変更して保存する, **Then** 変更内容がカード表示に反映される
3. **Given** 編集して保存済みのタスクがある, **When** ページを再読み込みする, **Then** 編集内容が維持されている

---

### User Story 2 - 入力ミスを防ぎながらタスクを追加・編集できる (Priority: P2)

ユーザーは、タスクの追加・編集時に不正な入力（空、空白のみ、長すぎる等）を防止され、分かりやすいフィードバックを受け取れる。誤入力により、意味のないタスクが作成・保存されない。

**Why this priority**: データ品質が悪化するとボード自体の価値が下がるため。追加と編集の両方で一貫した入力ルールが必要。

**Independent Test**: 空文字・空白のみ・上限超過の入力で追加／保存を試み、エラー表示と「作成／更新されない」ことを確認できる。

**Acceptance Scenarios**:

1. **Given** タスク追加の入力欄がある, **When** 空（または空白のみ）で追加を実行する, **Then** タスクは作成されず、理由が表示される
2. **Given** タスクが編集可能な状態になっている, **When** 空（または空白のみ）で保存する, **Then** 既存内容は変更されず、理由が表示される
3. **Given** タスク追加／編集の入力が上限を超えている, **When** 追加／保存を実行する, **Then** 作成／更新されず、理由が表示される

---

### User Story 3 - 既存機能を壊さずに改善を取り込める (Priority: P3)

ユーザーは、改善後も従来どおりタスクの追加・削除・移動を行える。開発者は、改善に伴う変更が局所化され、読みやすさと拡張性が向上している状態で保守できる。

**Why this priority**: UX改善は価値がある一方、回帰が起きると学習目的・日常利用のどちらにも影響が大きいため。

**Independent Test**: 主要操作（追加・削除・移動）が、改善前と同じ結果になることを手動で確認できる。

**Acceptance Scenarios**:

1. **Given** ボードが表示されている, **When** タスクを追加する, **Then** 新しいタスクが表示され、再読み込み後も維持される
2. **Given** ボード上にタスクがある, **When** タスクを削除する, **Then** タスクが消え、再読み込み後も復活しない
3. **Given** ボード上に複数のカラム／タスクがある, **When** タスクを別カラムへ移動する, **Then** 移動結果が表示に反映され、再読み込み後も維持される

---

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- 編集モード中に、別のタスクを編集しようとした場合はどうするか？（例: 先に保存／キャンセルを促す、または自動的に確定/破棄する）
- 編集対象のタスクが同時に移動された（または削除された）場合、編集操作はどう扱われるか？
- 入力が極端に長い／絵文字やサロゲートペアを含む場合でも、表示と保存は破綻しないか？
- 連続で素早くダブルクリックした場合でも、編集状態が不安定にならないか？
- バリデーションエラーが発生した状態から、ユーザーがどう回復できるか？（修正して再試行できる）

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: システムは、ユーザーがタスクカードをダブルクリックして編集モードに入れる手段を提供しなければならない
- **FR-002**: ユーザーは、タスク内容を更新して保存できなければならない
- **FR-003**: システムは、無効な内容（例: 空／空白のみ／長すぎる）ではタスクの作成または更新を行ってはならない
- **FR-004**: システムは、バリデーション失敗時に「何が問題で、どう直せばよいか」が分かるメッセージを表示しなければならない
- **FR-005**: システムは、タスクの追加および編集結果がページ再読み込み後も維持されるようにしなければならない
- **FR-006**: システムは、UX改善後も既存の主要操作（追加・削除・移動）が同等に動作しなければならない
- **FR-007**: システムは、保守性を高めるために責務を明確化し、重複したロジックを抑制しなければならない

### Key Entities *(include if feature involves data)*

- **Task**: ボード上の作業項目（識別子、内容、所属カラム、表示順序）
- **Column**: タスクの状態を表す入れ物（識別子、タイトル、タスクの並び）
- **Board State**: すべてのカラムとタスクの集合（ユーザーが操作する対象全体）

### Assumptions

- タスク内容は「1〜200文字」を有効とする（前後の空白は無視して判定する）
- 編集は「ダブルクリックで開始」できることを必須とし、保存操作はUI上で明確に実行できることを優先する（具体的な操作方法は実装段階で調整可能）

### Dependencies

- 既存のボードが、タスクの追加・削除・移動と、変更の永続化を提供していること
- 各タスクは編集対象を一意に特定できること

### Out of Scope

- 複数行のリッチテキスト編集（Markdown等）の導入
- ユーザーアカウント、共有、同期などのオンライン機能

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: 空（または空白のみ）の入力でタスクが「作成／更新」されるケースが 0 件である
- **SC-002**: 文字数上限超過の入力でタスクが「作成／更新」されるケースが 0 件である
- **SC-003**: ユーザーはタスクの編集（開始→変更→保存）を 30 秒以内に完了できる
- **SC-004**: 主要フロー（追加・削除・移動・編集）の受け入れシナリオがすべて満たされる
