// 深色模式按鈕：切換 body 的 dark class
document.querySelector("#theme-btn").addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// 看詳細按鈕：顯示或隱藏作品說明
document.querySelector("#detail-btn").addEventListener("click", function () {
  document.querySelector("#detail").classList.toggle("d-none");
});
