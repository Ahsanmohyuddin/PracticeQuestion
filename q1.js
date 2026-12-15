function pyramid(n) {
  for (i = 1; i <= n; i++) {
    space = "";
    for (j = 1; j <= n - i; j++) {
      space += " ";
    }
    let steric = "";
    for (k = 1; k <= i * 2 - 1; k++) {
      steric += "*";
    }
    console.log(space, steric);
  }
}
pyramid(4);
