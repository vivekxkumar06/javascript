setInterval(() => {
  const result = document.getElementById("result");

  const currentTime = Date.now();
  const OlympicTime = new Date(2028, 6, 26).getTime();

  let timer = OlympicTime - currentTime;

  const day = Math.floor(timer / (1000 * 60 * 60 * 24));
  timer %= 1000 * 60 * 60 * 24;

  const hour = Math.floor(timer / (1000 * 60 * 60));
  timer %= 1000 * 60 * 60;

  const min = Math.floor(timer / (1000 * 60));
  timer %= 1000 * 60;

  const second = Math.floor(timer / 1000);

  result.textContent = `${day}: Days ${hour}: Hour ${min}: Min ${second}: Second`;
}, 1000);
