# Vanilla JavaScript 学習パス

## 📊 レベル別プロジェクト一覧

```
初級: Vanilla Kanban（現在のプロジェクト）
  ↓
中級: Vanilla Weather（天気予報アプリ）
  ↓
上級: Vanilla Markdown Editor（マークダウンエディタ）
```

---

# 🟢 初級: Vanilla Kanban（完了）

**学習した要素:**
- HTML基本構造、data属性
- CSS Flexbox、Variables、アニメーション
- JavaScript DOM操作、IIFE、LocalStorage
- Drag and Drop API
- イベントデリゲーション

---

# 🟡 中級: Vanilla Weather（天気予報アプリ）

## 概要

外部APIから天気データを取得し、現在地や検索した都市の天気を表示するアプリケーション。

## 完成イメージ

```
┌─────────────────────────────────────────────┐
│  🌤️  Vanilla Weather                        │
├─────────────────────────────────────────────┤
│  [ 都市名を入力... ] [🔍]  [📍現在地]        │
├─────────────────────────────────────────────┤
│                                             │
│        Tokyo, Japan                         │
│        ☀️  25°C                             │
│        晴れ                                  │
│        湿度: 65%  風速: 3m/s                 │
│                                             │
├─────────────────────────────────────────────┤
│  5日間予報                                   │
│  ┌────┬────┬────┬────┬────┐               │
│  │Mon │Tue │Wed │Thu │Fri │               │
│  │🌤️ │☁️ │🌧️ │🌧️ │☀️ │               │
│  │24° │22° │19° │18° │23° │               │
│  └────┴────┴────┴────┴────┘               │
├─────────────────────────────────────────────┤
│  最近検索した都市: Tokyo | Osaka | Kyoto    │
└─────────────────────────────────────────────┘
```

## 新しく学べる要素

### 1. 非同期処理（最重要）

```javascript
// Promise
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// async/await
async function getWeather(city) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
```

### 2. Fetch API & REST API

```javascript
const API_KEY = 'your_api_key';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

const response = await fetch(url);
if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}
```

### 3. ES6+構文

```javascript
// アロー関数
const add = (a, b) => a + b;

// テンプレートリテラル
const html = `<div>${data.name}: ${data.temp}°C</div>`;

// 分割代入
const { name, main: { temp, humidity } } = weatherData;

// スプレッド構文
const newHistory = [...history, city];
```

### 4. Geolocation API

```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    const { latitude, longitude } = position.coords;
    getWeatherByCoords(latitude, longitude);
  },
  (error) => {
    console.error('位置情報の取得に失敗');
  }
);
```

### 5. エラーハンドリング

```javascript
try {
  const data = await fetchWeather(city);
} catch (error) {
  if (error.name === 'TypeError') {
    showError('ネットワーク接続を確認してください');
  } else if (error.status === 404) {
    showError('都市が見つかりません');
  } else {
    showError('予期しないエラーが発生しました');
  }
}
```

### 6. 日付操作

```javascript
const date = new Date(timestamp * 1000);
const formatted = new Intl.DateTimeFormat('ja-JP', {
  weekday: 'short',
  month: 'short',
  day: 'numeric'
}).format(date);
```

### 7. CSS Grid

```css
.forecast {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
```

