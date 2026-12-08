// function printPyramid(n) {
//   for (let i = n; i >= 1; i--) {
//     let space = "";
//     // console.log("1");
//     for (let j = n; j >= 1 + i; j--) {
//       space += " ";
//       // console.log("2");
//     }
//     let steric = "";
//     for (let k = 1; k <= i * 2 - 1; k++) {
//       steric += "*";
//     }
//     console.log(space, steric);
//     // console.log(i);
//   }
// }

// printPyramid(7);

function printPyramid(n) {
  for (let j = n; j >= 1; j--) {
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
