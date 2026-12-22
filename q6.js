arr = [-1, -2, -3, -6, -5, -45];

function bubblesort(arr) {
  let count = 0;
  for (j = 0; j < arr.length - 1; j++) {
    for (i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        arr[i] > arr[i + 1];
        temp = arr[i + 1];
        arr[i + 1] = arr[i];
        arr[i] = temp;
        count++;
      } else {
        continue;
      }
    }
  }
  console.log(arr);
  console.log("Swaps:", count);
}

bubblesort(arr);
