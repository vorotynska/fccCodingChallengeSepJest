// arrayDiff.test.js

const {
    arrayDiff
} = require("./arrayDiff");

// set of unit tests
describe("arrayDiff", () => {
    test("removes the main ingredients and sorts the result", () => {
        expect(arrayDiff(["apple", "banana", "cherry"], ["apple", "banana"]))
            .toEqual(["cherry"]);
    });

    test("works with multiple unique values", () => {
        expect(arrayDiff(["one", "two", "three", "four", "six"], ["one", "three", "eight"]))
            .toEqual(["eight", "four", "six", "two"]);
    });

    test("returns an empty array if the arrays are identical", () => {
        expect(arrayDiff(["a", "b"], ["a", "b"])).toEqual([]);
    });

    test("case sensitivity", () => {
        expect(arrayDiff(["a"], ["A"])).toEqual(["a", "A"]);
    });
})

// tests for edge cases
describe("edge cases", () => {
    test("both arrays are empty → empty result", () => {
        expect(arrayDiff([], [])).toEqual([]);
    });

    test("the first array is empty → return the sorted second one without duplicates", () => {
        expect(arrayDiff([], ["b", "a", "b"])).toEqual(["a", "b"]);
    });

    test("второй массив пустой → вернуть отсортированный первый без дублей", () => {
        expect(arrayDiff(["c", "a", "c"], [])).toEqual(["a", "c"]);
    });

    test("both arrays are identical → empty result", () => {
        expect(arrayDiff(["x", "y", "z"], ["x", "y", "z"])).toEqual([]);
    });

    test("arrays with duplicate values ​​→ result without duplicates", () => {
        expect(arrayDiff(["a", "a", "b"], ["b", "b", "c"])).toEqual(["a", "c"]);
    })
});