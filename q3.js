let arr = [1, 2, 3, 4,5,6,7,8,9];
k = 4;
function reverseinPalce(arr) {
  n = arr.length;
  for (i = 0; i < k; i++) {
    last = arr[n - 1];
    for (j = n - 1; j > 0; j--) {
      arr[j] = arr[j - 1];
    }
    arr[0] = last;
  }
  console.log("After:", arr);
}

reverseinPalce(arr);
