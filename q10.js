matrix = [
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15],
];

function printSpiral(matrix) {
  // row = matrix.length;
  // colum = matrix[0].length;
  console.log(colum);
  let top = 0,
    bottom = 2,
    right =4 ,
    left = 0;
  result = "";

  for (let j = 0; j < right; j++) {
    result += matrix[top][j] + " ";
  }
  console.log(result, bottom);
  top++;
}

printSpiral(matrix);
