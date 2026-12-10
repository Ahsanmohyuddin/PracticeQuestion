function palindrome(n) {
  let num = n;
  let reverse = 0;
  while (num > 0) {
    reverse = reverse * 10 + (num % 10);
    num = Math.floor(num / 10);
    console.log(num, reverse);
  }
  if (reverse === n) {
    console.log("Reverse:", reverse, "\nPalindrome");
  } else {
    console.log("Reverse:", reverse, "\nNot Palindrome");
  }
}

palindrome(121);
