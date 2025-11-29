const recall = require("../problem1");
const inventory = require("../inventory");

const car33 = recall(inventory);

console.log(
    `Car 33 is a ${car33.car_year} ${car33.car_make} ${car33.car_model}`
);
