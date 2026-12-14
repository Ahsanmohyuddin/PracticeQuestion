// function prime(n) {
//   if (n === 1 || n === 0) {
//     console.log("No Prime Numbers");
//   }

//   for (i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//       console.log("Not Prime");
//     }
//   }
//   console.log("Prime Number");
// }
// prime(21);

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

function primeUpTo(a, b) {
  let count = 0;
  for (let j = a; j <= b; j++) {
    if (isPrime(j)) {
      count++;
      console.log(j);
    }
  }
  console.log("Count:", count);
}

console.log(primeUpTo(24, 28));
