let course = [
  {
    courseId: 101,
    title: "JavaScript",
    fee: 5000,
    enrolled: 25,
    instructor: {
      name: "Ali",
      experience: "3 Years",
      details: {
        city: "Lahore",
        qualification: "BSCS",
      },
    },
  },
  {
    courseId: 102,
    title: "Python",
    fee: 7000,
    enrolled: 30,
    instructor: {
      name: "Ahmed",
      experience: "5 Years",
      details: {
        city: "Karachi",
        qualification: "MSCS",
      },
    },
  },
  {
    courseId: 103,
    title: "React",
    fee: 6000,
    enrolled: 20,
    instructor: {
      name: "Usman",
      experience: "2 Years",
      details: {
        city: "Islamabad",
        qualification: "BSIT",
      },
    },
  },
];

console.log(course[0].title);
console.log(course[1].instructor.name);
console.log(course[2].instructor.details.qualification);
course[0].fee = 6500;
course[1].enrolled = 40;
course[2].instructor.experience = "4 Years";
course[0].instructor.details.city = "Multan";
course[2].duration = "3 Months";
course[0].instructor.email = "ali@example.com";
course.push({
  courseId: 104,
  title: "Django",
  fee: 8000,
  enrolled: 15,
  instructor: {
    name: "Hassan",
    experience: "4 Years",
    details: {
      city: "Lahore",
      qualification: "BSCS",
    },
  },
});
delete course[1].instructor.experience;
let key = "fee";
course[2][key];
console.log(course);
