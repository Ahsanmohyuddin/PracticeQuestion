function gcd(a, b) {
  r = a % b;
  f = a;
  e = b;
  while (r > 0) {
    a = b;
    b = r;
    q = Math.floor(a / b);
    r = a % b;
    a = b * q + r;
  }
  if (b % q === 0) {
    console.log("GCD:", b);
    let lcm = (f * e) / b;
    console.log("LCM:", lcm);
  } else {
    let gcd = b % q;
    console.log("GCD:", gcd);
    let lcm = (f * e) / gcd;
    console.log("LCM:", lcm);
  }
}

gcd(13, 7);
