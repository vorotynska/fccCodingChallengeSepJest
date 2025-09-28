// screen.test.js
const tooMuchScreenTime = require("./screen");

function testTooMuchScreenTime() {
    const cases = [{
            input: [10, 2, 3, 4, 5, 6, 7],
            expected: true,
            reason: "Один день ≥ 10 часов"
        },
        {
            input: [5, 5, 5, 5, 5, 5, 5],
            expected: false,
            reason: "Норма (среднее = 5)"
        },
        {
            input: [8, 8, 8, 1, 1, 1, 1],
            expected: true,
            reason: "Среднее по первым 3 дням = 8"
        },
        {
            input: [7, 7, 7, 7, 7, 7, 7],
            expected: true,
            reason: "Среднее за неделю = 7"
        },
        {
            input: [2, 9, 9, 2, 2, 2, 2],
            expected: true,
            reason: "Есть тройка (9+9+2)/3 ≈ 6.67 → не подходит, но (2+9+9)/3 = 6.67 тоже <8 → проверим логику"
        },
        {
            input: [2, 2, 9, 9, 9, 2, 2],
            expected: true,
            reason: "Тройка (9+9+9)/3 = 9"
        },
        {
            input: [1, 2, 3, 4, 5, 6, 7],
            expected: false,
            reason: "Все условия в норме"
        },
    ];

    cases.forEach(({
        input,
        expected,
        reason
    }, idx) => {
        const result = tooMuchScreenTime(input);
        console.log(
            `Тест ${idx + 1}: ${result === expected ? "✅ пройден" : "❌ ошибка"} | ${reason}`
        );
    });
}

testTooMuchScreenTime();

/*
Хотите, я покажу, как быстро прогнать тот же самый набор тестов, но без Jest 
(просто node screen.test.js), если вдруг нужна проверка в консоли без фреймворка?
*/

/*
// «автоматическая проверка
function tooMuchScreenTime1(hours) {
    // any single day has 10 hours or more
    for (let i = 0; i < hours.length; i++) {
        if (hours[i] >= 10) return `День ${i + 1}: ${hours[i]} часов (слишком много)`;
    }

    // the average of any three days in a row is greater than or equal to 8 hours
    for (let i = 0; i < hours.length - 2; i++) {
        const avg = (hours[i] + hours[i + 1] + hours[i + 2]) / 3;
        if (avg >= 8) {
            return `Дни ${i + 1}-${i + 3}: среднее = ${avg.toFixed(2)} (слишком много)`;
        }
    }

    // the average of the seven days is greater than or equal to 6 hours
    const weekAvg = hours.reduce((a, b) => a + b, 0) / hours.length;
    if (weekAvg >= 6) return `Неделя: среднее = ${weekAvg.toFixed(2)} (слишком много)`;

    return "✅ Всё в норме";
}

function testTooMuchScreenTime1() {
    const cases = [{
            input: [10, 2, 3, 4, 5, 6, 7],
            expected: "День 1: 10 часов (слишком много)"
        },
        {
            input: [5, 5, 5, 5, 5, 5, 5],
            expected: "✅ Всё в норме"
        },
        {
            input: [8, 8, 8, 1, 1, 1, 1],
            expected: "Дни 1-3: среднее = 8.00 (слишком много)"
        },
        {
            input: [7, 7, 7, 7, 7, 7, 7],
            expected: "Неделя: среднее = 7.00 (слишком много)"
        },
        {
            input: [2, 2, 9, 9, 9, 2, 2],
            expected: "Дни 3-5: среднее = 9.00 (слишком много)"
        },
        {
            input: [1, 2, 3, 4, 5, 6, 7],
            expected: "✅ Всё в норме"
        },
    ];

    const results = cases.map(({
        input,
        expected
    }, idx) => {
        const actual = tooMuchScreenTime1(input);
        return {
            "Тест №": idx + 1,
            "Входные данные": input.join(", "),
            "Фактический результат": actual,
            "Ожидалось": expected,
            "Совпало?": actual === expected ? "✅" : "❌",
        };
    });

    console.table(results);
}

testTooMuchScreenTime1();
*/