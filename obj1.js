let student = {
  name: "Ahmad",
  age: 22,
  city: "Lahore",
  marks: 75,
};
student.course = "Javascripts";
student.marks = 90;
delete student.age;
let key = "name";
console.log(student.name);
console.log(student["city"]);
console.log(student);

