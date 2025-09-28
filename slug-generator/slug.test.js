// slug.test.js
const {
    toUrlFriendly
} = require("./slug");

describe("toUrlFriendly", () => {
    const cases = [{
            input: "Hello, World! 2025",
            expected: "hello%20world%202025",
            reason: "убираем пунктуацию, заменяем пробелы",
        },
        {
            input: "   Multiple   spaces   here   ",
            expected: "multiple%20spaces%20here",
            reason: "несколько пробелов подряд и по краям",
        },
        {
            input: "URL-Friendly---String!!",
            expected: "urlfriendlystring",
            reason: "удаляем спецсимволы, нет пробелов",
        },
        {
            input: "Keep 123 numbers in",
            expected: "keep%20123%20numbers%20in",
            reason: "цифры остаются",
        },
        {
            input: "   ",
            expected: "",
            reason: "только пробелы → пустая строка",
        },
    ];

    test.each(cases)("$input → $expected", ({
        input,
        expected,
        reason
    }) => {
        expect(toUrlFriendly(input)).toBe(expected);
    });
});