/* Страница «Контакты». Данные — из описания проекта. Сборка — page.js. */
window.PAGE = {
  id: "kontakty",
  name: "Контакты",
  hero: {
    image: "img/p-mesto.jpg",
    compact: true,
    dirs: false,
    kicker: "контакты",
    title: "Напишите или позвоните",
    text: "Ответим, поможем понять запрос и подскажем, с чего начать.",
    primary: { label: "Перейти в Telegram", href: "https://t.me/mestosilycom" },
    secondary: { label: "Написать нам", href: "https://t.me/mestosily_com" }
  },
  blocks: [
    { type: "features", label: "связаться", title: "Мы на связи",
      items: [
        { icon: "send", title: "Telegram", text: "@mestosilycom", href: "https://t.me/mestosilycom" },
        { icon: "phone", title: "Телефон", text: "+7 921 731-33-33", href: "tel:+79217313333" },
        { icon: "globe", title: "Написать нам", text: "@mestosily_com", href: "https://t.me/mestosily_com" },
        { icon: "person", title: "Основатель", text: "Алексей Гуняшев", href: "filosofiya.html" }
      ] },
    { type: "cta", image: "img/p-unit.jpg", label: "заявка", title: "Оставьте запрос — перезвоним",
      text: "Бесплатный разговор о запросе: 20 минут, без продажи.", formTitle: "Разговор о запросе", button: "Оставить запрос" }
  ]
};
