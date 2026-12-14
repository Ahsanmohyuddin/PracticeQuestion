function fibbonacci(n) {
  let prev = 0;
  let newprev = 1;
  let sum = 0;
  let count = 1;
  console.log(prev);
  console.log(newprev);
  for (i = 2; i < n; i++) {
    newfib = prev + newprev;
    prev = newprev;
    newprev = newfib;

    if (newfib > n) {
      break;
    }
    console.log(newfib);
    if (newfib % 2 === 0) {
      sum += newfib;
    } else {
      count++;
    }
  }
  console.log("Odd Count", count);
  console.log("Even sum:", sum);
}
fibbonacci(100);
