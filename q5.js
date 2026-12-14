function fibbonacci(n) {
  let prev = 0;
  let newprev = 1;
  let sum = 0;
  let count = 0;
  for (i = 0; i <= n; i++) {
    newfib = prev + newprev;
    prev = newprev;
    newprev = newfib;
    console.log(newfib);
    if (newfib % 2 === 0) {
      sum += newfib;
    }
    if (newfib % 2 != 0) {
      count++;
    }
  }
  console.log("Odd Count", count);
  console.log("Even sum:", sum);
}
fibbonacci(9);
