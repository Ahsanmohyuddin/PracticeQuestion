function pyramid(n) {
  for (i = 1; i <= n; i++) {
    space = "";
    for (j = n; j >= n - i + 1; j--) {
      space += " ";
    }
    let steric = "";
    if (i === 1) {
      steric = " *";
      console.log(steric);
    } else {
      for (k = 1; k <= i / 2; k++) {
        steric = "*" + space + "*";
      }
      console.log(steric);
    }
  }
}
pyramid(3);
