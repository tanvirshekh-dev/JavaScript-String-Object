const car = {
    Model: "Mersedes Benz",
    Color: "Black",
    Price: 30000000,
    Weight: "3.5ton",
    "fev model": "G3 volvo"
}

car.Price = 45000000;
car["Color"] = "Blue";
car["fev model"] = "G4 volvo";

const weightCar = ["Weight"];
car[weightCar] = "5ton";

console.log(car);

