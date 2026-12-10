function data(month) {
  if (month <= 12 && month != 0) {
    return true;
  }
  return false;
}

console.log(data(1));
