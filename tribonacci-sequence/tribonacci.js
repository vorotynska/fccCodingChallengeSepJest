// tribonacci.js
function tribonacciSequence(startSequence, length) {
    if (length === 0) return [];
    if (length === 1) return [startSequence[0]];
    if (length === 2) return [startSequence[0], startSequence[1]];

    const tribonacciArr = [...startSequence];
    for (let i = 2; i < length - 1; i++) {
        tribonacciArr.push(tribonacciArr[i] + tribonacciArr[i - 1] + tribonacciArr[i - 2]);
    }

    return tribonacciArr;
}

function tribonacciSequence1(startSequence, length) {
    if (length === 0) return [];

    const tribonacciArr = startSequence.slice(0, length);

    for (let i = 3; i < length; i++) {
        tribonacciArr[i] = tribonacciArr[i - 1] + tribonacciArr[i - 2] + tribonacciArr[i - 3];
    }

    return tribonacciArr;
}

console.log(tribonacciSequence([10, 20, 30], 2));
console.log(tribonacciSequence1([21, 32, 43], 1));
console.log(tribonacciSequence1([0, 0, 1], 20));
console.log(tribonacciSequence([21, 32, 43], 0));

//  [0, 0, 1, 1, 2, 4, 7, 13, 24, 44, 81, 149, 274, 504, 927, 1705, 3136, 5768, 10609, 19513, 35890, 66012]