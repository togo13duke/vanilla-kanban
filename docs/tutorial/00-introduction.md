# Vanilla Kanbanチュートリアル - 入門編

## はじめに

このチュートリアルでは、**フレームワークを一切使わずに**、純粋なHTML、CSS、JavaScriptだけでカンバンボードを構築します。

### 🎯 このチュートリアルで学べること

1. **HTML5** - セマンティックなマークアップの書き方
2. **CSS3** - Flexbox、CSS Variables、モダンなデザインの実装
3. **JavaScript (ES6+)** - DOM操作、イベント処理、データ管理
4. **設計パターン** - モジュールパターン、関心の分離

### 📁 最終的なプロジェクト構成

```
vanilla-kanban/
├── index.html      # メインのHTML構造
├── style.css       # スタイル定義
└── js/
    ├── store.js    # データ管理・LocalStorage操作
    ├── view.js     # DOMレンダリング
    ├── dnd.js      # ドラッグ＆ドロップロジック
    └── app.js      # アプリケーションのエントリーポイント
```

### ⚠️ 技術的な制約（学習目的）

このプロジェクトでは、以下の制約を設けています：

| 制約 | 理由 |
|------|------|
| **npm禁止** | 外部ライブラリに頼らず基礎を理解する |
| **innerHTML禁止** | XSS対策として安全なDOM操作を学ぶ |
| **Event Delegation** | 効率的なイベント処理を学ぶ |
| **Single Source of Truth** | データ管理の基本原則を学ぶ |

---

## スプリント構成

このチュートリアルは4つのスプリントで構成されています：

| Sprint | 内容 | 学習する技術 |
|--------|------|--------------|
| **Sprint 1** | 静的UIの構築 | HTML5, CSS3 (Flexbox, Variables) |
| **Sprint 2** | 状態管理とCRUD | JavaScript DOM操作, LocalStorage |
| **Sprint 3** | ドラッグ＆ドロップ | Drag and Drop API |
| **Sprint 4** | リファクタリングとUX改善 | バリデーション, 編集機能 |

---

## 次のステップ

[Sprint 1: 静的UIの構築](./01-sprint1-static-ui.md)へ進みましょう！
