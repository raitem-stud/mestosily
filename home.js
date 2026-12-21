/* Главная: фото первого экрана едет медленнее страницы (эффект глубины).
   Подключается только на главной, после app.js. */
(function () {
  if (window.MS_REDUCE) return;
  const img = document.querySelector(".ms-home .ms-hero__bg");
  if (!img) return;
  let ticking = false;
  function update() {
    ticking = false;
    const r = img.closest(".ms-hero").getBoundingClientRect();
    if (r.bottom < 0) return;
    img.style.translate = `0 ${(-r.top * .25).toFixed(1)}px`;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
