// unique.js
function allUnique(str) {
    return new Set(str).size === str.length;
}

console.log(allUnique("abc")); //true
console.log(allUnique("aA")); //true