arr = [4, 6, 6, 4];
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

  for (i = 0; i < arr.length; i++) {
    dig = arr[i];

    if (dig === 0) {
      zero++;
    } else if (dig === 1) {
      one++;
    } else if (dig === 2) {
      two++;
    } else if (dig === 3) {
      three++;
    } else if (dig === 4) {
      four++;
    } else if (dig === 5) {
      five++;
    } else if (dig === 6) {
      six++;
    } else if (dig === 7) {
      seven++;
    } else if (dig === 8) {
      eight++;
    } else if (dig === 9) {
      nine++;
    }
  }
  let obj = [
    {
      price: zero,
    },
    {
      price: one,
    },
    {
      price: two,
    },
    {
      price: three,
    },
    {
      price: four,
    },
    {
      price: five,
    },
    {
      price: six,
    },
    {
      price: seven,
    },
    {
      price: eight,
    },
    {
      price: nine,
    },
  ];

  if (zero > 0) {
    console.log("0:", zero);
  }
  if (one > 0) {
    console.log("1:", one);
  }
  if (two > 0) {
    console.log("2:", two);
  }
  if (three > 0) {
    console.log("3:", three);
  }
  if (four > 0) {
    console.log("4:", four);
  }
  if (five > 0) {
    console.log("5:", five);
  }
  if (six > 0) {
    console.log("6:", six);
  }
  if (seven > 0) {
    console.log("7:", seven);
  }
  if (eight > 0) {
    console.log("8:", eight);
  }
  if (nine > 0) {
    console.log("9:", nine);
  }
  let num = 0;
  let large = [0];
  for (let k = 0; k < obj.length; k++) {
    if (large < obj[k].price) {
      large = obj[k].price;
      num = k;
    }
  }
  console.log("Most Frequent:", num);
}

countof(arr);
