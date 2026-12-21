/* Страница «Гайды». Список — из content.js и описания проекта. Сборка — page.js. */
window.PAGE = {
  id: "guides",
  name: "Гайды",
  hero: {
    image: "img/p-sreda.jpg",
    kicker: "бесплатные гайды",
    title: "==Сначала польза==, потом предложение",
    text: "Короткие практические материалы по каждому направлению. Берите бесплатно, применяйте сразу: часть шагов не требует ни денег, ни ремонта.",
    primary: { label: "Получить материалы", href: "" },
    secondary: { label: "Смотреть гайды", href: "#gaydy" }
  },
  blocks: [
    { type: "posts", id: "gaydy", label: "по направлениям", title: "Четыре гайда",
      items: [
        { image: "img/p-chelovek.jpg", tag: "Человек", title: "7 дней на восстановление", text: "Сон, движение, еда, нагрузка", button: { label: "Забрать гайд", href: "" } },
        { image: "img/p-delo.jpg", tag: "Дело", title: "Куда уходят заявки", text: "9 мест, где теряются обращения", button: { label: "Забрать гайд", href: "" } },
        { image: "img/p-sreda.jpg", tag: "Среда", title: "Правила клуба и как вступить", text: "Что можно, что нельзя, как зайти", button: { label: "Забрать гайд", href: "" } },
        { image: "img/p-mesto.jpg", tag: "Место", title: "Что не так с пространством", text: "Чек-лист из 18 пунктов, половина исправляется без ремонта", button: { label: "Забрать гайд", href: "" } }
      ] },
    { type: "photo", image: "img/p-terrace.jpg", alt: "Баня с террасой у леса" },
    { type: "cta", image: "img/p-mesto.jpg", label: "без спама", title: "Пришлём гайд и подскажем, с какого начать",
      text: "Оставьте номер — материалы придут в Telegram или по телефону.", formTitle: "Получить полезные материалы", button: "Получить материалы" }
  ]
};
