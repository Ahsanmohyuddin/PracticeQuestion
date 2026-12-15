function marks(n) {
  let large = 1;
  let small = n;
  let count = 0;
  if (n < 0 || n < 100) {
    if (large < n) {
      large = n;
    }
    // if (small > n) {
    //   small = n;
    // }
    if (n <= 40) {
      count++;
    }
  }
  // console.log("Smallest Marks", small, n);
  console.log("Highest Marks:", large);
  console.log("Failed Students", count);
}
const prompt = require("prompt-sync")();
let mark;
while (mark != -1) {
  mark = Number(prompt("Enter the marks:"));
  n++;
}
console.log("Terminate ");
marks(mark);
