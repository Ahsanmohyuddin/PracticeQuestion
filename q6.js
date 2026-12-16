function isPrime(n) {
  if (n === 0 || n === 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
function primeUpTo(a) {
  let result = "";
  let j = 2;
  while (a > 7) {
    if (isPrime(j)) {
      if (a % j === 0) {
        a = a / j;
        result = result + " Divided by:" + j + " " + a;
      } else {
        j++;
      }
    }
  }
  console.log(result, a);
}
primeUpTo(84);
