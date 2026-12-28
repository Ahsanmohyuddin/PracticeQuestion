a = [1, 4, 7, 10, 11];
b = [2, 3, 8, 9];
c = [];
let d = 0,
  e = 0;

function mergeSorted(a, b) {
  for (let i = 0; i < 9; i++) {
    if (a[e] < b[d]) {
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
