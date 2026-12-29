matrix = [
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15],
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

  for (let i = left; i <= right; i++) {
    result += matrix[top][i] + " ";
  }
  top++;
  console.log(result);
  for (let i = top; i <= bottom; i++) {
    result += matrix[i][right] + " ";
  }
  console.log(result);
}
printSpiral(matrix);
