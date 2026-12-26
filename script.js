// HTMLからボタンとメッセージ表示用の要素を取得します
const button = document.querySelector("#message-button");
const clearButton = document.querySelector("#clear-button");
const message = document.querySelector("#message");

// ボタンがクリックされたときにメッセージを表示します
button.addEventListener("click", () => {
  message.textContent = "僕の名前はぶらんだよ！";
});

// クリアボタンがクリックされたときにメッセージを消します
clearButton.addEventListener("click", () => {
  message.textContent = "";
});
