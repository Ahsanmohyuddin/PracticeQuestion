function secondLargest() {
  let a = [2, -2, 4, 5];
  let b = [];
  for (i = 0; i <= 2; i++) {
    b[0] = a[i] >= a[i+1];
// 2 or-2
//-2 or 4 
//4 or 5
    console.log(b);
  }
}

secondLargest();
