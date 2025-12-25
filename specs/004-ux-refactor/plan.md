# Implementation Plan: Sprint 4 リファクタリングとUX改善（入力バリデーション／タスク編集）

**Branch**: `004-ux-refactor` | **Date**: 2025-12-25 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-ux-refactor/spec.md`

## Summary

タスク編集（ダブルクリックで編集モード→保存）と、タスク追加／編集の入力バリデーション（空・空白のみ・長すぎる入力の防止、分かりやすいフィードバック）を追加する。既存の主要操作（追加・削除・移動）を壊さず、責務の明確化と重複ロジックの削減を最小限の範囲で行う。

## Technical Context

**Language/Version**: JavaScript (ES6+) - トランスパイラなし  
**Primary Dependencies**: なし（Pure Vanilla JS）  
**Storage**: LocalStorage（キー: `vanilla-kanban`）  
**Testing**: 手動テスト（ブラウザでの動作確認）  
**Target Platform**: デスクトップブラウザ（Chrome, Firefox, Safari, Edge）  
**Project Type**: Single project（静的HTML + JS）  
**Performance Goals**: 50個以上のタスクでも入力・編集が体感遅延なく動作し、保存後1秒以内に画面反映  
**Constraints**: 外部ライブラリ禁止、innerHTML禁止、DOMから状態を読み取って保存する実装は禁止、イベント委譲を基本とする  
**Scale/Scope**: 3カラム、各カラム最大50タスク程度、編集は同時に1件まで

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 状態 | 備考 |
|------|------|------|
| I. Pure Vanilla | ✅ PASS | ブラウザ標準APIのみ、依存追加なし |
| II. Single Source of Truth | ✅ PASS | Store更新 → View再描画 → LocalStorage永続化の流れを維持 |
| III. セキュアなDOM操作 | ✅ PASS | createElement/appendChild + textContent中心で実装 |
| IV. イベント委譲 | ✅ PASS | `#board`でclick/keydown/dblclickを集約 |
| V. シンプルさ | ✅ PASS | 編集は「同時に1件」のみ、最小限のUIとデータ変更で実現 |

**Gate Status**: ✅ PASSED - 全ての原則に準拠

## Project Structure

### Documentation (this feature)

```text
specs/004-ux-refactor/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A - no API)
└── tasks.md             # Phase 2 output (/speckit.tasks - 未作成)
```

### Source Code (repository root)

```text
/
├── index.html
├── style.css
└── js/
    ├── app.js           # 追加/削除に加え、編集とバリデーションUI制御を追加
    ├── store.js         # 追加/削除/移動に加え、編集更新APIとバリデーションを整理
    ├── view.js          # 編集表示（入力/保存/キャンセル/エラー表示）の構築を追加
    └── dnd.js           # 既存DnD（編集時は干渉を避ける）
```

**Structure Decision**: 既存の単一プロジェクト構造を維持し、`app.js`（イベント制御）、`store.js`（ドメイン状態と永続化）、`view.js`（DOM生成）に責務を分離したまま拡張する。

## Complexity Tracking

> 憲法違反なし - このセクションは不要

## Architecture Overview

### 主要な追加要素（概念）

- **Validation**: タスク内容の妥当性（trim後の空、上限超過）を一貫して判定し、失敗理由をUIに返す
- **Edit Mode**: ダブルクリックで編集UIへ切り替え、保存／キャンセルで終了（同時に1件のみ）
- **UI Feedback**: 追加・編集の失敗時に、対象の入力欄（またはタスク）近くにメッセージを表示

### データフロー（追加/編集の共通）

```
ユーザー操作（追加/編集）
  └─> app.js（イベント委譲で受ける）
      ├─> 事前に文字列を正規化（trim）
      ├─> Storeでバリデーション + 状態更新（成功/失敗 + 理由）
      ├─> 成功: View.renderBoard(Store.getColumns())
      └─> 失敗: Viewでメッセージ表示（保存はしない）
```

### 編集フロー（概要）

```
1) dblclick（タスク）: 編集モード開始
   └─> 対象カードを編集UIに切り替え（入力 + 保存/キャンセル）

2) 保存（Enter/保存ボタン）
   └─> Storeで更新（バリデーション含む）
   └─> 成功: 全体再描画（renderBoard）
   └─> 失敗: 編集UI内にエラーメッセージ表示（編集継続）

3) キャンセル（Escape/キャンセルボタン）
   └─> 再描画して元表示に戻す（または編集UIを破棄）
```

## Phase 1 Design Check (Post-Design)

| 原則 | 状態 | 設計での対応 |
|------|------|-------------|
| I. Pure Vanilla | ✅ PASS | 追加依存なし、ブラウザ標準イベントのみ |
| II. Single Source of Truth | ✅ PASS | 変更はStoreで確定し、DOMは常に再描画で同期 |
| III. セキュアなDOM操作 | ✅ PASS | 編集UIもcreateElementで生成し、ユーザー文字列はtextContentで反映 |
| IV. イベント委譲 | ✅ PASS | board単位でclick/keydown/dblclickを扱い、動的要素にも対応 |
| V. シンプルさ | ✅ PASS | 編集同時1件、機能の境界を明確化し過度な抽象化を避ける |

**Post-Design Gate Status**: ✅ PASSED - 設計は全ての原則に準拠

## Generated Artifacts

| ファイル | 状態 | 説明 |
|----------|------|------|
| [plan.md](./plan.md) | ✅ 完了 | 実装計画 |
| [research.md](./research.md) | ✅ 完了 | 技術調査と意思決定 |
| [data-model.md](./data-model.md) | ✅ 完了 | データモデルと検証ルール |
| [quickstart.md](./quickstart.md) | ✅ 完了 | 実装と手動テストの要点 |
| contracts/ | N/A | APIなし（フロントエンドのみ） |
| tasks.md | ⏳ 未作成 | `/speckit.tasks`で生成 |

## Next Steps

1. `/speckit.tasks` を実行してタスクリストを生成
2. `/speckit.implement` を実行して実装を開始
