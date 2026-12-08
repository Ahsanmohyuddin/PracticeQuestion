// dynamic code
function palindrome(n) {
  let num = n;
  let sum = 0;
  let a = 0;
  while (num > 0) {
    sum = num % 10;
    a = a * 10 + sum;
    num = Math.floor(num / 10);
  }
  if (n === a) {
    console.log("true");
  } else {
    console.log("nope");
  }
  console.log("Palindrome", a);
}

palindrome(20002);
