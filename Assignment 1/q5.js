function secondLargest() {
  let a = [-143, 143];
  let large = a[0];
  let second = null;
  for (i = 1; i < a.length; i++) {
    if (large < a[i]) {
      second = large;
      large = a[i];
    }
    // if (a[i - 1] > second) {
    //   second = a[i - 1];
    // }
  }
  console.log(second);
}
secondLargest();
