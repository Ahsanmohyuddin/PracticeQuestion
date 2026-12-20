const prompt = require("prompt-sync")();
function atm() {
  let PIN = 1234;
  let Balance = 5000;
  let x = 2;
  console.log("Enter the Pin");
  n = Number(prompt());

  if (n === PIN) {
    console.log("1 = Check balance:");
    console.log("2 = Deposit:");
    console.log("3 = Withdraw:");
    console.log("4 = Exit:");
  } else if (n != PIN) {
    console.log("Attempts Left", x);
    while (x > 0) {
      x--;
      console.log("Enter the Pin");
      n = Number(prompt());
      console.log("Attempts Left", x);
    }

    if (x === 0) {
      console.log("Card Blocked");
    }
  }
}

atm();
