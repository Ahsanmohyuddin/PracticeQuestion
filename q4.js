function isArms(n) {
  let orig = n;
  let sum = 0;
  let digits = 0;
  let a = orig;
  while (n > 0) {
    digits++;
    n = Math.floor(n / 10);
    console.log(n);
  }
}
isArms(232);
// while (n > 0) {
//   digits++;
//   b = n % 10;
//   a = b **digits;
//   sum += a;
//   n = Math.floor(n / 10);
// }

//   if (orig === sum || digits === 1) {
//     return true;
//   }
//   return false;
// }

// function armupto(a, b) {
//   let result = "";
//   for (j = a; j <= b; j++) {
//     if (isArms(j)) {
//       result = result + " " + j;
//     }
//   }
//   console.log(result);
// }

// armupto(1, 500);
