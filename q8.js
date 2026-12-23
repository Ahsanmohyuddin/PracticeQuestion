// a = [2, 2, 4, 4];
// target = 6;
// count = 0;
// function findPairs(a, target) {
//   for (j = 0; j < a.length - 1; j++) {
//     for (i = j + 1; i < a.length; i++) {
//       //   console.log(a[j], "+", a[i]);
//       if (a[j] + a[i] === target) {
//         console.log(a[j], "+", a[i]);
//         count++;
//       }
//     }
//   }
//   console.log("Pairs:", count);
// }
let a = [2, 2, 4, 4];
let target = 6;

function findPairs(arr, target) {
  let count = 0;

  for (let j = 0; j < arr.length - 1; j++) {
    for (let i = j + 1; i < arr.length; i++) {
      if (arr[j] + arr[i] === target) {
        console.log(arr[j] + " + " + arr[i]);
        count++;
      }
    }
  }

  if (count === 0) {
    console.log("No pairs");
  } else {
    console.log("Pairs:", count);
  }
}

findPairs(a, target);
