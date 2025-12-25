# 補足資料: 主要な学習ポイント一覧

## 📖 HTML5

### 基本構造
```html
<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body></body>
</html>
```

### data属性
```html
<div data-task-id="task_123">...</div>
```
```javascript
element.dataset.taskId  // "task_123"
```

---

## 🎨 CSS3

### CSS Variables
```css
:root {
  --color-primary: #6366f1;
}

.button {
  background: var(--color-primary);
}
```

### Flexbox
```css
.container {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  flex-direction: column;
}

.item {
  flex: 1 1 300px;  /* grow shrink basis */
}
```

### 擬似クラス・擬似要素
```css
.element:hover { }     /* マウスオーバー */
.element:focus { }     /* フォーカス時 */
.element::before { }   /* 前に挿入 */
.element:nth-child(n) { }  /* n番目の子 */
```

### アニメーション
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fadeIn 0.2s ease-out;
  transition: all 0.2s ease;
}
```

---

## 📜 JavaScript

### モジュールパターン（IIFE）
```javascript
const Module = (function () {
  let privateVar = [];

  return {
    publicMethod: function() {
      return privateVar;
    }
  };
})();
```

### DOM操作
```javascript
// 要素の作成
const el = document.createElement("div");
el.className = "class-name";
el.textContent = "安全なテキスト";  // XSS対策

// 要素の追加・削除
parent.appendChild(child);
parent.removeChild(child);

// 要素の検索
document.getElementById("id");
document.querySelector(".class");
element.closest(".ancestor");
```

### イベント処理
```javascript
// イベントデリゲーション
parent.addEventListener("click", function(e) {
  if (e.target.classList.contains("button")) {
    // 処理
  }
});

// イベント制御
e.preventDefault();   // デフォルト動作を無効化
e.stopPropagation(); // バブリングを停止
```

### 配列操作
```javascript
array.find(item => item.id === id);      // 要素を検索
array.findIndex(item => item.id === id); // インデックスを検索
array.filter(item => item.active);       // 条件でフィルタ
array.map(item => item.name);            // 変換
array.forEach(item => console.log(item)); // 繰り返し
array.push(item);                        // 末尾に追加
array.splice(index, 1);                  // 削除
```

### LocalStorage
```javascript
localStorage.setItem("key", JSON.stringify(data));
const data = JSON.parse(localStorage.getItem("key"));
```

### Drag and Drop API
```javascript
element.draggable = true;

element.addEventListener("dragstart", e => {
  e.dataTransfer.setData("text/plain", data);
});

dropZone.addEventListener("dragover", e => {
  e.preventDefault();  // ドロップを許可
});

dropZone.addEventListener("drop", e => {
  const data = e.dataTransfer.getData("text/plain");
});
```

---

## 🏗️ 設計原則

### Single Source of Truth
- データは一箇所（Store）で管理
- DOMから直接データを読まない
- 変更はStoreを通じて行う

### 関心の分離
- **Store**: データ管理
- **View**: DOM操作
- **App**: イベント処理・ロジック

### イベントデリゲーション
- 親要素でイベントをキャッチ
- 動的に追加された要素にも対応
- イベントリスナーの数を削減
