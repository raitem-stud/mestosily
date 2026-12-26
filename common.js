/* Режим просмотра анимаций: ?motion=1 включает их, даже если в системе стоит «уменьшить движение»
   (запоминается до закрытия вкладки), ?motion=0 возвращает обычное поведение. */
(function () {
  const q = location.search;
  if (/[?&]motion=1/.test(q)) sessionStorage.setItem("ms-motion", "1");
  if (/[?&]motion=0/.test(q)) sessionStorage.removeItem("ms-motion");
  const force = sessionStorage.getItem("ms-motion") === "1";
  if (force) document.documentElement.classList.add("mo-force");
  window.MS_REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches && !force;
})();
/* Общее для всех страниц: оформление, шапка, подвал, форма заявки, видео, анимации.
   Подключается после content.js. Тексты страниц — в content.js (главная) и page-*.js (направления). */
(function () {
  const S = window.SITE;

  /* ---------- Адрес картинок (если страница стоит не рядом с папкой img) ---------- */
  function rebase(obj) {
    if (!S.assetsBase) return obj;
    const base = S.assetsBase.replace(/\/?$/, "/");
    (function walk(o) {
      for (const k in o) {
        if (typeof o[k] === "string" && /^img\//.test(o[k])) o[k] = base + o[k];
        else if (o[k] && typeof o[k] === "object") walk(o[k]);
      }
    })(obj);
    return obj;
  }
  rebase(S);

  /* ---------- Оформление: шрифты, межбуквенное, главный цвет ---------- */
  const FONT_AXES = {
    "Inter": "ital,wght@0,300..700;1,300..700", "Inter Tight": "ital,wght@0,300..700;1,300..700",
    "Manrope": "wght@300..700", "Montserrat": "ital,wght@0,300..700;1,300..700",
    "Raleway": "ital,wght@0,300..700;1,300..700", "Roboto": "ital,wght@0,300..700;1,300..700",
    "Open Sans": "ital,wght@0,300..700;1,300..700", "Nunito": "ital,wght@0,300..700;1,300..700",
    "Rubik": "ital,wght@0,300..700;1,300..700", "Jost": "ital,wght@0,300..700;1,300..700",
    "Exo 2": "ital,wght@0,300..700;1,300..700", "Lora": "ital,wght@0,400..700;1,400..700",
    "Playfair Display": "ital,wght@0,400..700;1,400..700", "Onest": "wght@300..700",
    "Golos Text": "wght@400..700", "Unbounded": "wght@300..700", "Oswald": "wght@300..700"
  };
  const D = Object.assign({ headFont: "Manrope", bodyFont: "Inter", letterSpacing: -4, accent: "#5d7942" }, S.design || {});
  [...new Set([D.headFont, D.bodyFont])].forEach(f => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(f).replace(/%20/g, "+") +
      (FONT_AXES[f] ? ":" + FONT_AXES[f] : "") + "&display=swap";
    document.head.appendChild(l);
  });
  const rs = document.documentElement.style;
  rs.setProperty("--head", `"${D.headFont}", "${D.bodyFont}", system-ui, sans-serif`);
  rs.setProperty("--body", `"${D.bodyFont}", system-ui, -apple-system, "Segoe UI", sans-serif`);
  rs.setProperty("--ls", (Number(D.letterSpacing) || 0) / 100 + "em");
  rs.setProperty("--accent", D.accent);

  /* ---------- Помощники ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // ==фраза== в тексте → выделение из UI-кита (ui-kit.css → .ms-hl)
  const mark = v => esc(v).replace(/==(.+?)==/g, '<span class="ms-hl"><span class="ms-hl__t">$1</span></span>');
  const plain = v => String(v == null ? "" : v).replace(/==/g, "");
  const txt = s => esc(s).replace(/\n/g, "<br>");

  // Кнопка: с href — ссылка (внешняя открывается в новой вкладке), без — открывает форму заявки.
  function btn(b, cls, source) {
    if (!b) return "";
    const label = esc(b.label);
    if (b.href) {
      const ext = /^https?:/i.test(b.href);
      return `<a class="${cls}" href="${esc(b.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    }
    return `<button class="${cls}" type="button" data-form="${esc(source || b.label)}">${label}</button>`;
  }

  /* ---------- Видео: YouTube / Rutube / VK / mp4 ---------- */
  function parseVideo(url) {
    if (!url) return null;
    let m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) {
      const t = url.match(/[?&](?:t|start)=(\d+)/);
      const origin = /^https?:$/.test(location.protocol) ? "&origin=" + encodeURIComponent(location.origin) : "";
      return { kind: "iframe", id: m[1], poster: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`,
        watch: `https://www.youtube.com/watch?v=${m[1]}${t ? "&t=" + t[1] + "s" : ""}`,
        src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1${t ? "&start=" + t[1] : ""}${origin}` };
    }
    if ((m = url.match(/rutube\.ru\/(?:video|play\/embed)\/([\w]+)/)))
      return { kind: "iframe", src: `https://rutube.ru/play/embed/${m[1]}?autoplay=1` };
    if ((m = url.match(/(?:vk\.com|vkvideo\.ru)\/video(-?\d+)_(\d+)/)))
      return { kind: "iframe", src: `https://vk.com/video_ext.php?oid=${m[1]}&id=${m[2]}&autoplay=1` };
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { kind: "file", src: url };
    return { kind: "iframe", src: url };
  }
  function playerHTML(v) {
    if (v.kind === "file") return `<video src="${esc(v.src)}" controls autoplay playsinline></video>`;
    return `<iframe src="${esc(v.src)}" title="Видео" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  // YouTube не играет встроенным, если страница открыта файлом с диска (ошибка 153) — тогда открываем на YouTube.
  const isLocalFile = location.protocol === "file:";
  function openExternally(v) {
    if (isLocalFile && v.watch) { window.open(v.watch, "_blank", "noopener"); return true; }
    return false;
  }
  const playIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`;

  /* ---------- Контакты и направления (для подвала и шапки) ---------- */
  const CONTACTS = {
    telegram: "https://t.me/mestosilycom", telegramLabel: "@mestosilycom",
    phone: "+7 921 731-33-33", phoneHref: "tel:+79217313333", site: "mestosily.com",
    email: "mestosylicom@yandex.ru",
    youtube: "https://youtube.com/@mestosilycom",
    legal: "ИП Гуняшев Иван Алексеевич ИНН 532120032650"
  };
  const PAGE = window.PAGE || null;               // есть только на страницах направлений
  const currentId = PAGE ? PAGE.id : "";
  const dirItem = (S.nav.find(n => n.children) || { children: [] }).children;

  /* ---------- Шапка ---------- */
  function navItem(n) {
    if (!n.children) return `<a href="${esc(n.href)}">${esc(n.label)}</a>`;
    return `<div class="ms-dd${currentId ? " is-current" : ""}">
      <button class="ms-dd__btn" type="button" aria-expanded="false" aria-haspopup="true">${esc(n.label)} <span class="ms-dd__chev" aria-hidden="true">▾</span></button>
      <div class="ms-dd__menu" role="menu">${n.children.map(c =>
        `<a href="${esc(c.href)}" role="menuitem"${c.id === currentId ? ' class="is-active" aria-current="page"' : ""}><b>${esc(c.label)}</b><span>${esc(c.sub || "")}</span></a>`).join("")}</div>
    </div>`;
  }
  $(".ms-header").innerHTML = `
    <div class="ms-header__bar">
      <a class="ms-logo" href="index.html#top"><img src="${esc(S.logoLight || S.logo)}" alt="${esc(S.brand)}" width="120" height="31"></a>
      <nav class="ms-nav" id="nav">${S.nav.map(navItem).join("")}</nav>
      <a class="ms-header__phone" href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
      ${btn(S.headerButton, "ms-btn ms-btn--green ms-btn--sm ms-header__cta")}
      <button class="ms-burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
    </div>`;
  const header = $(".ms-header"), burger = $(".ms-burger"), dd = $(".ms-dd"), ddBtn = $(".ms-dd__btn");
  burger.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".ms-nav a").forEach(a => a.addEventListener("click", () => header.classList.remove("is-open")));
  function closeDD() { if (dd) { dd.classList.remove("is-open"); ddBtn.setAttribute("aria-expanded", "false"); } }
  if (dd) {
    ddBtn.addEventListener("click", e => {
      e.stopPropagation();
      const open = dd.classList.toggle("is-open");
      ddBtn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", e => { if (!dd.contains(e.target)) closeDD(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeDD(); });
  }

  /* ---------- Подвал ---------- */
  const footer = $(".ms-footer");
  // Подвал по образцу mestosily.com: контакты слева, форма справа, большой знак на фоне.
  if (footer) footer.innerHTML = `
    <img class="ms-footer__mark" src="img/mark-bg.svg" alt="" aria-hidden="true">
    <div class="ms-footer__in ms-wrap">
      <div class="ms-footer__contacts">
        <p class="ms-footer__h">По вопросам сотрудничества</p>
        <a class="ms-footer__big" href="mailto:${CONTACTS.email}">${CONTACTS.email}</a>
        <p class="ms-footer__h">Единый контактный номер</p>
        <a class="ms-footer__big" href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
        <div class="ms-footer__soc">
          <a href="${CONTACTS.telegram}" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.8-1.4-1.5ZM8.2 14l9.4-5.9c.5-.3.9-.1.5.2l-7.7 7-.3 3.3L8.2 14Z"/></svg></a>
          <a href="${CONTACTS.youtube}" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg></a>
        </div>
      </div>
      <div class="ms-footer__form"></div>
    </div>
    <div class="ms-footer__copy ms-wrap">
      <span>${CONTACTS.legal}</span>
      <a href="soglasie.html">Согласие на обработку персональных данных</a>
      <a href="${esc((S.forms || {}).privacyUrl || "privacy.html")}">Политика конфиденциальности</a>
      <span>Место Силы ${new Date().getFullYear()}</span>
    </div>`;

  /* ---------- Формы ---------- */
  const FM = S.forms;
  const HEARD = ["Telegram", "Соцсети", "Рекомендация знакомых", "Поиск в интернете", "Встреча или мероприятие", "Другое"];
  function formHTML(o) {
    // o: {title, text, button, source, withName (полная форма: имя, телефон, Telegram, «как узнали»), modal}
    const consent = esc(FM.consent).replace("политикой конфиденциальности", `<a href="${esc(FM.privacyUrl)}" target="_blank" rel="noopener">политикой конфиденциальности</a>`);
    return `<form class="ms-form" novalidate data-source="${esc(o.source || o.title)}">
      ${o.title ? `<p class="ms-form__title" ${o.modal ? 'id="modal-title"' : ""}>${esc(o.title)}</p>` : ""}
      ${o.text ? `<p class="ms-form__text">${txt(o.text)}</p>` : ""}
      ${o.withName || o.nameOnly ? `<input class="ms-input" name="name" type="text" autocomplete="name" placeholder="${esc(FM.namePlaceholder)}">` : ""}
      <input class="ms-input" name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="${esc(FM.phonePlaceholder)}">
      ${o.withName ? `<input class="ms-input" name="telegram" type="text" autocomplete="off" placeholder="Telegram, например @username">
      <select class="ms-input ms-select" name="heard" aria-label="Как узнали о нас"><option value="">Как узнали о нас</option>${HEARD.map(h => `<option>${esc(h)}</option>`).join("")}</select>` : ""}
      <label class="ms-check"><input type="checkbox" name="consent" required><span>${consent}</span></label>
      <button class="ms-btn ms-btn--green ms-btn--block" type="submit">${esc(o.button || "Отправить")}</button>
      <p class="ms-form__msg" role="status"></p>
    </form>`;
  }
  // Форма в подвале (после объявления FM)
  const footForm = $(".ms-footer__form");
  if (footForm) footForm.innerHTML = formHTML({ title: "Давайте соберём ваше место силы", text: "Оставьте заявку — Алексей свяжется с вами в течение дня.", button: "Оставить запрос", source: "Подвал", nameOnly: true });

  // Откуда пришёл человек: UTM и страница входа запоминаются на время сеанса.
  function entryInfo() {
    let e = {};
    try { e = JSON.parse(sessionStorage.getItem("ms-entry") || "{}"); } catch (_) {}
    if (!e.page) {
      const q = new URLSearchParams(location.search), utm = {};
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(k => { if (q.get(k)) utm[k] = q.get(k); });
      e = { page: location.href, referrer: document.referrer || "", utm };
      try { sessionStorage.setItem("ms-entry", JSON.stringify(e)); } catch (_) {}
    }
    return e;
  }

  /* ---------- Всплывающее окно ---------- */
  const modal = $("#modal"), mbody = $(".ms-modal__body");
  let lastFocus = null;
  function openModal(html, wide) {
    lastFocus = document.activeElement;
    mbody.innerHTML = html;
    modal.classList.toggle("ms-modal--wide", !!wide);
    modal.hidden = false;
    document.body.classList.add("ms-lock");
    requestAnimationFrame(() => modal.classList.add("is-open"));
    const f = $("input, iframe, video, button", mbody) || $(".ms-modal__x");
    setTimeout(() => f.focus(), 50);
  }
  function closeModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("ms-lock");
    setTimeout(() => { modal.hidden = true; mbody.innerHTML = ""; }, 200);
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-close]", modal).forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  document.addEventListener("click", e => {
    const f = e.target.closest("[data-form]");
    if (f) {
      e.preventDefault();
      openModal(formHTML({ title: "Оставьте заявку", text: f.dataset.form, button: "Отправить", source: f.dataset.form, withName: true, modal: true }));
      return;
    }
    const v = e.target.closest("[data-video]");
    if (v) { const p = parseVideo(v.dataset.video); if (p && !openExternally(p)) openModal(`<div class="ms-video__frame">${playerHTML(p)}</div>`, true); }
  });

  /* ---------- Отправка заявок ---------- */
  document.addEventListener("input", e => {
    if (e.target.name === "phone") e.target.value = e.target.value.replace(/[^\d+\-() ]/g, "");
  });
  document.addEventListener("submit", async e => {
    const form = e.target.closest(".ms-form");
    if (!form) return;
    e.preventDefault();
    const msg = $(".ms-form__msg", form), phone = form.phone.value.trim();
    msg.className = "ms-form__msg";
    if (phone.replace(/\D/g, "").length < 10) { msg.textContent = "Проверьте номер телефона"; msg.classList.add("is-err"); form.phone.focus(); return; }
    if (!form.consent.checked) { msg.textContent = "Нужно согласие на обработку данных"; msg.classList.add("is-err"); return; }
    const val = n => (form.querySelector(`[name=${n}]`) || { value: "" }).value.trim();
    const choice = form.closest(".ms-start") ? (($(".ms-choice.is-active") || {}).dataset || {}).choice || "" : "";
    const en = entryInfo();
    const block = form.closest("section[id]");
    const data = {
      type: "участник",                       // «автор» — для формы на странице авторов
      source: form.dataset.source,
      name: val("name"), phone, telegram: val("telegram"), heard: val("heard"),
      choice,
      direction: currentId || "",
      block: block ? block.id : (form.closest(".ms-modal") ? "modal" : ""),
      entryPage: en.page, referrer: en.referrer, utm: en.utm,
      page: location.href, time: new Date().toISOString()
    };
    const submit = $("[type=submit]", form);
    submit.disabled = true;
    try {
      if (FM.endpoint) {
        const r = await fetch(FM.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
      } else {
        console.info("Заявка (адрес отправки не задан в content.js → forms.endpoint):", data);
        // Приёма заявок ещё нет: не обещаем ответ, а даём рабочий способ связаться.
        msg.innerHTML = `Заявки с сайта пока не принимаются. Напишите нам в <a href="https://t.me/mestosily_com" target="_blank" rel="noopener">Telegram</a> или позвоните: <a href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>`;
        msg.classList.add("is-err");
        return;
      }
      form.reset();
      msg.innerHTML = `${esc(FM.success)} А пока загляните в <a href="${CONTACTS.telegram}" target="_blank" rel="noopener">наш Telegram</a>.`; msg.classList.add("is-ok");
    } catch (err) {
      msg.textContent = FM.error; msg.classList.add("is-err");
    } finally { submit.disabled = false; }
  });

  /* ---------- Появление при прокрутке (вызывается после сборки страницы) ---------- */
  function finish() {
    const reduce = window.MS_REDUCE;
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      $$(".ms-reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
    } else $$(".ms-reveal").forEach(el => el.classList.add("is-in"));
    document.body.classList.add("is-ready");
  }

  // Кто ответит на заявку и что будет после неё (ставится рядом с формами).
  function whoHTML(dark) {
    const F = S.founder || {};
    return `<div class="ms-who${dark ? " ms-who--dark" : ""}">
      <div class="ms-who__p"><img src="${esc(F.photo || "")}" alt="" loading="lazy"><span><b>Ответит ${esc(F.name || "")}</b>${esc(F.role || "")}</span></div>
      <ol class="ms-who__steps"><li>Свяжется и уточнит запрос</li><li>Подскажет направление и первый шаг</li><li>Разговор бесплатный: 20 минут, без продажи</li></ol></div>`;
  }

  window.MS = { S, PAGE, $, $$, esc, mark, plain, txt, btn, rebase, parseVideo, playerHTML, openExternally, playIcon, formHTML, openModal, finish, dirItem, CONTACTS, whoHTML };
})();
