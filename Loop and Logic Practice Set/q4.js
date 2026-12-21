function isArms(n) {
  let orig = n;
  let c = n;
  let sum = 0;
  let digits = 0;
  let a = orig;
  while (n > 0) {
    digits++;
    n = Math.floor(n / 10);
  }
  n = orig;
  while (n > 0) {
    b = n % 10;
    a = b ** digits;
    sum += a;
    n = Math.floor(n / 10);
  }
  if (sum === orig) {
    return true;
  } else {
    return false;
  }
}

function armupto(a, b) {
  let result = "";
  for (j = a; j <= b; j++) {
    if (isArms(j)) {
      result = result + " " + j;
    }
  }
  console.log(result);
}

armupto(9474, 9474);
