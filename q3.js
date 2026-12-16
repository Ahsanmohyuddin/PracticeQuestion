function gcd(a, b) {
  r = a % b;
  f = a;
  e = b;
  while (r > 0) {
    console.log("Gcd", r);
    a = b;
    b = r;
    q = Math.floor(a / b);
    r = a % b;
    a = b * q + r;
    // console.log(b, q);
  }
  console.log(b, q);
  let gcd = b % q;
  console.log("Gcd:", gcd);
  let lcm = (f * e) / gcd;
  console.log(lcm);
}

gcd(3768, 1701);
