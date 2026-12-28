let cart = [
  {
    id: 101,
    name: "Laptop",
    price: 50000,
    quantity: 1,
    details: {
      brand: "Dell",
      color: "Black",
    },
  },
  {
    id: 102,
    name: "Mouse",
    price: 1500,
    quantity: 2,
    details: {
      brand: "Logitech",
      color: "White",
    },
  },
  {
    id: 103,
    name: "Keyboard",
    price: 2500,
    quantity: 1,
    details: {
      brand: "HP",
      color: "Black",
    },
  },
];
console.log(cart[0].name);
console.log(cart[1].details.brand);
cart[0].price = 55000;
cart[1].quantity = 3;
cart[2].details.color = "Grey";
cart[0].warranty = "1 Year";
cart.product = {
  id: 104,
  name: "Monitor",
  price: 20000,
  quantity: 1,
  details: {
    brand: "Samsung",
    color: "Black",
  },
};
delete cart[2].details.color;
let property = "price";
cart[0] = ["property"];
console.log(cart);
