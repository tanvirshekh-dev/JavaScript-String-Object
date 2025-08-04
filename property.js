const car = {
    Model: "Mersedes Benz",
    Color: "Black",
    Price: 30000000,
    Weight: "3.5ton",
    "fev model": "G3 volvo"
}

// dot notation
// const color = car.Color;
// console.log(color);

// bracket notation
console.log(car["Price"]);

// error
// console.log(car"fev model");

// correct
console.log(car["fev model"]);

 
