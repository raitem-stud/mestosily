/* Страница «Согласие на обработку данных». Текст документа ещё не готов. Сборка — page.js. */
window.PAGE = {
  id: "soglasie",
  name: "Согласие на обработку данных",
  hero: {
    image: "img/p-terrace.jpg",
    compact: true,
    dirs: false,
    kicker: "документы",
    title: "Согласие на обработку данных",
    text: "Что вы разрешаете, когда оставляете заявку.",
    primary: { label: "Задать вопрос", href: "" },
    secondary: { label: "Политика конфиденциальности", href: "privacy.html" }
  },
  blocks: [
    { type: "statement", soft: true, label: "документ", title: "Текст согласия готовится",
      paragraphs: ["Здесь будет текст согласия на обработку персональных данных. Пока вопросы можно задать в Telegram @mestosilycom или по телефону +7 921 731-33-33."] }
  ]
};
