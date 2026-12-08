// hadrcoded;
function reversedigit(n) {
  let num = n;
  let sum = 0;
  // while (num > 0) {
  sum = (num % 10) * 10;
  num = Math.floor(num / 10);
  console.log(num);
  b = (num % 10) + sum;

  c = b * 10;
  //c==350
  num = Math.floor(num / 10);
  //45 ==4
  d = (num % 10) + c;
  //4+350

  console.log(sum, num, b, c, d);
  // }
}
reversedigit(392);

dynamic code
function reversedigit(n) {
  let num = n;
  let sum = 0;
  let a = 0;
  while (num > 0) {
    sum = num % 10;
    a = a * 10 + sum;
    num = Math.floor(num / 10);
  }

  console.log("Reverse", a);
}

reversedigit(1232);
