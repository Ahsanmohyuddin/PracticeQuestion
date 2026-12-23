let arr = [1,2,2,2,3];
function reverseinPalce(arr) {
  console.log("Before:", arr);
  for (i = 0; i < arr.length / 2; i++) {
    temp = arr[i];
    arr[i] = arr[arr.length - 1 - i];
    arr[arr.length - 1 - i] = temp;
  }
  console.log("After:", arr);
}
reverseinPalce(arr);
