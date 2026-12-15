function triangle(n) {
  let num = 1;
  for (i = 1; i <= n; i++) {
    let count = " ";

    for (k = 1; k <= i; k++) {
      count += num + " ";
      num++;
    }
    console.log(count);
  }
}
triangle(5);
