function secondLargest() {
  let a = [-2, -434, 234, -23421, -6, -7];
  let large = a[0];
  for (i = 0; i < a.length - 1; i++) {
    if (large < a[i]) {
      large = a[i];
    }
  }
  console.log(large);
}
secondLargest();

// function secondLargest() {
//   let a = [2, -343, -54343, 32423412, 5, 4322];
//   let b = [0];
//   if (a[1] < a[2]) {
//     a[1] = b[2];
//     console.log("1", b);
//   } else if (a[1] > a[2]) {
//     b[0] = a[1];
//   }
// }

// secondLargest();

//checked
// function secondLargest() {
//   let a = [2, -343, 554];
//   let b = [];
//   if (a[0] < a[1]) {
//     a[0] = a[1];
//     console.log("1", a[1]);
//   } else if (a[0] > a[1]) {
//     a[1] = a[0];
//     console.log("2", a[0]);
//   }
// }
