/* Анимации сайта «Место Силы». Подключается последним на всех страницах.
   Стили — motion.css. Плавная прокрутка — Lenis (как на gmk.ru), только на компьютере. */
(function () {
  "use strict";
  const doc = document.documentElement;
  const reduce = window.MS_REDUCE !== undefined ? window.MS_REDUCE : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = window.matchMedia("(min-width: 992px) and (pointer: fine)").matches;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const S = (window.MS && window.MS.S) || window.SITE || {};
  doc.classList.add("mo");

  /* ---------- Плавная прокрутка (Lenis) ---------- */
  let lenis = null;
  if (!reduce && desktop && window.Lenis) {
    lenis = new window.Lenis({ autoRaf: true, lerp: 0.086, smoothWheel: true, anchors: true });
    $$(".ms-modal, .ms-nav, select").forEach(el => el.setAttribute("data-lenis-prevent", ""));
    // окно поверх страницы: прокрутку страницы останавливаем
    new MutationObserver(() => {
      if (document.body.classList.contains("ms-lock")) lenis.stop(); else lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    if (window.MS) window.MS.lenis = lenis;
  }

  /* ---------- Один наблюдатель «блок появился на экране» ---------- */
  // by — за каким элементом следить: у фото со шторкой это рамка вокруг, а не сама картинка
  // (полностью обрезанная шторкой картинка браузер может считать невидимой — и она не открывалась).
  const targets = new Map(); // за чем следим → кому включить появление
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    targets.get(e.target).forEach(t => t.classList.add("mo-on"));
    targets.delete(e.target); seen.unobserve(e.target);
  }), { rootMargin: "0px 0px -12% 0px" });
  const watch = (el, by) => {
    if (reduce) return el.classList.add("mo-on");
    if (!(by instanceof Element)) by = el; // forEach(watch) передаёт номер, а не рамку
    if (!targets.has(by)) { targets.set(by, []); seen.observe(by); }
    targets.get(by).push(el);
  };

  /* ---------- 1. Заголовок первого экрана по словам ---------- */
  const h1 = document.querySelector(".ms-hero h1");
  if (h1 && !reduce) {
    let i = 0;
    const wrap = (node, free) => {
      const w = document.createElement("span");
      w.className = "mo-w" + (free ? " mo-w--free" : "");
      const inner = document.createElement("span");
      inner.style.setProperty("--d", (0.25 + i++ * 0.07).toFixed(2) + "s");
      inner.appendChild(node);
      w.appendChild(inner);
      return w;
    };
    Array.from(h1.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          frag.appendChild(/^\s+$/.test(part) ? document.createTextNode(part) : wrap(document.createTextNode(part)));
        });
        h1.replaceChild(frag, n);
      } else if (n.nodeType === 1) {
        const free = n.classList.contains("ms-hl");
        h1.replaceChild(wrap(n.cloneNode(true), free), n);
      }
    });
    h1.classList.add("mo-split");
    requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add("mo-go")));
  }

  /* ---------- 2. Фото шторкой ---------- */
  $$(".ms-entry > img, .ms-tile > img, .ms-card2__img, .ms-card2 > img, .ms-gallery img, .ms-photo img, .ms-cta__img, .ms-panel__img, .ms-guide img")
    .forEach(img => { img.classList.add("mo-curtain"); watch(img, img.parentElement); });

  /* ---------- 4. Лесенка: задержка по порядку внутри своего ряда ---------- */
  $$(".ms-reveal").forEach(el => {
    const sibs = Array.from(el.parentElement.children).filter(c => c.classList.contains("ms-reveal"));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + "ms";
  });

  /* ---------- 5. Шапка ---------- */
  const header = document.querySelector(".ms-header");
  const hero = document.querySelector(".ms-hero");
  if (header) {
    const logo = header.querySelector(".ms-logo img");
    const logoLight = logo && logo.getAttribute("src");
    const logoDark = S.logo || "img/logo-full.svg";
    let lastY = window.scrollY, fixed = false;
    const limit = () => (hero ? hero.offsetHeight * 0.7 : 300);
    const onScroll = () => {
      const y = window.scrollY;
      const want = y > limit();
      if (want !== fixed) {
        fixed = want;
        header.classList.toggle("mo-fix", fixed);
        if (!fixed) header.classList.remove("mo-show");
        if (logo) logo.setAttribute("src", fixed ? logoDark : logoLight);
      }
      if (fixed && Math.abs(y - lastY) > 4) header.classList.toggle("mo-show", y < lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 6. Выделение рисуется ---------- */
  $$(".ms-hl").forEach(el => {
    if (el.closest(".ms-hero")) setTimeout(() => el.classList.add("mo-on"), reduce ? 0 : 700);
    else watch(el);
  });

  /* ---------- 7. Путь участника ---------- */
  $$(".ms-path__steps").forEach(watch);

  /* ---------- 10. Бегущая лента (главная, после «Путь участника») ---------- */
  const phrases = S.ticker;
  const path = document.getElementById("path");
  if (phrases && phrases.length && path) {
    const set = () => `<div class="mo-ticker__set">${phrases.map(p => `<span>${p.replace(/</g, "&lt;")}</span><i></i>`).join("")}</div>`;
    const sec = document.createElement("section");
    sec.className = "mo-ticker";
    sec.setAttribute("aria-label", phrases.join(". "));
    sec.innerHTML = `<div class="mo-ticker__track" aria-hidden="true">${set()}${set()}</div>`;
    path.after(sec);
    // за экраном лента стоит и не тратит ресурсы (как на gmk.ru)
    new IntersectionObserver(es => es.forEach(e => sec.classList.toggle("mo-off", !e.isIntersecting)), { rootMargin: "50px" }).observe(sec);
  }
})();
