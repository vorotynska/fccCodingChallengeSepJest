// screeng.js
function tooMuchScreenTime(hours) {
    // any single day has 10 hours or more
    if (hours.some((num) => num >= 10)) return true;

    // the average of the seven days is greater than or equal to 6 hours
    if (hours.reduce((a, b) => a + b, 0) / hours.length >= 6) return true;

    // the average of any three days in a row is greater than or equal to 8 hours
    for (let i = 0; i < hours.length - 2; i++) {
        if ((hours[i] + hours[i + 1] + hours[i + 2]) / 3 >= 8) return true;
    }

    return false;
}

module.exports = {
    tooMuchScreenTime
};
// npm test

console.log(tooMuchScreenTime([1, 2, 3, 4, 5, 2, 7])); // false
console.log(tooMuchScreenTime([1, 2, 3, 11, 1, 3, 4])); // true
console.log(tooMuchScreenTime([5, 6, 6, 6, 6, 6, 6])); // false
console.log(tooMuchScreenTime([1, 2, 3, 11, 1, 3, 4])); // true