function arms(n) {
  orig = n;
  sum = 0;
  while (n > 0) {
    b = n % 10;
    a = b * b * b;
    n = Math.floor(n / 10);
    sum += a;
  }
  console.log(sum);
  if (orig === sum) {
    console.log("Number is Armstrong");
  } else {
    console.log("Number is Not Armstrong");
  }
}

arms(407);
