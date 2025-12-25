# Quickstart: ドラッグ＆ドロップ (DnD) の実装

**Date**: 2025-12-25
**Feature**: 003-drag-drop

## 概要

このドキュメントは、ドラッグ＆ドロップ機能の実装に必要な最小限の情報を提供する。

## 前提条件

- Sprint 1, 2が完了済み
- 以下のファイルが存在すること:
  - `index.html`
  - `style.css`
  - `js/store.js`
  - `js/view.js`
  - `js/app.js`

## 変更対象ファイル

| ファイル | 変更内容 |
|----------|----------|
| `js/dnd.js` | 【新規】DnDモジュール全体 |
| `js/store.js` | `moveTask()` 関数を追加 |
| `js/view.js` | タスクカードに `draggable="true"` を追加 |
| `js/app.js` | DnD初期化の呼び出しを追加 |
| `style.css` | DnD用CSSクラスを追加 |
| `index.html` | `dnd.js` のscriptタグを追加 |

## 実装順序

```
1. Store.moveTask()を追加
   └─> タスク移動のデータロジック

2. View.createTaskCard()を更新
   └─> draggable属性の付与

3. style.cssにDnD用スタイルを追加
   └─> .dragging, .drag-over クラス

4. js/dnd.jsを新規作成
   └─> DnDイベントハンドラ

5. index.htmlにdnd.jsを追加
   └─> scriptタグ

6. app.jsにDnD初期化を追加
   └─> DnD.init()呼び出し
```

## 主要なコード構造

### dnd.js モジュール構造

```javascript
const DnD = (function () {
  let dragState = null;  // ドラッグ状態

  function handleDragStart(event) { ... }
  function handleDragEnd(event) { ... }
  function handleDragOver(event) { ... }
  function handleDragLeave(event) { ... }
  function handleDrop(event) { ... }

  function init(renderCallback) { ... }

  return {
    init: init
  };
})();
```

### Store.moveTask() シグネチャ

```javascript
function moveTask(taskId, fromColumnId, toColumnId, newIndex) {
  // タスクを移動
  // returns: boolean (成功/失敗)
}
```

## テスト手順

### 手動テストチェックリスト

1. **カラム間移動**
   - [X] タスクを別カラムにドラッグ＆ドロップ
   - [X] タスクが新しいカラムに表示される
   - [X] ブラウザリロード後も状態が保持

2. **同一カラム内順序変更**
   - [X] タスクを同じカラム内の別位置にドロップ
   - [X] 順序が正しく変更される

3. **空カラムへのドロップ**
   - [X] 空のカラムにタスクをドロップ
   - [X] タスクがカラムに追加される

4. **視覚的フィードバック**
   - [X] ドラッグ中にタスクが半透明になる
   - [X] ドロップ可能領域がハイライトされる

## トラブルシューティング

| 症状 | 原因と解決策 |
|------|-------------|
| ドラッグできない | `draggable="true"` が設定されているか確認 |
| ドロップできない | `event.preventDefault()` がdragoverで呼ばれているか確認 |
| 位置がずれる | `getDropIndex()` のロジックを確認 |
| 状態が保存されない | `Store.moveTask()` で `_save()` が呼ばれているか確認 |

## 参考リンク

- [MDN: HTML Drag and Drop API](https://developer.mozilla.org/ja/docs/Web/API/HTML_Drag_and_Drop_API)
- [MDN: DataTransfer](https://developer.mozilla.org/ja/docs/Web/API/DataTransfer)
