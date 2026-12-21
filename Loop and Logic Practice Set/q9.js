function pyramid(n) {
  for (i = 0; i < n; i++) {
    let space = "";
    let num = 1;
    for (j = 0; j <= n - i; j++) {
      space += " ";
    }
    for (k = 0; k <= i; k++) {
      space += num + " ";
      num = (num * (i - k)) / (k + 1);
      //   console.log(num);
    }
    console.log(space);
  }
}

pyramid(7);
