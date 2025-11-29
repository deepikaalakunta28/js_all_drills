const lastCar = require("../problem2");
const inventory = require("../inventory");

const car = lastCar(inventory);
console.log(`Last car is a ${car.car_make} ${car.car_model}`);
