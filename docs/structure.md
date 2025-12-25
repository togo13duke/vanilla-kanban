# Structure & Logic (What)

## データ構造 (Schema)
LocalStorageには以下のJSON形式で保存する。配列の順序が表示順序となる。

```json
[
  {
    "id": "col_1710001",
    "title": "To Do",
    "tasks": [
      { "id": "task_1710001", "content": "要件定義を書く" },
      { "id": "task_1710002", "content": "画面設計" }
    ]
  },
  {
    "id": "col_1710002",
    "title": "Doing",
    "tasks": []
  },
  {
    "id": "col_1710003",
    "title": "Done",
    "tasks": []
  }
]
```

## 入出力フロー
1. 初期ロード (Input: LocalStorage -> Output: DOM)

    - LocalStorageからJSON取得。データがなければデフォルト（To Do, Doing, Done）を生成。

    - データを元にDOM要素（Column, Card）を動的生成してレンダリング。

2. タスク追加 (Input: User Text -> Output: DOM & LocalStorage)

    - 入力フォームのイベント発火。

    - JS内データモデル更新（Array.push）。

    - DOM更新（全再描画はコストが高いため、特定カラムへのappendChild、または差分更新）。

    - LocalStorageへ保存。

3. ドラッグ＆ドロップ (Input: Drag Events -> Output: DOM & LocalStorage)

    - dragstart: ドラッグ中の要素IDを保持。

    - dragover: ドロップ可能な領域か判定し、プレースホルダーを表示。

    - drop:
        - 移動元と移動先の配列インデックスを計算。

        - JS内データモデルで配列要素を移動（splice等を使用）。

        - DOMを新しい順序で再構築。

        - LocalStorageへ保存。

## 規約・原則
- Single Source of Truth: DOMからデータを読み取って保存するのではなく、常に「JS内のデータ変数」を正とし、変更があるたびにDOMへ反映させる。

- ID生成: 外部ライブラリ（uuid等）を使わず、Date.now() + ランダム文字列でユニークIDを生成する。
