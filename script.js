// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// フォーム送信イベント（デモ用アラート）
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("送信ありがとうございます！\nメッセージを受け付けました。");
  this.reset();
});
