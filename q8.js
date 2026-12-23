let a = [2, 2, 4, 4];
let target = 6;

function findPairs(arr, target) {
  let count = 0;

  for (let j = 0; j < arr.length - 1; j++) {
    for (let i = j + 1; i < arr.length; i++) {
      if (arr[j] + arr[i] === target) {
        console.log(arr[j] + " + " + arr[i]);
        count++;
      }
    }
  }

  if (count === 0) {
    console.log("No pairs");
  } else {
    console.log("Pairs:", count);
  }
}

findPairs(a, target);
