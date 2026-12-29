matrix = [
  [1, 2, 3, 9, 9, 9],
  [4, 5, 6, 9, 9, 9],
  [6, 1, 2, 7, 8, 9],
];

function printSpiral(matrix) {
  // for (let i = 0; i < 1; i++) {
  //   let output = "";
  //   for (let j = 0; j < matrix[i].length; j++) {
  //     output += matrix[i][j] + " ";
  //   }
  //   console.log(output);
  // }
  // for (let i = 1; i < matrix.length; i++) {
  //   let output1 = "";
  //   for (let j = matrix[i].length - 1; j < matrix[i].length; j++) {
  //     output1 += matrix[i][j] + " ";
  //   }
  //   console.log(output1);
  // }
  // matrix = [
  //   [1, 2, 3, 9, 9, 9],
  //   [4, 5, 6, 9, 9, 9],
  //   [6, 1, 2, 7, 8, 9],
  // ];
  for (let i =1; i < 3; i++) {
    let output2 = "";
    for (let j = 1; j >= 0; j--) {
      output2 += matrix[i][j] + " ";
    }
    console.log(output2);
  }
  // for (let i = 1; i < 2; i++) {
  //   let output3 = "";
  //   for (let j = 0; j < 2; j++) {
  //     output3 += matrix[i][j] + " ";
  //   }
  //   console.log(output3);
  // }
}
printSpiral(matrix);
