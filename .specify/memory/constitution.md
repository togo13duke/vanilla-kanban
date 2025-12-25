<!--
SYNC IMPACT REPORT
==================
Version Change: N/A → 1.0.0 (Initial creation)
Modified Principles: N/A (New constitution)
Added Sections:
  - Core Principles (5 principles)
  - Technical Constraints
  - Development Workflow
  - Governance
Removed Sections: N/A
Templates Requiring Updates:
  - .specify/templates/plan-template.md: ✅ Compatible (Constitution Check section exists)
  - .specify/templates/spec-template.md: ✅ Compatible (No constitution-specific sections needed)
  - .specify/templates/tasks-template.md: ✅ Compatible (Phase structure aligns with principles)
Follow-up TODOs: None
-->

# Vanilla Kanban Constitution

## Core Principles

### I. Pure Vanilla（純粋なバニラ）

本プロジェクトはフレームワークやビルドツールを一切使用せず、Web標準技術のみで構築する。

- npm/package.jsonの使用は**禁止**
- React, Vue, Angular等のフレームワークは**禁止**
- トランスパイラ（Babel, TypeScript等）は**禁止**
- 外部ライブラリ（uuid, lodash等）は**禁止**
- 許可される技術: HTML5, CSS3, JavaScript (ES6+)のみ

**根拠**: フレームワークの抽象化に頼らず、DOM操作とWeb APIの本質を理解するための学習プロジェクトである。

### II. Single Source of Truth（単一の信頼できる情報源）

JavaScript内のデータ構造が唯一の正（authoritative state）である。

- DOMはデータの「ビュー」に過ぎない
- DOMから状態を読み取って更新することは**禁止**
- 状態変更の流れ: JSデータ更新 → DOM反映 → LocalStorage永続化
- LocalStorageはJSデータのバックアップであり、正ではない

**根拠**: データとビューの分離により、予測可能な状態管理とデバッグの容易さを実現する。

### III. セキュアなDOM操作

XSS脆弱性を防止し、DOM操作の本質を学ぶため、安全なDOM構築手法を使用する。

- `innerHTML`によるHTML文字列挿入は**禁止**
- `document.createElement()`と`appendChild()`を**必須**とする
- ユーザー入力は常にテキストノードとして扱う
- `textContent`プロパティで文字列を設定する

**根拠**: 学習目的のプロジェクトであっても、セキュリティのベストプラクティスに従うことで安全なコーディング習慣を身につける。

### IV. イベント委譲（Event Delegation）

パフォーマンスと保守性のため、イベントリスナーは親要素に設定する。

- 個別のタスク要素へのリスナー設定は**禁止**
- カラムまたはボード全体でイベントをキャッチする
- `event.target`と`dataset`を使用して対象要素を特定する
- 動的に追加される要素も自動的にイベントハンドリングされる

**根拠**: メモリ効率の向上と、動的要素に対する堅牢なイベント処理を実現する。

### V. シンプルさ（Simplicity）

YAGNIの原則に従い、必要最小限の実装に留める。

- 仮説的な将来要件のための設計は**禁止**
- 過度な抽象化やパターンの適用は**禁止**
- 1回限りの操作のためのヘルパー関数作成は**禁止**
- ID生成は`Date.now() + Math.random()`で十分
- 3行程度の重複コードは、早すぎる抽象化より望ましい

**根拠**: 学習プロジェクトとして、シンプルで理解しやすいコードを維持することが最優先である。

## Technical Constraints

本プロジェクトにおける技術的制約を以下に定める。

### 許可される技術スタック

| カテゴリ | 許可 | 禁止 |
|---------|------|------|
| 言語 | JavaScript (ES6+) | TypeScript, CoffeeScript |
| スタイル | CSS3, CSS Variables | Sass, Less, CSS-in-JS |
| マークアップ | HTML5 | JSX, テンプレートエンジン |
| ストレージ | LocalStorage | IndexedDB, WebSQL, 外部DB |
| ビルド | なし（直接ブラウザ実行） | Webpack, Vite, Parcel |

### データスキーマ

LocalStorageには以下のJSON形式で保存する：

```json
[
  {
    "id": "col_[timestamp][random]",
    "title": "Column Title",
    "tasks": [
      { "id": "task_[timestamp][random]", "content": "Task content" }
    ]
  }
]
```

- 配列の順序が表示順序を決定する
- IDは`Date.now() + Math.random().toString(36).substr(2, 9)`で生成する

## Development Workflow

Specifyワークフローを使用して機能開発を行う。

### 開発フロー

1. **Specify**: `/speckit.specify`で仕様書を作成
2. **Clarify**: `/speckit.clarify`で曖昧な点を解消
3. **Plan**: `/speckit.plan`で実装計画を策定
4. **Tasks**: `/speckit.tasks`でタスクリストを生成
5. **Implement**: `/speckit.implement`でタスクを実行

### コード品質基準

- コードは自己文書化を心がける
- 複雑なロジックにのみコメントを追加する
- 変数名・関数名は意図を明確に表現する
- 1つの関数は1つの責務のみを持つ

### スプリント構成

本プロジェクトは4つのスプリントで構成される：

1. **Sprint 1**: 静的UI + データ構造定義
2. **Sprint 2**: 状態管理 + CRUD操作
3. **Sprint 3**: ドラッグ＆ドロップ実装（最も複雑）
4. **Sprint 4**: リファクタリング + UX改善

## Governance

### 憲章の優先順位

本憲章はプロジェクトの最上位ガイドラインである。他のドキュメントや慣行と矛盾する場合、本憲章が優先される。

### 改正手続き

1. 改正提案は文書化され、根拠を明示する必要がある
2. 既存の原則との整合性を検証する
3. 影響を受けるテンプレートとドキュメントを更新する
4. バージョン番号を適切にインクリメントする：
   - **MAJOR**: 原則の削除または根本的な再定義
   - **MINOR**: 新しい原則やセクションの追加
   - **PATCH**: 文言の修正、明確化

### コンプライアンス確認

すべてのPRおよびコードレビューは、本憲章の原則への準拠を確認しなければならない。特に以下の点を検証する：

- [ ] npm依存関係が追加されていないか
- [ ] innerHTMLが使用されていないか
- [ ] DOMから状態を読み取っていないか
- [ ] イベント委譲パターンに従っているか
- [ ] 不必要な複雑さが導入されていないか

**Version**: 1.0.0 | **Ratified**: 2025-12-25 | **Last Amended**: 2025-12-25
