function sumDigits(n) {
  let num = n;
  let sum = 0;
  //   while (num > 0) {
  sum = (num % 10) * 10;
  //30
  num = Math.floor(num / 10);
  //45
  console.log(num);
  b = (num % 10) + sum;
  //5+30
  c = b * 10;
  //c==350
  num = Math.floor(num / 10);
  //45 ==4
  d = (num % 10) + c;
  //4+350

  console.log(sum, num, b, c, d);
}
// }

sumDigits(392);
