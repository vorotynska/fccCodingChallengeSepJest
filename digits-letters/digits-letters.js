// digits-letters.js
function digitsOrLetters(str) {
    let totalDigits = [];
    let totalLeters = [];
    let arr = str.split("");
    for (let char of arr) {
        if (/[0-9]/.test(char)) totalDigits.push(char);
        if (/[a-z]/i.test(char)) totalLeters.push(char);
    }
    console.log(totalDigits);
    console.log(totalLeters)
    if (totalDigits.length === totalLeters.length) return "tie";
    return totalDigits.length > totalLeters.length ? "digits" : "letters"
}
console.log(digitsOrLetters("abC123")) // "tie"
console.log(digitsOrLetters("a1b2c3d")) // "letters"
console.log(digitsOrLetters("abc123!@#DEF")) // letters