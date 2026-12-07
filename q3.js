function printPyramid(n) {
  for (let j = 1; j <= n; j++) {
    let space = "";
    for (let i = 1; i <= n - j; i++) {
      // console.log("i", i);
      space += " ";
    }

    let steric = "";
    for (let k = 1; k <= j * 2 - 1; k++) {
      steric += "*";
    }
    console.log(space, steric);
  }
}
printPyramid(4);

// function printPyramid(n) {
//   let sum = " ";
//   for (let i = 0; i < n; i++) {
//     sum += "*";
//     console.log(sum);

//     // for (let j = 0; j < n - 2; j--) {
//     //   sum -= " j ";
//     // }
//   }
// }
// printPyramid(4);
