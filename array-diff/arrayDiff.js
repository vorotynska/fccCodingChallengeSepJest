// arrayDiff.js

function arrayDiff(arr1, arr2) {
    let a = new Set(arr1);
    let b = new Set(arr2);

    const diff = (s, t) => [...s].filter(x => !t.has(x));
    return [...diff(a, b), ...diff(b, a)].sort((x, y) => x.localeCompare(y));
}

console.log(arrayDiff(["apple", "banana", "cherry"], ["apple", "banana"])); // return ["cherry"]
console.log(arrayDiff(["one", "two", "three", "four", "six"], ["one", "three", "eight"])); // return ["eight", "four", "six", "two"]