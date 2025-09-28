// storage.test.js
const {
    numberOfVideos
} = require("./storage");

describe("numberOfVideos", () => {
    const cases = [{
            input: [500, "MB", 100, "GB"],
            expected: 200,
            reason: "100 GB вмещает 200 файлов по 500 MB",
        },
        {
            input: [1, "TB", 10, "TB"],
            expected: "Invalid video unit",
            reason: "Видео размер в TB не поддерживается",
        },
        {
            input: [1, "GB", 1, "TB"],
            expected: 1000,
            reason: "1 TB = 1000 GB, значит 1000 файлов по 1 GB",
        },
        {
            input: [250, "MB", 1, "GB"],
            expected: 4,
            reason: "1 GB = 1000 MB, делим на 250 MB → 4",
        },
        {
            input: [100, "MB", 500, "TB"],
            expected: 5000000,
            reason: "500 TB = 500 * 1e12 B, делим на 100 MB = 1e8 B",
        },
        {
            input: [1, "MB", 100, "PB"],
            expected: "Invalid drive unit",
            reason: "Диск в PB не поддерживается",
        },
        // 🔥 Граничные случаи
        {
            input: [1, "GB", 1, "GB"],
            expected: 1,
            reason: "Видео размером с диск — влезает ровно один файл",
        },
        {
            input: [2, "GB", 1, "GB"],
            expected: 0,
            reason: "Видео больше, чем диск — не влезает ни одного файла",
        },
    ];

    test.each(cases)(
        "numberOfVideos(%j) → %j (%s)",
        ({
            input,
            expected,
            reason
        }) => {
            expect(numberOfVideos(...input)).toBe(expected);
        }
    );
});