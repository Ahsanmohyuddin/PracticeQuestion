function isArms(n) {
  orig = n;
  sum = 0;
  while (n > 0) {
    b = n % 10;
    a = b * b * b;
    sum += a;
    n = Math.floor(n / 10);
  }
  if (orig === sum) {
    return true;
  }
  return false;
}

// console.log(isArms(153));

function armupto(a, b) {
  let result = "";
  for (j = a; j <= b; j++) {
    if (isArms(j)) {
      result = result + " " + j;
    }
  }
  console.log(result);
}

armupto(100, 999);

//is code ko mjhy abhi power 2 power 3 power 4 ky liye optimized krna hai
