(function () {
  "use strict";

  function setupCarousel(root) {
    var viewport = root.querySelector(".carousel-viewport");
    var track = root.querySelector(".carousel-track");
    var slides = root.querySelectorAll(".carousel-slide");
    var prev = root.querySelector(".carousel-prev");
    var next = root.querySelector(".carousel-next");
    var dotsWrap = root.querySelector(".carousel-dots");
    var index = 0;
    var dots = [];

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Go to example " + (i + 1));
      dot.addEventListener("click", function () { go(i); });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    function go(i) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      track.style.transform = "translateX(-" + index * 100 + "%)";
      dots.forEach(function (d, j) {
        d.classList.toggle("is-active", j === index);
        d.setAttribute("aria-current", j === index ? "true" : "false");
      });
      fitHeight();
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    }

    function fitHeight() {
      viewport.style.height = slides[index].offsetHeight + "px";
    }
    window.addEventListener("resize", fitHeight);
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(fitHeight);
      slides.forEach(function (sl) { ro.observe(sl); });
    } else {
      root.querySelectorAll("img").forEach(function (img) {
        img.addEventListener("load", fitHeight);
      });
    }

    prev.addEventListener("click", function () { go(index - 1); });
    next.addEventListener("click", function () { go(index + 1); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    });
    go(0);
  }

  document.querySelectorAll(".carousel").forEach(setupCarousel);
})();
