function bill(n) {
  let d = n - 300;
  let a = n - d - 200;
  let b = n - a - d - 100;
  let c = n - a - b - d;
  let res1 = c * 5;
  let res2 = b * 7;
  let res3 = a * 10;
  let res4 = d * 12;
  let sum = res1 + res2 + res3 + res4;

  if (sum > 2000) {
    let c = (sum / 100) * 10 + sum;
    return c;
  }
  //   if (n >= 0 && n <= 100) {
  //     console.log("a", res1);
  //     res1;
  //   }
  //   if (n >= 101 && n <= 200) {
  //     console.log("b", res2);
  //     res2;
  //   }
  //   if (n >= 201 && n <= 300) {
  //     res3;
  //     console.log("c", res3);
  //   }
  //   if (n > 300) {
  //     res3;
  //     console.log("d", res4);
  //   }
  //   console.log(res1, res2, res3, res4, sum);
}
console.log(bill(750));
