let students = [
  {
    id: 1,
    name: "Ahmad",
    age: 22,
    marks: 75,
    city: "Lahore",
  },
  {
    id: 2,
    name: "Ali",
    age: 21,
    marks: 85,
    city: "Karachi",
  },
  {
    id: 3,
    name: "Usman",
    age: 23,
    marks: 65,
    city: "Islamabad",
  },
];

console.log(students[0].name);
console.log(students[1].marks);
students[0].marks = 95;
students[2].city = "Lahore";
students[1].course = "Javascript";
students.student = {
  id: 4,
  name: "Hassan",
  age: 24,
  marks: 88,
  city: "Multan",
};
delete students[2].age;

console.log(students);
