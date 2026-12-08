function printPyramid(n) {
  for (let i = n; i >= 0; i--) {
    let space = "";
    // console.log("1");
    for (let j = n; j >= 0 + i; j--) {
      space += " ";
      // console.log("2");
    }
    let steric = "";
    for (let k = n; k <= i * 2; k++) {
      steric += "*";
    }
    console.log(space, steric);
    console.log(i);
  }
}

printPyramid(6);
