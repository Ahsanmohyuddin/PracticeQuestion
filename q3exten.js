function printPyramid(n) {
  for (let i = 1; i <= n; i++) {
    let space = "";
    for (let j = 1; j <= n - i; j++) {
      space += " ";
    }
    let steric = "";
    for (let k = 1; k <= i * 2 - 1; k++) {
      steric += "*";
    }
    console.log(space, steric);
  }
}

printPyramid(4);
