a = [1, 4, 7, 10];
b = [2, 3, 8];
c = [0, 0, 0, 0, 0];
function mergeSorted(a, b) {
  //   for (j = 0; j < a.length - 1; j++) {
  for (i = 0; i < a.length - 1; i++) {
    if (a[i] > b[i + 1]) {
      temp = b[i + 1];
      b[i + 1] = a[i];
      a[i] = temp;
      c[i] = a[i];
      c[i + 1] = b[i + 1];
    } else {
      c[i] = a[i];
      c[i + 1] = b[i + 1];
    }
    // }
  }
  console.log(a, b, c);
}

mergeSorted(a, b);
