// vowel.js

function repeatVowels(str) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
    let newStr = '';
    let countVowels = 0;
    for (let i = 0; i < str.length; i++) {
        if (!vowels.has(str[i])) {
            newStr += str[i];
        } else if (vowels.has(str[i])) {
            countVowels++
            newStr += str.slice(i, i + 1) + str.slice(i, i + 1).toLowerCase().repeat(countVowels - 1);
        }
    }
    return newStr;
}

console.log(repeatVowels("hello world")); // return "helloo wooorld"
console.log(repeatVowels("AEIOU")); // AEeIiiOoooUuuuu"