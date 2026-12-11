function bill(n) {
  let sum = 0;

  if (n <= 100) {
    sum = n * 5;
  } else if (n <= 200) {
    sum = 100 * 5 + (n - 100) * 7;
  } else if (n <= 300) {
    sum = 100 * 5 + 100 * 7 + (n - 200) * 10;
  } else if (n > 300) {
    sum = 100 * 5 + 100 * 7 + 100 * 10 + (n - 300) * 12;
  }
  if (sum > 2000) {
    let c = (sum / 100) * 10 + sum;
    return c;
  }
}
console.log(bill(2500));
//solve it using piece wise function
