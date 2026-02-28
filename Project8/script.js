const body = document.getElementById("body");

body.addEventListener("click", (e) => {
  console.log(e.clientY, e.clientX);
  const circleElement = document.createElement("div");
  circleElement.classList.add("circle");

  circleElement.textContent = "HI";

  const color = ["red", "pink", "orange", "brown", "green"];
  circleElement.style.backgroundColor = color[Math.floor(Math.random() * 5)];

  circleElement.style.top = `${e.clientY}px`;
  circleElement.style.left = `${e.clientX}px`;

  body.append(circleElement);
});