### 8. ダークモード

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #1a1a2e;
    --text-color: #eee;
  }
}
```

## スプリント構成

| Sprint | 内容 |
|--------|------|
| 1 | UIの構築（CSS Grid、ダークモード） |
| 2 | 非同期処理とAPI連携（fetch, async/await） |
| 3 | Geolocation API、エラーハンドリング |
| 4 | 検索履歴、日付フォーマット、UX改善 |

## 使用API（無料）

- [OpenWeatherMap](https://openweathermap.org/api) - 無料枠あり

---

# 🔴 上級: Vanilla Markdown Editor

## 概要

リアルタイムプレビュー付きのMarkdownエディタ。ファイル管理、自動保存、エクスポート機能を持つ。

## 完成イメージ

```
┌─────────────────────────────────────────────────────────────┐
│  📝 Vanilla Markdown Editor                    [💾][📥][⚙️] │
├──────────────────────┬──────────────────────────────────────┤
│ 📁 Files             │  ┌─ Editor ─────────────────────────┐│
│ ├─ 📄 README.md     ◀│  │ # Hello World                   ││
│ ├─ 📄 notes.md       │  │                                  ││
│ └─ 📄 draft.md       │  │ This is **bold** and *italic*.  ││
│                      │  │                                  ││
│ [+ New File]         │  │ ```javascript                   ││
│                      │  │ const x = 1;                    ││
├──────────────────────┤  │ ```                             ││
│ 📑 Outline           │  └──────────────────────────────────┘│
│ ├─ Hello World       │  ┌─ Preview ────────────────────────┐│
│ └─ Section 2         │  │ 𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝                      ││
│                      │  │                                  ││
│                      │  │ This is 𝐛𝐨𝐥𝐝 and 𝘪𝘵𝘢𝘭𝘪𝘤.        ││
│                      │  │                                  ││
│                      │  │ ┌──────────────────────────────┐ ││
│                      │  │ │ const x = 1;                 │ ││
│                      │  │ └──────────────────────────────┘ ││
└──────────────────────┴──────────────────────────────────────┘
```

## 新しく学べる要素

### 1. 正規表現

```javascript
// Markdownパース
const boldRegex = /\*\*(.+?)\*\*/g;
const italicRegex = /\*(.+?)\*/g;
const headingRegex = /^(#{1,6})\s+(.+)$/gm;
const codeBlockRegex = /```(\w+)?\n([\s\S]+?)```/g;
const linkRegex = /\[(.+?)\]\((.+?)\)/g;

text = text.replace(boldRegex, '<strong>$1</strong>');
text = text.replace(italicRegex, '<em>$1</em>');
```

### 2. タイマー・デバウンス

```javascript
// デバウンス（連続入力時の負荷軽減）
let debounceTimer;
function debounce(func, delay) {
  return function(...args) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => func.apply(this, args), delay);
  };
}

// 自動保存
const autoSave = debounce(() => {
  localStorage.setItem('draft', editor.value);
}, 1000);

editor.addEventListener('input', autoSave);
```

### 3. File API

```javascript
// ファイル読み込み
const input = document.createElement('input');
input.type = 'file';
input.accept = '.md,.txt';

input.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  const text = await file.text();
  editor.value = text;
});

// ファイルダウンロード
function downloadFile(content, filename) {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
```

### 4. Clipboard API

```javascript
// コピー
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('コピーしました');
  } catch (err) {
    console.error('コピーに失敗:', err);
  }
}

// ペースト
async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText();
  insertAtCursor(text);
}
```

### 5. IndexedDB（大容量データ保存）

```javascript
// LocalStorageより大容量のデータを保存可能
const request = indexedDB.open('MarkdownDB', 1);

request.onupgradeneeded = (e) => {
  const db = e.target.result;
  db.createObjectStore('files', { keyPath: 'id' });
};

request.onsuccess = (e) => {
  const db = e.target.result;
  const tx = db.transaction('files', 'readwrite');
  const store = tx.objectStore('files');
  store.put({ id: 'file1', content: '...' });
};
```

### 6. Mutation Observer

```javascript
// DOM変更の監視
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    // プレビューの変更を検知
    updateOutline();
  });
});

observer.observe(preview, { childList: true, subtree: true });
```

### 7. Resize Observer

```javascript
// サイズ変更の監視（レスポンシブ対応）
const resizeObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    if (entry.contentRect.width < 600) {
      switchToMobileLayout();
    }
  }
});

resizeObserver.observe(container);
```

### 8. Keyboard Shortcuts

```javascript
document.addEventListener('keydown', (e) => {
  // Cmd/Ctrl + S: 保存
  if ((e.metaKey || e.ctrlKey) && e.key === 's') {
    e.preventDefault();
    saveFile();
  }

  // Cmd/Ctrl + B: 太字
  if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
    e.preventDefault();
    wrapWithBold();
  }
});
```

### 9. Web Workers（重い処理のバックグラウンド実行）

```javascript
// メインスレッド
const worker = new Worker('markdown-worker.js');

worker.postMessage({ text: editorContent });

worker.onmessage = (e) => {
  preview.innerHTML = e.data.html;
};

