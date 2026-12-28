a = [5, 6];
b = [];
c = [];
length = a.length + b.length;
let d = 0,
  e = 0;

function mergeSorted(a, b) {
  for (let i = 0; i < length; i++) {
    if (d >= b.length) {
      e++;
      c.push(a[d]);
    } else if (a[e] < b[d]) {
      c.push(a[e]);
      e++;
    } else {
      c.push(b[d]);
      d++;
    }
  }
  console.log(c);
}

mergeSorted(a, b);
// if (e >= a.length) {
//   c.push(b[e]);
// }
//   // if (d >= b.length) {
//   c.push(a[e]);
// }
