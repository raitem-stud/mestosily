/* Страница «Гайды». Список — из content.js и описания проекта. Сборка — page.js. */
window.PAGE = {
  id: "guides",
  name: "Гайды",
  hero: {
    image: "img/p-sreda.jpg",
    kicker: "бесплатные гайды",
    title: "==Сначала польза==, потом предложение",
    text: "Короткие практические материалы по каждому направлению. Бесплатно, в нашем Telegram-канале. Номер телефона не нужен.",
    primary: { label: "Перейти в Telegram", href: "https://t.me/mestosilycom" },
    secondary: { label: "Получить материалы", href: "" }
  },
  blocks: [
    { type: "magnet", id: "gaydy", label: "уже в канале", title: "База отдыха или глэмпинг: 12 шагов", text: "Чем «просто домики» отличаются от проекта, который окупается и не пустует вне сезона. К каждому шагу чек-лист.", button: { label: "Забрать гайд", href: "https://t.me/mestosilycom/68" } },
    { type: "posts", label: "по направлениям", title: "Ещё четыре готовим",
      items: [
        { image: "img/p-chelovek.jpg", tag: "Человек", title: "7 дней на восстановление", text: "Сон, движение, еда, нагрузка", button: { label: "Скоро в канале", href: "https://t.me/mestosilycom" } },
        { image: "img/p-delo.jpg", tag: "Дело", title: "Куда уходят заявки", text: "9 мест, где теряются обращения", button: { label: "Скоро в канале", href: "https://t.me/mestosilycom" } },
        { image: "img/p-sreda.jpg", tag: "Среда", title: "Правила общения и как вступить", text: "Что можно, что нельзя, как зайти", button: { label: "Скоро в канале", href: "https://t.me/mestosilycom" } },
        { image: "img/p-mesto.jpg", tag: "Место", title: "Что не так с пространством", text: "Чек-лист из 18 пунктов, половина исправляется без ремонта", button: { label: "Скоро в канале", href: "https://t.me/mestosilycom" } }
      ] },
    { type: "photo", image: "img/p-terrace.jpg", alt: "Баня с террасой у леса" },
    { type: "cta", hidden: true, image: "img/p-mesto.jpg", label: "без спама", title: "Пришлём гайд и подскажем, с какого начать",
      text: "Оставьте номер — материалы придут в Telegram или по телефону.", formTitle: "Получить полезные материалы", button: "Получить материалы" }
  ]
};
