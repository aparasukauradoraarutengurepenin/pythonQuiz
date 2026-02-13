// 1. JSONファイルを読み込む代わりに、変数に直接データを入れる
const questions = [
  {
    "id": 1,
    "question": "Pythonで画面に文字を表示する関数はどれ？",
    "options": ["print()", "echo()", "console.log()", "printf()"],
    "answer": "print()",
    "explanation": "Pythonでは `print()` を使います。ちなみに `console.log()` はJavaScriptの命令です。"
  },
  {
    "id": 2,
    "question": "変数 x に 10 を代入する正しい書き方は？",
    "options": ["x : 10", "x = 10", "10 = x", "int x == 10"],
    "answer": "x = 10",
    "explanation": "プログラミングでの `=` は「右の値を左に入れる」という意味です。"
  },
  {
    "id": 3,
    "question": "Pythonでリストの要素数を取得する関数はどれ？",
    "options": ["count()", "len()", "size()", "length()"],
    "answer": "len()",
    "explanation": "`len()` はリストや文字列の要素数を返します。"
  },
  {
    "id": 4,
    "question": "Pythonでコメントを書くにはどうする？",
    "options": ["// コメント", "# コメント", "<!-- コメント -->", "/* コメント */"],
    "answer": "# コメント",
    "explanation": "Pythonでは `#` を使ってコメントを書きます。`//` や `<!-- -->` や `/* */` は他の言語で使われます。"
  }
];

let currentIdx = 0;

// 起動時に最初の問題を表示
window.onload = () => {
    showQuestion();
};

function showQuestion() {
    const q = questions[currentIdx];
    document.getElementById('question-text').textContent = q.question;
    const btnArea = document.getElementById('options-buttons');
    btnArea.innerHTML = ''; 
    document.getElementById('result-area').classList.add('hidden');

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt);
        btnArea.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const q = questions[currentIdx];
    const judge = document.getElementById('judgement');
    const resultArea = document.getElementById('result-area');

    if (selected === q.answer) {
        judge.textContent = "正解！🎉";
        judge.className = "correct";
    } else {
        judge.textContent = "不正解...😢";
        judge.className = "wrong";
    }

    document.getElementById('explanation-text').textContent = q.explanation;
    resultArea.classList.remove('hidden');
}

document.getElementById('next-btn').onclick = () => {
    currentIdx++;
    if (currentIdx < questions.length) {
        showQuestion();
    } else {
        alert("全問終了です！お疲れ様でした！");
        currentIdx = 0;
        showQuestion();
    }
};