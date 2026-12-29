let arr = [-4, 8, 15, 16, 23, 42, 45, 46, 74];
function sum(arr) {
  let sum = 0;
  for (i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
function average(arr) {
  return sum(arr) / arr.length;
}

function min(arr) {
  let small = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (small > arr[i]) {
      small = arr[i];
    }
  }
  return small;
}
function max(arr) {
  let large = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (large < arr[i]) {
      large = arr[i];
    }
  }

  return large;
}
function countAboveAverage(arr) {
  let abv = average(arr);
  let tick = 0;
  for (i = 0; i < arr.length; i++) {
    if (abv < arr[i]) {
      tick++;
    }
  }
  return tick;
}
console.log("Sum:", sum(arr));
console.log("Average:", average(arr));
console.log("Max:", max(arr));
console.log("Min:", min(arr));
console.log("Above Average:", countAboveAverage(arr));
