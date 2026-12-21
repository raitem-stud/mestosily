/* Страница «Контакты». Данные — из описания проекта. Сборка — page.js. */
window.PAGE = {
  id: "kontakty",
  name: "Контакты",
  soon: true, // страница в работе: показывается заглушка (page.js). Убрать строку — вернётся содержимое
  hero: {
    image: "img/p-mesto.jpg",
    compact: true,
    dirs: false,
    kicker: "контакты",
    title: "Напишите или позвоните",
    text: "Ответим, поможем понять запрос и подскажем, с чего начать.",
    primary: { label: "Оставить запрос", href: "" },
    secondary: { label: "Написать в Telegram", href: "https://t.me/mestosilycom" }
  },
  blocks: [
    { type: "features", label: "связаться", title: "Мы на связи",
      items: [
        { icon: "send", title: "Telegram", text: "@mestosilycom", href: "https://t.me/mestosilycom" },
        { icon: "phone", title: "Телефон", text: "+7 921 731-33-33", href: "tel:+79217313333" },
        { icon: "globe", title: "Сайт", text: "mestosily.com", href: "index.html" },
        { icon: "person", title: "Основатель", text: "Алексей Гуняшев", href: "filosofiya.html" }
      ] },
    { type: "cta", image: "img/p-unit.jpg", label: "заявка", title: "Оставьте запрос — перезвоним",
      text: "Бесплатный разговор о запросе: 20 минут, без продажи.", formTitle: "Разговор о запросе", button: "Оставить запрос" }
  ]
};
