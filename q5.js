// function secondLargest() {
//   let a = [2, -343, -54343, 32423412, 5, 4322];
//   let b = [];
//   for (i = 0; i <= a.length - 1; i++) {
//     if (a[i] <= a[i + 1] && a[i + 1] <= a[i]) {
//       b[0] = a[i + 1];
//       console.log("2", b[0]);
//     } else if (a[i] >= a[i + 1] && a[i + 1] <= a[i]) {
//       b[0] = a[i];
//       console.log("2", b[0]);
//     }
//   }
// }

// secondLargest();

function secondLargest() {
  let a = [2, -343, -54343, 4322, 32423412, 5, 78];
  let b;
  for (i = 0; i <= a.length - 1; i++) {
    if (a[i] <= a[i + 1]) {
      b = a[i + 1];
    } else if (a[i] >= a[i + 1]) {
      b = a[i];
    }
  }
  console.log(b);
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
//     console.log("2", b);
//   }
// }

// secondLargest();
