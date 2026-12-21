let arr = [4, 8, 15, 16, 23, 42];
function sum(arr) {
  let sum = 0;
  let n = 0;
  for (i = 0; i < arr.length; i++) {
    n = arr[i];
    sum += n;
  }
  return sum;
}
function average(arr) {
  let sum = 0;
  let n = 0;
  let count = 0;
  for (i = 0; i < arr.length; i++) {
    count++;
    n = arr[i];
    sum += n;
  }
  return sum / count;
}
function average(arr) {
  let sum = 0;
  let n = 0;
  let count = 0;
  for (i = 0; i < arr.length; i++) {
    count++;
    n = arr[i];
    sum += n;
  }
  let aver = sum / count;
  return aver;
}

function min(arr) {
  let small = arr[0];
  for (i = 0; i < arr.length; i++) {
    n = arr[i];
    if (small > n) {
      small = n;
    }
  }
  return small;
}
function max(arr) {
  let large = 0;
  for (i = 0; i < arr.length; i++) {
    n = arr[i];
    if (large < n) {
      large = n;
    }
  }

  return large;
}
function countAboveAverage(arr) {
  let abv = average(arr);
  let tick = 0;
  for (i = 0; i < arr.length; i++) {
    n = arr[i];
    if (abv < n) {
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
