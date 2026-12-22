a = [16, 17, 4, 3, 5, 2];
function leaders(a) {
  for (j = 0; j < a.length - 1; j++) {
    for (i = j; i < a.length; i++) {
      if (a[j] > a[i]) {
        console.log("Strong Number", a[j], a[i]);
      } else {
        continue;
      }
    }
  }
  console.log("Pairs");
}

leaders(a);
