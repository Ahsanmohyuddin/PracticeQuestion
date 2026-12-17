function atm() {
  let PIN = 1234;
  let Balance = 5000;
  let x = 3;
  if (n === PIN) {
    console.log("1 = Check balance:", Balance);
    console.log("2 = Deposit:", Balance);
    console.log("3 = Withdraw:", Balance);
    console.log("4 = Exit:", Balance);
  } else {
    while (x > 0) {
      console.log("Attempts Left", x);
      x--;
    }
  }
}
