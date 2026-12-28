a = [1, 4, 6, 7];
b = [2, 2, 2, 5];
// c = [];
// length = a.length + b.length;
// let e = 0,
//   d = 0;

// function mergeSorted(a, b) {
//   if (a.length === 0) {
//     console.log(b);
//   } else if (b.length === 0) {
//     console.log(a);
//   } else {
//     for (let i = 0; i < length; i++) {
//       if (d >= b.length) {
//         c.push(a[e]);
//         e++;
//       } else if (a[e] < b[d]) {
//         c.push(a[e]);
//         e++;
//       } else {
//         c.push(b[d]);
//         d++;
//       }
//     }
//     console.log(c);
//   }
// }
function mergeSorted(a, b) {
  let i = 0,
    j = 0;
  let c = [];
  while (i < a.length && j < b.length) {
    if (a[i] > b[j]) {
      c.push(b[j]);
      j++;
    }
    if (a[i] < b[j]) {
      c.push(a[i]);
      i++;
    }
  }
  for (let k = i; k < a.length; k++) {
    c.push(a[k]);
  }
  for (let l = j; l < b.length; l++) {
    c.push(b[l]);
  }
  return c;
}
console.log(mergeSorted(a, b));
