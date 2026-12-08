//Reverse String Printing
function printPyramid(n) {
  for (let i = n; i >= 1; i--) {
    let space = "";
    // console.log("1");
    for (let j = n; j >= 1 + i; j--) {
      space += " ";
      // console.log("2");
    }
    let steric = "";
    for (let k = 1; k <= i * 2 - 1; k++) {
      steric += "*";
    }
    console.log(space, steric);
    // console.log(i);
  }
}

printPyramid(7);
