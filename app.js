/* Сборка главной страницы из content.js. Тексты здесь не правятся — только в content.js.
   Общее (оформление, шапка, подвал, формы, окно, анимации) — в common.js. */
(function () {
  const { S, $, $$, esc, mark, txt, btn, parseVideo, playerHTML, openExternally, playIcon, formHTML } = window.MS;

  /* ---------- Первый экран ---------- */
  const H = S.hero, hv = parseVideo(H.video.url);
  $(".ms-hero").innerHTML = `
    <img class="ms-hero__bg" src="${esc(H.image)}" alt="" fetchpriority="high">
    <div class="ms-hero__inner ms-wrap">
      <div class="ms-hero__main">
        <p class="ms-hero__kicker ms-in">${esc(H.kicker)}</p>
        <h1 class="ms-hero__title ms-in">${mark(H.title)}</h1>
        <p class="ms-hero__text ms-in">${txt(H.text)}</p>
        <div class="ms-hero__btns ms-in">
          ${btn(H.primary, "ms-btn ms-btn--green ms-btn--lg")}
          ${btn(H.secondary, "ms-btn ms-btn--ghost ms-btn--lg")}
        </div>
      </div>
      ${hv ? `<button class="ms-hero__video ms-in" type="button" data-video="${esc(H.video.url)}">
        <span class="ms-hero__video-ring"><img src="${esc(H.video.cover)}" alt=""><i>${playIcon}</i></span>
        <span class="ms-hero__video-cap">${txt(H.video.caption)}</span>
      </button>` : ""}
      <ul class="ms-hero__dirs ms-in">
        ${S.directions.map(d => `<li><a href="#about" data-dir="${d.id}"><img src="${esc(d.icon)}" alt=""><span><b>${esc(d.name)}</b>${esc(d.sub)}</span></a></li>`).join("")}
      </ul>
    </div>`;

  /* ---------- Четыре составляющие (переключатель) ---------- */
  const F = S.fourParts;
  const pos = ["tl", "tr", "br", "bl"]; // Человек, Дело, Среда, Место — по кругу
  const ringOrder = { chelovek: "tl", mesto: "tr", delo: "bl", sreda: "br" };
  $(".ms-parts").innerHTML = `
    <p class="ms-label">${esc(F.label)}</p>
    <h2 class="ms-h2">${esc(F.title)}</h2>
    <div class="ms-parts__grid">
      <div class="ms-ring-card">
        <div class="ms-ring">
          <div class="ms-ring__photo"><img src="${esc(F.circleImage)}" alt="" loading="lazy"></div>
          <div class="ms-ring__core">
            <span class="ms-logo ms-logo--dark"><img src="${esc(S.icon || S.logo)}" alt="" width="26" height="26"><span>${esc(F.circleTitle)}</span></span>
            <p>${txt(F.circleText)}</p>
          </div>
          ${S.directions.map((d, i) => `<button class="ms-ring__node ms-ring__node--${ringOrder[d.id] || pos[i]}" type="button" data-dir="${d.id}"><span>${esc(d.name)}</span><i>+</i></button>`).join("")}
        </div>
      </div>
      <div class="ms-panel" aria-live="polite">
        ${S.directions.map(d => `
          <article class="ms-panel__item" data-panel="${d.id}">
            <span class="ms-pill">${esc(d.sub)}</span>
            <h3 class="ms-h3">${esc(d.name)}</h3>
            <p class="ms-panel__text">${txt(d.text)}</p>
            <figure class="ms-panel__img">
              <img src="${esc(d.image)}" alt="${esc(d.name)}" loading="lazy">
              <figcaption><b>Для кого:</b> ${esc(d.forWhom)}</figcaption>
            </figure>
          </article>`).join("")}
      </div>
    </div>`;
  function setDir(id) {
    $$(".ms-panel__item").forEach(p => p.classList.toggle("is-active", p.dataset.panel === id));
    $$(".ms-ring__node").forEach(n => n.classList.toggle("is-active", n.dataset.dir === id));
  }
  setDir(S.directions[0].id);
  $$(".ms-ring__node").forEach(n => {
    n.addEventListener("mouseenter", () => setDir(n.dataset.dir));
    n.addEventListener("focus", () => setDir(n.dataset.dir));
    n.addEventListener("click", () => setDir(n.dataset.dir));
  });
  $$(".ms-hero__dirs a").forEach(a => a.addEventListener("click", () => setDir(a.dataset.dir)));

  /* ---------- Карточки направлений ---------- */
  const cardOrder = ["chelovek", "delo", "mesto", "sreda"];
  const byId = Object.fromEntries(S.directions.map(d => [d.id, d]));
  $(".ms-cards").innerHTML = `<div class="ms-cards__grid">${cardOrder.filter(id => byId[id]).map(id => {
    const d = byId[id], c = d.card;
    return `<article class="ms-card ms-reveal">
      <img class="ms-card__img" src="${esc(d.image)}" alt="" loading="lazy">
      <div class="ms-card__top">
        <div><span class="ms-pill ms-pill--card">${esc(d.name.toLowerCase())}</span><h3 class="ms-card__title">${esc(c.title)}</h3></div>
        ${btn(c.button, "ms-btn ms-btn--green ms-btn--sm", d.name + " — " + c.title)}
      </div>
      <p class="ms-card__text">${txt(c.text)}</p>
      <div class="ms-chips">${c.chips.map(ch => ch.href ? `<a class="ms-chip" href="${esc(ch.href)}">${esc(ch.label)}</a>` : `<button class="ms-chip" type="button" data-form="${esc(d.name + ": " + (ch.label || ch))}">${esc(ch.label || ch)}</button>`).join("")}</div>
    </article>`;
  }).join("")}</div>`;

  /* ---------- Основатель ---------- */
  const O = S.founder;
  $(".ms-founder").innerHTML = `
    <img class="ms-founder__bg" src="${esc(O.background)}" alt="" loading="lazy">
    <div class="ms-founder__inner ms-wrap">
      <div class="ms-founder__text ms-reveal">
        <p class="ms-founder__name">${esc(O.name)}</p>
        <p class="ms-founder__role">${esc(O.role)}</p>
        <p class="ms-founder__lead">${txt(O.lead)}</p>
        <p class="ms-founder__p">${txt(O.text)}</p>
        <p class="ms-founder__quote">${esc(O.quote)}</p>
        <p class="ms-founder__p">${txt(O.quoteText)}</p>
        ${btn(O.button, "ms-btn ms-btn--white")}
      </div>
      <img class="ms-founder__photo" src="${esc(O.photo)}" alt="${esc(O.name)}" loading="lazy">
    </div>`;

  /* ---------- Видео ---------- */
  const V = S.video, vv = parseVideo(V.url);
  $(".ms-video").innerHTML = `
    <div class="ms-video__card ms-reveal">
      <p class="ms-video__label">${esc(V.label)}</p>
      ${vv ? `<button class="ms-video__poster" type="button" aria-label="Смотреть видео">
        ${(V.cover || vv.poster) ? `<img src="${esc(V.cover || vv.poster)}" alt="" loading="lazy">` : ""}
        <i class="ms-play">${playIcon}</i>
      </button>` : `<p class="ms-video__empty">Видео скоро появится</p>`}
    </div>`;
  if (vv) $(".ms-video__poster").addEventListener("click", e => {
    if (openExternally(vv)) return;
    e.currentTarget.outerHTML = `<div class="ms-video__frame">${playerHTML(vv)}</div>`;
  });

  /* ---------- Блог ---------- */
  const B = S.blog;
  $(".ms-blog").innerHTML = `
    <div class="ms-head-row">
      <div><p class="ms-label">${esc(B.label)}</p><h2 class="ms-h2">${esc(B.title)}</h2></div>
      ${btn(B.all, "ms-btn ms-btn--outline ms-btn--sm")}
    </div>
    <div class="ms-blog__grid">${B.posts.map(p => `
      <a class="ms-post ms-reveal" href="${esc(p.href || "#")}">
        <span class="ms-post__img">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : `<i class="ms-ph-t">Здесь должно быть изображение</i>`}</span>
        <span class="ms-post__cat">${esc(p.category)}</span>
        <span class="ms-post__title">${esc(p.title)}</span>
        <span class="ms-post__text">${esc(p.text)}</span>
      </a>`).join("")}</div>`;

  /* ---------- Гайды ---------- */
  const G = S.guides;
  $(".ms-guides").innerHTML = `
    <div class="ms-guides__left">
      <p class="ms-label">${esc(G.label)}</p>
      <h2 class="ms-h2">${esc(G.title)}</h2>
      <p class="ms-guides__text">${txt(G.text)}</p>
      <div class="ms-guides__list">${G.items.map(g => `
        <div class="ms-guide ms-reveal">
          <img src="${esc(g.image)}" alt="" loading="lazy">
          <div><p class="ms-guide__title">${esc(g.title)}</p><p class="ms-guide__text">${esc(g.text)}</p>
          ${btn(g.button, "ms-link", "Гайд: " + g.title)}</div>
        </div>`).join("")}</div>
    </div>
    <div class="ms-formcard ms-formcard--link ms-reveal"><p class="ms-form__title">${esc(G.promo.title)}</p><p class="ms-form__text">${txt(G.promo.text)}</p>${btn({ label: G.promo.button, href: G.promo.href }, "ms-btn ms-btn--green ms-btn--block")}</div>`;

  /* ---------- С чего начинается ---------- */
  const T = S.start;
  $(".ms-start").innerHTML = `
    <div class="ms-start__left">
      <p class="ms-label">${esc(T.label)}</p>
      <h2 class="ms-h2">${mark(T.title)}</h2>
      <div class="ms-choices" role="radiogroup">${T.choices.map((c, i) => `<button class="ms-choice ms-reveal" type="button" role="radio" aria-checked="false" data-choice="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <p class="ms-choices__hint" aria-live="polite">Выберите, что ближе всего, — подскажем, с чего начать.</p>
    </div>
    <div class="ms-formcard ms-formcard--narrow ms-reveal">${formHTML({ title: T.form.title, button: T.form.button })}</div>
    ${window.MS.whoHTML(true)}`;
  // Четыре варианта по порядку ведут в четыре направления.
  $$(".ms-choice").forEach((ch, i) => ch.addEventListener("click", () => {
    $$(".ms-choice").forEach(c => { c.classList.toggle("is-active", c === ch); c.setAttribute("aria-checked", c === ch); });
    const hint = $(".ms-choices__hint");
    const d = S.directions[i];
    if (hint && d) hint.innerHTML = `Твой вход — <b>${esc(d.name)}</b>. <a href="${esc(d.card.button.href || "#directions")}">Перейти на страницу</a> или <a href="https://t.me/mestosilycom" target="_blank" rel="noopener">в Telegram</a>`;
  }));

  /* ---------- С чем приходят ---------- */
  const PN = S.pains, sec = id => document.getElementById(id);
  if (PN && sec("pains")) sec("pains").innerHTML = `
    <div class="ms-sec__head"><p class="ms-label">${esc(PN.label)}</p><h2 class="ms-h2">${mark(PN.title)}</h2></div>
    <div class="ms-pains__grid">${PN.items.map(i => {
      const d = byId[i.dir] || {};
      return `<a class="ms-pain ms-reveal" href="${esc(d.card ? d.card.button.href : "#directions")}"><q>${esc(i.text)}</q>
        <span class="ms-pain__to"><i class="ms-pain__ic"><img src="${esc(d.icon)}" alt=""></i><span>начать с<b>${esc(d.name)}</b></span><i class="ms-dot" aria-hidden="true"></i></span></a>`;
    }).join("")}</div>
    <p class="ms-pains__more"><span>${esc(PN.more.text)}</span><a class="ms-btn ms-btn--outline" href="${esc(PN.more.href)}">${esc(PN.more.label)}</a></p>`;

  /* ---------- Путь участника ---------- */
  const PA = S.path;
  if (PA && sec("path")) sec("path").innerHTML = `<div class="ms-path__box">
    <div class="ms-sec__head"><p class="ms-label">${esc(PA.label)}</p><h2 class="ms-h2">${esc(PA.title)}</h2><p class="ms-lead">${esc(PA.text)}</p></div>
    <ol class="ms-path__steps">${PA.steps.map((st, n) => `<li class="ms-reveal"><span class="ms-path__n">${n + 1}</span><b>${esc(st.title)}</b><span>${esc(st.text)}</span></li>`).join("")}</ol></div>`;

  /* ---------- Два входа ---------- */
  const EN = S.entries;
  if (EN && sec("entries")) sec("entries").innerHTML = `
    <div class="ms-sec__head"><p class="ms-label">${esc(EN.label)}</p><h2 class="ms-h2">${esc(EN.title)}</h2></div>
    <div class="ms-entries__grid">${EN.items.map(i => `<article class="ms-entry ms-reveal"><img src="${esc(i.image)}" alt="" loading="lazy">
      <span class="ms-entry__tag">${esc(i.tag)}</span><div class="ms-entry__body"><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p>
      <a class="ms-btn ms-btn--white" href="${esc(i.button.href)}">${esc(i.button.label)}</a></div></article>`).join("")}</div>`;

  /* ---------- Порядок и видимость блоков ---------- */
  if (Array.isArray(S.sections)) {
    const main = $("main");
    S.sections.forEach(sec => {
      const el = document.getElementById(sec.id);
      if (!el || el.parentNode !== main) return;
      main.appendChild(el);
      el.hidden = sec.show === false;
    });
  }

  window.MS.finish();
})();
