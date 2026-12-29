let arr = [3, 1, 3, 2, 1, 5];
let n;
function contains(arr, n) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === n) {
      return true;
    }
  }
  return false;
}
console.log(contains(arr, n));

function removeDuplicates(arr) {
  let newarr = [];
  for (let k = 0; k < arr.length; k++) {
    if (!contains(newarr, arr[k])) {
      newarr.push(arr[k]);
    }
  }
  console.log(newarr);
}

removeDuplicates(arr);
