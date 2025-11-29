function olderCars(yearsArray) {
    let older = [];

    for (let i = 0; i < yearsArray.length; i++) {
        if (yearsArray[i] < 2000) {
            older.push(yearsArray[i]);
        }
    }

    return older;
}

module.exports = olderCars;