// markdown-worker.js
self.onmessage = (e) => {
  const html = parseMarkdown(e.data.text);
  self.postMessage({ html });
};
```

### 10. CSS Position詳細 & z-index

```css
/* サイドバー（固定） */
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 250px;
  height: 100vh;
  z-index: 100;
}

/* モーダル */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}
```

## スプリント構成

| Sprint | 内容 |
|--------|------|
| 1 | UIレイアウト（Grid, Position, resize） |
| 2 | Markdownパーサー（正規表現） |
| 3 | ファイル管理（File API, IndexedDB） |
| 4 | 自動保存、デバウンス、キーボードショートカット |
| 5 | Web Workers、パフォーマンス最適化 |
| 6 | エクスポート、Clipboard API、UX改善 |

---

# 📊 学習要素の比較表

| 要素 | 初級(Kanban) | 中級(Weather) | 上級(Markdown) |
|------|:------------:|:-------------:|:--------------:|
| **HTML基礎** | ✅ | ✅ | ✅ |
| **セマンティックHTML** | △ | ✅ | ✅ |
| **CSS Flexbox** | ✅ | ✅ | ✅ |
| **CSS Grid** | ❌ | ✅ | ✅ |
| **CSS Variables** | ✅ | ✅ | ✅ |
| **Position/z-index** | △ | △ | ✅ |
| **ダークモード** | ❌ | ✅ | ✅ |
| **DOM操作** | ✅ | ✅ | ✅ |
| **イベント処理** | ✅ | ✅ | ✅ |
| **LocalStorage** | ✅ | ✅ | ✅ |
| **ES6+構文** | △ | ✅ | ✅ |
| **Promise/async-await** | ❌ | ✅ | ✅ |
| **Fetch API** | ❌ | ✅ | ❌ |
| **正規表現** | ❌ | ❌ | ✅ |
| **タイマー/デバウンス** | ❌ | △ | ✅ |
| **File API** | ❌ | ❌ | ✅ |
| **IndexedDB** | ❌ | ❌ | ✅ |
| **Clipboard API** | ❌ | ❌ | ✅ |
| **Geolocation API** | ❌ | ✅ | ❌ |
| **Web Workers** | ❌ | ❌ | ✅ |
| **Observers** | ❌ | ❌ | ✅ |
| **Drag and Drop** | ✅ | ❌ | △ |
| **エラーハンドリング** | △ | ✅ | ✅ |
| **日付操作** | △ | ✅ | ✅ |

---

# 🏆 ボーナス: 超上級プロジェクト案

**Vanilla Collaborative Editor（リアルタイム共同編集）**

追加で学べる要素:
- WebSocket API
- Service Workers
- Cache API
- History API
- Notification API
- Server-Sent Events

---

# 🔧 並行して学ぶべきスキル

プロジェクトと**並行して**学ぶべき重要なスキルです。

```
        プロジェクト進行
             ↓
🟢 初級   🟡 中級   🔴 上級   → フレームワーク
 Kanban   Weather  Markdown
   │         │        │
   ├─────────┼────────┤
   │         │        │
   ▼         ▼        ▼
DevTools  エラー    テスト
デバッグ  ハンドリング クラス構文
          セキュリティ
```

---

## 1️⃣ DevToolsデバッグ（初級と同時）

### 学ぶタイミング: **Kanbanプロジェクト開始直後**

**理由**: 最初から使えると学習効率が3倍になる

| 機能 | 使い所 | 習得時間 |
|------|--------|---------|
| **Elements** | HTML/CSS確認・編集 | 1時間 |
| **Console** | `console.log()` デバッグ | 30分 |
| **Sources** | ブレークポイント、ステップ実行 | 2時間 |
| **Network** | API通信確認（中級で必須） | 1時間 |
| **Application** | LocalStorage確認 | 30分 |

### 学習リソース
```
YouTube: "Chrome DevTools チュートリアル" で検索
公式: https://developer.chrome.com/docs/devtools/
```

### Kanbanでの実践

```javascript
// Console
console.log('columns:', Store.getColumns());
console.table(columns);  // 表形式で表示

// デバッグ用
debugger;  // ここでブレーク

