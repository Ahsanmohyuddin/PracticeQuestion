const prompt = require("prompt-sync")();
function atm() {
  let PIN = 1234;
  let deposit = 0;
  let withdraw = 0;
  let Balance = 5000;
  let x = 2;

  console.log("Enter the Pin");
  n = Number(prompt());
  if (n % 4 === 0) {
    console.log("PIN Should be 4 Digits");
  }
  if (n != PIN) {
    console.log("Wrong PIN, Attempts Left", x);
    while (x > 0) {
      x--;
      console.log("Enter the Pin");
      n = Number(prompt());
      console.log("Attempts Left", x);
      if (PIN === n) {
        break;
      }
    }
    if (x === 0) {
      console.log("Card Blocked");
    }
  }

  if (PIN === n) {
    while (n != 4) {
      console.log("1 = Check balance:");
      console.log("2 = Deposit:");
      console.log("3 = Withdraw:");
      console.log("4 = Exit:");
      n = Number(prompt());
      if (n < 0 || n > 4) {
        console.log("Enter the Correct Number 1 to 4");
      }

      if (n === 1) {
        if (Balance >= 5000) {
          console.log("Balance is Avaiable:", Balance);
        } else {
          console.log("Balance is Insufficient:", Balance);
        }
      }
      if (n === 2) {
        console.log("Enter the amount u want to Deposit");
        deposit = 0;
        deposit = Number(prompt());

        if (deposit > 0) {
          console.log("Deposited Amount", deposit);
          Balance += deposit;
        } else {
          console.log("Invalid Amount Value cant less less Than 0");
        }
      }
      if (n === 3) {
        withdraw = 0;
        console.log("Enter the amount u want to Withdraw");
        withdraw = Number(prompt());
        if (withdraw % 100 === 0 && withdraw < Balance) {
          console.log("Withdraw:", withdraw);
          Balance -= withdraw;
        } else if (withdraw % 100 != 0) {
          console.log("WithDraw Must be a Multiple of 100");
        } else if (withdraw > Balance) {
          console.log("Balance is Insufficient ");
        } else {
          console.log("Enter the Correct Information");
        }
      }
      if (n === 4) {
        console.log("Thank You");
      }
    }
  }
}

atm(asd);
