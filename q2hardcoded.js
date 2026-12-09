// hadrcoded;.
function reversedigit(n) {
  let num = Math.abs(n);
  let sum = 0;
  // while (num > 0) {
  sum = (num % 10) * 10;
  //20
  num = Math.floor(num / 10);
  //39
  b = (num % 10) + sum;
  //29
  c = b * 10;

  //c==290
  num = Math.floor(num / 10);
  //39 ==3
  d = (num % 10) + c;
  //290+3
  console.log("ReverseDigit", d);
  // }
}
reversedigit(392);
