function isArms(n) {
  orig = n;
  sum = 0;
  digits = 0;
  while (n > 0) {
    digits++;
    b = n % 10;
    for (i = 1; i <= digits; i++) {
      b *= digits;
      console.log(i, b);
    }
    // sum += a;
    n = Math.floor(n / 10);
  }
  // if (orig === sum) {
  //   return true;
  // }
  // console.log(digits);
  // return false;
}

isArms(153);

// function armupto(a, b) {
//   let result = "";
//   for (j = a; j <= b; j++) {
//     if (isArms(j)) {
//       result = result + " " + j;
//     }
//   }
//   console.log(result);
// }

// armupto(100, 999);

//is code ko mjhy abhi power 2 power 3 power 4 ky liye optimized krna hai
