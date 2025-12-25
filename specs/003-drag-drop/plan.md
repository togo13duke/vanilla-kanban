# Implementation Plan: ドラッグ＆ドロップ (DnD) の実装

**Branch**: `003-drag-drop` | **Date**: 2025-12-25 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-drag-drop/spec.md`

## Summary

カンバンボードにHTML5 Drag and Drop APIを使用したドラッグ＆ドロップ機能を実装する。ユーザーはタスクをドラッグして別のカラムに移動したり、同じカラム内で順序を変更できるようになる。実装はイベント委譲パターンを使用し、`js/dnd.js`に新しいモジュールとして追加する。

## Technical Context

**Language/Version**: JavaScript (ES6+) - トランスパイラなし
**Primary Dependencies**: なし（Pure Vanilla JS）
**Storage**: LocalStorage（キー: `vanilla-kanban`）
**Testing**: 手動テスト（ブラウザでの動作確認）
**Target Platform**: デスクトップブラウザ（Chrome, Firefox, Safari, Edge）
**Project Type**: Single project（静的HTML + JS）
**Performance Goals**: 50個以上のタスクでも滑らかに動作、ドロップ後1秒以内に画面反映
**Constraints**: 外部ライブラリ禁止、innerHTML禁止、DOMからの状態読み取り禁止
**Scale/Scope**: 3カラム、各カラム最大50タスク程度を想定

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 状態 | 備考 |
|------|------|------|
| I. Pure Vanilla | ✅ PASS | HTML5 Drag and Drop API（ブラウザ標準）のみ使用 |
| II. Single Source of Truth | ✅ PASS | JSデータ更新 → DOM反映 → LocalStorage永続化の流れを維持 |
| III. セキュアなDOM操作 | ✅ PASS | createElement/appendChildを使用、innerHTMLは使用しない |
| IV. イベント委譲 | ✅ PASS | ボードまたはカラムレベルでイベントをキャッチ |
| V. シンプルさ | ✅ PASS | 新規モジュール`dnd.js`を1つ追加するのみ |

**Gate Status**: ✅ PASSED - 全ての原則に準拠

## Project Structure

### Documentation (this feature)

```text
specs/003-drag-drop/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A - no API)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
/
├── index.html           # メインHTML（変更なし）
├── style.css            # スタイルシート（DnD用CSSを追加）
└── js/
    ├── store.js         # データ管理（moveTask関数を追加）
    ├── view.js          # DOM描画（draggable属性を追加）
    ├── app.js           # アプリケーションエントリ（DnD初期化を追加）
    └── dnd.js           # 【新規】ドラッグ＆ドロップロジック
```

**Structure Decision**: 既存の単一プロジェクト構造を維持し、`js/dnd.js`を新規追加する。関心の分離を保ちつつ、最小限の変更で機能を追加する。

## Complexity Tracking

> 憲法違反なし - このセクションは不要

## Architecture Overview

### モジュール構成

```
┌─────────────────────────────────────────────────────────────┐
│                         app.js                               │
│  - DOMContentLoaded でDnD.initを呼び出し                      │
│  - renderBoard()でDOM更新後にDnD初期化                        │
└─────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│    store.js     │  │    view.js      │  │    dnd.js       │
│                 │  │                 │  │                 │
│ - moveTask()    │  │ - draggable属性 │  │ - dragstart     │
│   (新規追加)    │  │   を付与        │  │ - dragend       │
│ - getColumns()  │  │ - data-task-id  │  │ - dragover      │
│ - _save()       │  │   data-column-id│  │ - dragleave     │
│                 │  │                 │  │ - drop          │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

### データフロー

```
1. ドラッグ開始 (dragstart)
   └─> ドラッグ中のタスクIDを保存
   └─> 視覚的フィードバック（半透明化）

2. ドラッグオーバー (dragover)
   └─> デフォルト動作を防止（ドロップ許可）
   └─> ドロップ位置を計算
   └─> 視覚的フィードバック（カラムハイライト）

3. ドロップ (drop)
   └─> Store.moveTask(taskId, fromColumnId, toColumnId, newIndex)
       └─> JSデータ配列を更新
       └─> LocalStorageに永続化
   └─> View.renderBoard(Store.getColumns())
       └─> DOM全体を再描画

4. ドラッグ終了 (dragend)
   └─> 視覚的フィードバックを解除
```

### 挿入位置の計算ロジック

```
タスクカードの中心点Y座標を基準に：
- マウスY < カードY中心 → カードの「前」に挿入
- マウスY >= カードY中心 → カードの「後」に挿入
- 空のカラム → 末尾に追加
```

## Phase 1 Design Check (Post-Design)

*Re-evaluation of Constitution Check after Phase 1 design completion*

| 原則 | 状態 | 設計での対応 |
|------|------|-------------|
| I. Pure Vanilla | ✅ PASS | HTML5 Drag and Drop APIのみ使用、外部ライブラリなし |
| II. Single Source of Truth | ✅ PASS | `Store.moveTask()` → DOM再描画 → LocalStorage保存の流れを維持 |
| III. セキュアなDOM操作 | ✅ PASS | 既存の`createElement/appendChild`パターンを継続使用 |
| IV. イベント委譲 | ✅ PASS | `#board`でdragstart/dragend、`.column-tasks`でdragover/drop |
| V. シンプルさ | ✅ PASS | 新規モジュール1つ、既存モジュールへの最小限の変更のみ |

**Post-Design Gate Status**: ✅ PASSED - 設計は全ての原則に準拠

## Generated Artifacts

| ファイル | 状態 | 説明 |
|----------|------|------|
| [research.md](./research.md) | ✅ 完了 | 技術調査結果 |
| [data-model.md](./data-model.md) | ✅ 完了 | データモデル定義 |
| [quickstart.md](./quickstart.md) | ✅ 完了 | 実装クイックガイド |
| contracts/ | N/A | APIなし（フロントエンドのみ） |
| tasks.md | ⏳ 未作成 | `/speckit.tasks`で生成 |

## Next Steps

1. `/speckit.tasks` を実行してタスクリストを生成
2. `/speckit.implement` を実行して実装を開始
