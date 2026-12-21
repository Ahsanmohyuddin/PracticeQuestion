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
  let j = 1;
  while (a > 1) {
    if (isPrime(j) && a % j === 0) {
      result += j;
      a = a / j;
      if (a > 1) {
        result += " x ";
      }
    } else {
      j++;
    }
  }
  console.log(result);
}
primeUpTo(84);
