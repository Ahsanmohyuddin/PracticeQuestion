const prompt = require("prompt-sync")();
function count(n) {
  m = Number(prompt());
  let large = m;
  let second = large;
  for (i = 1; i <= n; i++) {
    m = Number(prompt());
    if (large < m) {
      second = large;
      large = m;
    }
  }
  console.log("Largest:", large);
  console.log("Second largest:", second);
}
count(5);
