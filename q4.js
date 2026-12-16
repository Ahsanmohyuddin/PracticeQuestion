function isArms(n) {
  orig = n;
  sum = 0;
  digits = 0;

  while (n > 0) {
    digits++;
    b = n % 10;
    a = b * b * b;
    sum += a;
    n = Math.floor(n / 10);
  }

  if (orig === sum || digits === 1) {
    return true;
  }

  return false;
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

armupto(1, 500);
