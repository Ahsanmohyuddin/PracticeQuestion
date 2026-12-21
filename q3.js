let arr = [9, 8, 23, 24, 5];
function reverseinPalce(arr) {
  console.log("Before:", arr);
  b = arr.length;
  c = arr.length - 1;
  for (i = 0; i < b / 2; i++) {
    temp = arr[i];
    arr[i] = arr[c - i];
    arr[c - i] = temp;
  }
  console.log("After:", arr);
}
reverseinPalce(arr);
