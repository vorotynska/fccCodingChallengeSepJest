// capitalizer.js
const {
    capitalize
} = require("./capitalizer");

describe("capitalizeSentences", () => {
    test("простое предложение с точкой", () => {
        expect(capitalize("hello world. how are you."))
            .toBe("Hello world. How are you.");
    });

    test("вопросительный знак", () => {
        expect(capitalize("are you fine? yes."))
            .toBe("Are you fine? Yes.");
    });

    test("восклицательный знак", () => {
        expect(capitalize("wow! amazing! cool."))
            .toBe("Wow! Amazing! Cool.");
    });

    test("несколько знаков подряд (!!! ??? ...)", () => {
        expect(capitalize("crazy!!!strange???unconventional...sentences."))
            .toBe("Crazy!!!Strange???Unconventional...Sentences.");
    });

    test("с пробелами после знаков препинания", () => {
        expect(capitalize("this is fine.   here we go!and then??yes."))
            .toBe("This is fine.   Here we go!And then??Yes.");
    });
});