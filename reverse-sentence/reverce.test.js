// reverce.test.js

const reverseSentence = require("./reverse");

describe("reverseSentence", () => {
    test("обычный случай", () => {
        expect(reverseSentence("hello world")).toBe("world hello");
    });

    test("несколько пробелов между словами", () => {
        expect(reverseSentence("a   b   c")).toBe("c b a");
    });

    test("пробелы в начале и конце", () => {
        expect(reverseSentence("   hello   world   ")).toBe("world hello");
    });

    test("одно слово", () => {
        expect(reverseSentence("hello")).toBe("hello");
    });

    test("пустая строка", () => {
        expect(reverseSentence("")).toBe("");
    });

    test("строка только из пробелов", () => {
        expect(reverseSentence("     ")).toBe("");
    });
});

// or

describe("reverseSentence", () => {
    test.each([
        ["hello world", "world hello"],
        ["a   b   c", "c b a"],
        ["   hello   world   ", "world hello"],
        ["hello", "hello"],
        ["", ""],
        ["     ", ""],
    ])("'%s' → '%s'", (input, expected) => {
        expect(reverseSentence(input)).toBe(expected);
    });
});