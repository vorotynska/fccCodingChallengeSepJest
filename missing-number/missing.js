// missing.js
const arrayRange = (start, stop, step) =>
    Array.from({
            length: (stop - start) / step + 1
        },
        (value, index) => start + index * step)

function findMissingNumbers1(arr) {
    let range = arrayRange(1, Math.max(...arr), 1);
    let output = [];
    let arrSort = new Set(arr);
    for (const num of range) {
        if (!arrSort.has(num)) output.push(num);
    }
    return output;
}

module.exports = {
    findMissingNumbers
};

// npm test

console.log(findMissingNumbers([1, 3, 5])) // [2, 4]
console.log(findMissingNumbers([1, 2, 3, 4, 5])) // should return []
console.log(findMissingNumbers([10, 1, 10, 1, 10, 1])) // should return [2, 3, 4, 5, 6, 7, 8, 9]

function findMissingNumbers(arr) {
    const n = Math.max(...arr);
    const set = new Set(arr);
    const output = [];

    for (let num = 1; num <= n; num++) {
        if (!set.has(num)) output.push(num);
    }

    return output;
}

console.log(findMissingNumbers1([1, 2, 4, 6]));
// [3, 5]

console.log(findMissingNumbers1([3, 7, 1, 2, 8, 4, 5]));
// [6]

console.log(findMissingNumbers1([1, 2, 3, 4, 5]));
// []

console.log(findMissingNumbers1([2, 2, 2, 2]));
// [1, 3, 4, 5, 6, 7, ... до 2]

console.log("**", findMissingNumbers([10, 1, 10, 1, 10, 1]))

function findMissingNumbers2(arr) {
    const n = Math.max(...arr);
    const set = new Set(arr);

    return Array.from({
        length: n
    }, (_, i) => i + 1).filter(num => !set.has(num));
}