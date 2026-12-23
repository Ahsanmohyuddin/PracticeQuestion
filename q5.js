arr = [2, 3, 2, 5, 3, 2];
let maxCount = 1;
let mostFrequent = arr[0];
function countof(arr) {
  let zero = 0,
    one = 0,
    two = 0,
    three = 0,
    four = 0,
    five = 0,
    six = 0,
    seven = 0,
    eight = 0,
    nine = 0;

  for (k = 0; k < arr.length; k++) {
    b = maxCount;
    for (j = k + 1; j < arr.length; j++) {
      if (arr[k] != arr[j]) {
        continue;
      } else {
        maxCount++;
      }
    }

    if (b < maxCount - b) {
      maxCount = b;
    } else {
      maxCount = 0;
    }
    console.log("Most max count:", b);
    // if (b > maxCount - b) {
    //   arr[k] = mostFrequent;
    // }
  }

  // for (i = 0; i < arr.length - 1; i++) {
  //   dig = arr[i];

  //   if (dig === 0) {
  //     zero++;
  //   } else if (dig === 1) {
  //     one++;
  //   } else if (dig === 2) {
  //     two++;
  //   } else if (dig === 3) {
  //     three++;
  //   } else if (dig === 4) {
  //     four++;
  //   } else if (dig === 5) {
  //     five++;
  //   } else if (dig === 6) {
  //     six++;
  //   } else if (dig === 7) {
  //     seven++;
  //   } else if (dig === 8) {
  //     eight++;
  //   } else if (dig === 9) {
  //     nine++;
  //   }
  // }
  // if (zero > 0) {
  //   console.log("0:", zero);
  // }
  // if (one > 0) {
  //   console.log("1:", one);
  // }
  // if (two > 0) {
  //   console.log("2:", two);
  // }
  // if (three > 0) {
  //   console.log("3:", three);
  // }
  // if (four > 0) {
  //   console.log("4:", four);
  // }
  // if (five > 0) {
  //   console.log("5:", five);
  // }
  // if (six > 0) {
  //   console.log("6:", six);
  // }
  // if (seven > 0) {
  //   console.log("7:", seven);
  // }
  // if (eight > 0) {
  //   console.log("8:", eight);
  // }
  // if (nine > 0) {
  //   console.log("9:", nine);
  // }
}

countof(arr);
