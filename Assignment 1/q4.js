// dynamic code
function palindrome(n) {
  let num = Math.abs(n);
  let a = 0;
  while (num > 0) {
    a = a * 10 + (num % 10);
    num = Math.floor(num / 10);
  }
  if (n === a) {
    console.log("true");
  } else {
    console.log("false");
  }
}

palindrome(121);
