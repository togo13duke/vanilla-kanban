# Research: 状態管理とCRUD操作の実装

**Feature**: 002-state-crud
**Date**: 2025-12-25

## 調査項目

### 1. LocalStorage API のベストプラクティス

**決定**: JSON.stringify/parseを使用したシリアライズ方式を採用

**根拠**:
- LocalStorageは文字列のみを保存できるため、オブジェクトはJSON形式で保存する必要がある
- 標準APIであり、追加ライブラリ不要（Pure Vanilla原則に適合）
- すべてのモダンブラウザでサポート

**代替案の検討**:
- IndexedDB: より複雑なデータ構造に対応可能だが、本プロジェクトの規模には過剰（憲章のシンプルさ原則に反する）
- SessionStorage: ブラウザを閉じると消えるため、永続化要件を満たさない

**実装パターン**:
```javascript
// 保存
localStorage.setItem('vanilla-kanban', JSON.stringify(data));

// 読み込み
const data = JSON.parse(localStorage.getItem('vanilla-kanban')) || defaultData;
```

### 2. イベント委譲パターン

**決定**: ボード要素に単一のイベントリスナーを設定し、event.targetとdatasetで対象を特定

**根拠**:
- 憲章のイベント委譲原則に準拠
- 動的に追加される要素（タスクカード、削除ボタン）にも自動的にイベントが適用される
- メモリ効率が良い（個別リスナーを設定しない）

**代替案の検討**:
- 各要素に個別リスナー: 憲章で禁止されている
- MutationObserver: 過剰な複雑さ、必要ない

**実装パターン**:
```javascript
document.getElementById('board').addEventListener('click', function(e) {
  // 削除ボタンのクリック
  if (e.target.classList.contains('delete-btn')) {
    const taskId = e.target.closest('.task-card').dataset.taskId;
    // 削除処理
  }
  // 追加ボタンのクリック
  if (e.target.classList.contains('add-btn')) {
    const columnId = e.target.closest('.column').dataset.columnId;
    // 追加処理
  }
});
```

### 3. ID生成方式

**決定**: Date.now() + Math.random().toString(36).substr(2, 9)

**根拠**:
- 憲章で定められた方式
- 外部ライブラリ（uuid等）不要
- 実用上十分なユニーク性を確保

**実装パターン**:
```javascript
function generateId(prefix) {
  return prefix + '_' + Date.now() + Math.random().toString(36).substr(2, 9);
}
```

### 4. 状態更新フロー

**決定**: JSデータ更新 → DOM再描画 → LocalStorage保存の順序

**根拠**:
- 憲章のSingle Source of Truth原則に準拠
- DOMからデータを読み取らない
- データの整合性を保証

**フロー図**:
```
ユーザー操作
    ↓
Store.addTask() / Store.deleteTask()
    ↓
内部データ配列を更新
    ↓
View.renderBoard() を呼び出し
    ↓
LocalStorage に保存
```

### 5. 入力バリデーション

**決定**: trim()で空白除去後、空文字列をチェック

**根拠**:
- シンプルで十分な検証
- 特殊文字はtextContentで設定するためエスケープ不要（XSS対策は自動的に行われる）

**実装パターン**:
```javascript
const content = input.value.trim();
if (!content) {
  return; // 追加しない
}
```

### 6. エラーハンドリング

**決定**: LocalStorage容量超過時にconsole.errorでログ出力し、ユーザーに通知

**根拠**:
- LocalStorageの容量制限（約5MB）は通常の使用では到達しにくい
- シンプルなエラーハンドリングで十分

**実装パターン**:
```javascript
try {
  localStorage.setItem('vanilla-kanban', JSON.stringify(data));
} catch (e) {
  if (e.name === 'QuotaExceededError') {
    console.error('LocalStorage容量制限に達しました');
    // ユーザー通知（オプション）
  }
}
```

## 結論

技術的な不明点はすべて解消された。すべての決定は憲章の原則に準拠しており、Phase 1に進行可能。
