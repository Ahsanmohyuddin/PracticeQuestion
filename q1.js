function pyramid(n) {
  for (i = 1; i <= n; i++) {
    let space = "";
    for (j = 1; j <= n - i; j++) {
      space += " ";
    }
    let num = "";

    for (k = 1; k <= i * 2 - 1; k++) {
      if (k === 1 || k === i * 2 - 1) {
        num += "*";
      } else {
        num += " ";
      }
    }
    console.log(space + num);
  }
  for (i = n - 1; i >= 1; i--) {
    let space = "";
    for (j = 1; j <= n - i; j++) {
      space += " ";
    }
    let num = "";

    for (k = 1; k <= i * 2 - 1; k++) {
      if (k === 1 || k === i * 2 - 1) {
        num += "*";
      } else {
        num += " ";
      }
    }
    console.log(space + num);
  }
}

pyramid(3);
