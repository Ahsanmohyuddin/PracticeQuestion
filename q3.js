function calculateGCDandLCM(a, b) {
  let r = a % b;
  let f = a;
  let e = b;
  while (r > 0) {
    a = b;
    b = r;
    r = a % b;
  }
  console.log("GCD", b);
  let lcm = (f * e) / b;
  console.log("LCM", lcm);
}
calculateGCDandLCM(18, 12);
