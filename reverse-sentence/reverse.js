// reverse.js

function reverseSentence(sentence) {
    return sentence.trim().replace(/\s+/g, " ")
        .split(" ").reverse().join(" ");
}

module.exports = {
    reverseSentence
};

console.log(reverseSentence("   import    default   function  export"));
//should return "export function default import

console.log(reverseSentence("world hello")); //  should return "hello world"