let arr = [1, 2, 3, 4, 5];
function rotateright(arr, k) {
  for (i = 0; i < k; i++) {
    last = arr[arr.length - 1];
    for (j = arr.length - 1; j > 0; j--) {
      arr[j] = arr[j - 1];
    }
    arr[0] = last;
  }
  console.log(arr);
}

rotateright(arr, 6);
