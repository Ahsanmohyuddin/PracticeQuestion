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

let product = {
  name: "Dell Laptop",
  price: 45000,
  brand: "Dell",

  specifications: {
    ram: "8GB",
    storage: "256GB SSD",
    processor: "Core i5",
  },
};

console.log(product.name);
console.log(product.specifications.ram);
console.log(product.specifications["processor"]);
product.price = 50000;
product.specifications.ram = "16GB";
product.color = "Black";
product.specifications.generation = "8th Gen";
delete product.brand;
let cost = "price";
console.log(product[cost]);
console.log(product);
