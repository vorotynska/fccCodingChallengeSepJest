//rgb.js
function rgbToHex(rgb) {
    const val = rgb.match(/\d+/g).map(Number);
    const hex = val.map(num => {
        return num.toString(16).padStart(2, "0");
    })
    return "#" + hex.join("");
}

console.log(rgbToHex("rgb(255, 255, 255)"));

function rgbToHex1(rgbString) {
    // 1. Достаём все числа из строки (например, из "rgb(1, 2, 3)" получим ["1", "2", "3"])
    const values = rgbString.match(/\d+/g).map(Number);

    // 2. Преобразуем каждое число в шестнадцатеричное
    const hexParts = values.map(num => {
        // num.toString(16) → переводим в hex (например, 255 → "ff", 3 → "3")
        // padStart(2, "0") → дополняем нулём слева (например, "3" → "03")
        return num.toString(16).padStart(2, "0");
    });

    // 3. Склеиваем и добавляем решётку
    return "#" + hexParts.join("");
}

console.log(rgbToHex1("rgb(255, 255, 255)"));