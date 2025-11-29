const bmwAndAudi = require("../problem6");
const inventory = require("../inventory");

const list = bmwAndAudi(inventory);
console.log(JSON.stringify(list, null, 2));
