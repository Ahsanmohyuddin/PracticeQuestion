function digit(n) {
  let zero = 0,
    one = 0,
    two = 0,
    three = 0,
    four = 0,
    five = 0,
    six = 0,
    seven = 0,
    eight = 0,
    nine = 0;
  while (n > 0) {
    dig = n % 10;
    n = Math.floor(n / 10);
    if (dig === 0) {
      zero++;
    } else if (dig === 1) {
      one++;
    } else if (dig === 2) {
      two++;
    } else if (dig === 3) {
      three++;
    } else if (dig === 4) {
      four++;
    } else if (dig === 5) {
      five++;
    } else if (dig === 6) {
      six++;
    } else if (dig === 7) {
      seven++;
    } else if (dig === 8) {
      eight++;
    } else if (dig === 9) {
      nine++;
    }
  }
  console.log("0:", zero);
  console.log("1:", one);
  console.log("2:", two);
  console.log("3:", three);
  console.log("4:", four);
  console.log("5:", five);
  console.log("6:", six);
  console.log("7:", seven);
  console.log("8:", eight);
  console.log("9:", nine);
}
digit(123333);
