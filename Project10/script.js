const form = document.querySelector("form");

const answer = {
  q1: "west Indies",
  q2: "sachin Tendulkar",
  q3: "sachin Tendulkar",
  q4: "Rohit sharma",
  q5: "virat kohli",
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  let finalscore = 0;

  for (let [name, value] of data.entries()) {
    if (answer[name] == value) {
      finalscore++;
    }
  }

  document.getElementById("out").textContent =
    `Your score is ${finalscore} out of 5`;
});
