let students = [
  { name: "Ali", age: 20 },
  { name: "Ahmad", age: 22 },
  { name: "Usman", age: 21 },
];

// for (let i = 0; i < students.length; i++) {
//   console.log(students[i].age);
// }

// students.forEach(function (student) {
//   console.log(student.age);
// });

// students.forEach(function (student) {
//   console.log(student.name);
// });

let name = students.map(function (student) {
  return student.name;
});

console.log(name);
