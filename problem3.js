function sortCarModels(inventory) {
    let models = [];

    for (let i = 0; i < inventory.length; i++) {
        models.push(inventory[i].car_model);
    }

    models.sort();
    return models;
}

module.exports = sortCarModels;
