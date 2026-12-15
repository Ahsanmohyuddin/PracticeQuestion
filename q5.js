function deci(n) {
  dividend = n;
  divisor = 2;
  b = "";
  count = 0;
  zero = 0;
  while (n >= 1) {
    qoutient = Math.floor(n / 2);
    remainder = n % 2;
    if (remainder === 1) {
      count++;
    }
    n = qoutient;
    b = remainder + b;
  }
  console.log("Binary:", Number(b));
  console.log("Ones:", count);
}
deci(25);
