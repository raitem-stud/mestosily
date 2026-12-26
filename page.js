/* Сборка страницы направления из window.PAGE (файлы page-*.js).
   Общее (шапка, подвал, формы, окно, анимации) — в common.js. Оформление — style.css.
   Блоки: stats, signals, chooser, radar, funnel, levels, offers, steps, rows, faq,
          statement, split, magnet, xlinks, cta. */
(function () {
  const { S, PAGE: P, $, $$, esc, mark, txt, btn, rebase, formHTML, dirItem, whoHTML } = window.MS;
  rebase(P);

  const icons = { chelovek: "img/i-chel.png", delo: "img/i-biz.png", sreda: "img/i-okr.png", mesto: "img/i-prost.png" };
  const photos = { chelovek: "img/hero-chelovek.jpg", delo: "img/hero-delo.jpg", sreda: "img/hero-sreda.jpg", mesto: "img/hero-mesto.jpg" };
  const head = b => `<div class="ms-sec__head">
      ${b.label ? `<p class="ms-label">${esc(b.label)}</p>` : ""}
      ${b.title ? `<h2 class="ms-h2">${mark(b.title)}</h2>` : ""}
      ${b.text ? `<p class="ms-lead">${txt(b.text)}</p>` : ""}
    </div>`;
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    dot: ico('<circle cx="12" cy="12" r="4"/>'),
    pin: ico('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    road: ico('<path d="M5 20 9 4M19 20 15 4M12 6v2M12 11v2M12 16v2"/>'),
    spark: ico('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    book: ico('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>'),
    users: ico('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3 3 0 0 1 0 6M21 20c0-2.6-1.6-4.8-4-5.6"/>'),
    box: ico('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>'),
    chat: ico('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
    phone: ico('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    send: ico('<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M10 13 21 3"/>'),
    globe: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>'),
    person: ico('<circle cx="12" cy="8" r="3.5"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>'),
    no: ico('<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>'),
    check: ico('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 10"/>')
  };
  const note = b => b.note ? `<p class="ms-note">${txt(b.note)}</p>` : "";
  const src = b => P.name + " — " + (b.title || b.label || "");
  // Серая заглушка вместо изображения: подпись говорит, что здесь должно быть.
  const ph = t => `<div class="ms-ph"><span><b>Здесь должно быть изображение</b>${esc(t || "")}</span></div>`;

  /* ---------- Страница в работе (soon: true): вместо содержимого — заглушка, тексты в page-*.js не трогаем ---------- */
  if (P.soon) {
    const hero = $("#hero");
    hero.className = "ms-soon";
    hero.innerHTML = `<div class="ms-soon__box ms-wrap">
      <p class="ms-label">${esc(P.name)}</p>
      <h1 class="ms-h2">Страница ещё не готова</h1>
      <p>Она в процессе: скоро здесь всё появится.</p>
      <a class="ms-btn ms-btn--white" href="index.html">На главную</a></div>`;
    window.MS.finish();
    return;
  }

  /* ---------- Первый экран ---------- */
  const H = P.hero;
  if (H.compact) $("#hero").classList.add("ms-hero--compact");
  $("#hero").innerHTML = `
    ${H.image ? `<img class="ms-hero__bg" src="${esc(H.image)}" alt="" fetchpriority="high">`
      : `<div class="ms-hero__bg ms-hero__bg--ph"></div><div class="ms-hero__ph-note"><b>Здесь должно быть фото</b>${esc(H.ph || "")}</div>`}
    <div class="ms-hero__inner ms-phero__inner ms-wrap">
      <div>
        <p class="ms-phero__kicker ms-in">${esc(H.kicker)}</p>
        <h1 class="ms-phero__title ms-in">${mark(H.title)}</h1>
        <p class="ms-phero__text ms-in">${txt(H.text)}</p>
        <div class="ms-hero__btns ms-in">
          ${btn(H.primary, "ms-btn ms-btn--green ms-btn--lg", P.name + " — " + H.primary.label)}
          ${btn(H.secondary, "ms-btn ms-btn--ghost ms-btn--lg")}
        </div>
      </div>
      ${H.dirs === false ? "" : `<ul class="ms-hero__dirs ms-in">
        ${dirItem.map(d => `<li${d.id === P.id ? ' class="is-current"' : ""}><a href="${esc(d.href)}"><img src="${esc(icons[d.id])}" alt=""><span><b>${esc(d.label)}</b>${esc(d.sub)}</span></a></li>`).join("")}
      </ul>`}
    </div>`;

  /* ---------- Блоки (разметка) ---------- */
  const R = {
    // Полоса с цифрами: только то, что уже решено и записано.
    stats: b => `<div class="ms-stats">${b.items.map(i => `
      <div class="ms-stat ms-reveal"><p class="ms-stat__n"><b${i.count != null ? ` data-count="${i.count}"` : ""} data-final="${esc(i.num)}">${esc(i.num)}</b>${i.unit ? `<span>${esc(i.unit)}</span>` : ""}</p><p class="ms-stat__t">${txt(i.text)}</p></div>`).join("")}</div>`,

    // Карточки-сигналы: на них можно нажимать, внизу подводится итог.
    signals: b => `${head(b)}<div class="ms-signals">${b.items.map(i => `
      <button type="button" class="ms-sig ms-reveal" aria-pressed="false" data-t="${esc(i.title)}">
        <span class="ms-sig__row"><span class="ms-pill">${esc(i.tag)}</span><i class="ms-sig__tick" aria-hidden="true"></i></span>
        <h3>${esc(i.title)}</h3><p>${txt(i.text)}</p></button>`).join("")}</div>
      <div class="ms-sigres" aria-live="polite"><p class="ms-sigres__t">${esc(b.result.hint)}</p>
        <button class="ms-btn ms-btn--green ms-btn--sm" type="button" data-form="" hidden>${esc(b.result.cta || "Обсудить")}</button></div>`,

    // Подбор: выбери своё — справа покажется, с чего начать.
    chooser: b => `${head(b)}<div class="ms-chooser">
      <div class="ms-chooser__opts" role="tablist">${b.options.map((o, n) => `<button type="button" role="tab" class="ms-opt${n === 0 ? " is-on" : ""}" aria-selected="${n === 0}" data-n="${n}"><span>${esc(o.label)}</span><i class="ms-dot" aria-hidden="true"></i></button>`).join("")}</div>
      <div class="ms-chooser__res ms-res" aria-live="polite"></div></div>${note(b)}`,

    // Колесо состояния: четыре ползунка, лепестковая диаграмма и вывод.
    radar: b => `${head(b)}<div class="ms-radar">
      <div class="ms-radar__sliders">${b.axes.map((a, n) => `
        <label class="ms-slider"><span class="ms-slider__t"><b>${esc(a.name)}</b><em>${esc(a.hint)}</em></span>
          <svg class="ms-slider__ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="23"/><circle class="ms-slider__arc" cx="28" cy="28" r="23" pathLength="100"/></svg>
          <span class="ms-slider__v"><small>из 5</small><output>3</output></span>
          <input type="range" min="1" max="5" step="1" value="3" data-n="${n}" aria-label="${esc(a.name)}"></label>`).join("")}
        <p class="ms-note">1 — сильно просело, 5 — всё в порядке. Это ориентир для разговора, а не медицинская оценка.</p></div>
      <div class="ms-radar__chart"><div class="ms-radar__plot"><svg viewBox="-150 -128 300 256" role="img" aria-label="Диаграмма состояния"></svg></div><div class="ms-res ms-radar__res" aria-live="polite"></div></div></div>`,

    // Воронка: нажми на этап — увидишь, где здесь обычно теряют.
    funnel: b => `${head(b)}<div class="ms-funnel">
      <div class="ms-funnel__bars" role="tablist">${b.stages.map((s, n) => `<button type="button" role="tab" class="ms-fbar${n === 0 ? " is-on" : ""}" aria-selected="${n === 0}" data-n="${n}" style="--w:${Math.round(100 - n * (55 / (b.stages.length - 1)))}%"><span>${esc(s.name)}</span></button>`).join("")}</div>
      <div class="ms-funnel__res ms-res" aria-live="polite"></div></div>${note(b)}`,

    // Уровни: переключатель и шкалы «бюджет / срок / вмешательство».
    levels: b => `${head(b)}<div class="ms-levels">
      <div class="ms-seg" role="tablist">${b.items.map((l, n) => `<button type="button" role="tab" class="ms-seg__b${n === 0 ? " is-on" : ""}" aria-selected="${n === 0}" data-n="${n}"><small>${esc(l.tag)}</small>${esc(l.tab)}</button>`).join("")}</div>
      <div class="ms-levels__res ms-res" aria-live="polite"></div></div>${note(b)}`,

    offers: b => `${head(b)}<div class="ms-offers${b.cols === 3 ? " ms-offers--3" : ""}">${b.items.map(i => `
      <article class="ms-offer ms-reveal"><span class="ms-pill">${esc(i.tag)}</span><h3>${esc(i.title)}</h3><p>${txt(i.text)}</p>${i.meta ? `<p class="ms-offer__meta">${esc(i.meta)}</p>` : ""}</article>`).join("")}</div>${note(b)}`,

    steps: b => `${head(b)}<ol class="ms-steps">${b.items.map((i, n) => `
      <li class="ms-step ms-reveal"><span class="ms-step__n">0${n + 1}</span><h3>${esc(i.title)}</h3><p>${txt(i.text)}</p></li>`).join("")}</ol>`,

    rows: b => `${head(b)}<ul class="ms-rows">${b.items.map(i => `
      <li class="ms-row ms-reveal"><div><b>${esc(i.title)}</b><span>${txt(i.text)}</span></div>${i.side ? `<em>${esc(i.side)}</em>` : ""}</li>`).join("")}</ul>${note(b)}`,

    faq: b => `${head(b)}<div class="ms-faq">${b.items.map(i => `
      <details class="ms-qa ms-reveal"><summary>${esc(i.q)}</summary><p>${txt(i.a)}</p></details>`).join("")}</div>`,

    statement: b => b.full ? `<div class="ms-statement ms-statement--full"><img class="ms-statement__bg" src="${esc(b.image)}" alt="" loading="lazy"><div class="ms-statement__body">
      ${b.label ? `<p class="ms-label">${esc(b.label)}</p>` : ""}${b.title ? `<h2 class="ms-h2">${esc(b.title)}</h2>` : ""}
      ${(b.paragraphs || []).map(p => `<p>${txt(p)}</p>`).join("")}</div></div>` : `<div class="ms-statement${b.soft ? " ms-statement--soft" : ""}${b.image ? " ms-statement--photo" : ""} ms-reveal"${b.image ? ` style="--img: url('${esc(b.image)}')"` : ""}><div class="ms-statement__body">
      ${b.label ? `<p class="ms-label">${esc(b.label)}</p>` : ""}${b.title ? `<h2 class="ms-h2">${esc(b.title)}</h2>` : ""}
      ${(b.paragraphs || []).map(p => `<p>${txt(p)}</p>`).join("")}${note(b)}
      ${b.button ? btn(b.button, b.image ? "ms-btn ms-btn--white" : "ms-btn ms-btn--green", src(b)) : ""}</div></div>`,

    // Широкое фото на полэкрана — только картинка, без новых текстов.
    photo: b => `<figure class="ms-photo${b.cut ? " ms-photo--cut" : ""} ms-reveal"><img src="${esc(b.image)}" alt="${esc(b.alt || "")}" loading="lazy"></figure>`,

    // Высокие фото-карточки: текст поверх снимка, внизу кружок со стрелкой (как у образцов).
    tiles: b => `<div class="ms-tiles-wrap${b.side ? " ms-tiles-wrap--side" : ""}">${head(b)}<div class="ms-tiles ms-tiles--${b.items.length}">${b.items.map(i => `
      <a class="ms-tile ms-reveal" href="${esc(i.href || "#")}"><img src="${esc(i.image)}" alt="" loading="lazy">
        <span class="ms-tile__body">${i.icon ? `<i class="ms-tile__ic"><img src="${esc(i.icon)}" alt=""></i>` : ""}<b>${esc(i.title)}</b><span>${txt(i.text)}</span></span>
        <i class="ms-dot" aria-hidden="true"></i></a>`).join("")}</div></div>${note(b)}`,

    // Карточки статей и гайдов: фото с меткой, заголовок, текст; справа может стоять зелёная плашка с формой.
    posts: b => `${head(b)}<div class="ms-posts${b.promo ? " ms-posts--promo" : ""}">${b.items.map(i => `
      <article class="ms-card2 ms-reveal"><div class="ms-card2__img"><img src="${esc(i.image)}" alt="" loading="lazy">${i.tag ? `<span class="ms-card2__tag">${esc(i.tag)}</span>` : ""}</div>
        <h3>${esc(i.title)}</h3><p>${txt(i.text)}</p>
        ${i.button ? btn(i.button, "ms-btn ms-btn--outline ms-btn--sm", P.name + " — " + i.title) : i.more ? `<span class="ms-card2__more">${esc(i.more)}</span>` : ""}</article>`).join("")}
      ${b.promo ? `<aside class="ms-promo ms-reveal"><h3>${esc(b.promo.title)}</h3><p>${txt(b.promo.text)}</p>
        ${btn({ label: b.promo.button, href: b.promo.href }, "ms-btn ms-btn--green ms-btn--block", P.name + " — " + b.promo.title)}</aside>` : ""}</div>${note(b)}`,

    // Ряд из нескольких фото.
    gallery: b => `${head(b)}<div class="ms-gallery">${b.images.map(i => `<figure class="ms-reveal"><img src="${esc(i)}" alt="" loading="lazy"></figure>`).join("")}</div>`,

    // Плашка: заголовок слева, справа пункты со значками.
    features: b => `<div class="ms-feat ms-reveal">${head(b)}<div class="ms-feat__grid">${b.items.map(i => {
      const inner = `<i class="ms-feat__ic" aria-hidden="true">${IC[i.icon] || IC.dot}</i><span><b>${esc(i.title)}</b><span>${txt(i.text)}</span></span>`;
      return i.href ? `<a class="ms-feat__it" href="${esc(i.href)}"${/^https?:/.test(i.href) ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>` : `<div class="ms-feat__it">${inner}</div>`;
    }).join("")}</div></div>`,

    // «С чего начать»: по одному вопросу, полоса прогресса, справа — кто ответит, потом вход и первый шаг.
    quiz: b => `${head(b)}<div class="ms-quiz">
      <div class="ms-quiz__box ms-reveal">
        <div class="ms-quiz__top"><span class="ms-quiz__step">Вопрос <b>1</b> из ${b.questions.length}</span><span class="ms-quiz__bar"><i></i></span></div>
        ${b.questions.map((q, n) => `<fieldset class="ms-quiz__q"${n ? " hidden" : ""}><legend>${esc(q.q)}</legend>
          <div class="ms-quiz__opts">${q.options.map((o, k) => `<button type="button" class="ms-qopt" data-q="${n}" data-k="${k}" aria-pressed="false">${esc(o.label)}</button>`).join("")}</div></fieldset>`).join("")}
        <div class="ms-quiz__nav"><button type="button" class="ms-quiz__back" disabled>Назад</button><button type="button" class="ms-btn ms-btn--green ms-quiz__next" disabled>Далее</button></div>
      </div>
      <aside class="ms-quiz__res ms-reveal" aria-live="polite"></aside></div>${note(b)}`,

    // «Кто ведёт»: карточки специалистов. Пока имён и фото нет — заглушки с ролью из описания проекта.
    team: b => `${head(b)}<div class="ms-team">${b.items.map(i => `
      <article class="ms-member ms-reveal"><div class="ms-member__ph" aria-hidden="true">${IC.person}</div>
        <p class="ms-member__role">${esc(i.role)}</p><h3>${esc(i.name || "Имя специалиста")}</h3><p>${txt(i.text || "Фото, имя и опыт готовятся.")}</p></article>`).join("")}</div>${note(b)}`,

    // «Было → стало»: кейсы. Пока фактов нет — заглушки.
    cases: b => `${head(b)}<div class="ms-cases">${b.items.map(i => `
      <article class="ms-case ms-reveal"><span class="ms-pill">${esc(i.tag)}</span>
        <dl><div><dt>Было</dt><dd>${txt(i.before || "Запрос клиента — готовится")}</dd></div><div><dt>Стало</dt><dd>${txt(i.after || "Результат с цифрами — готовится")}</dd></div></dl></article>`).join("")}</div>${note(b)}`,

    split: b => `<div class="ms-split">
      <div class="ms-reveal">${head(b)}${(b.paragraphs || []).map(p => `<p>${txt(p)}</p>`).join("")}${note(b)}${b.button ? btn(b.button, "ms-btn ms-btn--green", src(b)) : ""}</div>
      <div class="ms-split__img ms-reveal">${b.image ? `<img src="${esc(b.image)}" alt="" loading="lazy">` : ph(b.ph)}</div></div>`,

    magnet: b => `<div class="ms-magnet ms-reveal">
      <div class="ms-magnet__img"><img src="${esc(b.image || "img/guide.jpg")}" alt="Обложка гайда «${esc(b.title)}»" loading="lazy"></div>
      <div><p class="ms-label">${esc(b.label || "бесплатный гайд")}</p><h2>${esc(b.title)}</h2><p>${txt(b.text)}</p></div>
      ${btn(b.button, "ms-btn ms-btn--green ms-btn--lg", "Гайд: " + b.title)}</div>`,

    // Другие направления — высокие фото-карточки; текущее помечено «вы здесь».
    xlinks: b => `${head(b)}<div class="ms-tiles">${dirItem.map(d => {
      const inner = `<img src="${esc(photos[d.id])}" alt="" loading="lazy"><span class="ms-tile__body"><i class="ms-tile__ic"><img src="${esc(icons[d.id])}" alt=""></i><b>${esc(d.label)}</b><span>${esc(d.sub)}</span></span>`;
      return d.id === P.id ? `<div class="ms-tile is-here ms-reveal">${inner}<em>вы здесь</em></div>`
        : `<a class="ms-tile ms-reveal" href="${esc(d.href)}">${inner}<i class="ms-dot" aria-hidden="true"></i></a>`;
    }).join("")}</div>`,

    cta: b => `<div class="ms-cta${b.image ? " ms-cta--photo" : ""}"><div class="ms-reveal">${head(b)}${whoHTML(!b.image)}</div>
      ${b.image ? `<div class="ms-cta__img ms-reveal"><img src="${esc(b.image)}" alt="" loading="lazy"></div>` : ""}
      <div class="ms-formcard ms-reveal">${formHTML({ title: b.formTitle || "Оставьте запрос", button: b.button || "Отправить запрос", source: P.name + " — финальная форма" + (b.kind ? " (" + b.kind + ")" : ""), withName: true })}</div></div>`
  };

  /* ---------- Блоки (поведение) ---------- */
  const resultHTML = (o, b) => `
    ${o.tag ? `<span class="ms-pill">${esc(o.tag)}</span>` : ""}<h3>${esc(o.title)}</h3><p>${txt(o.text)}</p>
    ${(o.first || o.meta) ? `<dl class="ms-res__dl">${o.first ? `<div><dt>С чего начать</dt><dd>${esc(o.first)}</dd></div>` : ""}${o.meta ? `<div><dt>Формат</dt><dd>${esc(o.meta)}</dd></div>` : ""}</dl>` : ""}
    <div class="ms-res__btns">${btn({ label: o.cta || "Обсудить", href: o.link }, "ms-btn ms-btn--green", P.name + " — " + (b.title || "") + ": " + (o.label || o.title))}
    ${o.href ? `<a class="ms-link" href="${esc(o.href)}">${esc(o.more || "Подробнее")}</a>` : ""}</div>`;

  // Общая «вкладочная» логика: кнопки с data-n показывают нужный результат.
  function tabs(s, sel, count, show) {
    const bs = $$(sel, s);
    const set = n => { bs.forEach((x, i) => { x.classList.toggle("is-on", i === n); x.setAttribute("aria-selected", i === n); }); show(n); };
    bs.forEach((x, i) => x.addEventListener("click", () => set(i)));
    set(0);
  }

  const W = {
    // Квиз: ответ на 1-й вопрос даёт направление, на 2-й — первый шаг, на 3-й — подсказку про пространство.
    quiz(s, b) {
      const N = b.questions.length, ans = [], res = $(".ms-quiz__res", s);
      const qs = $$(".ms-quiz__q", s), back = $(".ms-quiz__back", s), next = $(".ms-quiz__next", s);
      let cur = 0;
      const all = () => ans.filter(x => x != null).length === N;
      const go = n => {
        cur = n;
        qs.forEach((q, i) => { q.hidden = i !== n; });
        $(".ms-quiz__step b", s).textContent = n + 1;
        $(".ms-quiz__bar i", s).style.width = (ans.filter(x => x != null).length / N * 100) + "%";
        back.disabled = n === 0;
        next.disabled = ans[n] == null;
        next.firstChild.textContent = n === N - 1 ? "Показать результат" : "Далее";
      };
      const show = () => {
        if (!all()) {
          res.innerHTML = `<h3>${esc(b.wait.title)}</h3><p>${txt(b.wait.text)}</p>${whoHTML()}`;
          return;
        }
        const o = ans.map((k, n) => b.questions[n].options[k]);
        const d = dirItem.find(x => x.id === o[0].dir) || dirItem[0];
        const picked = o.map(x => x.label).join(" / ");
        res.innerHTML = `<span class="ms-pill">твой вход</span><h3>Твой вход — ${esc(d.label)}</h3>
          <p>Начни с: <b>${esc(o[1].step)}</b>.</p>${o[2].extra ? `<p>${txt(o[2].extra)}</p>` : ""}
          <a class="ms-link" href="${esc(d.href)}">Страница направления «${esc(d.label)}»</a>
          ${btn({ label: "Перейти в Telegram", href: "https://t.me/mestosilycom" }, "ms-btn ms-btn--green")}
          ${formHTML({ title: b.formTitle, button: b.button, source: "С чего начать — квиз: " + d.label + " (" + picked + ")", withName: true })}`;
      };
      $$(".ms-qopt", s).forEach(x => x.addEventListener("click", () => {
        const q = +x.dataset.q;
        ans[q] = +x.dataset.k;
        $$(`.ms-qopt[data-q="${q}"]`, s).forEach(y => y.setAttribute("aria-pressed", y === x));
        go(q);
        show();
        if (q < N - 1) setTimeout(() => { if (cur === q) go(q + 1); }, 280);
      }));
      back.addEventListener("click", () => cur > 0 && go(cur - 1));
      next.addEventListener("click", () => {
        if (cur < N - 1) go(cur + 1);
        else if (all()) res.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
      });
      go(0);
      show();
    },
    // Полноэкранная мысль: фото едет медленнее страницы, текст — чуть быстрее (объём).
    statement(s, b) {
      if (!b.full || window.MS_REDUCE) return;
      const img = $(".ms-statement__bg", s), body = $(".ms-statement__body", s);
      let ticking = false;
      const update = () => {
        ticking = false;
        const r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = r.top + r.height / 2 - innerHeight / 2;
        img.style.translate = `0 ${(-p * .18).toFixed(1)}px`;
        body.style.translate = `0 ${(p * .1).toFixed(1)}px`;
      };
      addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    },

    stats(s) {
      const els = $$("[data-count]", s);
      if (!els.length) return;
      if (window.MS_REDUCE) return; // без анимации — сразу итоговые цифры
      const run = el => {
        const to = Number(el.dataset.count), t0 = performance.now();
        (function f(t) {
          const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3);
          el.textContent = k < 1 ? Math.round(to * e) : el.dataset.final;
          if (k < 1) requestAnimationFrame(f);
        })(t0);
      };
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.4 });
        els.forEach(el => { el.textContent = "0"; io.observe(el); });
      }
    },

    signals(s, b) {
      const cards = $$(".ms-sig", s), t = $(".ms-sigres__t", s), cta = $(".ms-sigres .ms-btn", s), box = $(".ms-sigres", s);
      const update = () => {
        const on = cards.filter(c => c.classList.contains("is-on")), n = on.length;
        box.classList.toggle("has-n", n > 0);
        const r = b.result;
        t.innerHTML = n === 0 ? esc(r.hint) : `<b>Откликнулось: ${n} из ${cards.length}.</b> ${esc(n > cards.length / 2 ? r.most : r.some)}`;
        cta.hidden = n === 0;
        cta.dataset.form = P.name + " — откликнулось: " + on.map(c => c.dataset.t).join("; ");
      };
      cards.forEach(c => c.addEventListener("click", () => {
        const on = c.classList.toggle("is-on"); c.setAttribute("aria-pressed", on); update();
      }));
    },

    chooser(s, b) {
      const res = $(".ms-chooser__res", s);
      tabs(s, ".ms-opt", b.options.length, n => { res.innerHTML = resultHTML(b.options[n], b); res.classList.remove("is-swap"); void res.offsetWidth; res.classList.add("is-swap"); });
    },

    radar(s, b) {
      const svg = $(".ms-radar__plot svg", s), res = $(".ms-radar__res", s), ins = $$("input[type=range]", s);
      const N = b.axes.length, R = 95;
      const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [Math.cos(a) * R * v / 5, Math.sin(a) * R * v / 5]; };
      // плавная замкнутая кривая через точки (Catmull-Rom → Безье), как в образце
      const blob = v => {
        const p = v.map((x, i) => pt(i, Math.max(x, .6)));
        const f = n => n.toFixed(1);
        let d = `M${f(p[0][0])},${f(p[0][1])}`;
        for (let i = 0; i < N; i++) {
          const p0 = p[(i - 1 + N) % N], p1 = p[i], p2 = p[(i + 1) % N], p3 = p[(i + 2) % N];
          const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
          const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
          d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
        }
        return d + "Z";
      };
      let g = "";
      for (let l = 1; l <= 5; l++) g += `<circle r="${(R * l / 5).toFixed(1)}" class="ms-rg"/>`;
      for (let i = 0; i < N; i++) { const [x, y] = pt(i, 5); g += `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="ms-rg"/>`; }
      // подписи делений по диагонали, как 10–40 в образце
      for (let l = 1; l <= 5; l++) { const r = R * l / 5 * .7071; g += `<text x="${(r + 3).toFixed(1)}" y="${(r + 3).toFixed(1)}" class="ms-rn">${l}</text>`; }
      const ends = b.axes.map((a, i) => { const [x, y] = pt(i, 5); return `<circle class="ms-re" r="3.5" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}"/>`; }).join("");
      const lab = b.axes.map((a, i) => { const [x, y] = pt(i, 5.55); const anchor = Math.abs(x) < 1 ? "middle" : x > 0 ? "start" : "end"; return `<text x="${x.toFixed(1)}" y="${(y + (Math.abs(x) < 1 ? (y < 0 ? -2 : 10) : 4)).toFixed(1)}" text-anchor="${anchor}" class="ms-rl">${esc(a.name)}</text>`; }).join("");
      svg.innerHTML = `${g}<path class="ms-rv" d=""/>${ends}${lab}`;
      const upd = () => {
        const v = ins.map(i => Number(i.value));
        ins.forEach(i => {
          const card = i.closest(".ms-slider");
          $("output", card).textContent = i.value;
          $(".ms-slider__arc", card).style.strokeDashoffset = 100 - i.value * 20;
          i.style.setProperty("--p", ((i.value - 1) / 4 * 100) + "%");
        });
        $(".ms-rv", svg).setAttribute("d", blob(v));
        const min = Math.min(...v), max = Math.max(...v);
        const weak = v.indexOf(min), a = b.axes[weak];
        const o = min === max && min === 3 ? b.start : (max <= 2 ? b.low : (min >= 4 ? b.good : a.result));
        const summary = b.axes.map((x, i) => x.name + " " + v[i]).join(", ");
        res.innerHTML = resultHTML(Object.assign({ label: summary }, o), { title: b.title });
        const bt = $(".ms-res__btns .ms-btn", res); if (bt) bt.dataset.form = P.name + " — колесо состояния: " + summary;
      };
      ins.forEach(i => i.addEventListener("input", upd));
      upd();
    },

    funnel(s, b) {
      const res = $(".ms-funnel__res", s);
      tabs(s, ".ms-fbar", b.stages.length, n => {
        const st = b.stages[n];
        res.innerHTML = `<span class="ms-pill">этап ${n + 1} из ${b.stages.length}</span><h3>${esc(st.name)}</h3><p>${txt(st.text)}</p>
          <dl class="ms-res__dl"><div><dt>Где обычно теряют</dt><dd>${esc(st.lose)}</dd></div><div><dt>Что смотрим на диагностике</dt><dd>${esc(st.check)}</dd></div></dl>
          <div class="ms-res__btns">${btn({ label: "Разобрать мой путь клиента" }, "ms-btn ms-btn--green", P.name + " — воронка, этап: " + st.name)}</div>`;
        res.classList.remove("is-swap"); void res.offsetWidth; res.classList.add("is-swap");
      });
    },

    levels(s, b) {
      const res = $(".ms-levels__res", s);
      tabs(s, ".ms-seg__b", b.items.length, n => {
        const l = b.items[n];
        res.innerHTML = `<div class="ms-levels__l"><span class="ms-pill">${esc(l.tag)}</span><h3>${esc(l.title)}</h3><p>${txt(l.text)}</p>
          <div class="ms-res__btns">${btn({ label: l.cta || "Обсудить" }, "ms-btn ms-btn--green", P.name + " — " + l.title)}</div></div>
          <div class="ms-levels__m">${b.meters.map((m, k) => `<div class="ms-meter"><span>${esc(m)}<em>${esc(l.scale[k])}</em></span><i class="ms-meter__bar" data-v="${l.meters[k]}"><u></u><u></u><u></u></i></div>`).join("")}</div>`;
        res.classList.remove("is-swap"); void res.offsetWidth; res.classList.add("is-swap");
      });
    }
  };

  const main = $("main");
  P.blocks.forEach(b => {
    if (b.hidden) return; // блок скрыт, но не удалён
    const s = document.createElement("section");
    s.className = "ms-wrap ms-sec--" + b.type + (b.dark ? " ms-sec--dark" : "");
    if (b.id) s.id = b.id;
    s.innerHTML = R[b.type](b);
    main.appendChild(s);
    if (W[b.type]) W[b.type](s, b);
  });

  window.MS.finish();
})();
