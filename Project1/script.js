const quotes = [
  "A web developer is a person who creates and maintains websites",

  "They build websites using programming languages like HTML, CSS, and JavaScript",

  "Web developers make websites look attractive and work smoothly.",

  "They design layouts, buttons, menus, and interactive features.",

  "A web developer ensures websites are responsive on mobile and desktop.",

  "They fix bugs and improve website performance.",

  "Web developers work on both front-end and back-end development.",

  "Front-end development focuses on user interface and design.",

  "Back-end development manages servers, databases, and application logic.",

  "They use frameworks and libraries to build modern web applications.",
];

const button = document.getElementById("button");
const quote = document.getElementById("h1");

button.addEventListener("click", () => {
  const index = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[index];
});
