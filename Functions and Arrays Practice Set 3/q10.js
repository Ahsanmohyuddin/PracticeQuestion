matrix = [
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25],
];

function printSpiral(matrix) {
  row = matrix.length;
  colum = matrix[0].length;
  console.log(colum);
  let top = 0,
    bottom = row - 1,
    right = colum - 1,
    left = 0;
  result = "";
  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) {
      result += matrix[top][i] + " ";
    }
    top++;

    for (let i = top; i <= bottom; i++) {
      result += matrix[i][right] + " ";
    }
    right--;

    if (top <= bottom) {
      for (let i = right; i >= left; i--) {
        result += matrix[bottom][i] + " ";
      }
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        result += matrix[i][left] + " ";
      }
      left++;
    }
  }
  return result;
}

console.log(printSpiral(matrix));
zzzzz