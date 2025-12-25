# Vanilla Kanban

フレームワークの魔法に頼らず、Web標準技術のみで構築された軽量なカンバンボードです。
Pure JavaScript（ES6+）、HTML5、CSS3のみで実装 - npm不要、ビルドツール不要。

## 実行方法

`index.html` をブラウザで開くだけで使えます。

## 機能

- **カラム管理**: To Do / Doing / Done などのカラムを無制限に追加
- **タスク管理**: タスクの作成・編集・削除
- **ドラッグ＆ドロップ**: タスクをカラム間で移動
- **永続化**: LocalStorageによるデータ保存（ブラウザを閉じてもデータが維持されます）
- **オフライン対応**: ネットワーク環境不要

## 技術スタック

- **HTML5**: セマンティックなマークアップ
- **CSS3**: Flexboxによるレイアウト、CSS Variablesによるテーマ管理
- **JavaScript (ES6+)**: Pure JS（トランスパイラなし）

## ディレクトリ構成

```
/
├── index.html      # メインのHTML構造
├── style.css       # スタイル定義
├── js/
│   ├── app.js      # アプリケーションのエントリーポイント
│   ├── store.js    # データ管理・LocalStorage操作
│   ├── view.js     # DOMレンダリング
│   └── dnd.js      # ドラッグ＆ドロップロジック
├── docs/           # 設計ドキュメント
└── specs/          # フィーチャー仕様
```

## データ構造

LocalStorageには以下のJSON形式で保存されます（キー: `vanilla-kanban`）:

```json
[
  {
    "id": "col_1710001",
    "title": "To Do",
    "tasks": [
      { "id": "task_1710001", "content": "タスク内容" }
    ]
  }
]
```

## 技術的制約

このプロジェクトは学習目的で以下の制約を設けています:

1. **npm禁止**: 外部ライブラリ・パッケージは一切使用しない
2. **innerHTML禁止**: XSS対策として`document.createElement()`と`appendChild()`を使用
3. **Event Delegation**: 個別要素ではなくカラム/ボード単位でイベントをキャッチ
4. **Single Source of Truth**: DOMからデータを読まず、JS内のデータ構造を正として管理

## 開発スプリント

| Sprint | 内容 | ステータス |
|--------|------|------------|
| Sprint 1 | 静的UIの構築とデータ構造の定義 | ✅ 完了 |
| Sprint 2 | 状態管理とCRUD操作の実装 | ✅ 完了 |
| Sprint 3 | ドラッグ＆ドロップの実装 | ✅ 完了 |
| Sprint 4 | リファクタリングとUX改善 | 🚧 次回 |

## ドキュメント

- [docs/product.md](docs/product.md) - プロダクトビジョンと要件（Why）
- [docs/tech.md](docs/tech.md) - 技術スタックと制約（How）
- [docs/structure.md](docs/structure.md) - データ構造とロジック（What）
- [docs/sprint.md](docs/sprint.md) - 開発スプリント計画

## ライセンス

MIT
