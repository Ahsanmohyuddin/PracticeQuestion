// Negative Positive Zero And Whole Number Positive Negative
function describefunction(n) {
  console.log(n);
  let result = "";
  if (n > 0) {
    result = result + "Positive";
  } else if (n === 0) {
    result = result + "Zero";
  } else {
    result = result + "Negavtive";
  }
  if (n % 2 === 0) {
    result = result + ", Even";
  } else {
    result = result + ", Odd";
  }
  console.log(result);
}

describefunction(2);
