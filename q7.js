const prompt = require("prompt-sync")();
function count(n) {
  let large = 1;
  let second = large;
  for (i = 1; i <= n; i++) {
    m = Number(prompt());
    second = large;

    if (large < m) {
      large = m;
    }
  }
  console.log(second, large);
}
count(3);
