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
  return sum / count;
}
// console.log("Sum:",sum(arr));
// console.log("Average:",average(arr));
