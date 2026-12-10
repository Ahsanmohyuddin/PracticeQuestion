function sumDigits(n) {
  let num = Math.abs(n);
  let sum = 0;
  while (num > 0) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }
  console.log(sum);
}

sumDigits(-435);
