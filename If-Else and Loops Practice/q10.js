function pyramid(n) {
  for (i = 1; i <= n; i++) {
    let space = "";
    for (j = 1; j <= n - i; j++) {
      space += " ";
    }
    let num = "";
    let sam = "";
    for (k = 1; k <= i; k++) {
      num += k;
    }

    for (l = i - 1; l >= 1; l--) {
      sam += l;
      //   console.log(sam);
    }
    console.log(space, num + sam);
  }
}

pyramid(4);
