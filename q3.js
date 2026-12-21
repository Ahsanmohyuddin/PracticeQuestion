let arr = [1, 2, 3, 4, 5];
function reverseinPalce(arr) {
  k = 2;

  //   for (i = 0; i <= arr.length - 1; i++) {
  temp = arr[0];
  arr[0] = arr[4];

  arr[1] = temp;

  //   arr[i] = arr[i + 1];
  //   }
  console.log("After:", arr);
}
reverseinPalce(arr);
