const images = ["img/mv1.png", "img/mv2.png", "img/mv3.png"];

let current = 0;

$(".bg").css("background-image", `url(${images[current]})`);

setInterval(() => {
  current = (current + 1) % images.length;
  $(".bg").css("background-image", `url(${images[current]})`);
}, 5000);

// タブメニュー
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-btn");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((tab) => tab.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active"));

    tab.classList.add("active");
    contents[index].classList.add("active");
  });
});

// ハンバーガーメニュー
$(function () {
  $(".hum").on("click", function () {
    $(this).toggleClass("open");
    $(".hum-menu").toggleClass("active");
    $("body").toggleClass("no-scroll");
  });
});

// メニューが表示されている時に画面をクリックした場合
$(".head-li a,.reservation-btn").on("click", function () {
  $(".hum").removeClass("open");
  $(".hum-menu").removeClass("active");
  $("body").removeClass("no-scroll");
});

// ページ内スクロール
$('a[href^="#"]').click(function () {
  const speed = 1000;
  let href = $(this).attr("href");
  let target = $(href == "#" || href == "" ? "html" : href);
  let position = target.offset().top;
  $("body,html").animate({ scrollTop: position }, speed, "swing");
  return false;
});
