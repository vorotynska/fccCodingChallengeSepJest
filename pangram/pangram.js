// pangram.js

function isPangram(sentence, letters) {
    // 1. Приведём всё к нижнему регистру
    sentence = sentence.toLowerCase();

    // 2. Оставим только буквы (игнорируем пробелы, знаки препинания и т.д.)
    const onlyLetters = sentence.replace(/[^a-z]/g, "");

    // 3. Превратим строку в Set (множество уникальных букв)
    const uniqueLetters = new Set(onlyLetters);

    // 4. Сравним множества:
    // - каждая буква из letters должна быть в sentence
    // - в sentence не должно быть других букв
    if (uniqueLetters.size !== letters.length) return false;

    for (let char of letters) {
        if (!uniqueLetters.has(char)) return false;
    }

    return true;
}

console.log(isPangram("hello!", "helo")); //true
console.log(isPangram("Hello World!", "helowrd"))

function isPangram2(sentence, letters) {
    // убираем всё, кроме букв, приводим к нижнему регистру
    const onlyLetters = sentence.toLowerCase().replace(/[^a-z]/g, "");

    // превращаем в уникальный набор букв и сортируем
    const setSentence = [...new Set(onlyLetters)].sort().join("");
    const setLetters = [...new Set(letters)].sort().join("");

    // сравниваем
    return setSentence === setLetters;
}

const isPangram3 = (s, l) => [...new Set(s.toLowerCase().replace(/[^a-z]/g, ""))].sort().join("") === [...new Set(l)].sort().join("");