// Elementsパネルでリアルタイムにスタイル調整
```

---

## 2️⃣ エラーハンドリング（中級で本格化）

### 学ぶタイミング: **Weatherプロジェクト**

**理由**: API通信で必ずエラーが発生する

| 段階 | 内容 | プロジェクト |
|------|------|-------------|
| 基礎 | `try/catch`、エラーメッセージ表示 | Kanban |
| 本格 | HTTPエラー、ネットワークエラー、カスタムエラー | Weather |
| 高度 | グローバルエラーハンドラー、エラー境界 | Markdown |

### Weatherでの実践

```javascript
async function getWeather(city) {
  try {
    const response = await fetch(url);

    // HTTPエラー
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('都市が見つかりません');
      }
      throw new Error(`サーバーエラー: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    // ネットワークエラー
    if (error.name === 'TypeError') {
      showError('インターネット接続を確認してください');
    } else {
      showError(error.message);
    }
    return null;
  }
}
```

---

## 3️⃣ セキュリティ（中級〜上級）

### 学ぶタイミング: **WeatherとMarkdownの間、または並行**

| リスク | 学ぶ場所 | 対策 |
|--------|----------|------|
| **XSS** | Kanban（既習） | `textContent` 使用、`innerHTML` 禁止 |
| **APIキー漏洩** | Weather | 環境変数、バックエンドプロキシ |
| **CORS** | Weather | 仕組みの理解 |
| **入力検証** | 全プロジェクト | クライアント＆サーバー両方で検証 |
| **CSP** | Markdown | Content Security Policy |

### 学習時間: 約5-10時間（座学）

### 実践例: Weather

```javascript
// ❌ APIキーをフロントエンドに直接書く（危険）
const API_KEY = 'abc123';

// ✅ 本番では...
// 1. 環境変数（開発時）
// 2. バックエンドプロキシ経由（本番）
// 3. APIキーに制限をかける（リファラー制限等）
```

---

## 4️⃣ クラス構文（上級またはTypeScript移行時）

### 学ぶタイミング: **Markdownプロジェクト or TypeScript移行時**

**理由**:
- IIFEパターンを先に理解しておくと、クラスの利点が明確になる
- TypeScriptではクラス構文がよく使われる

| パターン | プロジェクト |
|----------|-------------|
| IIFE/モジュールパターン | Kanban, Weather |
| クラス構文 | Markdown（オプション）or TypeScript |

### クラス構文への移行例

```javascript
// IIFE（今まで）
const Store = (function () {
  let columns = [];
  return {
    getColumns: () => columns,
  };
})();

// クラス（移行後）
class Store {
  #columns = [];  // プライベートフィールド

  getColumns() {
    return this.#columns;
  }
}

const store = new Store();
```

### 学習時間: 約3-5時間

---

## 5️⃣ テスト（上級完了後 or 並行）

### 学ぶタイミング: **Markdown完了後** または **別の専用プロジェクト**

**理由**:
- テストはある程度コードが書ける状態で学ぶ方が効率的
- 最初からテストを意識すると進捗が遅くなる

| 種類 | 内容 | ツール |
|------|------|--------|
| **ユニットテスト** | 関数単位のテスト | Jest（ブラウザ外）、Vitest |
| **E2Eテスト** | UIを含む統合テスト | Playwright、Cypress |

### 学習順序

```
1. まず動くものを作る（3プロジェクト）
2. 後からテストを追加する練習
3. TDD（テスト駆動開発）を学ぶ
```

### 学習時間: 約10-15時間（基礎）

### 実践例: Kanbanにテスト追加

```javascript
// store.test.js
describe('Store', () => {
  test('タスクを追加できる', () => {
    const result = Store.addTask('col_1', 'テストタスク');
    expect(result.success).toBe(true);
    expect(result.task.content).toBe('テストタスク');
  });

  test('空のタスクはエラー', () => {
    const result = Store.addTask('col_1', '');
    expect(result.success).toBe(false);
  });
});
```

---

# ⏱️ 学習時間の見積もり

## レベル別所要時間

| プロジェクト | 初心者 | 経験者 | 週換算（初心者）|
|--------------|--------|--------|-----------------|
| 🟢 **初級: Kanban** | 2-3週間 | 1週間 | Week 1-3 |
| 🟡 **中級: Weather** | 3-4週間 | 1.5週間 | Week 4-7 |
| 🔴 **上級: Markdown** | 4-6週間 | 2-3週間 | Week 8-13 |
| **プロジェクト合計** | **9-13週間** | **4.5-5.5週間** | 約2-3ヶ月 |

## 並行スキルの追加時間

| スキル | いつ学ぶ？ | 追加時間 |
|--------|-----------|---------|
| **DevToolsデバッグ** | 初級開始と同時（必須） | +5h |
| **エラーハンドリング** | 中級で本格化 | +5h |
| **セキュリティ** | 中級〜上級で座学 | +10h |
| **クラス構文** | 上級 or TypeScript移行時 | +5h |
| **テスト** | 上級完了後 | +15h |
| **追加スキル合計** | | **+35-40h** |

## 合計時間

```
初心者:    約 150-200 時間（2-3ヶ月）+ 40時間 = 約190-240時間
経験者:    約  60-80 時間（1-1.5ヶ月）+ 40時間 = 約100-120時間
```

---

# 📅 更新版タイムライン

```
Week 1-3   🟢 Kanban + DevToolsデバッグ（並行）
Week 4-7   🟡 Weather + エラーハンドリング + セキュリティ基礎
Week 8-13  🔴 Markdown + クラス構文（オプション）
Week 14-15 📝 テスト基礎（Kanbanにテスト追加）
Week 16〜  → TypeScript/フレームワーク
```

## 現実的なスケジュール例

```
2025年1月      🟢 Kanban + DevTools
2025年2月      🟡 Weather + エラーハンドリング + セキュリティ
2025年3月      🔴 Markdown + クラス構文
2025年4月前半  📝 テスト基礎
2025年4月後半〜 → TypeScript/フレームワークへ移行可能
```

---

# 🎯 TypeScript/フレームワークへの移行

## 3プロジェクト完走後に身につく基盤

| 習得済みスキル | TypeScript/フレームワークでの対応 |
|---------------|----------------------------------|
| **DOM操作** | フレームワークの仮想DOMを理解しやすい |
| **状態管理** (Store) | React useState, Vuex, Redux の概念と同じ |
| **コンポーネント設計** (View) | React/Vueコンポーネントの考え方と同じ |
| **イベントデリゲーション** | フレームワークのイベント処理の仕組み理解 |
| **非同期処理** (async/await) | そのままTypeScript/フレームワークで使用 |
| **ES6+構文** | TypeScript/フレームワークの必須知識 |
| **モジュールパターン** | ESモジュール、import/exportの理解に繋がる |

## TypeScriptへの移行（学習量: ★★☆☆☆）

| 新規学習 | 説明 | 難易度 |
|----------|------|--------|
| 型注釈 | `let x: number = 1` | 簡単 |
| インターフェース | `interface Task { id: string; content: string }` | 簡単 |
| ジェネリクス | `Array<Task>`, `Promise<Response>` | 中程度 |
| ESモジュール | `import/export` 構文 | 簡単 |

## フレームワークへの移行（学習量: ★★★☆☆）

推奨順:
1. **Svelte** - 最もVanilla JSに近い
2. **Vue** - テンプレートが直感的
3. **React** - 最も市場ニーズが高い

---

# ✅ 完走チェックリスト

## 🟢 初級: Kanban
- [ ] HTML/CSS基礎を習得
- [ ] DOM操作ができる
- [ ] LocalStorageを使える
- [ ] イベントデリゲーションを理解
- [ ] Drag&Dropを実装できる
- [ ] DevToolsでデバッグできる

## 🟡 中級: Weather
- [ ] async/awaitを使える
- [ ] Fetch APIでデータ取得できる
- [ ] エラーハンドリングができる
- [ ] CSS Gridを使える
- [ ] Geolocation APIを使える
- [ ] セキュリティの基本を理解

## 🔴 上級: Markdown
- [ ] 正規表現を使える
- [ ] File APIを使える
- [ ] IndexedDBを使える
- [ ] デバウンスを実装できる
- [ ] キーボードショートカットを実装できる
- [ ] クラス構文を理解している

## 📝 テスト
- [ ] ユニットテストを書ける
- [ ] テストの考え方を理解している

