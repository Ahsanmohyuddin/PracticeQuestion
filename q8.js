a = [2, 7, 4, 5, 1, 3];
k = 6;
count = 0;
function mergeSorted(a) {
  for (j = 0; j < a.length - 1; j++) {
    for (i = j; i < a.length; i++) {
      console.log(a[j], "+", a[i]);
      if (a[j] + a[i] === k) {
        // console.log(a[j], "+", a[i]);
        count++;
      } else {
        continue;
      }
    }
  }
  console.log("Pairs:", count);
}

mergeSorted(a);
