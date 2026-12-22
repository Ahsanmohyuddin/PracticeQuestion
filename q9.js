a = [16, 17, 4, 3, 5, 2];
function leaders(a) {
  for (j = 0; j < a.length; j++) {
    let isleader = true;
    for (i = j + 1; i < a.length; i++) {
      //   console.log("Strong Number", a[j], a[i]);
      if (a[j] <= a[i]) {
        isleader = false;
        break;
      }
    }
    if (isleader) {
      console.log("Leader:", a[j]);
    }
  }
}
leaders(a);
