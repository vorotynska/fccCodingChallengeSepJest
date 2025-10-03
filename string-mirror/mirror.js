//mirror.js
function isMirror(str1, str2) {
    if (str1 === str2) return false
    const sortStr = str =>
        str
        .replace(/[^a-zA-Z0-9]/g, "")
        .split("")
        .sort()
        .join("");
    return sortStr(str1) === sortStr(str2);
}

console.log(isMirror("Hello World", "dlroW olleH")); // true
console.log(isMirror("Hello World!", "!dlroW !olleH")); // true
console.log(isMirror("helloworld", "helloworld")); //  false

function isPerfectSquare(n) {
    if (n < 0) return false;
    const sqrt = Math.sqrt(n);
    return Number.isInteger(sqrt);
}

console.log(isPerfectSquare(2)); // false
console.log(isPerfectSquare(9)); // true

function secondLargest(arr) {
    const unique = [...new Set(arr)].sort((a, b) => b - a);
    if (unique.length < 2) {
        return null;
    }
    return unique[1];
}

console.log(secondLargest([1, 2, 3, 4, 4])); //3

function speeding(speeds, limit) {
    let vehicles = speeds.filter((speed) => speed > limit);
    if (vehicles.length === 0) return [0, 0];
    let amount = vehicles.reduce((sum, speed) => sum + (speed - limit), 0);
    let average = amount / vehicles.length;
    return [vehicles.length, average];
}

console.log(speeding([58, 50, 60, 55], 55)); // [2, 4]