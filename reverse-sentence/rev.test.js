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
            reason: "Один день ≥ 10 часов"
        },
        {
            input: [5, 5, 5, 5, 5, 5, 5],
            reason: "Норма (среднее = 5)"
        },
        {
            input: [8, 8, 8, 1, 1, 1, 1],
            reason: "Среднее по первым 3 дням = 8"
        },
        {
            input: [7, 7, 7, 7, 7, 7, 7],
            reason: "Среднее за неделю = 7"
        },
        {
            input: [2, 2, 9, 9, 9, 2, 2],
            reason: "Тройка (9+9+9)/3 = 9"
        },
        {
            input: [1, 2, 3, 4, 5, 6, 7],
            reason: "Все условия в норме"
        },
    ];

    cases.forEach(({
        input,
        reason
    }, idx) => {
        const result = tooMuchScreenTime1(input);
        console.log(`Тест ${idx + 1}: ${result} | ${reason}`);
    });
}

testTooMuchScreenTime1();

/*
Хотите, я покажу, как быстро прогнать тот же самый набор тестов, но без Jest 
(просто node rev.test.js), если вдруг нужна проверка в консоли без фреймворка?
*/