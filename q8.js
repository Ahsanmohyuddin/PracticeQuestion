function collatz(n) {
  let count = 0;
  let large = n;
  console.log(n);
  while (n > 1) {
    if (n % 2 === 0) {
      n = n / 2;
    } else {
      n = 3 * n + 1;
    }
    console.log(n);
    if (large < n) {
      large = n;
    }
    count++;
  }
  console.log("Steps:", count);
  console.log("Max:", large);
}
collatz(6);
