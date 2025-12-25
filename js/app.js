(function () {
  const dummyData = [
    {
      id: "col_1735123456789abc",
      title: "To Do",
      tasks: [
        { id: "task_1735123456789def", content: "要件定義を書く" },
        { id: "task_1735123456790ghi", content: "画面設計を作成する" },
      ],
    },
    {
      id: "col_1735123456791jkl",
      title: "Doing",
      tasks: [
        { id: "task_1735123456792mno", content: "HTMLの基本構造を作成" },
      ],
    },
    {
      id: "col_1735123456793pqr",
      title: "Done",
      tasks: [
        { id: "task_1735123456794stu", content: "プロジェクトの初期設定" },
        {
          id: "task_1735123456795vwx",
          content:
            "READMEを作成し、ローカルでの利用手順や確認ポイントをまとめた上で、レビュー用の情報を整理する",
        },
      ],
    },
  ];

  document.addEventListener("DOMContentLoaded", function () {
    View.renderBoard(dummyData);
  });
})();
