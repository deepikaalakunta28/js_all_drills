const getCarYears = require("../problem4");
const olderCars = require("../problem5");
const inventory = require("../inventory");

const years = getCarYears(inventory);
const oldCars = olderCars(years);

console.log(oldCars);
console.log("Number of cars older than 2000:", oldCars.length);
