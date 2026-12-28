let employees = [
  {
    id: 1,
    name: "Ahmed",
    salary: 45000,
    department: "IT",
    address: {
      city: "Lahore",
      country: "Pakistan",
    },
  },
  {
    id: 2,
    name: "Bilal",
    salary: 55000,
    department: "HR",
    address: {
      city: "Karachi",
      country: "Pakistan",
    },
  },
  {
    id: 3,
    name: "Usman",
    salary: 60000,
    department: "Finance",
    address: {
      city: "Islamabad",
      country: "Pakistan",
    },
  },
];

console.log(employees[1].name);
console.log(employees[2].address.city);
employees[0].salary = 50000;
employees[1].department = "IT";
employees[2].city = "Lahore";
employees[0].experience = "2 Years";
employees[1].address.phone = "03001234567";
employees.push({
  id: 4,
  name: "Hassan",
  salary: 70000,
  department: "Marketing",
  address: {
    city: "Multan",
    country: "Pakistan",
  },
});
delete employees[2].address.country;
let key = "salary";
console.log(employees[2][key]);
console.log(employees);
