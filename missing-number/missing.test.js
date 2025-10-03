//missing.test.js

// function testFindMissingNumbers() {
//     const cases = [{
//             input: [1, 2, 4, 6],
//             expected: [3, 5],
//             reason: "Пропущены числа внутри диапазона",
//         },
//         {
//             input: [3, 7, 1, 2, 8, 4, 5],
//             expected: [6],
//             reason: "Несортированный массив с одним пропуском",
//         },
//         {
//             input: [1, 2, 3, 4, 5],
//             expected: [],
//             reason: "Ничего не пропущено",
//         },
//         {
//             input: [2, 2, 2, 2],
//             expected: [1],
//             reason: "Массив с дубликатами",
//         },
//         {
//             input: [5],
//             expected: [1, 2, 3, 4],
//             reason: "Только одно число (n = 5)",
//         },
//     ];

//     const results = cases.map(({
//         input,
//         expected,
//         reason
//     }, idx) => {
//         const actual = findMissingNumbers(input);
//         return {
//             "Тест №": idx + 1,
//             "Входные данные": input.join(", "),
//             "Фактический результат": JSON.stringify(actual),
//             "Ожидалось": JSON.stringify(expected),
//             "Совпало?": JSON.stringify(actual) === JSON.stringify(expected) ? "✅" : "❌",
//             "Причина": reason,
//         };
//     });

//     console.table(results);
// }

// testFindMissingNumbers();

/*
Хотите, я покажу, как быстро прогнать тот же самый набор тестов, но без Jest 
(просто node missing.test.js), если вдруг нужна проверка в консоли без фреймворка?
*/

const {
    findMissingNumbers
} = require("./missing");

// Набор тестов
describe("findMissingNumbers", () => {
    test("Пропущены числа внутри диапазона", () => {
        expect(findMissingNumbers([1, 2, 4, 6])).toEqual([3, 5]);
    });

    test("Несортированный массив с одним пропуском", () => {
        expect(findMissingNumbers([3, 7, 1, 2, 8, 4, 5])).toEqual([6]);
    });

    test("Ничего не пропущено", () => {
        expect(findMissingNumbers([1, 2, 3, 4, 5])).toEqual([]);
    });

    test("Массив с дубликатами", () => {
        expect(findMissingNumbers([2, 2, 2, 2])).toEqual([1]);
    });

    test("Только одно число (n = 5)", () => {
        expect(findMissingNumbers([5])).toEqual([1, 2, 3, 4]);
    });
});