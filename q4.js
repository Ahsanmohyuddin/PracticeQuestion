function isArms(n) {
  let orig = n;
  let c = n;
  let sum = 0;
  let digits = 0;
  let a = orig;
  while (n > 0) {
    digits++;
    n = Math.floor(n / 10);
  }

  n = orig;
  while (orig < 0) {
    b = orig % 10;
    a = b ** digits;
    sum += a;
    n = Math.floor(orig / 10);
  }
  if (sum === c) {
    return true;
  }
  return false;
}
console.log(isArms(153));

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
