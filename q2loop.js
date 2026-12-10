function bill(n) {
  let a = n - 100;
  let b = n - 200;
  let res1 = n * 5;
  let res2 = a * 7 + res1;
  let res3 = b * 12 + res2;
  let sum = res1 + res2 + res3;

  if (n >= 0 && n <= 100) {
    res1;
    console.log("1st slab", res1);
    if (n >= 101 && n <= 200) {
      res2;
      console.log("2nd slab", res2);
      if (n >= 201 && n <= 300) {
        res3;
        console.log("3rd slab", res3);
      }
    }
  } else {
    console.log("isse");
  }

  console.log("3rd slasdasdab", sum);
}

bill(150);
