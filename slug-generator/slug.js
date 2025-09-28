// slug.js
function toUrlFriendly(str) {
    return str
        .toLowerCase() // 1. к нижнему регистру
        .replace(/[^a-z0-9\s]/g, "") // 2. убрать все кроме букв/цифр/пробелов
        .trim() // 5. убрать лишние пробелы в начале и конце
        .replace(/\s+/g, "%20"); // 3+4. пробелы (включая подряд) → %20
}

module.exports = {
    toUrlFriendly
};