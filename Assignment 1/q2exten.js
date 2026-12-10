// dynamic code
function reversedigit(n) {
  let num = Math.abs(n);
  // let num = n;
  let a = 0;
  while (num > 0) {
    a = a * 10 + (num % 10);
    num = Math.floor(num / 10);
  }
  if (n > 0) {
    console.log("Reverse", a);
  } else if (n < 0) {
    console.log("Reverse", -a);
  }
}

reversedigit(123543432);
