const prompt = require("prompt-sync")();
function marks() {
  let large = 1;
  let small = 100;
  let count = 0;
  let sum = 0;
  let m;
  let a = 0;
  while (m != -1) {
    m = Number(prompt("Enter the marks:"));
    if (m >= 0 && m <= 100) {
      sum += m;
      a++;
      if (large < m) {
        large = m;
      }
      if (small > m) {
        small = m;
      }
      if (m <= 40) {
        count++;
      }
    } else if (m > 100 || m < -1) {
      console.log("Invalid Number");
    }
  }
  if (sum > 0) {
    console.log("Smallest Marks", small);
    console.log("Highest Marks:", large);
    console.log("Failed Students", count);
    console.log("Average Marks", sum / a);
  } else {
    console.log("No Data");
  }
}

marks();
