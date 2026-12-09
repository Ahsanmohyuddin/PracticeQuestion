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
