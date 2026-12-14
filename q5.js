function strong(n) {
  sum = 0;
  b = n;
  while (n > 0) {
    digit = n % 10;
    dig = Math.floor(n / 10);
    n = dig;
    if (digit === 0) {
      sum += 1;
    } else {
      for (let i = digit; i >= 3; i--) {
        fact = digit * (i - 1);
        digit = fact;
      }
      sum += digit;
    }
  }
  if (b === sum) {
    console.log(sum, "is a Strong number");
  } else {
    console.log(sum, "is not a Strong number");
  }
}
strong(145);
