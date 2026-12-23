function leaders(arr) {
  let leaderArray = [];
  for (j = 0; j < arr.length; j++) {
    let isleader = true;
    for (i = j + 1; i < arr.length; i++) {
      //   console.log("Strong Number", a[j], a[i]);
      if (arr[i] >= arr[j]) {
        isleader = false;
        break;
      }
    }
    if (isleader) leaderArray.push(arr[j]);
  }
  return leaderArray;
}
console.log(leaders([17, 5 , 4, 3, 2 , 1]));
