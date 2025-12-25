# Tech Stack & Implementation (How)

## 技術スタック
* **HTML5:** セマンティックなマークアップ。
* **CSS3:** Flexboxによるレイアウト、CSS Variablesによるテーマ管理。
* **JavaScript (ES6+):** Pure JS。トランスパイラなし。

## ディレクトリ構成
```text
/
├── index.html      # メインのHTML構造
├── style.css       # スタイル定義
├── js/
│   ├── app.js      # アプリケーションのエントリーポイント
│   ├── store.js    # データ管理・LocalStorage操作クラス
│   ├── view.js     # DOMレンダリング担当クラス
│   └── dnd.js      # ドラッグ＆ドロップロジック
└── readme.md
```

## 技術的制約・ルール
1. npm禁止: package.json を使用しない。
2. innerHTMLの制限: XSS対策およびパフォーマンス学習のため、タスク追加時は document.createElement() と appendChild() を使用する。
3. Event Delegation: 個別の要素ではなく、カラムまたはボード全体でイベントをキャッチする。

## 使用する主なWeb API
- window.localStorage
- HTMLElement.draggable / dragstart / dragover / drop events
- dataset (data属性)
