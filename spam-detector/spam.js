// spam.js
function isSpamNumber(phone) {
    // Убираем все символы кроме цифр
    const digits = phone.replace(/\D/g, "");

    // Извлекаем части через RegExp
    const match = phone.match(/^\+(\d+)\s\((\d{3})\)\s(\d{3})-(\d{4})$/);
    if (!match) return true; // если формат неверный, считаем спам

    const [, country, area, local3, local4] = match;

    // 1. Проверка кода страны
    if (country.length > 2 || !country.startsWith("0")) return true;

    // 2. Проверка кода региона
    const areaNum = parseInt(area, 10);
    if (areaNum < 200 || areaNum > 900) return true;

    // 3. Проверка суммы первых трёх цифр
    const sumLocal3 = local3.split("").reduce((a, b) => a + Number(b), 0);
    if (local4.includes(String(sumLocal3))) return true;

    // 4. Проверка на одинаковую цифру 4+ раза подряд
    if (/(\d)\1{3,}/.test(digits)) return true;

    return false;
}

console.log(isSpamNumber("+091 (555) 309-1922")); //true